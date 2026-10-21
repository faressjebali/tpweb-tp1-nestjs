import { Body, Controller, Post } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { TodoMemoryService } from './todo-memory.service.js';
import type { TodoModel } from './todo.model.js';

@Controller({ path: 'todos', version: '1' })
export class TodoMemoryController {
  constructor(private readonly todoMemoryService: TodoMemoryService) {}

  @Post()
  addTodo(@Body() dto: CreateTodoDto): TodoModel {
    return this.todoMemoryService.addTodo(dto);
  }
}
