export default defineEventHandler((event) => {
  const room = getRoom(getRouterParam(event, 'code') ?? '')

  if (!room) {
    throw createError({ statusCode: 404, statusMessage: 'Room not found' })
  }

  // tylko to, co gość ma prawo wiedzieć przed dołączeniem
  return {
    code: room.code,
    songId: room.songId,
    hasPassword: room.password !== null,
    status: room.status,
    playerCount: room.players.length,
    full: room.players.length >= 2,
  }
})