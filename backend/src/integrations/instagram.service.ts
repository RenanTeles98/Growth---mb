import { Injectable, BadRequestException } from '@nestjs/common';
import { DataIntegrationService } from './data-integration.service';
import axios from 'axios';

@Injectable()
export class InstagramService {
    constructor(private dataIntegrationService: DataIntegrationService) { }

    /**
     * Exchange code for access token (OAuth callback)
     */
    async exchangeCodeForToken(code: string, redirectUri: string) {
        try {
            // This would use Instagram Graph API
            // For now, this is a placeholder structure
            const response = await axios.post('https://api.instagram.com/oauth/access_token', {
                client_id: process.env.INSTAGRAM_APP_ID,
                client_secret: process.env.INSTAGRAM_APP_SECRET,
                grant_type: 'authorization_code',
                redirect_uri: redirectUri,
                code,
            });

            return {
                accessToken: response.data.access_token,
                userId: response.data.user_id,
            };
        } catch (error: any) {
            throw new BadRequestException('Failed to exchange code for token: ' + error.message);
        }
    }

    /**
     * Fetch Instagram metrics
     */
    async fetchMetrics(dataSourceId: string) {
        const dataSource = await this.dataIntegrationService.getDataSource(dataSourceId);

        if (!dataSource) {
            throw new BadRequestException('Data source not found');
        }

        try {
            // Fetch Instagram Insights
            // This is a placeholder - actual implementation would call Instagram Graph API
            const metrics = await this.fetchInstagramInsights(dataSource.accessToken);

            // Store metrics in FunnelMetric table
            for (const metric of metrics) {
                await this.dataIntegrationService.storeFunnelMetric(dataSource.userId, {
                    stage: this.mapToFunnelStage(metric.name),
                    metricName: metric.name,
                    value: metric.value,
                    channel: 'INSTAGRAM',
                    sourceId: metric.postId || undefined,
                });
            }

            // Log successful sync
            await this.dataIntegrationService.logSync(dataSourceId, metrics.length, 'SUCCESS');

            return { synced: metrics.length };
        } catch (error: any) {
            // Log failed sync
            await this.dataIntegrationService.logSync(dataSourceId, 0, 'ERROR', error.message);
            throw error;
        }
    }

    /**
     * Fetch Instagram Insights (placeholder)
     */
    private async fetchInstagramInsights(accessToken: string) {
        // Placeholder implementation
        // Real implementation would call:
        // GET https://graph.instagram.com/me/media?fields=id,caption,media_type,timestamp,insights.metric(reach,impressions,engagement)

        return [
            { name: 'reach', value: 0, postId: null },
            { name: 'impressions', value: 0, postId: null },
            { name: 'engagement', value: 0, postId: null },
        ];
    }

    /**
     * Map Instagram metrics to funnel stages
     */
    private mapToFunnelStage(metricName: string): string {
        const mapping: Record<string, string> = {
            reach: 'ACQUISITION',
            impressions: 'ACQUISITION',
            engagement: 'CONVERSION',
            saves: 'RETENTION',
            profile_visits: 'CONVERSION',
        };
        return mapping[metricName] || 'ACQUISITION';
    }

    /**
     * Get OAuth URL for Instagram
     */
    getOAuthUrl(redirectUri: string): string {
        const appId = process.env.INSTAGRAM_APP_ID;
        const scope = 'instagram_basic,instagram_manage_insights';

        return `https://api.instagram.com/oauth/authorize?client_id=${appId}&redirect_uri=${redirectUri}&scope=${scope}&response_type=code`;
    }
}
