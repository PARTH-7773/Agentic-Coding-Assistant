import {
  IsNotEmpty,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  @MinLength(5)
  description!: string;

  @IsUUID()
  workspaceId: string;
}
