<template>
    <div class="gameModeSelect" role="radiogroup" aria-label="Game mode">
        <label
            v-for="mode in modes"
            :key="mode.value"
            v-button-sound="{ sound: 'ps4-dull', volume: 0.3 }"
            class="gameModeSelect__option"
            :class="{ 'gameModeSelect__option--active': model === mode.value }"
            :data-mode="mode.value"
        >
            <input
                v-model="model"
                type="radio"
                name="game-mode"
                class="gameModeSelect__input"
                :value="mode.value"
            >

            <span class="gameModeSelect__icon-wrap" aria-hidden="true">
                <span class="gameModeSelect__icon">
                    <Icon :name="mode.icon" />
                </span>
            </span>

            <span class="gameModeSelect__text">
                <span class="text-md">{{ mode.title }}</span>
                <span class="text-sm">{{ mode.description }}</span>
            </span>
        </label>
    </div>
</template>

<script lang="ts" setup>
import type { GameMode } from '#shared/types'

const model = defineModel<GameMode>({ default: 'wpm' })

const modes: { value: GameMode, title: string, description: string, icon: string }[] = [
    {
        value: 'wpm',
        title: 'Test your speed',
        description: 'See how fast you can type your favorite lyrics.',
        icon: 'lucide:zap',
    },
    {
        value: 'multiplayer',
        title: 'Challenge a friend',
        description: 'Send an invite and see who types faster.',
        icon: 'lucide:users-round',
    },
]
</script>

<style lang="scss" scoped>
.gameModeSelect {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.4rem;

    &__option {
        --icon-size: 4.2rem;
        --edge: 0.4rem;
        --lift: 0.2rem;

        // domyślnie primary (wpm)
        --mode-color: var(--color-primary);
        --mode-edge: var(--color-primary-darker);
        --mode-focus: var(--color-primary-focus);

        position: relative;
        display: grid;
        grid-template-columns: var(--icon-size) 1fr;
        gap: 1.2rem;
        align-items: center;
        width: 100%;
        max-width: 28rem;
        padding: 1.4rem;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;

        background: var(--color-white, #fff);
        border: 2px solid var(--color-grey-light);
        border-radius: 1.6rem;
        transition: border-color 0.12s ease-out, box-shadow 0.12s ease-out;

        &[data-mode='multiplayer'] {
            --mode-color: var(--color-secondary);
            --mode-edge: var(--color-secondary-darker);
            --mode-focus: var(--color-secondary-focus);
        }

        // wybrany tryb: ramka i pierścień w kolorze trybu
        &--active {
            border-color: var(--mode-color);
            box-shadow: 0 0 0 0.3rem color-mix(in srgb, var(--mode-color) 18%, transparent);
        }

        // fokus z klawiatury (input jest ukryty, więc obramowujemy całą kartę)
        &:has(:focus-visible) {
            outline: 2px solid var(--mode-focus);
            outline-offset: 0.3rem;
        }
    }

    // ukryty, ale fokusowalny
    &__input {
        position: absolute;
        inset: 0;
        opacity: 0;
        pointer-events: none;
    }

    // wrapper ikony: rezerwuje miejsce na krawędź, nic nie wystaje poza kartę
    &__icon-wrap {
        position: relative;
        isolation: isolate;
        width: var(--icon-size);
        height: calc(var(--icon-size) + var(--edge));

        // krawędź: kopia kółka przesunięta w dół, stoi w miejscu
        &::after {
            content: '';
            position: absolute;
            inset: var(--edge) 0 0 0;
            border-radius: 50%;
            background: var(--mode-edge);
            z-index: -1;
        }
    }

    // wierzch: jedyna rzecz, która się rusza
    &__icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: var(--icon-size);
        height: var(--icon-size);
        color: var(--color-white, #fff);
        border-radius: 50%;
        background-color: var(--mode-color);
        background-image: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.18) 0%,
            rgba(255, 255, 255, 0.04) 45%,
            rgba(0, 0, 0, 0.07) 100%
        );
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);
        transition: transform 0.08s ease-out, filter 0.08s ease-out, box-shadow 0.08s ease-out;

        :deep(.iconify) {
            width: 2rem;
            height: 2rem;
        }
    }

    &__text {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        text-align: start;

        .text-md {
            font-weight: 600;
        }

        .text-sm {
            color: var(--color-text-light);
        }
    }
}

// hover unosi ikonę tylko na niewybranej karcie
.gameModeSelect__option:not(.gameModeSelect__option--active):hover .gameModeSelect__icon {
    transform: translateY(calc(var(--lift) * -1));
    filter: brightness(1.04);
}

// klik na niewybranej: chwilowe wciśnięcie
.gameModeSelect__option:not(.gameModeSelect__option--active):active .gameModeSelect__icon {
    transform: translateY(var(--edge));
    filter: brightness(0.94);
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.22);
    transition-duration: 0.02s;
}

// wybrana karta: ikona wciśnięta na stałe
.gameModeSelect__option--active .gameModeSelect__icon {
    transform: translateY(var(--edge));
    filter: brightness(0.94);
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.22);
}

@media (prefers-reduced-motion: reduce) {
    .gameModeSelect__icon {
        transition: none;
    }
}
</style>