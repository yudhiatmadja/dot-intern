import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findOne(username: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { username } });
  }

  async create(user: Partial<User>): Promise<User> {
    const newUser = this.usersRepository.create(user);
    return this.usersRepository.save(newUser);
  }
 async update(id: number, data: Partial<User>) {
  return this.usersRepository.update(id, data);
}

async save(user: User): Promise<User> {
  return this.usersRepository.save(user);
}
async remove(id: number): Promise<void> {
  await this.usersRepository.delete(id);
}
async findAll(): Promise<User[]> {
  return this.usersRepository.find();
}
}
