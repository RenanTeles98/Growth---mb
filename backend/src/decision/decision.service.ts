import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DecisionService {
    constructor(private prisma: PrismaService) { }

    /**
     * Get validated hypotheses (experiments with significant results)
     */
    async getValidatedHypotheses(userId: string) {
        return this.prisma.hypothesis.findMany({
            where: {
                userId,
                status: 'VALIDATED',
            },
            include: {
                experiments: {
                    where: {
                        status: 'COMPLETED',
                    },
                    include: {
                        variants: true,
                        results: true,
                    },
                },
                diagnosis: {
                    select: {
                        bottleneck: true,
                        funnelStage: true,
                    },
                },
            },
            orderBy: {
                updatedAt: 'desc',
            },
        });
    }

    /**
     * Get winning experiments (completed with positive results)
     */
    async getWinningExperiments(userId: string) {
        const hypotheses = await this.prisma.hypothesis.findMany({
            where: { userId },
            include: {
                experiments: {
                    where: {
                        status: 'COMPLETED',
                    },
                    include: {
                        variants: true,
                        results: true,
                        hypothesis: {
                            include: {
                                diagnosis: true,
                            },
                        },
                    },
                },
            },
        });

        // Filter experiments with winning variants
        const winningExperiments: any[] = [];

        for (const hypothesis of hypotheses) {
            for (const experiment of hypothesis.experiments) {
                const hasWinner = experiment.variants.some((v: any) => v.isWinner);
                if (hasWinner) {
                    winningExperiments.push(experiment);
                }
            }
        }

        return winningExperiments;
    }

    /**
     * Generate recommendations based on experiment results
     */
    async generateRecommendations(userId: string) {
        const validatedHypotheses = await this.getValidatedHypotheses(userId);
        const recommendations: any[] = [];

        for (const hypothesis of validatedHypotheses) {
            for (const experiment of hypothesis.experiments) {
                const winner = experiment.variants.find((v: any) => v.isWinner);

                if (winner && experiment.results && experiment.results.length > 0) {
                    const result = experiment.results[0];

                    // Determine recommendation based on improvement and confidence
                    let action = 'ITERATE';
                    let reasoning = '';

                    if (result.improvement > 20 && result.confidence > 95) {
                        action = 'SCALE';
                        reasoning = `Melhoria significativa de ${result.improvement.toFixed(1)}% com alta confiança (${result.confidence.toFixed(1)}%). Recomendado escalar imediatamente.`;
                    } else if (result.improvement > 10 && result.confidence > 90) {
                        action = 'SCALE';
                        reasoning = `Melhoria positiva de ${result.improvement.toFixed(1)}% com boa confiança (${result.confidence.toFixed(1)}%). Recomendado escalar com monitoramento.`;
                    } else if (result.improvement > 0 && result.confidence > 80) {
                        action = 'ITERATE';
                        reasoning = `Melhoria modesta de ${result.improvement.toFixed(1)}%. Recomendado iterar para aumentar impacto.`;
                    } else if (result.improvement < 0) {
                        action = 'DISCARD';
                        reasoning = `Resultado negativo (${result.improvement.toFixed(1)}%). Recomendado descartar e testar nova abordagem.`;
                    } else {
                        action = 'ITERATE';
                        reasoning = `Resultado inconclusivo. Recomendado iterar com ajustes.`;
                    }

                    recommendations.push({
                        experimentId: experiment.id,
                        experimentName: experiment.name,
                        hypothesisId: hypothesis.id,
                        hypothesisProblem: hypothesis.problem,
                        action,
                        reasoning,
                        improvement: result.improvement,
                        confidence: result.confidence,
                        channel: hypothesis.channel,
                        funnelStage: hypothesis.diagnosis?.funnelStage,
                    });
                }
            }
        }

        return recommendations;
    }

    /**
     * Get decision history
     */
    async getDecisionHistory(userId: string) {
        return this.prisma.learning.findMany({
            where: {
                hypothesis: {
                    userId,
                },
            },
            include: {
                experiment: {
                    include: {
                        hypothesis: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
            take: 20,
        });
    }

    /**
     * Mark hypothesis as scaled
     */
    async markAsScaled(hypothesisId: string) {
        return this.prisma.hypothesis.update({
            where: { id: hypothesisId },
            data: { status: 'VALIDATED' },
        });
    }
}
