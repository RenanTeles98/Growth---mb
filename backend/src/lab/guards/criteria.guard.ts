import { Injectable, CanActivate, ExecutionContext, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CriteriaGuard implements CanActivate {
    constructor(private prisma: PrismaService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const experimentId = request.params?.id || request.body?.experimentId;

        if (!experimentId) {
            throw new BadRequestException('Experiment ID is required');
        }

        const experiment = await this.prisma.experiment.findUnique({
            where: { id: experimentId },
            include: {
                variants: true,
                results: true,
            },
        });

        if (!experiment) {
            throw new BadRequestException('Experimento não encontrado');
        }

        // Check if experiment has completion criteria defined
        if (!experiment.completionCriteria) {
            throw new BadRequestException(
                'O experimento precisa ter critérios de conclusão definidos. ' +
                'Defina quando e como o experimento será considerado concluído.'
            );
        }

        // Check if experiment has minimum variants
        if (experiment.variants.length < 2) {
            throw new BadRequestException(
                'O experimento precisa ter pelo menos 2 variantes (controle + variante).'
            );
        }

        // Check if experiment has minimum sample size
        const totalImpressions = experiment.variants.reduce(
            (sum: number, v: any) => sum + v.impressions,
            0
        );

        if (totalImpressions < 1000) {
            throw new BadRequestException(
                `Volume insuficiente: ${totalImpressions} impressões. Mínimo necessário: 1000.`
            );
        }

        // Check if experiment has minimum duration
        if (experiment.startDate) {
            const daysSinceStart = Math.floor(
                (new Date().getTime() - new Date(experiment.startDate).getTime()) / (1000 * 60 * 60 * 24)
            );

            if (daysSinceStart < 7) {
                throw new BadRequestException(
                    `Duração insuficiente: ${daysSinceStart} dias. Mínimo necessário: 7 dias.`
                );
            }
        } else {
            throw new BadRequestException('O experimento precisa ter sido iniciado.');
        }

        // Check if statistical analysis was performed
        if (!experiment.results || experiment.results.length === 0) {
            throw new BadRequestException(
                'É necessário realizar análise estatística antes de concluir o experimento.'
            );
        }

        // Check if results have minimum confidence
        const result = experiment.results[0];
        if (result.confidence < 95) {
            throw new BadRequestException(
                `Confiança estatística insuficiente: ${result.confidence.toFixed(1)}%. Mínimo: 95%.`
            );
        }

        return true;
    }
}
