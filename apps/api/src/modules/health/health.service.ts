import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  health() {
    return {
      sucess: true,
      message: 'All good',
      createdAt: new Date(),
    };
  }
}
