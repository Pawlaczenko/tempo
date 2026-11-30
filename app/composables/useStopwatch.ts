export function useStopwatch() {
    const startedAt = ref<number | null>(null);
    const finishedAt = ref<number | null>(null);
    const now = ref(Date.now());
    let timerId: ReturnType<typeof setInterval> | null = null;

    const isRunning = computed(() => startedAt.value !== null && finishedAt.value === null);
    const elapsedSeconds = computed(() =>
        startedAt.value === null
            ? 0
            : Math.floor(((finishedAt.value ?? now.value) - startedAt.value) / 1000),
    )
    const elapsedMs = computed(() => elapsedSeconds.value * 1000)

    function start() {
        if (startedAt.value !== null) return;
        startedAt.value = now.value = Date.now();
        timerId = setInterval(() => { now.value = Date.now() }, 1000);
    }

    function stop() {
        if (timerId !== null) clearInterval(timerId);
        timerId = null;
        if (startedAt.value !== null && finishedAt.value === null) {
            finishedAt.value = now.value = Date.now();
        }
    }

    function reset() {
        stop();
        startedAt.value = null;
        finishedAt.value = null;
    }

    onScopeDispose(() => { if (timerId !== null) clearInterval(timerId) });

    return { elapsedMs, elapsedSeconds, isRunning, start, stop, reset }
}