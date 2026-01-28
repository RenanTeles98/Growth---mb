import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProjectService {
    constructor(private prisma: PrismaService) { }

    /**
     * Get all projects for a user
     */
    async getUserProjects(userId: string) {
        return this.prisma.project.findMany({
            where: { userId },
            orderBy: [
                { isActive: 'desc' },
                { createdAt: 'desc' }
            ],
        });
    }

    /**
     * Get active project for a user
     */
    async getActiveProject(userId: string) {
        return this.prisma.project.findFirst({
            where: { userId, isActive: true },
        });
    }

    /**
     * Get project by ID
     */
    async getProject(id: string, userId: string) {
        return this.prisma.project.findFirst({
            where: { id, userId },
        });
    }

    /**
     * Create new project
     */
    async createProject(userId: string, data: any) {
        console.log('[CREATE_PROJECT] Starting project creation');
        console.log('[CREATE_PROJECT] User ID:', userId);
        console.log('[CREATE_PROJECT] Payload:', JSON.stringify(data, null, 2));

        // If this is the first project, make it active
        const existingProjects = await this.prisma.project.count({
            where: { userId },
        });

        console.log('[CREATE_PROJECT] Existing projects count:', existingProjects);

        try {
            const result = await this.prisma.project.create({
                data: {
                    userId,
                    ...data,
                    isActive: existingProjects === 0,
                },
            });

            console.log('[CREATE_PROJECT] ✅ Success! Project ID:', result.id);
            return result;
        } catch (error) {
            console.error('[CREATE_PROJECT] ❌ Error occurred');
            console.error('[CREATE_PROJECT] Error type:', error.constructor.name);
            console.error('[CREATE_PROJECT] Error message:', error.message);
            console.dir(error, { depth: null });
            throw error;
        }
    }

    /**
     * Update project
     */
    async updateProject(id: string, userId: string, data: any) {
        return this.prisma.project.updateMany({
            where: { id, userId },
            data,
        });
    }

    /**
     * Set active project
     */
    async setActiveProject(id: string, userId: string) {
        // Deactivate all projects
        await this.prisma.project.updateMany({
            where: { userId },
            data: { isActive: false },
        });

        // Activate selected project
        return this.prisma.project.updateMany({
            where: { id, userId },
            data: { isActive: true },
        });
    }

    /**
     * Delete project
     */
    async deleteProject(id: string, userId: string) {
        return this.prisma.project.deleteMany({
            where: { id, userId },
        });
    }
}
