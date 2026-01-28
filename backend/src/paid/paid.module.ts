import { Module } from '@nestjs/common';
import { PaidService } from './paid.service';
import { PaidController } from './paid.controller';

@Module({
    controllers: [PaidController],
    providers: [PaidService],
})
export class PaidModule { }
