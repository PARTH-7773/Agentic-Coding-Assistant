import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
  createTask(description: string, workspaceId: string) {
    return {
      id: crypto.randomUUID(),
      sucess: true,
      description,
      workspaceId,
      status: 'queued',
      message: 'Tasks request validation successfully.',
      createdAt: new Date(), 
    };
  }
}
