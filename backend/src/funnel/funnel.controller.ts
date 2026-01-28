import { Controller, Get, Post, Body, Query, UseGuards, Request } from '@nestjs/common';
import { FunnelService } from './funnel.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('funnel')
@UseGuards(JwtAuthGuard)
export class FunnelController {
    constructor(private funnelService: FunnelService) { }

    @Get('metrics')
    async getFunnelMetrics(
        @Request() req,
        @Query('channel') channel?: string,
        @Query('startDate') startDate?: string,
        @Query('endDate') endDate?: string
    ) {
        return this.funnelService.getFunnelMetrics(req.user.userId, {
            channel,
            startDate: startDate ? new Date(startDate) : undefined,
            endDate: endDate ? new Date(endDate) : undefined,
        });
    }

    @Get('conversion-rates')
    async getConversionRates(
        @Request() req,
        @Query('channel') channel?: string,
        @Query('startDate') startDate?: string,
        @Query('endDate') endDate?: string
    ) {
        return this.funnelService.getFunnelConversionRates(req.user.userId, {
            channel,
            startDate: startDate ? new Date(startDate) : undefined,
            endDate: endDate ? new Date(endDate) : undefined,
        });
    }

    @Get('by-channel')
    async getMetricsByChannel(
        @Request() req,
        @Query('startDate') startDate?: string,
        @Query('endDate') endDate?: string
    ) {
        return this.funnelService.getMetricsByChannel(req.user.userId, {
            startDate: startDate ? new Date(startDate) : undefined,
            endDate: endDate ? new Date(endDate) : undefined,
        });
    }

    @Get('comparison')
    async getTemporalComparison(
        @Request() req,
        @Query('days') days?: string
    ) {
        return this.funnelService.getTemporalComparison(
            req.user.userId,
            days ? parseInt(days) : 30
        );
    }

    @Get('north-star')
    async getNorthStarMetric(@Request() req) {
        return this.funnelService.getNorthStarMetric(req.user.userId);
    }

    @Post('north-star')
    @UseGuards(JwtAuthGuard)
    async updateNorthStarMetric(@Request() req, @Body() data: {
        metricName: string;
        currentValue: number;
        targetValue: number;
        period: string;
    }) {
        return this.funnelService.updateNorthStarMetric(req.user.userId, data);
    }
}
