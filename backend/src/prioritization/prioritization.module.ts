import { Module } from '@nestjs/common';
import { PrioritizationController } from './prioritization.controller';
import { PrioritizationService } from './prioritization.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    controllers: [PrioritizationController],
    providers: [PrioritizationService],
    exports: [PrioritizationService],
})
export class PrioritizationModule { }
