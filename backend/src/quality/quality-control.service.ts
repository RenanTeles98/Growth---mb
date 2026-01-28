import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface QualityAlert {
    type: 'VOLUME' | 'TIME' | 'STATISTICAL' | 'SEASONAL';
    severity: 'ERROR' | 'WARNING' | 'INFO';
    message: string;
    experimentId?: string;
}

@Injectable()
export class QualityControlService {
    constructor(private prisma: PrismaService) { }

    // Minimum requirements
    private readonly MIN_SAMPLE_SIZE = 1000;
    private readonly MIN_TEST_DURATION_DAYS = 7;
    private readonly MIN_CONFIDENCE = 95;
    private readonly MIN_CONVERSIONS_PER_VARIANT = 50;

    /**
     * Check all quality gates for an experiment
     */
    async checkQualityGates(experimentId: string): Promise<{
        passed: boolean;
        alerts: QualityAlert[];
    }> {
        const experiment = await this.prisma.experiment.findUnique({
            where: { id: experimentId },
            include: {
                variants: true,
                results: true,
            },
        });

        if (!experiment) {
            return {
                passed: false,
                alerts: [{
                    type: 'STATISTICAL',
                    severity: 'ERROR',
                    message: 'Experimento não encontrado',
                }],
            };
        }

        const alerts: QualityAlert[] = [];

        // Volume checks
        const volumeAlerts = this.checkVolume(experiment);
        alerts.push(...volumeAlerts);

        // Time checks
        const timeAlerts = this.checkDuration(experiment);
        alerts.push(...timeAlerts);

        // Statistical checks
        const statAlerts = this.checkStatisticalSignificance(experiment);
        alerts.push(...statAlerts);

        // Seasonal checks
        const seasonalAlerts = this.checkSeasonalBias(experiment);
        alerts.push(...seasonalAlerts);

        // Experiment passes if no ERROR alerts
        const passed = !alerts.some(a => a.severity === 'ERROR');

        return { passed, alerts };
    }

    /**
     * Check volume requirements
     */
    private checkVolume(experiment: any): QualityAlert[] {
        const alerts: QualityAlert[] = [];

        const totalImpressions = experiment.variants.reduce(
            (sum: number, v: any) => sum + v.impressions,
            0
        );

        if (totalImpressions < this.MIN_SAMPLE_SIZE) {
            alerts.push({
                type: 'VOLUME',
                severity: 'ERROR',
                message: `Volume insuficiente: ${totalImpressions} impressões (mínimo: ${this.MIN_SAMPLE_SIZE})`,
                experimentId: experiment.id,
            });
        } else if (totalImpressions < this.MIN_SAMPLE_SIZE * 2) {
            alerts.push({
                type: 'VOLUME',
                severity: 'WARNING',
                message: `Volume baixo: ${totalImpressions} impressões. Recomendado: ${this.MIN_SAMPLE_SIZE * 2}+`,
                experimentId: experiment.id,
            });
        }

        // Check conversions per variant
        for (const variant of experiment.variants) {
            if (variant.conversions < this.MIN_CONVERSIONS_PER_VARIANT) {
                alerts.push({
                    type: 'VOLUME',
                    severity: 'WARNING',
                    message: `Variante "${variant.name}": apenas ${variant.conversions} conversões (mínimo recomendado: ${this.MIN_CONVERSIONS_PER_VARIANT})`,
                    experimentId: experiment.id,
                });
            }
        }

        return alerts;
    }

