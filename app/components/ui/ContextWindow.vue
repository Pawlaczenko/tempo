<template>
  <div class="context_window">
    <div class="context_window__content">
      <slot />
    </div>
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.context_window {
  --arrow-width: 1.8rem;
  --arrow-height: 1.2rem;
  --arrow-right: 3.2rem;

  z-index: 1000;

  position: absolute;
  right: -1.6rem;
  top: calc(100% + 1.6rem);
  min-width: 26rem;
  padding: 1.4rem;

  background-color: white;
  border-radius: 1.4rem;

  // jeden cień dla całego kształtu (pojemnik + strzałka)
  filter:
    drop-shadow(0 0.1rem 0.2rem rgba(0, 0, 0, 0.06))
    drop-shadow(0 0.8rem 2rem rgba(0, 0, 0, 0.12));

  &::before {
    content: '';
    position: absolute;
    bottom: 100%; // dokładnie na górnej krawędzi, bez szpary
    right: var(--arrow-right);
    width: var(--arrow-width);
    height: var(--arrow-height);
    background: white;
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
  }
}
</style>