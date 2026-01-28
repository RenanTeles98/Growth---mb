import { Module } from '@nestjs/common';
import { IntegrationsController } from './integrations.controller';
import { DataIntegrationService } from './data-integration.service';
import { InstagramService } from './instagram.service';
import { MetaAdsService } from './meta-ads.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    controllers: [IntegrationsController],
    providers: [DataIntegrationService, InstagramService, MetaAdsService],
    exports: [DataIntegrationService],
})
export class IntegrationsModule { }
