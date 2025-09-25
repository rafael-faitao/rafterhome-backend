import { Controller, Get, Param, Put } from '@nestjs/common';
import { RaceService } from './race.service';

@Controller('race')
export class RaceController {
    constructor(private readonly raceService: RaceService) {}
    
    @Put('/start')
    startNewRace() {
        return this.raceService.startNewRace();
    }

    @Get('/:id')
    getRace(@Param('id') id: string) {
        return this.raceService.getRace(id);
    }
}
