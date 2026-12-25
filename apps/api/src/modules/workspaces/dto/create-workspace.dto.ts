import { IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";


export class CreateWorkspaceDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name!:string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    rootPath!:string

    @IsOptional()
    @IsString()
    @MaxLength(500)
    description?:string
}