import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { SessionsService } from './session.service.js';
import { CreateSessionDto } from './dto/create-session.dto.js';

@Controller('session')
export class SessionsController {
  constructor(private readonly sessionService: SessionsService) {}

  @Post()
  createSession(@Body() dto: CreateSessionDto) {
    return this.sessionService.createSession(dto);
  }

  @Get(':id')
  getSessionById(@Param('id') id:string){
   return this.sessionService.getSessionById(id)
  }
}
