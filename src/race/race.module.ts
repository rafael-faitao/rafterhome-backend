import { Module } from '@nestjs/common';
import { RaceController } from './race.controller';
import { RaceService } from './race.service';
import { RaceGateway } from './race.gateway';

@Module({
  controllers: [RaceController],
  providers: [RaceService, RaceGateway]
})
export class RaceModule {
  // Add the RaceGateway to the providers array
}
