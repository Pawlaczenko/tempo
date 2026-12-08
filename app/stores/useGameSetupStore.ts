import { defineStore } from 'pinia'
import type { LyricsLength } from '#shared/types'

export interface GameSetup {
  lyricsLength: LyricsLength
}

const defaults = (): GameSetup => ({
  lyricsLength: '100',
})

export const useGameSetupStore = defineStore('gameSetup', {
  state: defaults,
  actions: {
    setLyricsLength(lyricsLength:LyricsLength) {
      this.lyricsLength = lyricsLength;
    }
  }
})