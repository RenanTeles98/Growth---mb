import { Injectable, CanActivate, ExecutionContext, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ObjectiveGuard implements CanActivate {
    constructor(private prisma: PrismaService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const userId = request.user?.userId;
        const body = request.body;

        // Check if user has defined North Star Metric
        const northStarMetric = await this.prisma.northStarMetric.findFirst({
            where: { userId: request.user.userId },
            orderBy: { updatedAt: 'desc' },
        });

        if (!northStarMetric) {
            throw new BadRequestException(
                'Você precisa definir uma North Star Metric (objetivo estratégico) antes de executar ações. ' +
                'Acesse /head para definir sua métrica norte.'
            );
        }

        // Check if North Star is recent (within last 90 days)
        const daysSinceUpdate = Math.floor(
            (new Date().getTime() - new Date(northStarMetric.updatedAt).getTime()) / (1000 * 60 * 60 * 24)
        );

        if (daysSinceUpdate > 90) {
            throw new BadRequestException(
                `Sua North Star Metric foi definida há ${daysSinceUpdate} dias. ` +
                'Atualize seu objetivo estratégico antes de continuar.'
            );
        }

        return true;
    }
}
