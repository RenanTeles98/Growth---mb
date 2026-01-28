import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationService {
    constructor(private prisma: PrismaService) { }

    async createNotification(data: {
        userId: string;
        type: string;
        title: string;
        message: string;
        link?: string;
    }) {
        return this.prisma.notification.create({ data });
    }

    async getUserNotifications(userId: string, unreadOnly = false) {
        return this.prisma.notification.findMany({
            where: {
                userId,
                ...(unreadOnly ? { read: false } : {}),
            },
            orderBy: { createdAt: 'desc' },
            take: 50,
        });
    }

    async markAsRead(id: string, userId: string) {
        return this.prisma.notification.updateMany({
            where: { id, userId },
            data: { read: true },
        });
    }

    async markAllAsRead(userId: string) {
        return this.prisma.notification.updateMany({
            where: { userId, read: false },
            data: { read: true },
        });
    }

    // Notification triggers
    async notifyExperimentComplete(userId: string, experimentId: string, experimentName: string) {
        await this.createNotification({
            userId,
            type: 'EXPERIMENT_COMPLETE',
            title: 'Experimento Concluído',
            message: `O experimento "${experimentName}" atingiu critérios de conclusão`,
            link: `/lab/experiments/${experimentId}`,
        });
    }

    async notifyDecisionPending(userId: string, hypothesisId: string, hypothesisName: string) {
        await this.createNotification({
            userId,
            type: 'DECISION_PENDING',
            title: 'Decisão Pendente',
            message: `A hipótese "${hypothesisName}" precisa de uma decisão`,
            link: `/decisions`,
        });
    }

    async notifyIntegrationError(userId: string, platform: string) {
        await this.createNotification({
            userId,
            type: 'INTEGRATION_ERROR',
            title: 'Erro de Integração',
            message: `Falha ao sincronizar dados do ${platform}`,
            link: `/integrations`,
        });
    }
}
