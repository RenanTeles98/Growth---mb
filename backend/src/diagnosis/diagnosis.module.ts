import { Module } from '@nestjs/common';
import { DiagnosisController } from './diagnosis.controller';
import { DiagnosisService } from './diagnosis.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    controllers: [DiagnosisController],
    providers: [DiagnosisService],
    exports: [DiagnosisService],
})
export class DiagnosisModule { }
