import { randomBytes, randomInt, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import type { LyricsLength, RoomStatus } from '#shared/types'

const scryptAsync = promisify(scrypt)

export interface Player {
  id: string
  nickname: string
  ready: boolean
  connected: boolean
}

export interface Room {
  code: string
  hostId: string
  songId: number
  track: string
  artist: string
  lyrics: string
  lyricsLength: LyricsLength
  chars: string[]
  password: { salt: string, hash: string } | null
  players: Player[]
  status: RoomStatus
  createdAt: number
}

export interface CreateRoomProps {
  playerId: string
  nickname: string
  password: string | null
  songId: number
  track: string
  artist: string
  lyrics: string
  lyricsLength: LyricsLength
  chars: string[]
}

const rooms = new Map<string, Room>()

const ROOM_TTL_MS = 30 * 60 * 1000
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function generateCode() {
  let code = ''
  for (let i = 0; i < 6; i++) code += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]
  return code
}

function purgeExpired() {
  const now = Date.now()
  for (const [code, room] of rooms) {
    if (!room.players.some(p => p.connected) && now - room.createdAt > ROOM_TTL_MS) {
      rooms.delete(code)
    }
  }
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16)
  const hash = (await scryptAsync(password, salt, 32)) as Buffer
  return { salt: salt.toString('hex'), hash: hash.toString('hex') }
}

export async function verifyPassword(password: string, stored: { salt: string, hash: string }) {
  const hash = (await scryptAsync(password, Buffer.from(stored.salt, 'hex'), 32)) as Buffer
  return timingSafeEqual(hash, Buffer.from(stored.hash, 'hex'))
}

export function getRoom(code: string) {
  return rooms.get(code.toUpperCase())
}

export async function createRoom(input: CreateRoomProps): Promise<Room> {
  purgeExpired()

  let code = generateCode()
  while (rooms.has(code)) code = generateCode()

  const room: Room = {
    code,
    hostId: input.playerId,
    songId: input.songId,
    track: input.track,
    artist: input.artist,
    lyrics: input.lyrics,
    lyricsLength: input.lyricsLength,
    chars: input.chars,
    password: input.password ? await hashPassword(input.password) : null,
    players: [{ id: input.playerId, nickname: input.nickname, ready: false, connected: false }],
    status: 'waiting',
    createdAt: Date.now(),
  }

  rooms.set(code, room)
  return room
}

export async function joinRoom(
  room: Room,
  input: { playerId: string, nickname: string, password: string | null },
) {
  const existing = room.players.find(p => p.id === input.playerId)
  if (existing) return existing

  if (room.players.length >= 2) {
    throw createError({ statusCode: 409, statusMessage: 'Room is full' })
  }

  if (room.players.some(p => p.nickname.toLowerCase() === input.nickname.toLowerCase())) {
    throw createError({ statusCode: 409, statusMessage: 'This nickname is already taken in the room' })
  }

  if (room.password) {
    const ok = input.password ? await verifyPassword(input.password, room.password) : false
    if (!ok) throw createError({ statusCode: 403, statusMessage: 'Wrong password' })
  }

  if (room.players.length >= 2) {
    throw createError({ statusCode: 409, statusMessage: 'Room is full' })
  }

  const player: Player = {
    id: input.playerId,
    nickname: input.nickname,
    ready: false,
    connected: false,
  }
  room.players.push(player);
  room.status = 'lobby';
  return player;
}