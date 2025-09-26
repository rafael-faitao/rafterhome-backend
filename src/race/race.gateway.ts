import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable, OnModuleInit } from '@nestjs/common';

@WebSocketGateway({
    path: '/race-server',
    cors: {
        origin: '*',
    },
})
@Injectable()
export class RaceGateway implements OnModuleInit {
  @WebSocketServer()
  server: Server;

  onModuleInit() {
    console.log('RaceGateway initialized');

    this.server.on('connection', (socket: Socket) => {
      console.log(`Client connected: ${socket.id}`);
    });
  }

  @SubscribeMessage('joinRace')
  handleJoinRace(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { raceId: string }
  ) {
    client.join(`race-${data.raceId}`);
    return { event: 'joinedRace', data: { raceId: data.raceId } };
  }

  // Method to broadcast race updates to all clients in a specific race room
  broadcastRaceUpdate(raceId: string, update: any) {
    console.log('update', update);
    this.server.to(`race-${raceId}`).emit('drone_update', update);
  }

  // Method to broadcast to a specific race when it finishes
  broadcastRaceFinished(raceId: string, results: any) {
    this.server.to(`race-${raceId}`).emit('raceFinished', results);
  }
}