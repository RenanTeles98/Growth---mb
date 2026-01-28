import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SocialPlatform, Content, PostPublication, SocialAccount } from '@prisma/client';

@Injectable()
export class OrganicService {
    constructor(private prisma: PrismaService) { }

    // --- Social Platforms ---
    async findAllPlatforms(): Promise<SocialPlatform[]> {
        return this.prisma.socialPlatform.findMany();
    }

    async createPlatform(name: string): Promise<SocialPlatform> {
        return this.prisma.socialPlatform.create({
            data: { name },
        });
    }

    // --- Content ---
    async createContent(data: { title: string; body?: string | null; format?: string | null; pillar?: string | null }): Promise<Content> {
        return this.prisma.content.create({
            data,
        });
    }

    async findAllContent(): Promise<Content[]> {
        return this.prisma.content.findMany({
            include: { publications: true },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findContentById(id: string): Promise<Content | null> {
        return this.prisma.content.findUnique({
            where: { id },
            include: { publications: true },
        });
    }

    async getContentByDateRange(startDate: Date, endDate: Date) {
        return this.prisma.content.findMany({
            where: {
                publications: {
                    some: {
                        scheduledFor: { // Changed from scheduledDate to scheduledFor to match existing schema
                            gte: startDate,
                            lte: endDate,
                        },
                    },
                },
            },
            include: {
                publications: {
                    include: {
                        socialAccount: { // Changed from platform to socialAccount to match existing schema
                            include: {
                                platform: true, // Assuming socialAccount has a platform relation
                            },
                        },
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    // --- Publications ---
    async schedulePublication(contentId: string, socialAccountId: string, scheduledFor: Date): Promise<PostPublication> {
        return this.prisma.postPublication.create({
            data: {
                contentId,
                socialAccountId,
                scheduledFor,
                status: 'SCHEDULED',
            },
        });
    }
}
