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
          <span class="song-page__author">by {{ song.artist }}</span>
        </p>
        <GameTimer :ms="elapsedMs" />
        <div v-if="elapsedMs > 0" class="song-page__results text-md font-bold">
          {{WPM}} WPM <span class="divider">|</span>
          {{ accuracy ?? 0 }}% accuracy
        </div>
      </hgroup>
      <ProgressBar :progress="progress" />
      <SongLyrics
        ref="lyricsRef"
        :lines="lines"
        :cursor="cursor"
        :statuses="statuses"
        @key="onKeydown" />
    </div>
    <p v-else class="text-md">Song not found.</p>
  </div>
</template>

<script lang="ts" setup>
    import type { SongLyrics } from '#shared/types'

    const route = useRoute()
    const songId = computed(() => route.params.id as string)

    const { data: song, status, error } = await useAsyncData(
        () => `song:${songId.value}`,
        () => $fetch<SongLyrics>(`/api/songs/${songId.value}`),
        { watch: [songId], default: () => null, lazy: true },
    )

    console.log(song.value)

    const errorMessage = computed(() =>
    error.value?.status === 404
        ? 'Lyrics not found for this song.'
        : 'Could not load this song. Try again.',
    )

    const { WPM, accuracy, lines, cursor, statuses, isFinished, progress, onKeydown, reset, elapsedMs } = useTypingGame(() => song.value?.lyrics ?? '')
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
}
</style>