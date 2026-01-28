import { Module } from '@nestjs/common';
import { OrganicService } from './organic.service';
import { OrganicController } from './organic.controller';

@Module({
    controllers: [OrganicController],
    providers: [OrganicService],
})
export class OrganicModule { }
