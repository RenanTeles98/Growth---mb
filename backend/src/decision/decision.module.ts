import { Module } from '@nestjs/common';
import { DecisionController } from './decision.controller';
import { DecisionService } from './decision.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    controllers: [DecisionController],
    providers: [DecisionService],
    exports: [DecisionService],
})
export class DecisionModule { }
