import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dtos/create.user.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entitiy";
import { Repository } from "typeorm";

const usersData: {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  gender: "Male" | "Female";
  phoneNumber: string;
  country?: string;
  status: boolean;
  password: string;
}[] = [
  {
    id: 1,
    firstname: "John Doe",
    lastname: "Json",
    email: "john@example.com",
    gender: "Male",
    phoneNumber: "94779773225",
    country: "USA",
    status: false,
    password: "12345678",
  },
  {
    id: 2,
    firstname: "Erick Json",
    lastname: "Json",
    email: "erickn@example.com",
    gender: "Male",
    phoneNumber: "94779773225",
    country: "UK",
    status: true,
    password: "12345678",
  },
  {
    id: 3,
    firstname: "Belena Json",
    lastname: "Json",
    email: "belann@example.com",
    gender: "Female",
    phoneNumber: "94779773225",
    country: "USSR",
    status: true,
    password: "12345678",
  },
  {
    id: 1,
    firstname: "Velentina Joseph",
    lastname: "Json",
    email: "valen@example.com",
    gender: "Female",
    phoneNumber: "94779773225",
    country: "USA",
    status: true,
    password: "12345678",
  },
];

@Injectable()
export class UsersService {
  usersData = usersData;

  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  public async findAll(): Promise<User[]> {
    return await this.userRepository.find()
    //return this.usersData;
  }

  public async findOne(id: number): Promise<any> {
    const user = await this.userRepository.findOne({
      where: { id },
    });
    return user;
   // return this.usersData.find((user) => user.id === id);
  }

  public async create(userDto: CreateUserDto): Promise<any> {
    const userEmail = await this.userRepository.findOne({
      where: { email: userDto.email },
    });

    const userPhone = await this.userRepository.findOne({
      where: { phoneNumber: userDto.phoneNumber },
    });

    if (userEmail) {
      return "User email is already registered";
    }
    if (userPhone) {
      return "User phone already registered";
    }

    const newUser = this.userRepository.create(userDto);
    return await this.userRepository.save(newUser);
  }

  update(id: number, user: any): void {
    const index = this.usersData.findIndex((user) => user.id === id);
    this.usersData[index] = { ...this.usersData[index], ...user };
  }

  remove(id: number, user: any): void {
    const index = this.usersData.findIndex((user) => user.id === id);
    this.usersData[index] = user;
  }
}
