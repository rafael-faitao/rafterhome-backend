import { EventEmitter } from "stream";
import { DroneStatus } from "../enums/DroneStatus.enum";
import { Subject } from "rxjs";

// Drone class with y and x coordinates
export default class Drone {
    id: string;
    name: string;
    position: { x: number; y: number };
    status: DroneStatus;
    private trajectory: number[];

    // Emitts speed drone will move in next step
    onDroneUpdate$ = new Subject<number>();

    constructor() {
        this.mockTrajectory();
        this.position = { x: 0, y: 0 };
        this.status = DroneStatus.NOT_STARTED;
    }

    mockTrajectory() {
        // generate totaltime between 10 and 40 seconds
        let totalTime = Math.floor(Math.random() * 30) + 10;

        let trajectory: any[] = Array(10).fill(1);
        totalTime -= 10;
        // trajectory array of randomized distributed totalTime over 10 steps
        for (let i = 0; i < 10; i++) {
            const stepTime = Math.min(6,(Math.floor(Math.random() * (totalTime)) + 1));
            totalTime -= stepTime;
            trajectory[i] = () => {
                setTimeout(() => {
                    this.onDroneUpdate$.next(stepTime);
                }, stepTime * 1000);
            }
        }
        this.trajectory = trajectory;
    }
}