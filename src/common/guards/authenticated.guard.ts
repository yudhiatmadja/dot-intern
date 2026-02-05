import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class AuthenticatedGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    // Check if session exists and has user
    if ((request.session as any).user) {
        return true;
    }
    const response = context.switchToHttp().getResponse();
    // If not authenticated, redirect to login
    response.redirect('/auth/login');
    return false; 
  }
}
