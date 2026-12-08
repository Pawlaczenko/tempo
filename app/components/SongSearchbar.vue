<template>
    <form class="song_searchbar" @submit.prevent="handleSearch">
        <div class="song_searchbar__field">
            <input
                v-model="searchQuery"
                type="text"
                name="search"
                autocomplete="off"
                aria-label="Search"
                :class="{ 'default-placeholder': !props.enableWordRotation }"
                placeholder="Search..."
            >

            <span v-if="props.enableWordRotation" class="song_searchbar__placeholder" aria-hidden="true">
                Search for
                <span class="word-stack">
                    <Transition name="word">
                        <span :key="currentWord" class="word">{{ currentWord }}</span>
                    </Transition>
                </span>
            </span>

            <div class="song_searchbar__submit">
                <SiteButton type="submit" size="s" aria-label="Search">
                    <Icon name="lucide:search" aria-hidden="true" />
                </SiteButton>
            </div>
        </div>
    </form>
</template>

<script lang="ts" setup>
interface Props {
    enableWordRotation?: boolean
}

const props = withDefaults(defineProps<Props>(), {
    enableWordRotation: false,
})

const { query, search } = useSongSearch()

const searchQuery = ref(query.value || '')

watch(query, (value) => { searchQuery.value = value })

const handleSearch = () => search(searchQuery.value)

const ROTATION_SPEED = 2500
const rotatingWords: string[] = ['a song', 'an artist', 'an album']
const currentWordIndex = ref(0)
const currentWord = computed(() => rotatingWords[currentWordIndex.value])

let rotationTimer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
    if (!props.enableWordRotation) return
    rotationTimer = setInterval(() => {
        currentWordIndex.value = (currentWordIndex.value + 1) % rotatingWords.length
    }, ROTATION_SPEED)
})

onBeforeUnmount(() => {
    if (rotationTimer) clearInterval(rotationTimer)
})
</script>

<style scoped lang="scss">
.song_searchbar {
    --field-height: 5.6rem;
    --field-pad: 2.4rem;

    display: flex;
    align-items: center;
    justify-content: center;

    &__field {
        position: relative;
        width: 100%;
    }

    input {
        width: 100%;
        height: var(--field-height);
        // z prawej miejsce na przycisk
        padding: 0 7.2rem 0 var(--field-pad);
        font-family: var(--font-family-primary);
        font-size: 1.7rem;
        font-weight: 400;
        color: inherit;

        background: var(--color-white, #fff);
        border: 2px solid var(--color-grey-light);
        border-radius: 9999px;
        // wgłębienie: cień od góry w środku + jasna "krawędź" pod spodem
        box-shadow:
            inset 0 0.2rem 0.5rem rgba(0, 0, 0, 0.1),
            0 0.2rem 0 rgba(255, 255, 255, 0.9);
        transition: border-color 0.12s ease-out, box-shadow 0.12s ease-out;

        &:not(.default-placeholder)::placeholder {
            opacity: 0;
        }

        &:focus {
            outline: none;
            border-color: var(--color-primary);
            box-shadow:
                inset 0 0.2rem 0.5rem rgba(0, 0, 0, 0.12),
                0 0 0 0.35rem color-mix(in srgb, var(--color-primary) 22%, transparent);
        }
    }

    &__placeholder {
        position: absolute;
        top: 50%;
        left: var(--field-pad);
        transform: translateY(-50%);
        font-size: 1.7rem;
        font-weight: 400;
        color: var(--color-grey-dark);
        pointer-events: none;
        transition: opacity 0.12s ease-out;

        .word-stack {
            display: inline-grid;
            min-width: 6ch;
        }

        .word-stack > span {
            grid-area: 1 / 1;
            white-space: nowrap;
        }

        // wyróżnij rotujące słowo
        .word {
            color: var(--color-primary);
        }
    }

    // placeholder znika, gdy pole ma fokus albo tekst
    &__field:focus-within &__placeholder,
    input:not(:placeholder-shown) ~ &__placeholder {
        opacity: 0;
    }

    // przycisk w polu; krawędź 3D wystaje o ~4px pod spodem, stąd korekta środka
    &__submit {
        position: absolute;
        right: 0.8rem;
        top: 50%;
        transform: translateY(calc(-50% - 0.2rem));
    }
}

.word-enter-active,
.word-leave-active {
    transition: transform 0.22s cubic-bezier(0.34, 1.4, 0.64, 1), opacity 0.22s ease;
}

.word-enter-from {
    opacity: 0;
    transform: translateY(-0.6em);
}

.word-leave-to {
    opacity: 0;
    transform: translateY(0.6em);
}

@media (prefers-reduced-motion: reduce) {
    .word-enter-active,
    .word-leave-active {
        transition: opacity 0.1s;
        transform: none;
    }
}
</style>