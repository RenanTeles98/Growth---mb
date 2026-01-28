import { Controller, Get, Post, Put, Body, Param, UseGuards, Request } from '@nestjs/common';
import { PrioritizationService } from './prioritization.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('prioritization')
@UseGuards(JwtAuthGuard)
export class PrioritizationController {
    constructor(private prioritizationService: PrioritizationService) { }

    @Get('ranked')
    async getRankedHypotheses(@Request() req) {
        return this.prioritizationService.getRankedHypotheses(req.user.userId);
    }

    @Post('reorder')
    async updateCustomOrder(
        @Request() req,
        @Body() body: { hypothesisIds: string[] }
    ) {
        return this.prioritizationService.updateCustomOrder(req.user.userId, body.hypothesisIds);
    }

    @Get('hypotheses')
    async getPrioritizedHypotheses(@Request() req) {
        return this.prioritizationService.getPrioritizedHypotheses(req.user.userId);
    }

    @Get('ranking')
    async getHypothesisRanking(@Request() req) {
        return this.prioritizationService.getRankedHypotheses(req.user.userId);
    }

    @Put('hypotheses/:id/score')
    async updateHypothesisScore(
        @Param('id') id: string,
        @Body() body: { impact: number; confidence: number; ease: number }
    ) {
        return this.prioritizationService.updateHypothesisScore(
            id,
            body.impact,
            body.confidence,
            body.ease
        );
    }

    @Put('hypotheses/:id/prioritize')
    async markAsPrioritized(@Param('id') id: string) {
        return this.prioritizationService.markAsPrioritized(id);
    }

    @Post('calculate-ice')
    calculateICE(@Body() body: { impact: number; confidence: number; ease: number }) {
        const score = this.prioritizationService.calculateICEScore(
            body.impact,
            body.confidence,
            body.ease
        );
        return { score };
    }

    @Post('calculate-rice')
    calculateRICE(@Body() body: { reach: number; impact: number; confidence: number; effort: number }) {
        const score = this.prioritizationService.calculateRICEScore(
            body.reach,
            body.impact,
            body.confidence,
            body.effort
        );
        return { score };
    }
}
