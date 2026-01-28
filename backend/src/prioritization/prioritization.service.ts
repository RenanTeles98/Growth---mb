import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PrioritizationService {
    constructor(private prisma: PrismaService) { }

    /**
     * Calculate ICE Score
     * ICE = (Impact + Confidence + Ease) / 3
     * Each factor is scored 1-10
     */
    calculateICEScore(impact: number, confidence: number, ease: number): number {
        return (impact + confidence + ease) / 3;
    }

    /**
     * Calculate RICE Score
     * RICE = (Reach * Impact * Confidence) / Effort
     */
    calculateRICEScore(reach: number, impact: number, confidence: number, effort: number): number {
        if (effort === 0) return 0;
        return (reach * impact * confidence) / effort;
    }

    /**
     * Update hypothesis ICE score
     */
    async updateHypothesisScore(
        hypothesisId: string,
        impact: number,
        confidence: number,
        ease: number
    ) {
        const iceScore = this.calculateICEScore(impact, confidence, ease);

        return this.prisma.hypothesis.update({
            where: { id: hypothesisId },
            data: { iceScore },
        });
    }

    /**
     * Get prioritized hypotheses (sorted by ICE score)
     */
    async getPrioritizedHypotheses(userId: string) {
        return this.prisma.hypothesis.findMany({
            where: {
                userId,
                status: { in: ['DRAFT', 'PRIORITIZED'] },
            },
            include: {
                diagnosis: {
                    select: {
                        bottleneck: true,
                        funnelStage: true,
                    },
                },
            },
            orderBy: {
                iceScore: 'desc',
            },
        });
    }

    /**
     * Mark hypothesis as prioritized
     */
    async markAsPrioritized(hypothesisId: string) {
        return this.prisma.hypothesis.update({
            where: { id: hypothesisId },
            data: { status: 'PRIORITIZED' },
        });
    }

    /**
     * Get hypothesis ranking
     */
    async getRankedHypotheses(userId: string) {
        const hypotheses = await this.prisma.hypothesis.findMany({
            where: { userId },
            include: {
                diagnosis: {
                    select: {
                        id: true,
                        bottleneck: true,
                        funnelStage: true,
                    },
                },
                experiments: true,
            },
        });

        // Sort by custom priority first, then by ICE score
        return hypotheses.sort((a, b) => {
            // If both have custom priority, use it
            if (a.customPriority !== null && b.customPriority !== null) {
                return a.customPriority - b.customPriority;
            }
            // If only one has custom priority, it comes first
            if (a.customPriority !== null) return -1;
            if (b.customPriority !== null) return 1;
            // Otherwise, sort by ICE score (descending)
            return (b.iceScore || 0) - (a.iceScore || 0);
        });
    }

    /**
     * Update custom priority order from drag-and-drop
     */
    async updateCustomOrder(userId: string, hypothesisIds: string[]) {
        // Update each hypothesis with its new custom priority
        const updates = hypothesisIds.map((id, index) =>
            this.prisma.hypothesis.updateMany({
                where: {
                    id,
                    userId, // Ensure user owns this hypothesis
                },
                data: {
                    customPriority: index,
                },
            })
        );

        await Promise.all(updates);

        return { success: true, updated: hypothesisIds.length };
    }
}
