<template>
  <div class="album_cover" :class="sizeClass" :style="coverStyle" aria-hidden="true">
    <img
      v-if="cover && !coverFailed"
      :src="cover"
      alt=""
      width="64"
      height="64"
      loading="lazy"
      @error="coverFailed = true"
    >
    <div v-else>
      {{ coverLetter }}
    </div>
  </div>
</template>

<script lang="ts" setup>
  interface IAlbumCoverProps {
    cover?: string | null,
    album: string,
    size?: 's' | 'm' | 'l'
  }

  const props = defineProps<IAlbumCoverProps>();
  const coverFailed = ref(false);

  const sizeClass = computed(() => props.size ? `album_cover--${props.size}` : 'album_cover--m');
  const coverLetter = computed(() => props.album.trim().charAt(0).toUpperCase() || '?')
  const coverGradients = [
    'linear-gradient(135deg, #f7a58b, #b44f78)',
    'linear-gradient(135deg, #83c5be, #377f91)',
    'linear-gradient(135deg, #c3a6e8, #7055a1)',
    'linear-gradient(135deg, #f2c879, #db795e)',
    'linear-gradient(135deg, #87a8e8, #514c8f)',
    'linear-gradient(135deg, #a4c985, #4f876d)',
  ];

  const coverStyle = computed(() => ({
    '--cover-gradient': coverGradients[Math.abs(Math.random()) % coverGradients.length],
  }));
</script>

<style lang="scss" scoped>
  .album_cover {
    --size: 6.4rem;

    &--l {
      --size: 9.2rem;
    }

    display: grid;
    place-items: center;
    flex: 0 0 var(--size);
    width: var(--size);
    aspect-ratio: 1;
    overflow: hidden;

    color: rgba(255, 255, 255, 0.95);
    background: var(--cover-gradient);
    border-radius: 0.9rem;
    font-size: 3.2rem;
    font-weight: 700;
    line-height: 1;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);

    img {
      width: 100%;
      height: 100%;
    }
  }
</style>