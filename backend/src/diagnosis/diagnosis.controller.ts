import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { DiagnosisService } from './diagnosis.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('diagnosis')
@UseGuards(JwtAuthGuard)
export class DiagnosisController {
    constructor(private diagnosisService: DiagnosisService) { }

    @Post()
    async create(@Request() req, @Body() body: {
        bottleneck: string;
        limitingMetric: string;
        funnelStage: string;
        observations?: string;
    }) {
        return this.diagnosisService.create(req.user.userId, body);
    }

    @Get()
    async findAll(@Request() req) {
        return this.diagnosisService.findAll(req.user.userId);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.diagnosisService.findOne(id);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() body: any) {
        return this.diagnosisService.update(id, body);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.diagnosisService.delete(id);
    }
}
