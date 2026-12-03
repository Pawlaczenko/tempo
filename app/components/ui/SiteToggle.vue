<!-- app/components/SiteToggle.vue -->
<template>
  <button
    v-button-sound="{ sound, volume: 0.3 }"
    type="button"
    role="switch"
    class="toggle"
    :class="{ 'toggle--on': model, 'toggle--disabled': disabled }"
    :aria-checked="model"
    :disabled="disabled"
    @click="model = !model"
  >
    <span class="toggle__knob" />
  </button>
</template>

<script lang="ts" setup>
const model = defineModel<boolean>({ default: false })

withDefaults(defineProps<{
  disabled?: boolean
  sound?: string
}>(), {
  sound: 'guitar-toggle-on',
})
</script>

<style lang="scss" scoped>
.toggle {
  --toggle-w: 5.6rem;
  --toggle-h: 3.2rem;
  --knob: 2.4rem;
  --pad: 0.4rem;
  --edge: 0.3rem;

  --toggle-bg: var(--color-secondary-dark, #c9cfd8);
  --toggle-edge: color-mix(in oklch, var(--toggle-bg), black 22%);

  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 1.2rem;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  font-family: var(--font-family-primary);
  -webkit-tap-highlight-color: transparent;

  &--on {
    --toggle-bg: var(--color-primary);
  }

  // tor: wgłębiony, z krawędzią 3D pod spodem
  &::before {
    content: '';
    flex: none;
    width: var(--toggle-w);
    height: var(--toggle-h);
    border-radius: 9999px;
    background: var(--toggle-bg);
    box-shadow:
      inset 0 0.2rem 0.5rem rgba(0, 0, 0, 0.25),
      0 var(--edge) 0 var(--toggle-edge);
    transition:
      background-color 0.15s ease-out,
      box-shadow 0.08s ease-out,
      transform 0.08s ease-out;
  }

  // gałka: pozycjonowana względem toru (label jest obok, więc liczymy od lewej)
  &__knob {
    position: absolute;
    top: calc((var(--toggle-h) - var(--knob)) / 2 - 0.1rem);
    left: var(--pad);
    width: var(--knob);
    height: var(--knob);
    border-radius: 9999px;
    background-color: var(--color-white, #fff);
    background-image: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.9) 0%,
      rgba(0, 0, 0, 0.06) 100%
    );
    box-shadow:
      0 0.3rem 0 rgba(0, 0, 0, 0.18),
      0 0.6rem 1rem rgba(0, 0, 0, 0.18);
    transition:
      left 0.18s cubic-bezier(0.3, 1.4, 0.5, 1),
      width 0.1s ease-out,
      top 0.08s ease-out,
      box-shadow 0.08s ease-out;
  }

  &--on &__knob {
    left: calc(var(--toggle-w) - var(--knob) - var(--pad));
  }

  // wciśnięcie: tor siada na krawędzi, gałka się rozciąga
  &:not(&--disabled):active {
    &::before {
      transform: translateY(var(--edge));
      box-shadow:
        inset 0 0.2rem 0.5rem rgba(0, 0, 0, 0.3),
        0 0 0 var(--toggle-edge);
    }

    .toggle__knob {
      width: calc(var(--knob) + 0.4rem);
      top: calc((var(--toggle-h) - var(--knob)) / 2 + 0.2rem);
      box-shadow: 0 0.1rem 0 rgba(0, 0, 0, 0.18);
    }

    &.toggle--on .toggle__knob {
      left: calc(var(--toggle-w) - var(--knob) - var(--pad) - 0.4rem);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary-400);
    outline-offset: 0.4rem;
    border-radius: 9999px;
  }

  &--disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  &__label {
    font-size: var(--font-size-base);
    font-weight: 600;
  }
}
</style>