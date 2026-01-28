import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DataIntegrationService {
    constructor(private prisma: PrismaService) { }

    /**
     * Create or update data source connection
     */
    async connectDataSource(userId: string, data: {
        platform: string;
        accessToken: string;
        refreshToken?: string;
        expiresAt?: Date;
    }) {
        // Check if connection already exists
        const existing = await this.prisma.dataSource.findFirst({
            where: {
                userId,
                platform: data.platform,
            },
        });

        if (existing) {
            // Update existing connection
            return this.prisma.dataSource.update({
                where: { id: existing.id },
                data: {
                    accessToken: data.accessToken,
                    refreshToken: data.refreshToken,
                    expiresAt: data.expiresAt,
                    status: 'ACTIVE',
                    lastSync: null, // Reset last sync
                },
            });
        }

        // Create new connection
        return this.prisma.dataSource.create({
            data: {
                userId,
                platform: data.platform,
                accessToken: data.accessToken,
                refreshToken: data.refreshToken,
                expiresAt: data.expiresAt,
                status: 'ACTIVE',
            },
        });
    }

    /**
     * Get all data sources for a user
     */
    async getDataSources(userId: string) {
        return this.prisma.dataSource.findMany({
            where: { userId },
            select: {
                id: true,
                platform: true,
                status: true,
                lastSync: true,
                expiresAt: true,
                createdAt: true,
            },
        });
    }

    /**
     * Get specific data source
     */
    async getDataSource(id: string) {
        return this.prisma.dataSource.findUnique({
            where: { id },
        });
    }

    /**
     * Disconnect data source
     */
    async disconnectDataSource(id: string) {
        return this.prisma.dataSource.update({
            where: { id },
            data: { status: 'DISCONNECTED' },
        });
    }

    /**
     * Log sync attempt
     */
    async logSync(dataSourceId: string, recordsCount: number, status: 'SUCCESS' | 'ERROR', errorMessage?: string) {
        await this.prisma.syncLog.create({
            data: {
                dataSourceId,
                recordsCount,
                status,
                errorMessage,
            },
        });

        // Update last sync time on data source
        if (status === 'SUCCESS') {
            await this.prisma.dataSource.update({
                where: { id: dataSourceId },
                data: { lastSync: new Date() },
            });
        }
    }

    /**
     * Get sync logs for a data source
     */
    async getSyncLogs(dataSourceId: string, limit: number = 10) {
        return this.prisma.syncLog.findMany({
            where: { dataSourceId },
            orderBy: { syncedAt: 'desc' },
            take: limit,
        });
    }

    /**
     * Store funnel metric
     */
    async storeFunnelMetric(userId: string, data: {
        stage: string;
        metricName: string;
        value: number;
        channel: string;
        sourceId?: string;
    }) {
        return this.prisma.funnelMetric.create({
            data: {
                userId,
                ...data,
            },
        });
    }

    /**
     * Get funnel metrics
     */
    async getFunnelMetrics(userId: string, filters?: {
        stage?: string;
        channel?: string;
        startDate?: Date;
        endDate?: Date;
    }) {
        return this.prisma.funnelMetric.findMany({
            where: {
                userId,
                ...(filters?.stage && { stage: filters.stage }),
                ...(filters?.channel && { channel: filters.channel }),
                ...(filters?.startDate && filters?.endDate && {
                    recordedAt: {
                        gte: filters.startDate,
                        lte: filters.endDate,
                    },
                }),
            },
            orderBy: { recordedAt: 'desc' },
        });
    }

    /**
     * Get all active data sources (for sync jobs)
     */
    async getAllActiveDataSources() {
        return this.prisma.dataSource.findMany({
            where: { status: 'ACTIVE' },
        });
    }

    /**
     * Get data sources by user
     */
    async getDataSourcesByUser(userId: string) {
        return this.prisma.dataSource.findMany({
            where: { userId, status: 'ACTIVE' },
        });
    }

    /**
     * Update data source status
     */
    async updateDataSourceStatus(id: string, status: string) {
        return this.prisma.dataSource.update({
            where: { id },
            data: { status },
        });
    }
}
