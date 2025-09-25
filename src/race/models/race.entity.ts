import Drone from "./drone.entity";

export default class Race {
    id: string;
    drones: Drone[];
    status: 'waiting' | 'in_progress' | 'finished';
}
