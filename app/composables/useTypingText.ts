import type { LyricsLength } from "~~/shared/types"

export function useTypingText(lyrics: MaybeRefOrGetter<string>, length: LyricsLength) {
  const text = computed(() => buildTypingText(toValue(lyrics), length));
  return {
    lines: computed(() => text.value.lines),
    chars: computed(() => text.value.chars),
  }
}