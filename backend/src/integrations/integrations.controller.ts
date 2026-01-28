import { Controller, Get, Post, Query, Body, UseGuards, Request } from '@nestjs/common';
import { DataIntegrationService } from './data-integration.service';
import { InstagramService } from './instagram.service';
import { MetaAdsService } from './meta-ads.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('integrations')
@UseGuards(JwtAuthGuard)
export class IntegrationsController {
    constructor(
        private dataIntegrationService: DataIntegrationService,
        private instagramService: InstagramService,
        private metaAdsService: MetaAdsService,
    ) { }

    // ===== Data Sources Management =====

    @Get('sources')
    async getDataSources(@Request() req) {
        return this.dataIntegrationService.getDataSources(req.user.userId);
    }

    @Post('sources/:id/disconnect')
    async disconnectSource(@Request() req, @Body() body: { id: string }) {
        return this.dataIntegrationService.disconnectDataSource(body.id);
    }

    @Get('sources/:id/logs')
    async getSyncLogs(@Request() req, @Query('id') id: string) {
        return this.dataIntegrationService.getSyncLogs(id);
    }

    // ===== Instagram Integration =====

    @Get('instagram/oauth-url')
    getInstagramOAuthUrl(@Query('redirectUri') redirectUri: string) {
        return {
            url: this.instagramService.getOAuthUrl(redirectUri),
        };
    }

    @Post('instagram/connect')
    async connectInstagram(@Request() req, @Body() body: { code: string; redirectUri: string }) {
        const { accessToken, userId } = await this.instagramService.exchangeCodeForToken(
            body.code,
            body.redirectUri
        );

        return this.dataIntegrationService.connectDataSource(req.user.userId, {
            platform: 'INSTAGRAM',
            accessToken,
        });
    }

    @Post('instagram/sync')
    async syncInstagram(@Request() req, @Body() body: { dataSourceId: string }) {
        return this.instagramService.fetchMetrics(body.dataSourceId);
    }

    // ===== Meta Ads Integration =====

    @Get('meta-ads/oauth-url')
    getMetaAdsOAuthUrl(@Query('redirectUri') redirectUri: string) {
        return {
            url: this.metaAdsService.getOAuthUrl(redirectUri),
        };
    }

    @Post('meta-ads/connect')
    async connectMetaAds(@Request() req, @Body() body: { code: string; redirectUri: string }) {
        const { accessToken, expiresIn } = await this.metaAdsService.exchangeCodeForToken(
            body.code,
            body.redirectUri
        );

        const expiresAt = new Date();
        expiresAt.setSeconds(expiresAt.getSeconds() + expiresIn);

        return this.dataIntegrationService.connectDataSource(req.user.userId, {
            platform: 'META_ADS',
            accessToken,
            expiresAt,
        });
    }

    @Post('meta-ads/sync')
    async syncMetaAds(@Request() req, @Body() body: { dataSourceId: string }) {
        return this.metaAdsService.fetchMetrics(body.dataSourceId);
    }

    // ===== Funnel Metrics =====

    @Get('metrics/funnel')
    async getFunnelMetrics(
        @Request() req,
        @Query('stage') stage?: string,
        @Query('channel') channel?: string,
        @Query('startDate') startDate?: string,
        @Query('endDate') endDate?: string
    ) {
        return this.dataIntegrationService.getFunnelMetrics(req.user.userId, {
            stage,
            channel,
            startDate: startDate ? new Date(startDate) : undefined,
            endDate: endDate ? new Date(endDate) : undefined,
        });
    }
}
