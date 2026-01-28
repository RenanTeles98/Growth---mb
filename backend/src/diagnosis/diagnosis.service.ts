import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DiagnosisService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, data: {
        bottleneck: string;
        limitingMetric: string;
        funnelStage: string;
        observations?: string;
    }) {
        return this.prisma.diagnosis.create({
            data: {
                userId,
                ...data,
            },
        });
    }

    async findAll(userId: string) {
        return this.prisma.diagnosis.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            include: {
                hypotheses: {
                    select: {
                        id: true,
                        problem: true,
                        status: true,
                    },
                },
            },
        });
    }

    async findOne(id: string) {
        return this.prisma.diagnosis.findUnique({
            where: { id },
            include: {
                hypotheses: true,
            },
        });
    }

    async update(id: string, data: Partial<{
        bottleneck: string;
        limitingMetric: string;
        funnelStage: string;
        observations: string;
    }>) {
        return this.prisma.diagnosis.update({
            where: { id },
            data,
        });
    }

    async delete(id: string) {
        return this.prisma.diagnosis.delete({
            where: { id },
        });
    }
}