    /**
     * Check test duration
     */
    private checkDuration(experiment: any): QualityAlert[] {
        const alerts: QualityAlert[] = [];

        if (!experiment.startDate) {
            alerts.push({
                type: 'TIME',
                severity: 'INFO',
                message: 'Experimento ainda não iniciado',
                experimentId: experiment.id,
            });
            return alerts;
        }

        const now = new Date();
        const startDate = new Date(experiment.startDate);
        const durationDays = Math.floor(
            (now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (durationDays < this.MIN_TEST_DURATION_DAYS) {
            alerts.push({
                type: 'TIME',
                severity: 'ERROR',
                message: `Duração insuficiente: ${durationDays} dias (mínimo: ${this.MIN_TEST_DURATION_DAYS} dias)`,
                experimentId: experiment.id,
            });
        }

        // Check if test is running too long (potential drift)
        if (durationDays > 30) {
            alerts.push({
                type: 'TIME',
                severity: 'WARNING',
                message: `Teste rodando há ${durationDays} dias. Considere concluir para evitar drift de contexto.`,
                experimentId: experiment.id,
            });
        }

        return alerts;
    }

    /**
     * Check statistical significance
     */
    private checkStatisticalSignificance(experiment: any): QualityAlert[] {
        const alerts: QualityAlert[] = [];

        if (!experiment.results || experiment.results.length === 0) {
            alerts.push({
                type: 'STATISTICAL',
                severity: 'INFO',
                message: 'Análise estatística ainda não realizada',
                experimentId: experiment.id,
            });
            return alerts;
        }

        const result = experiment.results[0];

        if (result.confidence < this.MIN_CONFIDENCE) {
            alerts.push({
                type: 'STATISTICAL',
                severity: 'ERROR',
                message: `Confiança estatística insuficiente: ${result.confidence.toFixed(1)}% (mínimo: ${this.MIN_CONFIDENCE}%)`,
                experimentId: experiment.id,
            });
        }

        // Check for very small improvements (might be noise)
        if (Math.abs(result.improvement) < 1 && result.confidence < 99) {
            alerts.push({
                type: 'STATISTICAL',
                severity: 'WARNING',
                message: `Melhoria muito pequena (${result.improvement.toFixed(2)}%). Pode ser ruído estatístico.`,
                experimentId: experiment.id,
            });
        }

        return alerts;
    }

    /**
     * Check for seasonal bias
     */
    private checkSeasonalBias(experiment: any): QualityAlert[] {
        const alerts: QualityAlert[] = [];

        if (!experiment.startDate) {
            return alerts;
        }

        const startDate = new Date(experiment.startDate);
        const month = startDate.getMonth();
        const dayOfWeek = startDate.getDay();

        // Check if started on weekend
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            alerts.push({
                type: 'SEASONAL',
                severity: 'WARNING',
                message: 'Teste iniciado no fim de semana. Comportamento pode não ser representativo.',
                experimentId: experiment.id,
            });
        }

        // Check for holiday months (example: December)
        if (month === 11) {
            alerts.push({
                type: 'SEASONAL',
                severity: 'WARNING',
                message: 'Teste rodando em dezembro. Atenção a sazonalidade de fim de ano.',
                experimentId: experiment.id,
            });
        }

        // Check for Black Friday period (November)
        if (month === 10) {
            alerts.push({
                type: 'SEASONAL',
                severity: 'WARNING',
                message: 'Teste rodando em novembro. Atenção a Black Friday e sazonalidade.',
                experimentId: experiment.id,
            });
        }

        return alerts;
    }

    /**
     * Validate if experiment can be concluded
     */
    async canConcludeExperiment(experimentId: string): Promise<{
        canConclude: boolean;
        reasons: string[];
    }> {
        const { passed, alerts } = await this.checkQualityGates(experimentId);

        const errors = alerts.filter(a => a.severity === 'ERROR');
        const reasons = errors.map(e => e.message);

        return {
            canConclude: passed,
            reasons,
        };
    }

    /**
     * Get all active alerts for user's experiments
     */
    async getActiveAlerts(userId: string): Promise<QualityAlert[]> {
        const experiments = await this.prisma.experiment.findMany({
            where: {
                hypothesis: {
                    userId,
                },
                status: 'RUNNING',
            },
            include: {
                variants: true,
                results: true,
            },
        });

        const allAlerts: QualityAlert[] = [];

        for (const experiment of experiments) {
            const { alerts } = await this.checkQualityGates(experiment.id);
            allAlerts.push(...alerts);
        }

        return allAlerts;
    }
}
