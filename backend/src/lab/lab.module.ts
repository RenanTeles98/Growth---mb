import { Module } from '@nestjs/common';
import { LabService } from './lab.service';
import { LabController } from './lab.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { DiagnosisModule } from '../diagnosis/diagnosis.module';
import { HypothesisGuard } from './guards/hypothesis.guard';
import { ExperimentGuard } from './guards/experiment.guard';

@Module({
    imports: [PrismaModule, DiagnosisModule],
    controllers: [LabController],
    providers: [LabService, HypothesisGuard, ExperimentGuard],
})
export class LabModule { }
