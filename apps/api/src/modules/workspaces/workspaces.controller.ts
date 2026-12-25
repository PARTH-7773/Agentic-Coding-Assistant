import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';

import { WorkspacesService } from './workspaces.service.js';
import { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import { createApiResponese } from '../../common/utils/api-response.util.js';

@Controller('workspaces')
export class WorkspacesController {
  constructor(private readonly workspaceService: WorkspacesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createWorkspaces(
    @Body() dto: CreateWorkspaceDto,
    @Req() request: Request,
  ) {
    const workspace = await this.workspaceService.createWorkspace(dto);

    return createApiResponese(
      HttpStatus.CREATED,
      'Workspace created successfully.',
      workspace,
    );
  }

  @Get()
  async getAllWorkspaces(@Req() request: Request) {
    const workspaces = await this.workspaceService.getAllWorkspaces();

    return createApiResponese(
      HttpStatus.OK,
      'Workspaces fetched successfully',
      workspaces,
    );
  }

  @Get(':id')
  async getWorkspaceById(@Param('id') id: string, @Req() request: Request) {
    const workspace = await this.workspaceService.getWorkspacesById(id);

    return createApiResponese(
      HttpStatus.OK,
      'Workspace retrieved successfully.',
      workspace,
    );
  }
}
