import { Module } from '@nestjs/common';
import { TelService } from './tel.service';

@Module({
  controllers: [],
  providers: [TelService],
})
export class TelModule {}
