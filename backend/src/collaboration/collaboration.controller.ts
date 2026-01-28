import { Controller, Get, Post, Put, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { CollaborationService } from './collaboration.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('collaboration')
export class CollaborationController {
    constructor(private collaborationService: CollaborationService) { }

    // Comments
    @Post('comments')
    @UseGuards(JwtAuthGuard)
    async addComment(@Request() req, @Body() data: {
        experimentId?: string;
        hypothesisId?: string;
        learningId?: string;
        content: string;
    }) {
        return this.collaborationService.addComment(req.user.userId, data);
    }

    @Get('comments')
    @UseGuards(JwtAuthGuard)
    async getComments(@Query() filters: {
        experimentId?: string;
        hypothesisId?: string;
        learningId?: string;
    }) {
        return this.collaborationService.getComments(filters);
    }

    // Assignments
    @Post('assignments')
    @UseGuards(JwtAuthGuard)
    async createAssignment(@Request() req, @Body() data: {
        userId: string;
        experimentId?: string;
        hypothesisId?: string;
        dueDate?: string;
    }) {
        return this.collaborationService.createAssignment(req.user.userId, {
            ...data,
            dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
        });
    }

    @Get('assignments')
    @UseGuards(JwtAuthGuard)
    async getAssignments(@Request() req) {
        return this.collaborationService.getUserAssignments(req.user.userId);
    }

    @Put('assignments/:id/status')
    @UseGuards(JwtAuthGuard)
    async updateStatus(@Request() req, @Param('id') id: string, @Body() data: { status: string }) {
        return this.collaborationService.updateAssignmentStatus(id, req.user.userId, data.status);
    }
}
