import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { StatusEnum } from './todo-status.enum.js';

@Entity()
export class TodoEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 10 })
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'enum', enum: StatusEnum, default: StatusEnum.EN_ATTENTE })
  status: StatusEnum;

  @CreateDateColumn({ update: false })
  createdAt: Date;
}
