import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationService } from '../notifications/notification.service';

@Injectable()
export class AutomationService {
    constructor(
        private prisma: PrismaService,
        private notificationService: NotificationService,
    ) { }

    /**
     * Check and execute automation rules
     */
    async checkAutomations(experimentId: string) {
        const experiment = await this.prisma.experiment.findUnique({
            where: { id: experimentId },
            include: {
                variants: true,
                hypothesis: true,
            },
        });

        if (!experiment || !experiment.hypothesis) return;

        const rules = await this.prisma.automationRule.findMany({
            where: {
                userId: experiment.hypothesis.userId,
                enabled: true,
            },
        });

        for (const rule of rules) {
            const shouldTrigger = this.evaluateRule(rule, experiment);

            if (shouldTrigger) {
                await this.executeAction(rule, experiment);
            }
        }
    }

    /**
     * Evaluate if rule conditions are met
     */
    private evaluateRule(rule: any, experiment: any): boolean {
        const conditions = rule.conditions as any;

        // Example: Check if experiment reached significance
        if (rule.trigger === 'EXPERIMENT_SIGNIFICANT') {
            // Calculate significance (simplified)
            const control = experiment.variants[0];
            const variant = experiment.variants[1];

            if (!control || !variant) return false;

            const controlRate = control.impressions > 0
                ? (control.conversions / control.impressions) * 100
                : 0;
            const variantRate = variant.impressions > 0
                ? (variant.conversions / variant.impressions) * 100
                : 0;

            const improvement = ((variantRate - controlRate) / controlRate) * 100;

            // Check conditions
            if (conditions.improvement && improvement < parseFloat(conditions.improvement.replace('>', ''))) {
                return false;
            }

            if (conditions.minImpressions && variant.impressions < conditions.minImpressions) {
                return false;
            }

            return true;
        }

        // Example: Check if experiment is losing
        if (rule.trigger === 'EXPERIMENT_LOSING') {
            const control = experiment.variants[0];
            const variant = experiment.variants[1];

            if (!control || !variant) return false;

            const controlRate = control.impressions > 0
                ? (control.conversions / control.impressions) * 100
                : 0;
            const variantRate = variant.impressions > 0
                ? (variant.conversions / variant.impressions) * 100
                : 0;

            return variantRate < controlRate;
        }

        return false;
    }

    /**
     * Execute automation action
     */
    private async executeAction(rule: any, experiment: any) {
        switch (rule.action) {
            case 'SCALE':
                await this.notificationService.createNotification({
                    userId: rule.userId,
                    type: 'AUTOMATION_SCALE',
                    title: 'Automação: Escalar Experimento',
                    message: `O experimento "${experiment.name}" atingiu critérios para escalar`,
                    link: `/lab/experiments/${experiment.id}`,
                });
                break;

            case 'PAUSE':
                await this.prisma.experiment.update({
                    where: { id: experiment.id },
                    data: { status: 'STOPPED' },
                });

                await this.notificationService.createNotification({
                    userId: rule.userId,
                    type: 'AUTOMATION_PAUSE',
                    title: 'Automação: Experimento Pausado',
                    message: `O experimento "${experiment.name}" foi pausado automaticamente`,
                    link: `/lab/experiments/${experiment.id}`,
                });
                break;

            case 'NOTIFY':
                await this.notificationService.createNotification({
                    userId: rule.userId,
                    type: 'AUTOMATION_ALERT',
                    title: `Alerta: ${rule.name}`,
                    message: `Condições atendidas para o experimento "${experiment.name}"`,
                    link: `/lab/experiments/${experiment.id}`,
                });
                break;
        }
    }

    /**
     * Create automation rule
     */
    async createRule(userId: string, data: {
        name: string;
        trigger: string;
        action: string;
        conditions: any;
    }) {
        return this.prisma.automationRule.create({
            data: {
                userId,
                ...data,
            },
        });
    }

    /**
     * Get user's automation rules
     */
    async getUserRules(userId: string) {
        return this.prisma.automationRule.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    /**
     * Toggle rule enabled/disabled
     */
    async toggleRule(id: string, userId: string) {
        const rule = await this.prisma.automationRule.findFirst({
            where: { id, userId },
        });

        if (!rule) throw new Error('Rule not found');

        return this.prisma.automationRule.update({
            where: { id },
            data: { enabled: !rule.enabled },
        });
    }
}
