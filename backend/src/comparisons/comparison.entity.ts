import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('comparisons')
export class Comparison {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.comparisons, { nullable: true })
  user: User | null;

  // Either a catalog product id or the pasted external URL, kept as plain
  // strings so the same table works for both sides regardless of source.
  @Column()
  sourceA: string;

  @Column()
  sourceB: string;

  @Column('jsonb')
  result: Record<string, unknown>;

  @Column({ default: 'en' })
  locale: string;

  @CreateDateColumn()
  createdAt: Date;
}
