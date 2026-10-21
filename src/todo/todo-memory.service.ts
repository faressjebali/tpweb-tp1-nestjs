import { Inject, Injectable } from '@nestjs/common';
import * as uuid from 'uuid';
import { UUID } from '../common/uuid.constants.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { StatusEnum } from './todo-status.enum.js';
import { TodoModel } from './todo.model.js';

/** Version 1 : les todos sont stockés en mémoire. */
@Injectable()
export class TodoMemoryService {
  private todos: TodoModel[] = [];

  constructor(@Inject(UUID) private readonly uuidLib: typeof uuid) {}

  addTodo(dto: CreateTodoDto): TodoModel {
    const todo: TodoModel = {
      id: this.uuidLib.v4(),
      name: dto.name,
      description: dto.description,
      status: dto.status ?? StatusEnum.EN_ATTENTE,
      createdAt: new Date(),
    };
    this.todos.push(todo);
    return todo;
  }
}
