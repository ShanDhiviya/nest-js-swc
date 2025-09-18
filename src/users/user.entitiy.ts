import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity, JoinColumn, OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Profile } from '../profile/profile.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({
    type: "varchar",
    length: 100,
    nullable: false,
  })
  firstname: string;

  @Column({
    type: "varchar",
    length: 100,
    nullable: false,
  })
  lastname: string;

  @Column({
    type:"varchar",
    length: 100,
    nullable: true,
  })
  username:string;

  @Column({
    type: "varchar",
    length: 100,
    nullable: false,
    unique: true,
  })
  email: string;

  @Column({
    type: "varchar",
    length: 100,
    nullable: false,
  })
  password: string;


  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    const salt = await bcrypt.genSalt();
    this.password = await bcrypt.hash(this.password, salt);
  }

  @OneToOne(() => Profile)
  @JoinColumn()
  profile?:Profile;

  @Column({
    type: "boolean",
    default: false,
  })
  status: boolean;

}
