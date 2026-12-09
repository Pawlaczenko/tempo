// server/utils/cover.ts
import albumArt from 'album-art'

export const getCover = defineCachedFunction(
  async (artist: string, album: string): Promise<string | null> => {
    const url = await albumArt(artist, { album, size: 'medium' })
    return typeof url === 'string' && url.startsWith('http') ? url : null
  },
  {
    name: 'cover',
    maxAge: 60 * 60 * 24 * 30,
    getKey: (artist, album) => `v5:${artist.toLowerCase()}|${album.toLowerCase()}`,
  },
)