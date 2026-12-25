import { Module } from '@nestjs/common';
import { SessionsService } from './session.service.js';
import { SessionsController } from './session.controller.js';
import { PrismaModule } from '../../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [SessionsController],
  providers: [SessionsService],
})
export class SessionModule {}
