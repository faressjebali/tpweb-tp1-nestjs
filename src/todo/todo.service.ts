import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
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

  async updateTodo(id: number, dto: UpdateTodoDto): Promise<TodoEntity> {
    // preload charge le todo existant et y applique les nouvelles valeurs.
    const todo = await this.todoRepository.preload(Object.assign({ id }, dto));
    if (!todo) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    return this.todoRepository.save(todo);
  }

  async deleteTodo(id: number): Promise<void> {
    const { affected } = await this.todoRepository.delete(id);
    if (!affected) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
  }

  async softDeleteTodo(id: number): Promise<TodoEntity> {
    const todo = await this.getTodoById(id);
    return this.todoRepository.softRemove(todo);
  }

  async restoreTodo(id: number): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOne({
      where: { id },
      withDeleted: true,
    });
    if (!todo?.deletedAt) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    return this.todoRepository.recover(todo);
  }
}
