import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { SessionsService } from './session.service.js';
import { SessionsController } from './session.controller.js';

@Module({
  imports: [PrismaService],
  controllers: [SessionsController],
  providers: [SessionsService],
})
export class SessionModule {}
