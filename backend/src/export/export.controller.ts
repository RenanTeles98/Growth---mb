import { Controller, Get, Param, UseGuards, Request, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ExportService } from './export.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('export')
export class ExportController {
    constructor(private exportService: ExportService) { }

    @Get('learnings/csv')
    @UseGuards(JwtAuthGuard)
    async exportLearningsCSV(@Request() req, @Res() res: Response) {
        const csv = await this.exportService.exportLearningsCSV(req.user.userId);

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=learnings.csv');
        res.send(csv);
    }

    @Get('experiment/:id/pdf')
    @UseGuards(JwtAuthGuard)
    async exportExperimentPDF(@Param('id') id: string, @Res() res: Response) {
        const data = await this.exportService.exportExperimentPDF(id);

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', `attachment; filename=experiment-${id}.json`);
        res.json(data);
    }

    @Get('dashboard/json')
    @UseGuards(JwtAuthGuard)
    async exportDashboardData(@Request() req, @Res() res: Response) {
        const data = await this.exportService.exportDashboardData(req.user.userId);

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', 'attachment; filename=dashboard-export.json');
        res.json(data);
    }
}
