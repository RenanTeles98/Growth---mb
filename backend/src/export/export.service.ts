import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ExportService {
    constructor(private prisma: PrismaService) { }

    /**
     * Export learnings to CSV
     */
    async exportLearningsCSV(userId: string) {
        const learnings = await this.prisma.learning.findMany({
            where: { userId },
            include: {
                hypothesis: true,
                experiment: true,
            },
            orderBy: { createdAt: 'desc' },
        });

        const headers = ['Data', 'Resultado', 'Aprendizado', 'Próximo Passo'];
        const rows = learnings.map(l => [
            new Date(l.createdAt).toLocaleDateString('pt-BR'),
            l.result,
            l.keyLearning,
            l.nextStep,
        ]);

        const csv = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
        ].join('\n');

        return csv;
    }

    /**
     * Export experiment report to JSON
     */
    async exportExperimentPDF(experimentId: string) {
        const experiment = await this.prisma.experiment.findUnique({
            where: { id: experimentId },
            include: {
                variants: true,
                hypothesis: true,
            },
        });

        if (!experiment) {
            throw new Error('Experiment not found');
        }

        // Return as JSON for now - PDF generation can be added later with proper library
        return {
            name: experiment.name,
            type: experiment.type,
            status: experiment.status,
            testedVariable: experiment.testedVariable,
            variants: experiment.variants.map(v => ({
                name: v.name,
                impressions: v.impressions,
                conversions: v.conversions,
                rate: v.impressions > 0 ? ((v.conversions / v.impressions) * 100).toFixed(2) : '0.00',
            })),
        };
    }

    /**
     * Export dashboard data to JSON
     */
    async exportDashboardData(userId: string) {
        const [hypotheses, experiments, learnings, diagnoses] = await Promise.all([
            this.prisma.hypothesis.findMany({ where: { userId } }),
            this.prisma.experiment.findMany({
                where: { hypothesis: { userId } },
                include: { variants: true },
            }),
            this.prisma.learning.findMany({ where: { userId } }),
            this.prisma.diagnosis.findMany({ where: { userId } }),
        ]);

        return {
            exportDate: new Date().toISOString(),
            summary: {
                totalHypotheses: hypotheses.length,
                totalExperiments: experiments.length,
                totalLearnings: learnings.length,
                totalDiagnoses: diagnoses.length,
            },
            data: {
                hypotheses,
                experiments,
                learnings,
                diagnoses,
            },
        };
    }
}
