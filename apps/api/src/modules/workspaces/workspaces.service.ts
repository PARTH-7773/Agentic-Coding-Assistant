import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateWorkspaceDto } from './dto/create-workspace.dto.js';

@Injectable()
export class WorkspacesService {
  constructor(private readonly prisma: PrismaService) {}

  async createWorkspace(dto: CreateWorkspaceDto) {
    const existingWorkspace = await this.prisma.workspace.findFirst({
      where: {
        rootPath: dto.rootPath,
      },
    });

    if (existingWorkspace) {
      throw new ConflictException({
        success: false,
        message: 'A workspace with this root path already exist.',
        statusCode: 409,
      });
    }
    return this.prisma.workspace.create({
      data: {
        name: dto.name,
        rootPath: dto.rootPath,
        description: dto.description,
      },
    });
  }

  async getAllWorkspaces() {
    return await this.prisma.workspace.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async getWorkspacesById(id: string) {
    const workspace = await this.prisma.workspace.findUnique({
      where: { id },
    });

    if (!workspace) {
      throw new NotFoundException('Workspace not found.');
    }

    return workspace;
  }
}
