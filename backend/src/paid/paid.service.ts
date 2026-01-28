import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Campaign, AdPlatform, AdSet, Creative } from '@prisma/client';

@Injectable()
export class PaidService {
    constructor(private prisma: PrismaService) { }

    async findAllCampaigns(): Promise<Campaign[]> {
        return this.prisma.campaign.findMany({ include: { adSets: true } });
    }

    async createCampaign(data: { name: string; adAccountId: string; status?: string; objective?: string }): Promise<Campaign> {
        return this.prisma.campaign.create({
            data,
        });
    }

    async createAdPlatform(name: string): Promise<AdPlatform> {
        return this.prisma.adPlatform.create({ data: { name } });
    }

    async createCreative(data: { name: string; type: string; url: string }): Promise<Creative> {
        return this.prisma.creative.create({ data });
    }
}
