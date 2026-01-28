import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TelModule } from './tel/tel.module';

@Module({
  imports: [TelModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
