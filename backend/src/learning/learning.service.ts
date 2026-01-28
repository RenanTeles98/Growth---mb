import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LearningService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, data: {
        experimentId: string;
        hypothesisId: string;
        result: string;
        keyLearning: string;
        whatToRepeat: string;
        whatToAvoid: string;
        nextStep: string;
    }) {
        return this.prisma.learning.create({
            data: {
                userId,
                ...data,
            },
        });
    }

    async findAll(userId: string, filters?: {
        channel?: string;
        result?: string;
    }) {
        return this.prisma.learning.findMany({
            where: {
                userId,
                ...(filters?.result && { result: filters.result }),
            },
            include: {
                experiment: {
                    select: {
                        name: true,
                        type: true,
                    },
                },
                hypothesis: {
                    select: {
                        problem: true,
                        channel: true,
                        primaryMetric: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        return this.prisma.learning.findUnique({
            where: { id },
            include: {
                experiment: true,
                hypothesis: true,
            },
        });
    }

    async findByExperiment(experimentId: string) {
        return this.prisma.learning.findUnique({
            where: { experimentId },
        });
    }

    async search(userId: string, query: string) {
        return this.prisma.learning.findMany({
            where: {
                userId,
                OR: [
                    { keyLearning: { contains: query, mode: 'insensitive' } },
                    { whatToRepeat: { contains: query, mode: 'insensitive' } },
                    { whatToAvoid: { contains: query, mode: 'insensitive' } },
                ],
            },
            include: {
                hypothesis: {
                    select: {
                        channel: true,
                        primaryMetric: true,
                    },
                },
            },
        });
    }
}
