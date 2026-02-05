import { Injectable, OnModuleInit } from '@nestjs/common';
import { UsersService } from './modules/users/users.service';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    console.log('SeedService initialized. Attempting to seed admin...');
    try {
        await this.seedAdminUser();
    } catch (error) {
        console.error('Seed execution failed:', error);
    }
  }

  private async seedAdminUser() {
    const adminUsername = this.configService.get<string>('ADMIN_USERNAME') || 'admin';
    console.log(`Checking for user: ${adminUsername}`);
    const adminUser = await this.usersService.findOne(adminUsername);

    if (!adminUser) {
      console.log('Seeding initial admin user...');
      const password = this.configService.get<string>('ADMIN_PASSWORD') || 'password123';
      const hashedPassword = await bcrypt.hash(password, 10);

      await this.usersService.create({
        username: adminUsername,
        fullName: 'Yudhi Admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin',
      });
      console.log('Admin user seeded successfully.');
    } else {
      if (adminUser.fullName !== 'Yudhi Admin') {
          adminUser.fullName = 'Yudhi Admin';
          await this.usersService.update(adminUser.id, { fullName: adminUser.fullName }); 
          console.log('Admin user updated with full name.');
      }
    }
  }
}
