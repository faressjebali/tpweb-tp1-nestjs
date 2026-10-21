import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { TodoEntity } from './todo.entity.js';

/** Version 2 : les todos sont persistés en base via TypeORM. */
@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todoRepository: Repository<TodoEntity>,
  ) {}

  addTodo(dto: CreateTodoDto): Promise<TodoEntity> {
    return this.todoRepository.save(this.todoRepository.create(dto));
  }
}
