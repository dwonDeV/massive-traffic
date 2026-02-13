import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('comment')
export class Comment {
  @PrimaryColumn({ type: 'bigint' })
  pk: number;

  @Column({ type: 'text' })
  content: string;
}
