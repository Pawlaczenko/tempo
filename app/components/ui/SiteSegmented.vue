<!-- app/components/SiteSegmented.vue -->
<template>
  <div
    ref="group"
    class="segmented"
    :class="[{'segmented--bg': background},`segmented--bg-${background}`]"
    role="radiogroup"
    :aria-label="label"
    @keydown="onKeydown"
  >
    <button
      v-for="(opt, index) in options"
      :key="opt.value"
      v-button-sound="{ sound, volume: 0.3 }"
      type="button"
      role="radio"
      class="segmented__item"
      :class="{
        'segmented__item--active': opt.value === model,
        'segmented__item--progress': background && index <= activeIndex
      }"
      :aria-checked="opt.value === model"
      :tabindex="opt.value === model ? 0 : -1"
      :disabled="disabled"
      @click="model = opt.value"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<script lang="ts" setup generic="T extends string | number">
const model = defineModel<T>({ required: true })

const props = withDefaults(defineProps<{
  options: { value: T; label: string }[]
  label?: string
  disabled?: boolean
  sound?: string
  background?: string
}>(), {
  sound: 'ps4-dull'
})

const group = ref<HTMLElement>()
const activeIndex = computed(() => props.options.findIndex(option => option.value === model.value))

function onKeydown(e: KeyboardEvent) {
  const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp']
  if (!keys.includes(e.key) || props.disabled) return
  e.preventDefault()

  const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1
  const i = props.options.findIndex(o => o.value === model.value)
  const next = props.options[(i + dir + props.options.length) % props.options.length]!

  model.value = next.value
  nextTick(() => {
    group.value?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus()
  })
}
</script>

<style lang="scss" scoped>
.segmented {
  --seg-bg: var(--color-secondary-light, #eef0f3);
  --seg-edge: color-mix(in oklch, var(--seg-bg), black 14%);
  --seg-active-bg: var(--color-white);
  --seg-active-edge: color-mix(in oklch, var(--color-primary), black 22%);
  --edge: 0.4rem;

  display: inline-flex;
  gap: 1rem;
  width: 100%;
  justify-content: space-between;
  padding-bottom: var(--edge);

  &--bg {
    background-color: var(--seg-bg);
    border-radius: 9999px;
    padding-top: var(--edge);
    padding-bottom: calc(var(--edge) + 0.4rem);
    padding-inline: .8rem;
    position: relative;
    z-index: 1;
    overflow: hidden;

    &-100 {
      --bg-w: 100%;
      &::before {
        clip-path: none !important;
      }
    }
    &-75 {--bg-w: 75%;}
    &-50 {--bg-w: 50%;}
    &-25 {--bg-w: 25%;}

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0;
      width: var(--bg-w);
      height: 100%;
      z-index: -1;
      transition: width 0.2s ease;

      background-image: linear-gradient(
        110deg,
        hsla(var(--base-color-primary), 42%, 100%) 0%,
        var(--color-primary) 50%,
        hsla(var(--base-color-primary), 42%, 100%) 100%
      );
      background-size: 200% 100%;

      animation:
        progress-shimmer 3s ease-in-out infinite alternate,
        progress-wave 2.4s ease-in-out infinite alternate;
    }
  }

  @keyframes progress-wave {
    0%, 100% {
      clip-path: polygon(
        0 0, 100% 0, 99.3% 12.5%, 98.3% 25%, 97.7% 37.5%,
        97.5% 50%, 97.7% 62.5%, 98.3% 75%, 99.3% 87.5%,
        100% 100%, 0 100%
      );
    }

    50% {
      clip-path: polygon(
        0 0, 100% 0, 99.6% 12.5%, 98.8% 25%, 98.1% 37.5%,
        97.7% 50%, 97.5% 62.5%, 98% 75%, 98.8% 87.5%,
        100% 100%, 0 100%
      );
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &--bg::before {
      animation: none;
    }
  }
}

.segmented__item {
  min-width: 5.2rem;
  flex: 1 1 auto;
  padding: .4rem 1.8rem;
  border: none;
  border-radius: 9999px;
  cursor: pointer;

  font-family: var(--font-family-primary);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text, #2b3240);

  background-color: var(--seg-bg);
  background-image: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.55) 0%,
    rgba(255, 255, 255, 0) 55%,
    rgba(0, 0, 0, 0.04) 100%
  );
  // krawędź 3D jako cień bez rozmycia
  box-shadow: 0 var(--edge) 0 var(--seg-edge);

  transition:
    transform 0.08s ease-out,
    box-shadow 0.08s ease-out,
    background-color 0.12s ease-out,
    color 0.12s ease-out;

  &:hover:not(:disabled):not(&--active) {
    transform: translateY(-2px);
    box-shadow: 0 calc(var(--edge) + 2px) 0 var(--seg-edge);
  }

  // wciśnięty = wybrany: siedzi na krawędzi, bez wystającego cienia
  &--active {
    color: var(--color-black, #000);
    background-color: var(--seg-active-bg);
    background-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.08) 0%,
      rgba(255, 255, 255, 0) 60%
    );
    transform: translateY(var(--edge));
    box-shadow:
      inset 0 0.2rem 0.5rem rgba(0, 0, 0, 0.22),
      0 0 0 var(--seg-active-edge);
  }

  // chwilowe wciśnięcie dla nieaktywnych (przed zwolnieniem przycisku)
  &:active:not(:disabled):not(&--active) {
    transform: translateY(var(--edge));
    box-shadow: 0 0 0 var(--seg-edge);
    transition-duration: 0.02s;
  }

  .segmented--bg &--active {
    background-color: var(--color-primary);
    color: var(--color-white);
  }

  .segmented--bg &--progress {
    --seg-edge: color-mix(in oklch, var(--color-primary), black 22%);

    background-color: var(--color-primary);
    color: var(--color-white);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary-400);
    outline-offset: 0.3rem;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
}
</style>