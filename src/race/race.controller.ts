import { Controller, Get, Param, Post, Put } from '@nestjs/common';
import { RaceService } from './race.service';

@Controller('race')
export class RaceController {
    constructor(private readonly raceService: RaceService) {}
    
    @Post('start')
    startNewRace() {
        return this.raceService.startNewRace();
    }

    @Put('launch/:raceId/:droneId')
    launchDrone(@Param('raceId') raceId: string, @Param('droneId') droneId: number) {
        return this.raceService.launchDroneInRace(raceId, droneId);
    }

     @Put('launchAll/:raceId')
    launchAllDrones(@Param('raceId') raceId: string) {
        return this.raceService.launchAllDrones(raceId);
    }
}
