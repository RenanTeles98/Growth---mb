import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InstagramService } from './instagram.service';
import { MetaAdsService } from './meta-ads.service';
import { DataIntegrationService } from './data-integration.service';

@Injectable()
export class SyncScheduler {
    private readonly logger = new Logger(SyncScheduler.name);

    constructor(
        private instagramService: InstagramService,
        private metaAdsService: MetaAdsService,
        private dataIntegrationService: DataIntegrationService,
    ) { }

    /**
     * Daily sync at 6 AM
     */
    @Cron(CronExpression.EVERY_DAY_AT_6AM)
    async handleDailySync() {
        this.logger.log('Starting daily sync job...');

        try {
            const dataSources = await this.dataIntegrationService.getAllActiveDataSources();

            for (const source of dataSources) {
                await this.syncDataSource(source);
            }

            this.logger.log(`Daily sync completed. Synced ${dataSources.length} data sources.`);
        } catch (error) {
            this.logger.error('Error in daily sync job:', error);
        }
    }

    /**
     * Hourly health check (optional - for monitoring)
     */
    @Cron(CronExpression.EVERY_HOUR)
    async handleHealthCheck() {
        this.logger.debug('Running health check on data sources...');

        try {
            const dataSources = await this.dataIntegrationService.getAllActiveDataSources();
            const errorSources = dataSources.filter((s: any) => s.status === 'ERROR');

            if (errorSources.length > 0) {
                this.logger.warn(`Found ${errorSources.length} data sources with errors`);
                // Could send alerts here
            }
        } catch (error) {
            this.logger.error('Error in health check:', error);
        }
    }

    /**
     * Sync individual data source with retry logic
     */
    private async syncDataSource(source: any, retryCount = 0) {
        const maxRetries = 3;

        try {
            this.logger.log(`Syncing ${source.platform} (${source.id})...`);

            if (source.platform === 'INSTAGRAM') {
                await this.instagramService.fetchMetrics(source.id);
            } else if (source.platform === 'META_ADS') {
                await this.metaAdsService.fetchMetrics(source.id);
            }

            this.logger.log(`Successfully synced ${source.platform} (${source.id})`);
        } catch (error) {
            this.logger.error(`Error syncing ${source.platform} (${source.id}):`, error);

            // Retry logic
            if (retryCount < maxRetries) {
                this.logger.log(`Retrying ${source.platform} (${source.id})... Attempt ${retryCount + 1}/${maxRetries}`);
                await this.delay(5000 * (retryCount + 1)); // Exponential backoff
                await this.syncDataSource(source, retryCount + 1);
            } else {
                this.logger.error(`Failed to sync ${source.platform} after ${maxRetries} retries`);

                // Update status to ERROR
                await this.dataIntegrationService.updateDataSourceStatus(source.id, 'ERROR');
            }
        }
    }

    /**
     * Manual sync trigger (can be called from API)
     */
    async triggerManualSync(userId: string) {
        this.logger.log(`Manual sync triggered for user ${userId}`);

        const dataSources = await this.dataIntegrationService.getDataSourcesByUser(userId);

        for (const source of dataSources) {
            await this.syncDataSource(source);
        }

        return { synced: dataSources.length };
    }

    /**
     * Utility: delay function
     */
    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
