import { Injectable, CanActivate, ExecutionContext, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class HypothesisGuard implements CanActivate {
    constructor(private prisma: PrismaService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const { diagnosisId } = request.body;

        // Check if diagnosisId is provided
        if (!diagnosisId) {
            throw new BadRequestException({
                message: 'Cannot create hypothesis without diagnosis',
                error: 'DIAGNOSIS_REQUIRED',
                hint: 'Create a diagnosis first at /diagnosis',
            });
        }

        // Verify diagnosis exists
        const diagnosis = await this.prisma.diagnosis.findUnique({
            where: { id: diagnosisId },
        });

        if (!diagnosis) {
            throw new NotFoundException({
                message: 'Diagnosis not found',
                error: 'DIAGNOSIS_NOT_FOUND',
            });
        }

        // Verify diagnosis belongs to user
        if (diagnosis.userId !== request.user.userId) {
            throw new BadRequestException({
                message: 'Diagnosis does not belong to you',
                error: 'DIAGNOSIS_OWNERSHIP',
            });
        }

        return true;
    }
}
