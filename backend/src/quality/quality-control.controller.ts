import { Controller, Get, Param, UseGuards, Request } from '@nestjs/common';
import { QualityControlService } from './quality-control.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('quality')
@UseGuards(JwtAuthGuard)
export class QualityControlController {
    constructor(private qualityControlService: QualityControlService) { }

    @Get('experiments/:id/gates')
    async checkQualityGates(@Param('id') id: string) {
        return this.qualityControlService.checkQualityGates(id);
    }

    @Get('experiments/:id/can-conclude')
    async canConcludeExperiment(@Param('id') id: string) {
        return this.qualityControlService.canConcludeExperiment(id);
    }

    @Get('alerts')
    async getActiveAlerts(@Request() req) {
        return this.qualityControlService.getActiveAlerts(req.user.userId);
    }
}
