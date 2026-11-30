import type { Letter } from '#shared/types'

export function useTypingText(lyrics: MaybeRefOrGetter<string>) {
    const lines = computed<Letter[][][]>(() => {
        let i = 0
        return toValue(lyrics).split('\n').map(line => [
            ...line.trim().split(' ').map((word, wi, words) => {
                const suffix = wi === words.length - 1 ? '' : ' ';
                return [...(word + suffix)].map(char => ({ char, index: i++ }));
            }),
            [{ char: '\n', index: i++ }],
        ])
    })

    const chars = computed(() => lines.value.flat(2).map(l => l.char));

    return { lines, chars }
}