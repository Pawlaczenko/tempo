import type { LrclibTrack, LyricsLength } from '#shared/types'

const LENGTHS: LyricsLength[] = ['100', '75', '50', '25']

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event)

  const songId = Number(body.songId)
  const lyricsLength = LENGTHS.find(l => l === body.lyricsLength)
  const nickname = typeof body.nickname === 'string' ? body.nickname.trim() : ''
  const playerId = typeof body.playerId === 'string' ? body.playerId : ''
  const password = typeof body.password === 'string' && body.password ? body.password : null

  if (!Number.isInteger(songId) || songId <= 0) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid song' })
  }
  if (!lyricsLength) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid lyrics length' })
  }
  if (nickname.length < 1 || nickname.length > 16) {
    throw createError({ statusCode: 400, statusMessage: 'Nickname must be 1-16 characters' })
  }
  if (playerId.length < 8 || playerId.length > 64) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid player id' })
  }
  if (password && password.length > 64) {
    throw createError({ statusCode: 400, statusMessage: 'Password too long' })
  }

  const track = await lrclibFetch<LrclibTrack>(event, `/api/get/${songId}`).catch(() => null)
  if (!track?.plainLyrics) {
    throw createError({ statusCode: 404, statusMessage: 'Song not found' })
  }

  const trackName = track.trackName;
  const artist = track.artistName;

  const { chars } = buildTypingText(track.plainLyrics, lyricsLength)

  const room = await createRoom({
    playerId,
    nickname,
    password,
    songId,
    track: trackName,
    artist,
    lyrics: track.plainLyrics,
    lyricsLength,
    chars,
  })

  return { code: room.code }
})