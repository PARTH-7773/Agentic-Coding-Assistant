import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { envValidationSchema } from './config/index.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TasksModule } from './modules/tasks/tasks.module.js';
import { PrismaService } from './prisma/prisma.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { SessionModule } from './modules/sessions/session.module.js';
import { WorkspacesModule } from './modules/workspaces/workspaces.module.js';
import { HealthModule } from './modules/health/health.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: envValidationSchema,
      // validationOptions: { abortEarly: false },
    }),
    HealthModule,
    TasksModule,
    PrismaModule,
    SessionModule,
    WorkspacesModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
