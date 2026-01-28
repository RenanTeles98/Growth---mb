import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Workflow Enforcement (e2e)', () => {
    let app: INestApplication;
    let authToken: string;

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();

        // Login to get auth token
        const loginResponse = await request(app.getHttpServer())
            .post('/auth/login')
            .send({
                email: 'test@example.com',
                password: 'password123',
            });

        authToken = loginResponse.body.access_token;
    });

    afterAll(async () => {
        await app.close();
    });

    describe('Diagnosis → Hypothesis → Experiment Flow', () => {
        let diagnosisId: string;
        let hypothesisId: string;
        let experimentId: string;

        it('should create diagnosis', async () => {
            const response = await request(app.getHttpServer())
                .post('/diagnosis')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                    funnelStage: 'ACQUISITION',
                    bottleneck: 'Low traffic from organic search',
                    limitingMetric: 'Organic Sessions',
                    currentValue: 1000,
                    targetValue: 5000,
                })
                .expect(201);

            diagnosisId = response.body.id;
            expect(diagnosisId).toBeDefined();
        });

        it('should create hypothesis linked to diagnosis', async () => {
            const response = await request(app.getHttpServer())
                .post('/lab/hypotheses')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                    diagnosisId,
                    problem: 'Low organic traffic',
                    assumption: 'SEO optimization will increase traffic',
                    proposedAction: 'Optimize top 10 pages for target keywords',
                    expectedResult: 'Increase organic sessions by 50%',
                    primaryMetric: 'Organic Sessions',
                    channel: 'ORGANIC',
                })
                .expect(201);

            hypothesisId = response.body.id;
            expect(hypothesisId).toBeDefined();
            expect(response.body.diagnosisId).toBe(diagnosisId);
        });

        it('should create experiment linked to hypothesis', async () => {
            const response = await request(app.getHttpServer())
                .post('/lab/experiments')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                    hypothesisId,
                    name: 'SEO Optimization Test',
                    type: 'A/B',
                    testedVariable: 'Page Title',
                })
                .expect(201);

            experimentId = response.body.id;
            expect(experimentId).toBeDefined();
            expect(response.body.hypothesisId).toBe(hypothesisId);
        });

        it('should enforce learning creation after experiment', async () => {
            const response = await request(app.getHttpServer())
                .post('/learning')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                    experimentId,
                    hypothesisId,
                    result: 'VALIDATED',
                    keyLearning: 'Optimizing page titles increased organic traffic by 45%',
                    whatToRepeat: 'Continue optimizing titles for high-traffic pages',
                    whatToAvoid: 'Avoid keyword stuffing',
                    nextStep: 'Scale optimization to top 50 pages',
                })
                .expect(201);

            expect(response.body.experimentId).toBe(experimentId);
            expect(response.body.nextStep).toBeDefined();
        });
    });

    describe('Guard Enforcement', () => {
        it('should reject experiment without hypothesis', async () => {
            await request(app.getHttpServer())
                .post('/lab/experiments')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                    name: 'Invalid Experiment',
                    type: 'A/B',
                })
                .expect(400);
        });

        it('should reject learning without required fields', async () => {
            await request(app.getHttpServer())
                .post('/learning')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                    experimentId: 'test-id',
                    hypothesisId: 'test-id',
                    result: 'VALIDATED',
                    keyLearning: 'Too short',
                })
                .expect(400);
        });
    });
});
