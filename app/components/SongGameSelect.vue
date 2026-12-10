<template>
    <Popup v-if="props.song" labelledby="game-select-title" @close="emit('close')">
        <div class="gameSelect">
            <hgroup>
                <AlbumCover :album="props.song.album" :cover="props.song.cover" :size="'l'" />
                <div>
                    <h4 id="game-select-title">
                    {{ props.song.track }}
                    </h4>
                    <p>
                        by {{ props.song.artist }}
                    </p>
                </div>
            </hgroup>
            <div v-if="currentWindow==='wpm'">
                <div class="gameSelect__group gameSelect__length">
                    <p>
                        <strong>Select lyrics length:</strong>
                    </p>
                    <SiteSegmented v-model="selectedLength" :options="gameLengthOptions" :background="selectedLength" />
                    <p class="text-sm color-muted">{{ lyricsLengthInfo }}</p>
                </div>
                <div class="gameSelect__group gameSelect__mode">
                    <p>
                        <strong>Select game mode:</strong>
                    </p>
                    <GameModeSelect v-model="selectedMode" />
                </div>
                <div class="gameSelect__button">
                    <div class="divider"></div>
                    <Transition :name="selectedMode === 'wpm' ? 'button-swap-left' : 'button-swap-right'" mode="out-in">
                        <SiteButton v-if="selectedMode === 'wpm'" key="wpm" :size="'s'" :to="`/song/${song?.id}`">
                            Type the lyrics
                            <Icon name="lucide:play" />
                        </SiteButton>
                        <SiteButton v-else key="continue" :variant="'secondary'" :size="'s'" @click="handleSetupMultiplayer">
                            Continue
                            <Icon name="lucide:arrow-right" />
                        </SiteButton>
                    </Transition>
                    <div class="divider"></div>
                </div>
            </div>
            <MultiplayerGameSetup
                v-else 
                @back="handleGoBack" 
                :songId="song?.id" 
                :lyricsLength="selectedLength" />
        </div>
    </Popup>
</template>
<script lang="ts" setup>
    import Popup from './ui/Popup.vue';
    import type { GameMode, LyricsLength, SongSummary } from '#shared/types';
    import SiteSegmented from './ui/SiteSegmented.vue';

    const emit = defineEmits<{
    close: []
    }>();

    const props = defineProps<{
        song?: SongSummary
    }>();

    const gameSetupStore = useGameSetupStore();
    
    const gameLengthOptions: { value: LyricsLength; label: string }[] = [
        {value: '25', label: '25%'},
        {value: '50', label: '50%'},
        {value: '75', label: '75%'},
        {value: '100', label: '100%'}
    ];

    const selectedLength = ref<LyricsLength>('100');
    const selectedMode = ref<GameMode>('wpm');
    const currentWindow = ref<GameMode>('wpm');

    function handleSetupMultiplayer() {
        currentWindow.value = 'multiplayer';
    }
    function handleGoBack() {
        currentWindow.value = 'wpm';
    }

    const lyricsLengthInfo = computed(() => {
        if (selectedLength.value === '100') return 'You\'ll type the full song.';
        return `You'll type the first ${selectedLength.value}% of the song.`;
    });

    watch(() => selectedLength.value, (newValue) => {
        gameSetupStore.setLyricsLength(newValue);
    });
</script>
<style lang="scss" scoped>
    .gameSelect {
        max-width: 60.9rem;
        hgroup {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            gap: 1.8rem;
            margin-bottom: 1.4rem;
            padding-right: 5.4rem;
        }
        &__group {
            p {
                margin-bottom: 0.4rem;
            }
        }
        &__length {
            border-bottom: 1px solid var(--color-grey-lightest);
            padding-bottom: 1.4rem;
            margin-bottom: 1.4rem;

            .color-muted {
                margin-top: 0.8rem;
            }
        }
        &__mode {
            padding-bottom: 1.4rem;
        }

        &__button {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 2.4rem;
            .btn-wrap {
                width: 100%;
                max-width: 40%;
                flex-shrink: 0;
            }
            .divider {
                height: 2px;
                width: 100%;
                background-color: var(--color-grey-lightest);
            }
        }
    }

    .button-swap-right-enter-active,
    .button-swap-right-leave-active,
    .button-swap-left-enter-active,
    .button-swap-left-leave-active {
        transition: opacity 0.18s ease, transform 0.18s ease;
    }

    .button-swap-right-enter-from {
        opacity: 0.1;
        transform: translateX(-8px);
    }

    .button-swap-right-leave-to {
        opacity: 0.1;
        transform: translateX(8px);
    }

    .button-swap-left-enter-from {
        opacity: 0.1;
        transform: translateX(8px);
    }

    .button-swap-left-leave-to {
        opacity: 0.1;
        transform: translateX(-8px);
    }
</style>