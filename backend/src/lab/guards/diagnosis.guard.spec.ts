import { Test, TestingModule } from '@nestjs/testing';
import { DiagnosisGuard } from './diagnosis.guard';
import { PrismaService } from '../../prisma/prisma.service';
import { ExecutionContext, BadRequestException } from '@nestjs/common';

describe('DiagnosisGuard', () => {
    let guard: DiagnosisGuard;
    let prismaService: PrismaService;

    const mockPrismaService = {
        hypothesis: {
            findUnique: jest.fn(),
        },
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                DiagnosisGuard,
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        guard = module.get<DiagnosisGuard>(DiagnosisGuard);
        prismaService = module.get<PrismaService>(PrismaService);
    });

    it('should be defined', () => {
        expect(guard).toBeDefined();
    });

    describe('canActivate', () => {
        const mockExecutionContext = {
            switchToHttp: () => ({
                getRequest: () => ({
                    body: { hypothesisId: 'test-hypothesis-id' },
                }),
            }),
        } as ExecutionContext;

        it('should allow activation when hypothesis has diagnosis', async () => {
            mockPrismaService.hypothesis.findUnique.mockResolvedValue({
                id: 'test-hypothesis-id',
                diagnosisId: 'test-diagnosis-id',
            });

            const result = await guard.canActivate(mockExecutionContext);
            expect(result).toBe(true);
        });

        it('should throw BadRequestException when hypothesis has no diagnosis', async () => {
            mockPrismaService.hypothesis.findUnique.mockResolvedValue({
                id: 'test-hypothesis-id',
                diagnosisId: null,
            });

            await expect(guard.canActivate(mockExecutionContext)).rejects.toThrow(
                BadRequestException
            );
        });

        it('should throw BadRequestException when hypothesis not found', async () => {
            mockPrismaService.hypothesis.findUnique.mockResolvedValue(null);

            await expect(guard.canActivate(mockExecutionContext)).rejects.toThrow(
                BadRequestException
            );
        });
    });
});
