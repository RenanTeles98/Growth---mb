import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { OrganicModule } from './organic/organic.module';
import { PaidModule } from './paid/paid.module';
import { LabModule } from './lab/lab.module';
import { AuthModule } from './auth/auth.module';
import { DiagnosisModule } from './diagnosis/diagnosis.module';
import { LearningModule } from './learning/learning.module';
import { PrioritizationModule } from './prioritization/prioritization.module';
import { IntegrationsModule } from './integrations/integrations.module';
import { DecisionModule } from './decision/decision.module';
import { FunnelModule } from './funnel/funnel.module';
import { QualityControlModule } from './quality/quality-control.module';
import { ToolsModule } from './tools/tools.module';
import { NotificationModule } from './notifications/notification.module';
import { ExportModule } from './export/export.module';
import { AutomationModule } from './automation/automation.module';
import { CollaborationModule } from './collaboration/collaboration.module';
import { ProjectModule } from './project/project.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    OrganicModule,
    PaidModule,
    LabModule,
    DiagnosisModule,
    LearningModule,
    PrioritizationModule,
    IntegrationsModule,
    DecisionModule,
    FunnelModule,
    QualityControlModule,
    ToolsModule,
    NotificationModule,
    ExportModule,
    AutomationModule,
    CollaborationModule,
    ProjectModule,
    HealthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
