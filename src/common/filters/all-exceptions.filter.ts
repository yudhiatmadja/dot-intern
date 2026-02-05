import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    if (response.headersSent) {
      return;
    }

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal Server Error';

    let errorMessage = 'An unexpected error occurred';
    if (typeof message === 'object' && message !== null && 'message' in message) {
        errorMessage = (message as any).message;
        if (Array.isArray(errorMessage)) {
             errorMessage = errorMessage.join(', ');
        }
    } else if (typeof message === 'string') {
        errorMessage = message;
    }

    // For API endpoints (if any detailed JSON is needed, though requirement says render page)
    // But requirement says "Tampilkan error secara user-friendly di page"
    // We will render an 'error' view.
    
    // Check if request is for API (if we have api endpoints mixed in)
    // Requirement says: "API Endpoint (Untuk Testing)" -> they might expect JSON.
    // "Page Rendering -> Semua response ke user harus berupa HTML page"
    // So we can check if the route starts with /api to return JSON, otherwise HTML.
    
    if (request.url.startsWith('/api')) {
        response.status(status).json({
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            message: errorMessage,
        });
        return;
    }

    response.status(status).render('error', {
      statusCode: status,
      errorMessage,
      path: request.url,
    });
  }
}
