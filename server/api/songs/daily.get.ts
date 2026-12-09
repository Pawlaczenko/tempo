import albumArt from 'album-art'
import type { LrclibTrack, SongSummary } from '#shared/types'

const getToday = () =>
  new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Warsaw' })

export default defineCachedEventHandler(async (event): Promise<SongSummary> => {
  const today = getToday()

  const db = useDatabase()
  const { rows } = await db.sql`SELECT song_id FROM daily_songs WHERE date = ${today}`
  const songId = (rows?.[0] as { song_id: number } | undefined)?.song_id

  if (!songId) {
    throw createError({ statusCode: 404, statusMessage: 'No song of the day' })
  }

  const track = await lrclibFetch<LrclibTrack>(event, `/api/get/${songId}`).catch(() => null)

  if (!track) {
    throw createError({ statusCode: 502, statusMessage: 'Song lookup failed' })
  }

  const cover = track.albumName
    ? (await albumArt(track.artistName, { album: track.albumName, size: 'medium' }).catch(() => undefined)) || undefined
    : undefined

  return {
    id: track.id,
    track: track.trackName,
    artist: track.artistName,
    album: track.albumName,
    duration: track.duration,
    cover,
  }
}, {
  maxAge: 60 * 60,
  getKey: () => `daily:${getToday()}`,
})