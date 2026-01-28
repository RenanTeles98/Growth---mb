import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { nanoid } from 'nanoid';

@Injectable()
export class ToolsService {
    constructor(private prisma: PrismaService) { }

    /**
     * Create tracked link
     */
    async createTrackedLink(userId: string, data: {
        originalUrl: string;
        campaignName: string;
        channel?: string;
        utmSource?: string;
        utmMedium?: string;
        utmCampaign?: string;
        utmContent?: string;
        utmTerm?: string;
    }) {
        const shortCode = nanoid(8);

        return this.prisma.trackedLink.create({
            data: {
                userId,
                shortCode,
                ...data,
            },
        });
    }

    /**
     * Get all tracked links for user
     */
    async getTrackedLinks(userId: string) {
        return this.prisma.trackedLink.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            include: {
                _count: {
                    select: { clickEvents: true },
                },
            },
        });
    }

    /**
     * Get single tracked link with analytics
     */
    async getTrackedLink(shortCode: string) {
        return this.prisma.trackedLink.findUnique({
            where: { shortCode },
            include: {
                clickEvents: {
                    orderBy: { clickedAt: 'desc' },
                    take: 100,
                },
            },
        });
    }

    /**
     * Track click event
     */
    async trackClick(shortCode: string, data: {
        ipAddress?: string;
        userAgent?: string;
        referer?: string;
        country?: string;
        city?: string;
        device?: string;
    }) {
        const link = await this.prisma.trackedLink.findUnique({
            where: { shortCode },
        });

        if (!link) {
            throw new Error('Link not found');
        }

        // Create click event
        await this.prisma.clickEvent.create({
            data: {
                linkId: link.id,
                ...data,
            },
        });

        // Update click counts
        await this.prisma.trackedLink.update({
            where: { shortCode },
            data: {
                clicks: { increment: 1 },
            },
        });

        return link.originalUrl;
    }

    /**
     * Create landing page
     */
    async createLandingPage(userId: string, data: {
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
        return this.prisma.landingPage.create({
            data: {
                userId,
                ...data,
            },
        });
    }

    /**
     * Get all landing pages for user
     */
    async getLandingPages(userId: string) {
        return this.prisma.landingPage.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    /**
     * Get single landing page
     */
    async getLandingPage(slug: string) {
        return this.prisma.landingPage.findUnique({
            where: { slug },
        });
    }

    /**
     * Update landing page
     */
    async updateLandingPage(id: string, userId: string, data: any) {
        return this.prisma.landingPage.updateMany({
            where: { id, userId },
            data,
        });
    }

    /**
     * Publish/unpublish landing page
     */
    async togglePublish(id: string, userId: string) {
        const page = await this.prisma.landingPage.findFirst({
            where: { id, userId },
        });

        if (!page) {
            throw new Error('Page not found');
        }

        return this.prisma.landingPage.update({
            where: { id },
            data: { published: !page.published },
        });
    }

    /**
     * Track landing page view
     */
    async trackPageView(slug: string) {
        await this.prisma.landingPage.update({
            where: { slug },
            data: { views: { increment: 1 } },
        });
    }

    /**
     * Delete tracked link
     */
    async deleteTrackedLink(id: string, userId: string) {
        return this.prisma.trackedLink.deleteMany({
            where: { id, userId },
        });
    }

    /**
     * Delete landing page
     */
    async deleteLandingPage(id: string, userId: string) {
        return this.prisma.landingPage.deleteMany({
            where: { id, userId },
        });
    }
}
