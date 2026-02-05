import { Controller, Get, Post, Body, Render, Res, Req, UseFilters, Redirect } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response, Request } from 'express';
import { LoginDto } from './dto/login.dto'; 

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('login')
  @Render('auth/login')
  loginPage(@Req() req: Request, @Res() res: Response) {
    // If already logged in, redirect to dashboard
    if ((req.session as any).user) {
        return res.redirect('/dashboard');
    }
    return { title: 'Login', error: req.query.error };
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto, @Req() req: Request, @Res() res: Response) {
    const user = await this.authService.validateUser(loginDto.username, loginDto.password);
    if (user) {
      (req.session as any).user = user;
      return res.redirect('/dashboard');
    } else {
      return res.render('auth/login', { 
          title: 'Login', 
          error: 'Invalid username or password' 
      });
    }
  }

  @Post('logout')
  logout(@Req() req: Request, @Res() res: Response) {
    req.session.destroy((err) => {
        res.redirect('/auth/login');
    });
  }
}
