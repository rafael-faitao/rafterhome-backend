import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable } from '@nestjs/common';
import { RaceService } from './race.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
@Injectable()
export class RaceGateway {
  @WebSocketServer()
  server: Server;

  constructor(private raceService: RaceService) {}

  @SubscribeMessage('joinRace')
  handleJoinRace(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { raceId: string }
  ) {
    client.join(`race-${data.raceId}`);
    return { event: 'joinedRace', data: { raceId: data.raceId } };
  }

  @SubscribeMessage('leaveRace')
  handleLeaveRace(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { raceId: string }
  ) {
    client.leave(`race-${data.raceId}`);
    return { event: 'leftRace', data: { raceId: data.raceId } };
  }

  // Method to broadcast race updates to all clients in a specific race room
  broadcastRaceUpdate(raceId: string, update: any) {
    this.server.to(`race-${raceId}`).emit('raceUpdate', update);
  }

  // Method to broadcast to a specific race when it finishes
  broadcastRaceFinished(raceId: string, results: any) {
    this.server.to(`race-${raceId}`).emit('raceFinished', results);
  }
}