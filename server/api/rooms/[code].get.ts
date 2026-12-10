import { RoomBasicInfo } from "~~/server/utils/rooms"

export default defineEventHandler<RoomBasicInfo>((event) => {
  const room = getRoom(getRouterParam(event, 'code') ?? '')

  if (!room) {
    throw createError({ statusCode: 404, statusMessage: 'Room not found' })
  }

  return {
    code: room.code,
    songId: room.songId,
    track: room.track,
    artist: room.artist,
    hasPassword: room.password !== null,
    status: room.status,
    playerCount: room.players.length,
    full: room.players.length >= 2,
  }
})