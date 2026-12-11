import { RoomBasicInfo } from "~~/shared/types";

export default defineEventHandler<RoomBasicInfo>((event) => {
  const room = getRoom(getRouterParam(event, 'code') ?? '')

  if (!room) {
    throw createError({ statusCode: 404, statusMessage: 'Room not found' })
  }

  const playerId = getQuery(event).playerId;
  const me = typeof playerId === 'string'
    ? room.players.find(p => p.id === playerId)
    : undefined;
  const host = room.players.find(p => p.id === room.hostId)

  return {
    code: room.code,
    songId: room.songId,
    track: room.track,
    artist: room.artist,
    hostNickname: host?.nickname ?? '',
    hasPassword: room.password !== null,
    status: room.status,
    playerCount: room.players.length,
    full: room.players.length >= 2,
    me: me ? { nickname: me.nickname, isHost: room.hostId === me.id } : null
  }
})