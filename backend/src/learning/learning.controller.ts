import { Controller, Get, Post, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { LearningService } from './learning.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('learning')
@UseGuards(JwtAuthGuard)
export class LearningController {
    constructor(private learningService: LearningService) { }

    @Post()
    async create(@Request() req, @Body() body: {
        experimentId: string;
        hypothesisId: string;
        result: string;
        keyLearning: string;
        whatToRepeat: string;
        whatToAvoid: string;
        nextStep: string;
    }) {
        return this.learningService.create(req.user.userId, body);
    }

    @Get()
    async findAll(@Request() req, @Query() query: { channel?: string; result?: string }) {
        return this.learningService.findAll(req.user.userId, query);
    }

    @Get('search')
    async search(@Request() req, @Query('q') query: string) {
        return this.learningService.search(req.user.userId, query);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.learningService.findOne(id);
    }

    @Get('experiment/:experimentId')
    async findByExperiment(@Param('experimentId') experimentId: string) {
        return this.learningService.findByExperiment(experimentId);
    }
}
