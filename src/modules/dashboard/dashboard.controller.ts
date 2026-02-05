import { Controller, Get, Render, UseGuards, Req } from '@nestjs/common';
import { AuthenticatedGuard } from '../../common/guards/authenticated.guard';

@Controller('dashboard')
@UseGuards(AuthenticatedGuard)
export class DashboardController {
  
  @Get()
  @Render('dashboard')
  getDashboard(@Req() req) {
    return { 
        title: 'Dashboard', 
        user: req.session.user 
    };
  }
}
