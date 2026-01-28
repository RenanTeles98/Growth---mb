import { Test, TestingModule } from '@nestjs/testing';
import { HypothesisGuard } from './hypothesis.guard';
import { PrismaService } from '../../prisma/prisma.service';
import { ExecutionContext, BadRequestException } from '@nestjs/common';

describe('HypothesisGuard', () => {
    let guard: HypothesisGuard;
    let prismaService: PrismaService;

    const mockPrismaService = {
        experiment: {
            findUnique: jest.fn(),
        },
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                HypothesisGuard,
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        guard = module.get<HypothesisGuard>(HypothesisGuard);
        prismaService = module.get<PrismaService>(PrismaService);
    });

    it('should be defined', () => {
        expect(guard).toBeDefined();
    });

    describe('canActivate', () => {
        const mockExecutionContext = {
            switchToHttp: () => ({
                getRequest: () => ({
                    body: { experimentId: 'test-experiment-id' },
                }),
            }),
        } as ExecutionContext;

        it('should allow activation when experiment has hypothesis', async () => {
            mockPrismaService.experiment.findUnique.mockResolvedValue({
                id: 'test-experiment-id',
                hypothesisId: 'test-hypothesis-id',
            });

            const result = await guard.canActivate(mockExecutionContext);
            expect(result).toBe(true);
        });

        it('should throw BadRequestException when experiment has no hypothesis', async () => {
            mockPrismaService.experiment.findUnique.mockResolvedValue({
                id: 'test-experiment-id',
                hypothesisId: null,
            });

            await expect(guard.canActivate(mockExecutionContext)).rejects.toThrow(
                BadRequestException
            );
        });
    });
});
