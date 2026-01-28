import { Controller, Get, Post, Param, UseGuards, Request } from '@nestjs/common';
import { DecisionService } from './decision.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('decisions')
@UseGuards(JwtAuthGuard)
export class DecisionController {
    constructor(private decisionService: DecisionService) { }

    @Get('validated')
    async getValidatedHypotheses(@Request() req) {
        return this.decisionService.getValidatedHypotheses(req.user.userId);
    }

    @Get('winners')
    async getWinningExperiments(@Request() req) {
        return this.decisionService.getWinningExperiments(req.user.userId);
    }

    @Get('recommendations')
    async getRecommendations(@Request() req) {
        return this.decisionService.generateRecommendations(req.user.userId);
    }

    @Get('history')
    async getDecisionHistory(@Request() req) {
        return this.decisionService.getDecisionHistory(req.user.userId);
    }

    @Post('hypotheses/:id/scale')
    async markAsScaled(@Param('id') id: string) {
        return this.decisionService.markAsScaled(id);
    }
}
