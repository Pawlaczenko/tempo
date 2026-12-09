<template>
  <div class="main_page">
    <h1 class="text-center">
      Test your <mark>typing</mark> speed<br>
      with your <mark>favorite songs</mark>
    </h1>
    <div class="main_page__searchbar">
      <SongSearchbar :enable-word-rotation="true" />
    </div>
    <span class="lead">
      or
    </span>
    <SiteButton class="" :variant="'secondary'" :loading="isLoading" @click="getSongOfTheDay">
      Try the song of the day
      <Icon 
        :name="isLoading ? 'lucide:loader-circle':'lucide:audio-waveform'" 
        class="song-searchbar__icon" 
        aria-hidden="true" />
    </SiteButton>

    <SongGameSelect v-if="dailySongOpened && songOfTheDay" :song="songOfTheDay" @close="dailySongOpened = false" />
  </div>

</template>

<script lang="ts" setup>
import type { SongSummary } from '~~/shared/types';

  const songOfTheDay = ref<SongSummary | null>(null);
  const dailySongOpened = ref(false);
  const isLoading = ref(false);

  async function getSongOfTheDay() {
    isLoading.value = true;
    if(!songOfTheDay.value) {
      songOfTheDay.value = await $fetch<SongSummary>('/api/songs/daily');
      dailySongOpened.value = true;
      isLoading.value = false;
    }
  }
</script>

<style scoped lang="scss">
  .main_page {

    & > * {
      animation: fade-in 0.3s ease-in-out backwards;

      &:nth-child(1) { animation-delay: 0s; }
      &:nth-child(2) { animation-delay: 0.05s; }
      &:nth-child(3) { animation-delay: 0.1s; }
      &:nth-child(4) { animation-delay: 0.15s; }
    }

    h1 {
      margin-bottom: 3rem;
    }

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    height: 100%;

    &__searchbar {
      width: 100%;
      max-width: 40rem;
    }
  }

</style>