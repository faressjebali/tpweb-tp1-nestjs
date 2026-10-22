import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { todoNotFoundMessage } from './todo.constants.js';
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

  getTodos(): Promise<TodoEntity[]> {
    return this.todoRepository.find({ order: { id: 'ASC' } });
  }

  async getTodoById(id: number): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOneBy({ id });
    if (!todo) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    return todo;
  }
}
