import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Comparison } from '../comparisons/comparison.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column({ nullable: true })
  displayName: string;

  // 'km' or 'en' — remembered so the AI verdict can default to the
  // language the shopper actually reads.
  @Column({ default: 'en' })
  preferredLocale: string;

  @OneToMany(() => Comparison, (comparison) => comparison.user)
  comparisons: Comparison[];

  @CreateDateColumn()
  createdAt: Date;
}
