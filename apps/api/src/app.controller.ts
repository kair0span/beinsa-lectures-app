import { Controller, Get } from '@nestjs/common';
import {
  AllowAnonymous,
  Session,
  type UserSession,
} from '@thallesp/nestjs-better-auth';

@Controller()
export class AppController {
  @AllowAnonymous()
  @Get('/')
  hello() {
    return { ok: true, service: 'api' };
  }

  @Get('/me')
  me(@Session() session: UserSession) {
    return session;
  }
  @AllowAnonymous()
  @Get('/public')
  publicRoute() {
    return { message: 'anyone can read this' };
  }
}
