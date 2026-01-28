import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request, BadRequestException, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { ProjectService } from './project.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('projects')
@UseGuards(JwtAuthGuard)
export class ProjectController {
    constructor(private projectService: ProjectService) { }

    @Get()
    async getUserProjects(@Request() req) {
        return this.projectService.getUserProjects(req.user.userId);
    }

    @Get('active')
    async getActiveProject(@Request() req) {
        return this.projectService.getActiveProject(req.user.userId);
    }

    @Get(':id')
    async getProject(@Request() req, @Param('id') id: string) {
        return this.projectService.getProject(id, req.user.userId);
    }

    @Post()
    async createProject(@Request() req, @Body() data: any) {
        try {
            return this.projectService.createProject(req.user.userId, data);
        } catch (error) {
            // Prisma validation error
            if (error.constructor.name === 'PrismaClientValidationError') {
                throw new BadRequestException({
                    statusCode: 400,
                    message: 'Dados inválidos para criação do projeto',
                    error: 'Database Validation Error'
                });
            }

            // Prisma known request error (unique constraint, etc)
            if (error.code === 'P2002') {
                throw new ConflictException({
                    statusCode: 409,
                    message: 'Já existe um projeto com este nome',
                    error: 'Duplicate Project'
                });
            }

            // Generic error
            console.error('[CONTROLLER] Unexpected error in createProject:', error);
            throw new InternalServerErrorException({
                statusCode: 500,
                message: 'Erro ao criar projeto. Nossa equipe foi notificada.',
                error: 'Internal Server Error'
            });
        }
    }

    @Put(':id')
    async updateProject(
        @Request() req,
        @Param('id') id: string,
        @Body() data: any
    ) {
        return this.projectService.updateProject(id, req.user.userId, data);
    }

    @Put(':id/activate')
    async setActiveProject(@Request() req, @Param('id') id: string) {
        return this.projectService.setActiveProject(id, req.user.userId);
    }

    @Delete(':id')
    async deleteProject(@Request() req, @Param('id') id: string) {
        return this.projectService.deleteProject(id, req.user.userId);
    }
}
