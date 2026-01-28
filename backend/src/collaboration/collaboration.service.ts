import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CollaborationService {
    constructor(private prisma: PrismaService) { }

    /**
     * Add comment
     */
    async addComment(userId: string, data: {
        experimentId?: string;
        hypothesisId?: string;
        learningId?: string;
        content: string;
    }) {
        return this.prisma.comment.create({
            data: {
                userId,
                ...data,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });
    }

    /**
     * Get comments
     */
    async getComments(filters: {
        experimentId?: string;
        hypothesisId?: string;
        learningId?: string;
    }) {
        return this.prisma.comment.findMany({
            where: filters,
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    /**
     * Create assignment
     */
    async createAssignment(assignedBy: string, data: {
        userId: string;
        experimentId?: string;
        hypothesisId?: string;
        dueDate?: Date;
    }) {
        return this.prisma.assignment.create({
            data: {
                assignedBy,
                ...data,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                assigner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });
    }

    /**
     * Get user assignments
     */
    async getUserAssignments(userId: string) {
        return this.prisma.assignment.findMany({
            where: { userId },
            include: {
                assigner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    /**
     * Update assignment status
     */
    async updateAssignmentStatus(id: string, userId: string, status: string) {
        return this.prisma.assignment.updateMany({
            where: { id, userId },
            data: { status },
        });
    }
}
