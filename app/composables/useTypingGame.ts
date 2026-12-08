import type { LyricsLength, Status } from '#shared/types'

const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '');

export function useTypingGame(lyrics: MaybeRefOrGetter<string>, lyricsLength: LyricsLength) {
  const { lines, chars } = useTypingText(lyrics, lyricsLength)
  const stopwatch = useStopwatch()

  const cursor = ref(0)
  const statuses = ref<Status[]>([])
  const sampledCharacters = ref(0)
  const sampledMistakes = ref(0)
  const isFinished = computed(() => chars.value.length > 0 && cursor.value >= chars.value.length);
  const WPM = computed(() => {
    const minutes = stopwatch.elapsedSeconds.value / 60;

    return minutes === 0
      ? 0
      : Math.max(0,Math.floor((sampledCharacters.value / 5 - sampledMistakes.value) / minutes));
  });

  const accuracy = computed(() => {
    return sampledCharacters.value === 0 ? 0 : Math.floor(((sampledCharacters.value - sampledMistakes.value) / sampledCharacters.value) * 100);
  });

  const progress = computed(() =>
    chars.value.length === 0 ? 0 : (cursor.value / chars.value.length) * 100,
  );

  function reset() {
    cursor.value = 0;
    statuses.value = Array(chars.value.length).fill('idle');
    sampledCharacters.value = 0;
    sampledMistakes.value = 0;
    stopwatch.reset();
  }

  function sampleProgress() {
    sampledCharacters.value = statuses.value.filter(status => status !== 'idle').length;
    sampledMistakes.value = statuses.value.filter(status => status === 'wrong').length;
  }

  watch(stopwatch.elapsedSeconds, sampleProgress);
  watch(chars, reset, { immediate: true });

  function onKeydown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!(e.key.length === 1 || e.key === 'Enter' || e.key === 'Backspace')) return;
    e.preventDefault();
    if (isFinished.value) return;

    if (e.key === 'Backspace') {
      if (cursor.value > 0) statuses.value[--cursor.value] = 'idle';
      return;
    }

    stopwatch.start();
    const typed = e.key === 'Enter' ? '\n' : e.key;
    statuses.value[cursor.value] = norm(typed) === norm(chars.value[cursor.value]!) ? 'correct' : 'wrong';
    cursor.value++;

    if (isFinished.value) {
      stopwatch.stop();
      sampleProgress();
    }
  }

  return {
    WPM, accuracy, lines, cursor, statuses, isFinished, progress, onKeydown, reset,
    elapsedMs: stopwatch.elapsedMs,
  }
}