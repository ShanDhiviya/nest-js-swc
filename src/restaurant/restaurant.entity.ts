import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Restaurant {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column()
  name: string;

  @Column()
  address: string;

  @Column()
  phoneNumber: string;

  @Column()
  cuisineType: string;

  @Column({ type: 'float' })
  rating: number;

  @Column({ default: true })
  isOpen: boolean;
}
