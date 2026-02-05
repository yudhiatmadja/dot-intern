import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async validateUser(username: string, pass: string): Promise<any> {
    console.log(`Validating user: ${username}`);
    const user = await this.usersService.findOne(username);
    
    if (!user) {
        console.log('User not found');
        return null;
    }

    const isMatch = await bcrypt.compare(pass, user.password);
    console.log(`Password match: ${isMatch}`);

    // Check if user exists and password matches
    if (user && isMatch) {
      const { password, ...result } = user;
      return result; // result now includes fullName
    }
    
    return null;
  }
}
