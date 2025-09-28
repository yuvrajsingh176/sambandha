import { Module } from '@nestjs/common';
import { AuthService } from './Providers/auth.service';
import { AuthController } from './auth.controller';

@Module({
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule {}
