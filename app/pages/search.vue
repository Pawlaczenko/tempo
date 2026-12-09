<template>
  <main class="search-page" :class="`search-page--${status}`">
    <hgroup class="search-page__info">
      <p class="text-lg color-muted">Search results for</p>
      <h3>{{ q }}</h3>
      <p class="color-muted">{{ songs.length }} results found</p>
    </hgroup>
    <div class="scroll_wrapper">
      <p v-if="q.length < 2" class="search-page__message">Type a song title or an artist to start.</p>
      <LoadingSpinner v-else-if="status === 'pending'" />
      <p v-else-if="error" class="search-page__message">{{ errorMessage }}</p>
      <p v-else-if="!songs.length" class="search-page__message">No songs with lyrics found for "{{ q }}".</p>
      <div v-else>
        <ul class="search-page__results">
          <li v-for="song in songs" :key="song.id">
            <SongCard :song="song" @click="handleSelectSong" />
          </li>
        </ul>
    
        <SongGameSelect v-if="selectedSong" :song="selectedSong" @close="selectedSong = undefined" />
      </div>
    </div>
  </main>
</template>
<script lang="ts" setup>
import type { SongSummary } from '#shared/types'

const route = useRoute()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))

const { data: songs, status, error } = await useAsyncData(
  () => `search:${q.value}`,
  () => q.value.length >= 2
    ? $fetch<SongSummary[]>('/api/songs/search', { query: { q: q.value } })
    : Promise.resolve([] as SongSummary[]),
  { watch: [q], default: () => [], lazy: true },
);

const selectedSong = ref<SongSummary>();
function handleSelectSong(song:SongSummary) {
  selectedSong.value = {...song};
}

const errorMessage = computed(() =>
  error.value?.statusCode === 429
    ? 'Too many searches. Wait a moment and try again.'
    : 'Something went wrong. Try again.',
)

useSeoMeta({ title: () => (q.value ? `Search: ${q.value}` : 'Search') });
</script>
<style lang="scss" scoped>
.search-page {
  min-width: 0;
  width: 100%;

  .scroll_wrapper {
    padding-bottom: 3.2rem;
  }

  &__scroll {
    flex: 1;
    overflow-y: auto;
  }

  &__info {
    padding-bottom: 1.2rem;
    margin-bottom: 1.2rem;
    border-bottom: 1px solid var(--color-grey-lightest);
    width: 100%;

    p {
      margin-top: .6rem;
    }
  }

  &--pending {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-direction: column;
  }

  &__message {
    color: var(--color-text-light);
    text-align: center;
  }

  &__results {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 40rem), 1fr));
    gap: 1.6rem;
    list-style: none;
    padding: 0;
    margin-bottom: 3.2rem;
  }

  &__results li {
    min-width: 0;
  }
}
</style>