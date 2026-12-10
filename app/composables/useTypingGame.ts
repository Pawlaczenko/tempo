import type { LyricsLength } from '#shared/types';

export function useTypingGame(lyrics: MaybeRefOrGetter<string>, lyricsLength: LyricsLength) {
  const { lines, chars } = useTypingText(lyrics, lyricsLength);
  const stopwatch = useStopwatch();

  const state = reactive<TypingState>(createTypingState(0));
  const cursor = computed(() => state.cursor);
  const statuses = computed(() => state.statuses);

  const sampledCharacters = ref(0);
  const sampledMistakes = ref(0);

  const isFinished = computed(() => isTypingFinished(state, chars.value));
  const WPM = computed(() =>
    calcWpm(sampledCharacters.value, sampledMistakes.value, stopwatch.elapsedSeconds.value),
  );
  const accuracy = computed(() => calcAccuracy(sampledCharacters.value, sampledMistakes.value));
  const progress = computed(() =>
    chars.value.length === 0 ? 0 : (state.cursor / chars.value.length) * 100,
  );

  function reset() {
    Object.assign(state, createTypingState(chars.value.length))
    sampledCharacters.value = 0
    sampledMistakes.value = 0
    stopwatch.reset()
  }

  function sampleProgress() {
    const { typed, wrong } = countStatuses(state.statuses)
    sampledCharacters.value = typed
    sampledMistakes.value = wrong
  }

  watch(stopwatch.elapsedSeconds, sampleProgress);
  watch(chars, reset, { immediate: true });

  function onKeydown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (!(e.key.length === 1 || e.key === 'Enter' || e.key === 'Backspace')) return
    e.preventDefault()
    if (isFinished.value) return

    const key = e.key === 'Enter' ? '\n' : e.key
    if (key !== 'Backspace') stopwatch.start()

    applyKey(state, key, chars.value)

    if (isFinished.value) {
      stopwatch.stop()
      sampleProgress()
    }
  }

  return {
    WPM, accuracy, lines, cursor, statuses, isFinished, progress, onKeydown, reset,
    elapsedMs: stopwatch.elapsedMs,
  }
}