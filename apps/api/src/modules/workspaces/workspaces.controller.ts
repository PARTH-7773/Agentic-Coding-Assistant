import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { WorkspacesService } from "./workspaces.service.js";
import { CreateWorkspaceDto } from "./dto/create-workspace.dto.js";


@Controller('workspaces')
export class WorkspacesController {
    constructor(private readonly workspaceService:WorkspacesService){}

    @Post()
    createWorkspaces(@Body() dto:CreateWorkspaceDto){
        return this.workspaceService.createWorkspace(dto)
    }


    @Get()
    getAllWorkspaces(){
        return this.workspaceService.getAllWorkspaces()
    }

    @Get(":id")
    getWorkspaceById(@Param('id') id:string){
        return this.workspaceService.getWorkspacesById(id);
    }
}