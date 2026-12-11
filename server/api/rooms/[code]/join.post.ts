export default defineEventHandler(async (event) => {
  const room = getRoom(getRouterParam(event, 'code') ?? '')

  if (!room) {
    throw createError({ statusCode: 404, statusMessage: 'Room not found' })
  }

  const body = await readBody<Record<string, unknown>>(event)
  const playerId = typeof body.playerId === 'string' ? body.playerId : ''
  const nickname = typeof body.nickname === 'string' ? body.nickname.trim() : ''
  const password = typeof body.password === 'string' && body.password ? body.password : null

  if (playerId.length < 8 || playerId.length > 64) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid player id' })
  }
  if (nickname.length < 1 || nickname.length > 16) {
    throw createError({ statusCode: 400, statusMessage: 'Nickname must be 1-16 characters' })
  }

  await joinRoom(room, { playerId, nickname, password })
  return { ok: true }
})