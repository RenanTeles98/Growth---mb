import { Controller, Get, Post, Put, Body, Param, UseGuards, Request } from '@nestjs/common';
import { LabService } from './lab.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { HypothesisGuard } from './guards/hypothesis.guard';
import { ExperimentGuard } from './guards/experiment.guard';

@Controller('lab')
@UseGuards(JwtAuthGuard)
export class LabController {
    constructor(private readonly labService: LabService) { }

    @Post('hypotheses')
    @UseGuards(HypothesisGuard)
    createHypothesis(@Request() req, @Body() data: {
        diagnosisId?: string;
        problem: string;
        assumption: string;
        proposedAction: string;
        expectedResult: string;
        primaryMetric: string;
        channel?: string;
        expectedImpact?: number;
    }) {
        return this.labService.createHypothesis({
            userId: req.user.userId,
            ...data,
        });
    }

    @Get('hypotheses')
    findAllHypotheses() {
        return this.labService.findAllHypotheses();
    }

    @Get('hypotheses/:id')
    findOneHypothesis(@Param('id') id: string) {
        return this.labService.findOneHypothesis(id);
    }

    @Post('experiments')
    @UseGuards(ExperimentGuard)
    createExperiment(@Body() data: {
        hypothesisId: string;
        name: string;
        type: string;
        testedVariable?: string;
        completionCriteria?: string;
    }) {
        return this.labService.createExperiment(data);
    }

    @Get('experiments')
    findAllExperiments() {
        return this.labService.findAllExperiments();
    }

    @Get('experiments/:id')
    findOneExperiment(@Param('id') id: string) {
        return this.labService.findOneExperiment(id);
    }

    @Put('experiments/:id')
    updateExperiment(@Param('id') id: string, @Body() data: any) {
        return this.labService.updateExperiment(id, data);
    }

    @Post('variants')
    createVariant(@Body() data: {
        experimentId: string;
        name: string;
        isWinner?: boolean;
        description?: string;
        copy?: string;
        targetAudience?: string;
    }) {
        return this.labService.createVariant(data);
    }

    @Put('variants/:id/metrics')
    updateVariantMetrics(@Param('id') id: string, @Body() metrics: {
        impressions?: number;
        clicks?: number;
        conversions?: number;
    }) {
        return this.labService.updateVariantMetrics(id, metrics);
    }

    @Get('experiments/:id/significance')
    async calculateSignificance(
        @Param('id') experimentId: string,
        @Body() body: { controlId: string; variantId: string }
    ) {
        return this.labService.calculateStatisticalSignificance(body.controlId, body.variantId);
    }

    @Get('experiments/:id/bayesian')
    async calculateBayesian(
        @Param('id') experimentId: string,
        @Body() body: { controlId: string; variantId: string }
    ) {
        return this.labService.calculateBayesianAnalysis(body.controlId, body.variantId);
    }

    @Get('experiments/:id/mvt')
    async analyzeMVT(@Param('id') experimentId: string) {
        return this.labService.analyzeMVT(experimentId);
    }
}
