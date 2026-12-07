import { defineStore } from 'pinia'
import type { Size } from '~~/shared/types';

export const useMyUsePageSettingsStoreStore = defineStore('pageSettings',{
  state: () => ({
    lyricsFontSize: 'm' as Size
  }),
  actions: {
    setLyricsFontSize(size: Size) {
      this.lyricsFontSize = size;
    }
  }
});