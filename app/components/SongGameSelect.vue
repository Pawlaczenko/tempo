<template>
    <div v-if="props.song" class="song_game_select">
            <Popup labelledby="game-select-title" @close="emit('close')">
                <div class="gameSelect">
                    <hgroup>
                        <figure class="gameSelect__album">
                            A
                        </figure>
                        <div>
                            <h4 id="game-select-title">
                            {{ props.song.track }}
                            </h4>
                            <p>
                                by {{ props.song.artist }}
                            </p>
                        </div>
                    </hgroup>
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
                    <SiteButton :size="'s'" :to="`/song/${song?.id}`">
                        Type the lyrics
                        <Icon name="lucide:play" />
                    </SiteButton>
                </div>
            </Popup>
    </div>  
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
        &__album {
            --album-size: 9.2rem;
            background-color: grey;
            width: var(--album-size);
            height: var(--album-size);
            border-radius: 4px;
            flex-shrink: 0;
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
                margin-top: 0.4rem;
            }
        }
        &__mode {
            padding-bottom: 1.4rem;
        }
    }
</style>