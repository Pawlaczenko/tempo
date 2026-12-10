import type { Letter, LyricsLength } from '#shared/types'

const LENGTH_RATIO: Record<string, number> = {
    '75': 0.75,
    '50': 0.5,
    '25': 0.25,
}

export function buildTypingText(lyrics: string, lyricsLength: LyricsLength) {

    const ratio = LENGTH_RATIO[lyricsLength] ?? 1
    const rawLines = lyrics.split('\n')

    const targetCount = rawLines.length === 0
        ? 0
        : Math.max(1, Math.ceil(rawLines.length * ratio))

    let i = 0;

    const lines = rawLines.slice(0, targetCount).map((line) => [
        ...line.trim().split(' ').map((word, wi, words) => {
            const suffix = wi === words.length - 1 ? '' : ' '
            return [...(word + suffix)].map((char) => ({ char, index: i++ }))
        }),
        [{ char: '\n', index: i++ }],
    ])

    const chars = lines.flat(2).map((l) => l.char);

    return { lines, chars }
}