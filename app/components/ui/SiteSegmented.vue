<!-- app/components/SiteSegmented.vue -->
<template>
  <div
    ref="group"
    class="segmented"
    role="radiogroup"
    :aria-label="label"
    @keydown="onKeydown"
  >
    <button
      v-for="opt in options"
      :key="opt.value"
      v-button-sound="{ sound, volume: 0.3 }"
      type="button"
      role="radio"
      class="segmented__item"
      :class="{ 'segmented__item--active': opt.value === model }"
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
}>(), {
  sound: 'ps4-dull',
})

const group = ref<HTMLElement>()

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