# Drone Racing Challenge API

A real-time drone racing simulation API built with NestJS and Socket.IO. This application simulates multiple drones racing with real-time position updates and WebSocket communication.

## Features

- 🏁 **Real-time Race Management** - Start races with multiple drones
- 🚁 **Drone Simulation** - Individual drone trajectories with randomized timing
- 🔗 **WebSocket Support** - Real-time race updates via Socket.IO
- 📊 **Race Tracking** - Monitor drone positions and race status
- 🎯 **RESTful API** - HTTP endpoints for race control

## Project Structure

```
src/
├── race/
│   ├── controllers/     # HTTP endpoints
│   ├── services/        # Business logic
│   ├── gateways/        # WebSocket handlers
│   ├── models/          # Entities (Race, Drone)
│   └── enums/           # Status enums
└── main.ts              # Application entry point
```

## API Endpoints

### HTTP Endpoints

- `POST /race/start` - Start a new race
- `PUT /race/launch/:raceId/:droneId` - Launch a specific drone
- `PUT /race/launchAll/:raceId` - Launch all drones in a race

### WebSocket Events

- **Connection**: `ws://localhost:3000/race-server`
- **Join Race**: `joinRace` - Join a race room for updates
- **Leave Race**: `leaveRace` - Leave a race room
- **Race Updates**: `raceUpdate` - Receive real-time race data

## Installation

```bash
$ npm install
```

## Running the Application

```bash
# Development mode
$ npm run start:dev

# Production mode
$ npm run start:prod
```

The API will be available at:
- HTTP: `http://localhost:3000`
- WebSocket: `ws://localhost:3000/race-server`

## Usage Example

### Starting a Race

```bash
curl -X POST http://localhost:3000/race/start
```

### WebSocket Client Example

```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000', {
  path: '/race-server'
});

// Join a race
socket.emit('joinRace', { raceId: '1' });

// Listen for race updates
socket.on('raceUpdate', (data) => {
  console.log('Race update:', data);
});
```

### Launching Drones

```bash
# Launch specific drone
curl -X PUT http://localhost:3000/race/launch/1/0

# Launch all drones
curl -X PUT http://localhost:3000/race/launchAll/1
```

## Race Flow

1. **Start Race** - Creates a new race with 4 drones
2. **Join WebSocket** - Connect to receive real-time updates
3. **Launch Drones** - Individual or all drones can be launched
4. **Track Progress** - Receive position updates via WebSocket
5. **Race Completion** - Notification when all drones finish

## Drone Simulation

Each drone has:
- **Random trajectory** - 10-40 second total race time
- **Step-based movement** - 10 steps with 1-6 seconds each
- **Status management** - NOT_STARTED → IN_FLIGHT → FINISHED

## Technologies

- **NestJS** - Progressive Node.js framework
- **Socket.IO** - Real-time WebSocket communication
- **RxJS** - Reactive programming for observables
- **TypeScript** - Type-safe development

## Development

```bash
# Watch mode
$ npm run start:dev

# Run tests
$ npm run test

# Run e2e tests
$ npm run test:e2e
```

## License

This project is MIT licensed.