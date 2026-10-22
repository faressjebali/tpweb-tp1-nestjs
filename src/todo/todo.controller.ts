import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { TodoEntity } from './todo.entity.js';
import { TodoService } from './todo.service.js';

@Controller({ path: 'todos', version: '2' })
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Get()
  getTodos(): Promise<TodoEntity[]> {
    return this.todoService.getTodos();
  }

  @Get(':id')
  getTodoById(@Param('id', ParseIntPipe) id: number): Promise<TodoEntity> {
    return this.todoService.getTodoById(id);
  }

  @Post()
  addTodo(@Body() dto: CreateTodoDto): Promise<TodoEntity> {
    return this.todoService.addTodo(dto);
  }
}
