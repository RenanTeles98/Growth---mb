import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FunnelService {
    constructor(private prisma: PrismaService) { }

    /**
     * Get funnel metrics aggregated by stage
     */
    async getFunnelMetrics(userId: string, filters?: {
        channel?: string;
        startDate?: Date;
        endDate?: Date;
    }) {
        const metrics = await this.prisma.funnelMetric.findMany({
            where: {
                userId,
                ...(filters?.channel && { channel: filters.channel }),
                ...(filters?.startDate && filters?.endDate && {
                    recordedAt: {
                        gte: filters.startDate,
                        lte: filters.endDate,
                    },
                }),
            },
            orderBy: {
                recordedAt: 'desc',
            },
        });

        // Aggregate by stage
        const aggregated = metrics.reduce((acc: any, metric) => {
            if (!acc[metric.stage]) {
                acc[metric.stage] = {
                    stage: metric.stage,
                    total: 0,
                    count: 0,
                    metrics: {},
                };
            }
            acc[metric.stage].total += metric.value;
            acc[metric.stage].count += 1;

            if (!acc[metric.stage].metrics[metric.metricName]) {
                acc[metric.stage].metrics[metric.metricName] = 0;
            }
            acc[metric.stage].metrics[metric.metricName] += metric.value;

            return acc;
        }, {});

        return Object.values(aggregated);
    }

    /**
     * Get funnel conversion rates
     */
    async getFunnelConversionRates(userId: string, filters?: {
        channel?: string;
        startDate?: Date;
        endDate?: Date;
    }) {
        const metrics = await this.getFunnelMetrics(userId, filters);

        // Calculate conversion rates between stages
        const stages = ['ACQUISITION', 'ACTIVATION', 'CONVERSION', 'RETENTION', 'REVENUE'];
        const conversionRates: any[] = [];

        for (let i = 0; i < stages.length - 1; i++) {
            const currentStage: any = metrics.find((m: any) => m.stage === stages[i]);
            const nextStage: any = metrics.find((m: any) => m.stage === stages[i + 1]);

            if (currentStage && nextStage && currentStage.total && nextStage.total) {
                const rate = (nextStage.total / currentStage.total) * 100;
                conversionRates.push({
                    from: stages[i],
                    to: stages[i + 1],
                    rate: rate,
                    fromValue: currentStage.total,
                    toValue: nextStage.total,
                });
            }
        }

        return conversionRates;
    }

    /**
     * Get metrics by channel
     */
    async getMetricsByChannel(userId: string, filters?: {
        startDate?: Date;
        endDate?: Date;
    }) {
        const metrics = await this.prisma.funnelMetric.findMany({
            where: {
                userId,
                ...(filters?.startDate && filters?.endDate && {
                    recordedAt: {
                        gte: filters.startDate,
                        lte: filters.endDate,
                    },
                }),
            },
        });

        // Group by channel
        const byChannel = metrics.reduce((acc: any, metric) => {
            if (!acc[metric.channel]) {
                acc[metric.channel] = {
                    channel: metric.channel,
                    total: 0,
                    stages: {},
                };
            }
            acc[metric.channel].total += metric.value;

            if (!acc[metric.channel].stages[metric.stage]) {
                acc[metric.channel].stages[metric.stage] = 0;
            }
            acc[metric.channel].stages[metric.stage] += metric.value;

            return acc;
        }, {});

        return Object.values(byChannel);
    }

    /**
     * Get temporal comparison (current vs previous period)
     */
    async getTemporalComparison(userId: string, days: number = 30) {
        const now = new Date();
        const currentPeriodStart = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
        const previousPeriodStart = new Date(currentPeriodStart.getTime() - days * 24 * 60 * 60 * 1000);

        const currentMetrics = await this.getFunnelMetrics(userId, {
            startDate: currentPeriodStart,
            endDate: now,
        });

        const previousMetrics = await this.getFunnelMetrics(userId, {
            startDate: previousPeriodStart,
            endDate: currentPeriodStart,
        });

        // Compare stages
        const comparison = currentMetrics.map((current: any) => {
            const previous: any = previousMetrics.find((p: any) => p.stage === current.stage);
            const change = previous && previous.total
                ? ((current.total - previous.total) / previous.total) * 100
                : 0;

            return {
                stage: current.stage,
                current: current.total,
                previous: previous?.total || 0,
                change,
            };
        });

        return comparison;
    }

    /**
     * Get North Star Metric
     */
    async getNorthStarMetric(userId: string) {
        return this.prisma.northStarMetric.findFirst({
            where: { userId },
            orderBy: { updatedAt: 'desc' },
        });
    }

    /**
     * Update North Star Metric
     */
    async updateNorthStarMetric(userId: string, data: {
        metricName: string;
        currentValue: number;
        targetValue: number;
        period: string;
    }) {
        return this.prisma.northStarMetric.create({
            data: {
                userId,
                ...data,
            },
        });
    }
}
