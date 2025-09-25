import { Injectable } from '@nestjs/common';
import Race from './models/race.entity';
import Drone from './models/drone.entity';
import { RaceGateway } from './race.gateway';
import { DroneStatus } from './enums/DroneStatus.enum';

@Injectable()
export class RaceService {
    activeRaces: Race[] =[];
    private raceGateway: RaceGateway;

    constructor(raceGateway: RaceGateway) {
        this.raceGateway = raceGateway;
    }

    startNewRace() {
        const newRace = new Race();
        newRace.id = this.activeRaces.length + 1 + '';
        newRace.drones = [new Drone(), new Drone(), new Drone(), new Drone()];
        newRace.status = 'in_progress';
        this.activeRaces.push(newRace);
        this.scheduleUpdates(newRace.drones);
        return newRace.id;
    }

    scheduleUpdates(drones: Drone[]) {
        drones.forEach(drone => {

        });
    }

     // Method to simulate race progress and broadcast updates
    updateRaceProgress(raceId: string, droneUpdates: any[]) {
        const race = this.getRace(raceId);
        if (race && this.raceGateway) {
            // Update race data
            race.drones = droneUpdates;
            
            // Broadcast to clients in this race room
            this.raceGateway.broadcastRaceUpdate(raceId, {
                type: 'progress_update',
                drones: droneUpdates
            });
        }
    }

    getRace(id: string) {
        return this.activeRaces.find(race => race.id === id);
    }

    launchDroneInRace(raceId: string, droneId: string) {
        const race = this.getRace(raceId);
        if (race) {
            const drone = race.drones.find(d => d.id === droneId);
            if (drone) {
                drone.status = DroneStatus.IN_FLIGHT;
                this.raceGateway.broadcastRaceUpdate(raceId, {
                    type: 'drone_launched',
                    drone
                });
            }
        }
    }
}
