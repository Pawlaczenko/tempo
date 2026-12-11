export interface LrclibTrack {
  id: number
  trackName: string
  artistName: string
  albumName: string
  duration: number
  instrumental: boolean
  plainLyrics: string | null
  syncedLyrics: string | null
}

export interface SongSummary {
  id: number
  track: string
  artist: string
  album: string
  duration: number
  cover?: string | null
}

export interface SongLyrics extends SongSummary {
  lyrics: string
}

// shared/types
export type Status = 'idle' | 'correct' | 'wrong'
export interface Letter { char: string; index: number }
export type Size = 's' | 'm' | 'l'
export type LyricsLength = '100' | '75' | '50' | '25'
export type GameMode = 'wpm' | 'multiplayer'
export type RoomStatus = 'waiting' | 'lobby' | 'countdown' | 'racing' | 'finishing' | 'finished';

export interface RoomBasicInfo {
  code: string
  songId: number
  track: string
  artist: string
  hostNickname: string
  hasPassword: boolean
  status: RoomStatus
  playerCount: number
  full: boolean
  me: { nickname: string, isHost: boolean } | null
}