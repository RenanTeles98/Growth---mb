import { Controller, Get, Post, Body } from '@nestjs/common';
import { PaidService } from './paid.service';

@Controller('paid')
export class PaidController {
    constructor(private readonly paidService: PaidService) { }

    @Get('campaigns')
    findAllCampaigns() {
        return this.paidService.findAllCampaigns();
    }

    @Post('campaigns')
    createCampaign(@Body() data: { name: string; adAccountId: string; status?: string; objective?: string }) {
        return this.paidService.createCampaign(data);
    }

    @Post('platforms')
    createPlatform(@Body('name') name: string) {
        return this.paidService.createAdPlatform(name);
    }

    @Post('creatives')
    createCreative(@Body() data: { name: string; type: string; url: string }) {
        return this.paidService.createCreative(data);
    }
}
