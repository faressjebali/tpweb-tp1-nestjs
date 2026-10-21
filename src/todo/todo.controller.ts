import { Body, Controller, Post } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { TodoEntity } from './todo.entity.js';
import { TodoService } from './todo.service.js';

@Controller({ path: 'todos', version: '2' })
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  addTodo(@Body() dto: CreateTodoDto): Promise<TodoEntity> {
    return this.todoService.addTodo(dto);
  }
}
