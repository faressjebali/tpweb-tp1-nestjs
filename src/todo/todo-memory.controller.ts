import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { TodoMemoryService } from './todo-memory.service.js';
import type { TodoModel } from './todo.model.js';

@Controller({ path: 'todos', version: '1' })
export class TodoMemoryController {
  constructor(private readonly todoMemoryService: TodoMemoryService) {}

  @Get()
  getTodos(): TodoModel[] {
    return this.todoMemoryService.getTodos();
  }

  @Get(':id')
  getTodoById(@Param('id', ParseUUIDPipe) id: string): TodoModel {
    return this.todoMemoryService.getTodoById(id);
  }

  @Post()
  addTodo(@Body() dto: CreateTodoDto): TodoModel {
    return this.todoMemoryService.addTodo(dto);
  }
}
