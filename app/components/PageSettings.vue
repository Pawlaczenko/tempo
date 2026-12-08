<template>
    <div v-click-outside="close" class="page_settings">
        <SiteButton :variant="'border'" :active="isOpen" :size="'icon'" aria-label="Settings" @click="toggleOpen">
            <Icon name="lucide:settings" aria-hidden="true" />
        </SiteButton>
        <Transition name="pop">
            <ContextWindow v-if="isOpen">
                <!-- <div class="page_settings__item">
                    <div class="page_settings__item_label">
                        <Icon :name="soundEnabled ? 'lucide:volume-2' : 'lucide:volume-off'" aria-hidden="true" /> 
                        <div class="label">Sound</div>
                    </div>
                    <SiteToggle v-model="soundEnabled" />
                </div> -->
                <div class="page_settings__item page_settings__item--column">
                    <div class="page_settings__item_label">
                        <Icon name="lucide:case-sensitive" aria-hidden="true" /> 
                        <div class="label">Lyrics font size</div>
                    </div>
                    <SiteSegmented v-model="size" :options="sizeOptions" label="Font size" />
                </div>
            </ContextWindow>
        </Transition>
    </div>  
</template> 
<script lang="ts" setup>
import ContextWindow from './ui/ContextWindow.vue';
import SiteSegmented from './ui/SiteSegmented.vue';
import type { Size } from '~~/shared/types.ts';

const isOpen = ref(false);

const size = ref<Size>('m')

const sizeOptions: { value: Size; label: string }[] = [
  { value: 's', label: 'S' },
  { value: 'm', label: 'M' },
  { value: 'l', label: 'L' },
]

function toggleOpen() {
    isOpen.value = !isOpen.value;
}

function close() {
    isOpen.value = false;
}

watch(size, (newSize) => {
    const pageSettingsStore = useMyUsePageSettingsStoreStore();
    pageSettingsStore.setLyricsFontSize(newSize);
});

</script>
<style lang="scss" scoped>
.page_settings {
    position: relative;

    &__item {
        width: 100%;
        font-weight: 600;
        font-size: var(--text-sm);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.8rem;

        &--column {
            flex-direction: column;
            align-items: flex-start;
        }

        border-bottom: 1px solid var(--color-grey-lightest);
        padding: 1.4rem 0;
        
        &:first-child {
            padding: 0.4rem 0 1.4rem 0;
        }

        &:last-child {
            border-bottom: none;
        }

        .iconify {
            width: 1.4em;
            height: 1.4em;
            color: var(--color-primary);
        }
    }
    &__item_label {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 0.8rem;
    }

}
</style>