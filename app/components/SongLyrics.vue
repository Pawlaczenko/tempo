<template>
  <div 
    ref="root" 
    class="song-lyrics custom_scroll"
    :class="[fontSizeClass, {'song-lyrics--blurred': !focused, 'song-lyrics--finished': isFinished}]"
    tabindex="0"
    role="textbox"
    aria-label="Type song lyrics here"
    @keydown="emit('key', $event)"
    @focus="focused = true"
    @blur="focused = false"
    >
    <div v-for="(line, li) in props.lines" :key="li" class="song-lyrics__line">
      <span v-for="(word, wi) in line" :key="wi">
        <span
          v-for="letter in word"
          :key="letter.index"
          class="letter"
          :class="{
            'letter-idle': letter.index >= props.cursor,
            'letter-active': letter.index === props.cursor,
            'letter-correct': props.statuses[letter.index] === 'correct',
            'letter-wrong': props.statuses[letter.index] === 'wrong',
          }"
        >
          <Icon
            v-if="letter.char === '\n'"
            name="lucide:corner-down-left"
            class="letter__enter"
            aria-hidden="true"
          />
          <template v-else>{{ letter.char }}</template>
        </span>
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import type { Letter, Status } from '#shared/types'

  const pageSettingsStore = useMyUsePageSettingsStoreStore();
  interface SongLyricsProps {
    lines: Letter[][][],
    cursor: number,
    statuses: Status[],
    isFinished: boolean
  }
  const props = defineProps<SongLyricsProps>();

  const emit = defineEmits<{key: [e: KeyboardEvent]}>();

  const root = ref<HTMLElement>();
  const focused = ref(false);
  const fontSizeClass = computed(() => 'font-' + pageSettingsStore.lyricsFontSize);

  defineExpose({focus: () => root.value?.focus({preventScroll: true})});

  onMounted(() => {
    root.value?.focus({preventScroll: true});
  });

  watch(() => props.cursor, async () => {
    await nextTick();
    root.value?.querySelector('.letter-active')?.scrollIntoView({block: 'center', behavior: 'smooth'});
  })

</script>

<style lang="scss" scoped>
  .song-lyrics {
    flex: 1 1 0;
    min-height: 0;
    overflow-y: auto;
    
    &:not(.song-lyrics--finished) {
      scrollbar-width: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    }

    &.font-s { font-size: 1.8rem; }
    &.font-m { font-size: 2.2rem; }
    &.font-l { font-size: 2.8rem; }

    font-family: var(--font-family-secondary);

    background: rgba(255, 255, 255, 0.72);
    padding: 1.4rem;
    border-radius: 1.4rem;

    position: relative;
    outline: none;
    &:focus-visible { box-shadow: 0 0 0 3px var(--color-primary, #4c9ffe); }

    &--blurred .song-lyrics__line {  }

    .letter {
      position: relative;
      &::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        height: 3px;
        width: 100%;
        background-color: black;
        opacity: 0;
      }

      &-correct {
        color: var(--color-correct);
        background-color: var(--color-correct-opace);
      }
      &-wrong {
        color: var(--color-warning);
        background-color: var(--color-warning-opace);
      }
      &-idle {
        color: rgba(0, 0, 0, 0.6);
      }
      &-active {
        &::after {
          opacity: 1;
          animation: underline 1s linear infinite;
        }
      }
      &__enter {
        width: 1em;
        height: 1em;
        vertical-align: -0.125em;
        display: inline-block;
        margin-left: 1ch;
      }
    }
    @keyframes underline {
      0% {
        opacity: .1;
      }
      50% {
        opacity: 1;
      }
      100% {
        opacity: .1;
      }
    }
  }
</style>