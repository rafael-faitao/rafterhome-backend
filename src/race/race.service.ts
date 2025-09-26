import { Injectable } from '@nestjs/common';
import Race from './models/race.entity';
import Drone from './models/drone.entity';
import { RaceGateway } from './race.gateway';
import { DroneStatus } from './enums/DroneStatus.enum';

@Injectable()
export class RaceService {
  activeRaces: Race[] = [];

  subscriptions: any[] = [];

  constructor(private raceGateway: RaceGateway) {
    this.raceGateway = raceGateway;
  }

  startNewRace() {
    const newRace = new Race();
    newRace.id = this.activeRaces.length + 1 + '';
    newRace.drones = [new Drone(0), new Drone(1), new Drone(2), new Drone(3)];
    newRace.status = 'in_progress';
    this.activeRaces.push(newRace);
    console.log('RaceGateway initialized');

    return newRace;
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
        drones: droneUpdates,
      });
    }
  }

  getRace(id: string) {
    return this.activeRaces.find((race) => race.id === id);
  }

  launchDroneInRace(raceId: string, droneId: number) {
    const race = this.getRace(raceId);
    if (race) {
      const drone = race.drones.find((d) => d.id == droneId);
      if (drone && drone?.status === DroneStatus.NOT_STARTED) {
        drone.launch();
        const droneSub = drone.onDroneUpdate$.subscribe(
          (timeToComplete: number) => {
            this.raceGateway.broadcastRaceUpdate(raceId, {
              type: 'drone_update',
              droneId: drone.id,
              timeToComplete,
            });
          },
        );

        this.subscriptions.push({ raceId: race.id, droneSub });
      }
    }
  }

  launchAllDrones(raceId: string) {
    const race = this.getRace(raceId);

    if (race) {
      const drone = race.drones.find((d) => d.status === DroneStatus.IN_FLIGHT);

      if (drone) {
        // Some drones are already in flight; do not launch all
        return;
      }

      race.drones.forEach((drone) => {
        drone.launch();
        const droneSub = drone.onDroneUpdate$.subscribe(
          (timeToComplete: number) => {
            this.raceGateway.broadcastRaceUpdate(raceId, {
              type: 'drone_update',
              droneId: drone.id,
              timeToComplete,
            });
          },
        );

        this.subscriptions.push({ raceId: race.id, droneSub });
      });
    }
  }

  endRace(raceId: string) {
    this.subscriptions
      .filter((sub) => sub.raceId === raceId)
      .forEach((sub) => sub.droneSub.unsubscribe());

    this.subscriptions = this.subscriptions.filter(
      (sub) => sub.raceId !== raceId,
    );
  }
}
