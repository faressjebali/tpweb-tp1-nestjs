import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { Paginated, paginate } from '../common/dto/pagination.dto.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { SearchTodoDto } from './dto/search-todo.dto.js';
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

  /**
   * (name OU description contient `search`) ET status = `status`, paginé.
   * Les deux critères sont optionnels.
   */
  getTodos({
    search,
    status,
    ...pagination
  }: SearchTodoDto): Promise<Paginated<TodoEntity>> {
    const queryBuilder = this.todoRepository
      .createQueryBuilder('todo')
      .orderBy('todo.id', 'ASC');

    if (status) {
      queryBuilder.andWhere('todo.status = :status', { status });
    }
    if (search) {
      queryBuilder.andWhere(
        new Brackets((qb) =>
          qb
            .where('todo.name LIKE :search', { search: `%${search}%` })
            .orWhere('todo.description LIKE :search'),
        ),
      );
    }
    return paginate(queryBuilder, pagination);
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
