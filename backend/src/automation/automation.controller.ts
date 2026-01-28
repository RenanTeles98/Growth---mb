import { Controller, Get, Post, Put, Body, Param, UseGuards, Request } from '@nestjs/common';
import { AutomationService } from './automation.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('automation')
export class AutomationController {
    constructor(private automationService: AutomationService) { }

    @Get('rules')
    @UseGuards(JwtAuthGuard)
    async getRules(@Request() req) {
        return this.automationService.getUserRules(req.user.userId);
    }

    @Post('rules')
    @UseGuards(JwtAuthGuard)
    async createRule(@Request() req, @Body() data: {
        name: string;
        trigger: string;
        action: string;
        conditions: any;
    }) {
        return this.automationService.createRule(req.user.userId, data);
    }

    @Put('rules/:id/toggle')
    @UseGuards(JwtAuthGuard)
    async toggleRule(@Request() req, @Param('id') id: string) {
        return this.automationService.toggleRule(id, req.user.userId);
    }
}
