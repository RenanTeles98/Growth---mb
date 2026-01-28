import { Controller, Get, Post, Put, Delete, Body, Param, Query, Res, UseGuards, Request } from '@nestjs/common';
import type { Response } from 'express';
import { ToolsService } from './tools.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import QRCode from 'qrcode';

@Controller('tools')
export class ToolsController {
    constructor(private toolsService: ToolsService) { }

    // ===== TRACKED LINKS =====

    @Post('links')
    @UseGuards(JwtAuthGuard)
    async createTrackedLink(@Request() req, @Body() data: {
        originalUrl: string;
        campaignName: string;
        channel?: string;
        utmSource?: string;
        utmMedium?: string;
        utmCampaign?: string;
        utmContent?: string;
        utmTerm?: string;
    }) {
        return this.toolsService.createTrackedLink(req.user.userId, data);
    }

    @Get('links')
    @UseGuards(JwtAuthGuard)
    async getTrackedLinks(@Request() req) {
        return this.toolsService.getTrackedLinks(req.user.userId);
    }

    @Get('links/:shortCode')
    async getTrackedLink(@Param('shortCode') shortCode: string) {
        return this.toolsService.getTrackedLink(shortCode);
    }

    @Get('links/:shortCode/qr')
    async generateQRCode(@Param('shortCode') shortCode: string, @Res() res: Response) {
        const baseUrl = process.env.APP_URL || 'http://localhost:3000';
        const url = `${baseUrl}/l/${shortCode}`;

        const qrCode = await QRCode.toDataURL(url, {
            width: 400,
            margin: 2,
        });

        res.send(`<img src="${qrCode}" alt="QR Code" />`);
    }

    @Delete('links/:id')
    @UseGuards(JwtAuthGuard)
    async deleteTrackedLink(@Request() req, @Param('id') id: string) {
        return this.toolsService.deleteTrackedLink(id, req.user.userId);
    }

    // ===== LANDING PAGES =====

    @Post('pages')
    @UseGuards(JwtAuthGuard)
    async createLandingPage(@Request() req, @Body() data: {
        slug: string;
        title: string;
        description?: string;
        content: string;
        metaTitle?: string;
        metaDescription?: string;
        ogImage?: string;
        customCss?: string;
        customJs?: string;
    }) {
        return this.toolsService.createLandingPage(req.user.userId, data);
    }

    @Get('pages')
    @UseGuards(JwtAuthGuard)
    async getLandingPages(@Request() req) {
        return this.toolsService.getLandingPages(req.user.userId);
    }

    @Get('pages/:slug')
    async getLandingPage(@Param('slug') slug: string) {
        return this.toolsService.getLandingPage(slug);
    }

    @Put('pages/:id')
    @UseGuards(JwtAuthGuard)
    async updateLandingPage(@Request() req, @Param('id') id: string, @Body() data: any) {
        return this.toolsService.updateLandingPage(id, req.user.userId, data);
    }

    @Post('pages/:id/toggle-publish')
    @UseGuards(JwtAuthGuard)
    async togglePublish(@Request() req, @Param('id') id: string) {
        return this.toolsService.togglePublish(id, req.user.userId);
    }

    @Delete('pages/:id')
    @UseGuards(JwtAuthGuard)
    async deleteLandingPage(@Request() req, @Param('id') id: string) {
        return this.toolsService.deleteLandingPage(id, req.user.userId);
    }
}
