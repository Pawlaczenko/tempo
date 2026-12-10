<template>
  <div class="song-page">
    <LoadingSpinner v-if="status === 'pending'" />
    <p v-else-if="error" class="text-md">
      {{ errorMessage }}
    </p>
    <div v-else-if="song" class="song-page__content">
      <hgroup>
        <p class="song-page__title text-md font-bold">
          {{ song.track }} <br>
          <span class="song-page__author">by {{ song.artist }}{{ lyricsLengthMessage }}</span>
        </p>
        <GameTimer :ms="elapsedMs" />
        <div v-if="elapsedMs > 0" class="song-page__results text-md font-bold">
          {{WPM}} WPM <span class="divider">|</span>
          {{ accuracy ?? 0 }}% accuracy
        </div>
      </hgroup>
      <ProgressBar :progress="progress" />
      <main class="song-page__game" :class="{'finished': isFinished}">
        <SongLyrics
          ref="lyricsRef"
          :lines="lines"
          :cursor="cursor"
          :statuses="statuses"
          :is-finished="isFinished"
          @key="onKeydown" />
        <Transition name="finish-screen" :duration="{ enter: 240, leave: 0 }">
          <FinishScreen
            v-if="isFinished" 
            :accuracy="accuracy"
            :wpm="WPM"
            :seconds="elapsedMs"
            :statuses="statuses"
            @retry="reset"
          />
        </Transition>
      </main>
    </div>
    <p v-else class="text-md">Song not found.</p>
  </div>
</template>

<script lang="ts" setup>
    import type { SongLyrics } from '#shared/types'

    const gameSetupStore = useGameSetupStore();
    const route = useRoute();
    const songId = computed(() => route.params.id as string);

    const { data: song, status, error } = await useAsyncData(
        () => `song:${songId.value}`,
        () => $fetch<SongLyrics>(`/api/songs/${songId.value}`),
        { watch: [songId], default: () => null, lazy: true },
    );

    const errorMessage = computed(() =>
    error.value?.status === 404
        ? 'Lyrics not found for this song.'
        : 'Could not load this song. Try again.',
    );

    const lyricsLengthMessage = computed(() => {
      switch(gameSetupStore.lyricsLength){
        case '100': return '';
        default: return ` - ${gameSetupStore.lyricsLength}% of the lyrics shown`;
      }
    });

    const { WPM, accuracy, lines, cursor, statuses, isFinished, progress, onKeydown, reset, elapsedMs } = useTypingGame(() => song.value?.lyrics ?? '', gameSetupStore.lyricsLength)
    const lyricsRef = ref<{ focus: () => void }>();

</script>

<style lang="scss" scoped>
.song-page {
  min-height: 0;
  height: 100%;

  &__content {
    display: flex;
    flex-direction: column;
    min-height: 0;
    height: 100%;
  }

  &__title {
    flex: none;
    line-height: 1;
  }

  &__author {
    font-size: 1.2rem;
    color: var(--color-grey-dark);
  }

  &__results {
    justify-self: flex-end;
  }

  hgroup {
    display: grid;
    align-items: end;
    grid-template-columns: repeat(3, 1fr);
  }

  &__game {
    margin-top: 1.6rem;
    min-height: 0;
    display: grid;

    &.finished {
      grid-template-columns: 1fr 33.2rem;
      gap: 1.6rem;
    }

  }
}

.finish-screen-enter-active {
  transition: opacity 240ms ease-out, transform 240ms ease-out;
}

.finish-screen-enter-from {
  opacity: 0;
  transform: translateX(1rem);
}

@media (prefers-reduced-motion: reduce) {
  .finish-screen-enter-active {
    transition: none;
  }
}
</style>