import { describe, expect, it } from 'vitest';
import { TasksService } from './tasks.service.js';

describe('TasksService', () => {
  let tasksService: TasksService;

  tasksService = new TasksService();

  describe('createTask', () => {
    it('should create a task successfully', () => {
      const task = tasksService.createTask(
        'Build task management workflow',
        '550e8400-e29b-41d4-a716-446655440000',
      );

      expect(task).toBeDefined();
      expect(task.sucess).toBe(true);
      expect(task.description).toBe('Build task management workflow');
      expect(task.workspaceId).toBe('550e8400-e29b-41d4-a716-446655440000');
      expect(task.status).toBe('queued');
      expect(task.message).toBe('Tasks request validation successfully.');
      expect(task.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
      expect(task.createdAt).toBeInstanceOf(Date);
    });
  });
});
