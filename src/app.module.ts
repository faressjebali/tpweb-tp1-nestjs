import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CommonModule } from './common/common.module.js';
import { DemoModule } from './demo/demo.module.js';

@Module({
  imports: [CommonModule, DemoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
