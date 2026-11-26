import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AppModule } from '../app.module.ts';
import { AuditInterceptor, AuditTrail } from './audit.interceptor.ts';
import { AuditController, StaffController } from './staff.controller.ts';

/** The shop with staff pages behind a bearer token and a global audit interceptor. */
@Module({
  imports: [AppModule],
  controllers: [StaffController, AuditController],
  providers: [AuditTrail, { provide: APP_INTERCEPTOR, useClass: AuditInterceptor }],
})
export class StaffModule {}
