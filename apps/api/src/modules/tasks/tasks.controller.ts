import { Body, Controller, Post } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { TasksService } from './tasks.service.js';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() createtaskDto: CreateTaskDto) {
    return this.tasksService.createTask(
      createtaskDto.description,
      createtaskDto.workspaceId,
    );

    // return {
    //   message: 'Tasks request validation successfully.',
    //   data: createtaskDto,
    // };
  }
}
