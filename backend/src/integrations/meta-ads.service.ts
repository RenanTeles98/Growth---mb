import { Injectable, BadRequestException } from '@nestjs/common';
import { DataIntegrationService } from './data-integration.service';
import axios from 'axios';

@Injectable()
export class MetaAdsService {
    constructor(private dataIntegrationService: DataIntegrationService) { }

    /**
     * Exchange code for access token (OAuth callback)
     */
    async exchangeCodeForToken(code: string, redirectUri: string) {
        try {
            const response = await axios.get('https://graph.facebook.com/v18.0/oauth/access_token', {
                params: {
                    client_id: process.env.META_APP_ID,
                    client_secret: process.env.META_APP_SECRET,
                    redirect_uri: redirectUri,
                    code,
                },
            });

            return {
                accessToken: response.data.access_token,
                expiresIn: response.data.expires_in,
            };
        } catch (error: any) {
            throw new BadRequestException('Failed to exchange code for token: ' + error.message);
        }
    }

    /**
     * Fetch Meta Ads metrics
     */
    async fetchMetrics(dataSourceId: string) {
        const dataSource = await this.dataIntegrationService.getDataSource(dataSourceId);

        if (!dataSource) {
            throw new BadRequestException('Data source not found');
        }

        try {
            // Fetch Meta Ads Insights
            const metrics = await this.fetchMetaAdsInsights(dataSource.accessToken);

            // Store metrics in FunnelMetric table
            for (const metric of metrics) {
                await this.dataIntegrationService.storeFunnelMetric(dataSource.userId, {
                    stage: this.mapToFunnelStage(metric.name),
                    metricName: metric.name,
                    value: metric.value,
                    channel: 'META_ADS',
                    sourceId: metric.campaignId || undefined,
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
     * Fetch Meta Ads Insights (placeholder)
     */
    private async fetchMetaAdsInsights(accessToken: string) {
        // Placeholder implementation
        // Real implementation would call:
        // GET https://graph.facebook.com/v18.0/act_{ad_account_id}/insights?fields=impressions,clicks,spend,conversions,ctr,cpc,cpa

        return [
            { name: 'impressions', value: 0, campaignId: null },
            { name: 'clicks', value: 0, campaignId: null },
            { name: 'spend', value: 0, campaignId: null },
            { name: 'conversions', value: 0, campaignId: null },
            { name: 'ctr', value: 0, campaignId: null },
            { name: 'cpc', value: 0, campaignId: null },
        ];
    }

    /**
     * Map Meta Ads metrics to funnel stages
     */
    private mapToFunnelStage(metricName: string): string {
        const mapping: Record<string, string> = {
            impressions: 'ACQUISITION',
            clicks: 'ACQUISITION',
            conversions: 'CONVERSION',
            purchases: 'CONVERSION',
            leads: 'CONVERSION',
        };
        return mapping[metricName] || 'ACQUISITION';
    }

    /**
     * Get OAuth URL for Meta
     */
    getOAuthUrl(redirectUri: string): string {
        const appId = process.env.META_APP_ID;
        const scope = 'ads_read,ads_management';

        return `https://www.facebook.com/v18.0/dialog/oauth?client_id=${appId}&redirect_uri=${redirectUri}&scope=${scope}&response_type=code`;
    }
}
