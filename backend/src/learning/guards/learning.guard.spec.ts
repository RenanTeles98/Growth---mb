import { Test, TestingModule } from '@nestjs/testing';
import { LearningGuard } from './learning.guard';
import { ExecutionContext, BadRequestException } from '@nestjs/common';

describe('LearningGuard', () => {
    let guard: LearningGuard;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [LearningGuard],
        }).compile();

        guard = module.get<LearningGuard>(LearningGuard);
    });

    it('should be defined', () => {
        expect(guard).toBeDefined();
    });

    describe('canActivate', () => {
        it('should allow activation with valid learning data', async () => {
            const mockExecutionContext = {
                switchToHttp: () => ({
                    getRequest: () => ({
                        body: {
                            keyLearning: 'This is a valid key learning with more than 20 characters',
                            whatToRepeat: 'Valid repeat action',
                            whatToAvoid: 'Valid avoid action',
                            nextStep: 'Valid next step with enough detail',
                            result: 'VALIDATED',
                        },
                    }),
                }),
            } as ExecutionContext;

            const result = await guard.canActivate(mockExecutionContext);
            expect(result).toBe(true);
        });

        it('should throw BadRequestException when keyLearning is missing', async () => {
            const mockExecutionContext = {
                switchToHttp: () => ({
                    getRequest: () => ({
                        body: {
                            whatToRepeat: 'Valid repeat action',
                            whatToAvoid: 'Valid avoid action',
                            nextStep: 'Valid next step',
                            result: 'VALIDATED',
                        },
                    }),
                }),
            } as ExecutionContext;

            await expect(guard.canActivate(mockExecutionContext)).rejects.toThrow(
                BadRequestException
            );
        });

        it('should throw BadRequestException when nextStep is missing', async () => {
            const mockExecutionContext = {
                switchToHttp: () => ({
                    getRequest: () => ({
                        body: {
                            keyLearning: 'Valid key learning',
                            whatToRepeat: 'Valid repeat action',
                            whatToAvoid: 'Valid avoid action',
                            result: 'VALIDATED',
                        },
                    }),
                }),
            } as ExecutionContext;

            await expect(guard.canActivate(mockExecutionContext)).rejects.toThrow(
                BadRequestException
            );
        });

        it('should throw BadRequestException when keyLearning is too short', async () => {
            const mockExecutionContext = {
                switchToHttp: () => ({
                    getRequest: () => ({
                        body: {
                            keyLearning: 'Too short',
                            whatToRepeat: 'Valid repeat action',
                            whatToAvoid: 'Valid avoid action',
                            nextStep: 'Valid next step',
                            result: 'VALIDATED',
                        },
                    }),
                }),
            } as ExecutionContext;

            await expect(guard.canActivate(mockExecutionContext)).rejects.toThrow(
                BadRequestException
            );
        });

        it('should throw BadRequestException with invalid result', async () => {
            const mockExecutionContext = {
                switchToHttp: () => ({
                    getRequest: () => ({
                        body: {
                            keyLearning: 'Valid key learning with enough characters',
                            whatToRepeat: 'Valid repeat action',
                            whatToAvoid: 'Valid avoid action',
                            nextStep: 'Valid next step',
                            result: 'INVALID_RESULT',
                        },
                    }),
                }),
            } as ExecutionContext;

            await expect(guard.canActivate(mockExecutionContext)).rejects.toThrow(
                BadRequestException
            );
        });
    });
});
