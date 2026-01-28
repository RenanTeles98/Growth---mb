import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('notifications')
export class NotificationController {
    constructor(private notificationService: NotificationService) { }

    @Get()
    @UseGuards(JwtAuthGuard)
    async getNotifications(@Request() req, @Query('unreadOnly') unreadOnly?: string) {
        return this.notificationService.getUserNotifications(
            req.user.userId,
            unreadOnly === 'true'
        );
    }

    @Put(':id/read')
    @UseGuards(JwtAuthGuard)
    async markAsRead(@Request() req, @Param('id') id: string) {
        return this.notificationService.markAsRead(id, req.user.userId);
    }

    @Put('read-all')
    @UseGuards(JwtAuthGuard)
    async markAllAsRead(@Request() req) {
        return this.notificationService.markAllAsRead(req.user.userId);
    }
}
