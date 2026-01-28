import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { OrganicService } from './organic.service';

@Controller('organic')
export class OrganicController {
    constructor(private readonly organicService: OrganicService) { }

    @Get('platforms')
    findAllPlatforms() {
        return this.organicService.findAllPlatforms();
    }

    @Post('platforms')
    createPlatform(@Body('name') name: string) {
        return this.organicService.createPlatform(name);
    }

    @Post('content')
    createContent(@Body() data: { title: string; body?: string; format?: string; pillar?: string }) {
        return this.organicService.createContent(data);
    }

    @Get('content')
    findAllContent(@Query('start') start?: string, @Query('end') end?: string) {
        if (start && end) {
            return this.organicService.getContentByDateRange(new Date(start), new Date(end));
        }
        return this.organicService.findAllContent();
    }

    @Get('content/:id')
    findContent(@Param('id') id: string) {
        return this.organicService.findContentById(id);
    }

    @Post('schedule')
    schedulePublication(
        @Body('contentId') contentId: string,
        @Body('socialAccountId') socialAccountId: string,
        @Body('scheduledFor') scheduledFor: string,
    ) {
        return this.organicService.schedulePublication(contentId, socialAccountId, new Date(scheduledFor));
    }
}
