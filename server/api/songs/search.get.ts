import albumArt from 'album-art'
import type { LrclibTrack, SongSummary } from '#shared/types'

export default defineCachedEventHandler(async (event): Promise<SongSummary[]> => {
  const { q } = getQuery(event)
  const query = typeof q === 'string' ? q.trim() : ''

  if (query.length < 2 || query.length > 100) {
    throw createError({ statusCode: 400, statusMessage: 'Query must be 2-100 characters' })
  }

  const results = await lrclibFetch<LrclibTrack[]>(event, '/api/search', { q: query })

  const seen = new Set<string>()

  const songs = results
    .filter(r => !r.instrumental && r.plainLyrics)
    .filter((r) => {
      const key = `${r.artistName}|${r.trackName}`.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .map(r => ({
      id: r.id,
      track: r.trackName,
      artist: r.artistName,
      album: r.albumName,
      duration: r.duration,
    }))

  return Promise.all(
    songs.map(async s => ({
      ...s,
      cover: s.album
        ? await albumArt(s.artist, { album: s.album, size: 'small' }).catch(() => null)
        : null,
    })),
  )
}, {
  maxAge: 60 * 60,
  getKey: event => `search:v2:${String(getQuery(event).q ?? '').trim().toLowerCase()}`,
})