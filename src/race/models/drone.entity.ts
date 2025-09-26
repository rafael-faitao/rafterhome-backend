import { EventEmitter } from "stream";
import { DroneStatus } from "../enums/DroneStatus.enum";
import { concatMap, Subject, tap } from "rxjs";

// Drone class with y and x coordinates
export default class Drone {
    id: number;
    name: string;
    position: { x: number; y: number };
    status: DroneStatus;
    trajectory: number[];
    private currentStep: number = 0;

    // Emits speed drone will move in next step
    onDroneUpdate$ = new Subject<number>();

    constructor(id: number) {
        this.id = id;
        this.position = { x: 0, y: 0 };
        this.status = DroneStatus.NOT_STARTED;
    }

    launch() {
        this.mockTrajectory();  
        this.startTrajectoryStream();
    }

    mockTrajectory() {
        this.status = DroneStatus.IN_FLIGHT;
        // generate totaltime between 10 and 40 seconds
        let totalTime = Math.floor(Math.random() * 30) + 10;

        totalTime -= 10;

        this.trajectory = [];
        // trajectory array of randomized distributed totalTime over 10 steps
        for (let i = 0; i < 10; i++) {
            let stepTime = 1; // at least one second per step

            if (totalTime > 0) {
                stepTime = Math.min(6,(Math.floor(Math.random() * (totalTime)) + 1));
                totalTime -= stepTime;
            }
            this.trajectory.push(stepTime);
        }
    }

    private startTrajectoryStream() {
    // Create observable from trajectory array
    const trajectory$ = new Subject<{ step: number, duration: number }>();
    
    // Process each step with proper timing
    trajectory$.pipe(
        concatMap(({ step, duration }) => {
            return new Promise(resolve => {
                    // Emit the update
                    this.onDroneUpdate$.next(duration);
                    
                    // Update position
                    this.position.x += 10;
                    
                    console.log(`Step ${step}: ${duration}ms, Position: ${this.position.x}`);
                    
                    // Wait for step duration
                    setTimeout(() => resolve(null), Math.max(500, duration));
                });
            }),
            tap(() => {
                // Check if finished
                if (this.currentStep >= this.trajectory.length) {
                    this.status = DroneStatus.FINISHED;
                    console.log(`Drone ${this.id} finished race!`);
                }
            })
        ).subscribe();
        
        // Emit each trajectory step
        this.trajectory.forEach((stepTime, index) => {
            trajectory$.next({ 
                step: index + 1, 
                duration: stepTime * 1000 
            });
        });
        
        trajectory$.complete();
    }

    updateSpeed() {
        if (this.currentStep < this.trajectory.length) {
            const stepSpeed = this.trajectory[this.currentStep] * 1000;
            this.onDroneUpdate$.next(stepSpeed);
            this.currentStep++;

            setTimeout(() => {
                this.updateSpeed();
            }, Math.max(500, stepSpeed));
        }
    }
}