import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Hypothesis, Experiment, ExperimentVariant } from '@prisma/client';

@Injectable()
export class LabService {
    constructor(private prisma: PrismaService) { }

    async createHypothesis(data: {
        userId: string;
        diagnosisId?: string;
        problem: string;
        assumption: string;
        proposedAction: string;
        expectedResult: string;
        primaryMetric: string;
        channel?: string;
        expectedImpact?: number;
    }): Promise<Hypothesis> {
        return this.prisma.hypothesis.create({ data });
    }

    async findAllHypotheses(): Promise<Hypothesis[]> {
        return this.prisma.hypothesis.findMany({
            include: {
                experiments: true,
                diagnosis: {
                    select: {
                        id: true,
                        bottleneck: true,
                        funnelStage: true,
                        limitingMetric: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    async findOneHypothesis(id: string) {
        return this.prisma.hypothesis.findUnique({
            where: { id },
            include: {
                experiments: {
                    include: {
                        variants: true,
                    },
                },
                diagnosis: true,
            },
        });
    }

    async createExperiment(data: {
        hypothesisId: string;
        name: string;
        type: string;
        testedVariable?: string;
        completionCriteria?: string;
    }): Promise<Experiment> {
        return this.prisma.experiment.create({ data });
    }

    async findAllExperiments() {
        return this.prisma.experiment.findMany({
            include: {
                hypothesis: true,
                variants: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    async findOneExperiment(id: string) {
        return this.prisma.experiment.findUnique({
            where: { id },
            include: {
                hypothesis: {
                    include: {
                        diagnosis: true,
                    },
                },
                variants: {
                    include: {
                        creative: true,
                    },
                },
                results: true,
                learning: true,
            },
        });
    }

    async updateExperiment(id: string, data: any) {
        return this.prisma.experiment.update({
            where: { id },
            data,
        });
    }

    async createVariant(data: {
        experimentId: string;
        name: string;
        isWinner?: boolean;
        description?: string;
        copy?: string;
        targetAudience?: string;
        imageUrl?: string;
        videoUrl?: string;
        creativeType?: string;
        variables?: any; // For MVT
    }): Promise<ExperimentVariant> {
        return this.prisma.experimentVariant.create({ data });
    }

    async updateVariantMetrics(variantId: string, metrics: {
        impressions?: number;
        clicks?: number;
        conversions?: number;
    }) {
        return this.prisma.experimentVariant.update({
            where: { id: variantId },
            data: metrics,
        });
    }

    /**
     * Frequentist analysis (z-test)
     */
    async calculateStatisticalSignificance(controlId: string, variantId: string) {
        const control = await this.prisma.experimentVariant.findUnique({
            where: { id: controlId },
        });

        const variant = await this.prisma.experimentVariant.findUnique({
            where: { id: variantId },
        });

        if (!control || !variant) {
            throw new Error('Variant not found');
        }

        // Calculate conversion rates
        const controlRate = control.impressions > 0 ? control.conversions / control.impressions : 0;
        const variantRate = variant.impressions > 0 ? variant.conversions / variant.impressions : 0;

        // Calculate improvement
        const improvement = controlRate > 0 ? ((variantRate - controlRate) / controlRate) * 100 : 0;

        // Simple z-test for proportions
        const pooledRate = (control.conversions + variant.conversions) / (control.impressions + variant.impressions);
        const se = Math.sqrt(pooledRate * (1 - pooledRate) * (1 / control.impressions + 1 / variant.impressions));
        const zScore = se > 0 ? (variantRate - controlRate) / se : 0;

        // Calculate p-value (approximation)
        const pValue = 2 * (1 - this.normalCDF(Math.abs(zScore)));

        // Confidence level (1 - p-value)
        const confidence = (1 - pValue) * 100;

        return {
            method: 'FREQUENTIST',
            controlRate: controlRate * 100,
            variantRate: variantRate * 100,
            improvement,
            confidence,
            isSignificant: pValue < 0.05, // 95% confidence
            sampleSize: control.impressions + variant.impressions,
            pValue,
            zScore,
        };
    }

    /**
     * Bayesian analysis
     */
    async calculateBayesianAnalysis(controlId: string, variantId: string) {
        const control = await this.prisma.experimentVariant.findUnique({
            where: { id: controlId },
        });

        const variant = await this.prisma.experimentVariant.findUnique({
            where: { id: variantId },
        });

        if (!control || !variant) {
            throw new Error('Variant not found');
        }

        // Beta distribution parameters (using uniform prior)
        const controlAlpha = control.conversions + 1;
        const controlBeta = control.impressions - control.conversions + 1;
        const variantAlpha = variant.conversions + 1;
        const variantBeta = variant.impressions - variant.conversions + 1;

        // Expected values (mean of beta distribution)
        const controlExpected = controlAlpha / (controlAlpha + controlBeta);
        const variantExpected = variantAlpha / (variantAlpha + variantBeta);

        // Probability that variant is better (Monte Carlo approximation)
        const probabilityToBeatControl = this.calculateProbabilityToBeat(
            controlAlpha, controlBeta,
            variantAlpha, variantBeta
        );

        // Expected loss (simplified)
        const expectedLoss = Math.max(0, controlExpected - variantExpected);

        return {
            method: 'BAYESIAN',
            controlExpected: controlExpected * 100,
            variantExpected: variantExpected * 100,
            probabilityToBeatControl: probabilityToBeatControl * 100,
            expectedLoss: expectedLoss * 100,
            recommendation: probabilityToBeatControl > 0.95 ? 'SCALE' :
                probabilityToBeatControl > 0.80 ? 'CONTINUE' : 'STOP',
        };
    }

    /**
     * Calculate probability that variant beats control (simplified Monte Carlo)
     */
    private calculateProbabilityToBeat(
        controlAlpha: number, controlBeta: number,
        variantAlpha: number, variantBeta: number
    ): number {
        // Simplified approximation using normal approximation to beta
        const controlMean = controlAlpha / (controlAlpha + controlBeta);
        const variantMean = variantAlpha / (variantAlpha + variantBeta);

        const controlVar = (controlAlpha * controlBeta) /
            (Math.pow(controlAlpha + controlBeta, 2) * (controlAlpha + controlBeta + 1));
        const variantVar = (variantAlpha * variantBeta) /
            (Math.pow(variantAlpha + variantBeta, 2) * (variantAlpha + variantBeta + 1));

        const diff = variantMean - controlMean;
        const se = Math.sqrt(controlVar + variantVar);

        if (se === 0) return 0.5;

        const z = diff / se;
        return this.normalCDF(z);
    }

    /**
     * Analyze MVT (Multivariate Test)
     */
    async analyzeMVT(experimentId: string) {
        const experiment = await this.findOneExperiment(experimentId);

        if (!experiment || experiment.variants.length < 2) {
            throw new Error('Not enough variants for MVT analysis');
        }

        // Group variants by variable combinations
        const results = experiment.variants.map((variant: any) => {
            const rate = variant.impressions > 0 ?
                (variant.conversions / variant.impressions) * 100 : 0;

            return {
                id: variant.id,
                name: variant.name,
                variables: variant.variables,
                conversionRate: rate,
                impressions: variant.impressions,
                conversions: variant.conversions,
            };
        });

        // Find best performing variant
        const best = results.reduce((prev, current) =>
            current.conversionRate > prev.conversionRate ? current : prev
        );

        return {
            variants: results,
            bestVariant: best,
            totalVariants: results.length,
        };
    }

    // Normal CDF approximation
    private normalCDF(x: number): number {
        const t = 1 / (1 + 0.2316419 * Math.abs(x));
        const d = 0.3989423 * Math.exp(-x * x / 2);
        const prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
        return x > 0 ? 1 - prob : prob;
    }
}
