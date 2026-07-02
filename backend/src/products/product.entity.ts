import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

// Specs are stored as flexible JSON because every product category has
// different attributes (a phone has "RAM", a rice cooker has "capacity").
// The AI extraction step normalizes external data into this same shape.
export interface ProductSpecEntry {
  key: string;
  labelEn: string;
  labelKm: string;
  value: string;
}

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nameEn: string;

  @Column()
  nameKm: string;

  @Column({ nullable: true })
  brand: string;

  @Column()
  category: string;

  @Column('text', { nullable: true })
  descriptionEn: string;

  @Column('text', { nullable: true })
  descriptionKm: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ default: 'USD' })
  currency: string;

  @Column('float', { default: 0 })
  rating: number;

  @Column('int', { default: 0 })
  reviewCount: number;

  @Column({ nullable: true })
  imageUrl: string;

  // Null when the product lives natively in Trov's catalog; set when it
  // was imported by pasting a link from another site.
  @Column({ nullable: true })
  sourceUrl: string;

  @Column('jsonb', { default: [] })
  specs: ProductSpecEntry[];

  // pgvector column for semantic similarity search. TypeORM doesn't have a
  // native 'vector' type, so it's declared and migrated manually — see
  // database/seed.ts for the raw SQL that adds the pgvector extension.
  @Column('float', { array: true, nullable: true })
  embedding: number[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
