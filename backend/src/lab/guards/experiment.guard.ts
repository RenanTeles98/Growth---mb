import { Injectable, CanActivate, ExecutionContext, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ExperimentGuard implements CanActivate {
    constructor(private prisma: PrismaService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const { hypothesisId } = request.body;

        // Check if hypothesisId is provided
        if (!hypothesisId) {
            throw new BadRequestException({
                message: 'Cannot create experiment without hypothesis',
                error: 'HYPOTHESIS_REQUIRED',
                hint: 'Create a hypothesis first at /lab/new',
            });
        }

        // Verify hypothesis exists
        const hypothesis = await this.prisma.hypothesis.findUnique({
            where: { id: hypothesisId },
        });

        if (!hypothesis) {
            throw new NotFoundException({
                message: 'Hypothesis not found',
                error: 'HYPOTHESIS_NOT_FOUND',
            });
        }

        // Verify hypothesis belongs to user
        if (hypothesis.userId !== request.user.userId) {
            throw new BadRequestException({
                message: 'Hypothesis does not belong to you',
                error: 'HYPOTHESIS_OWNERSHIP',
            });
        }

        return true;
    }
}
