<template>
  <div class="popup">
    <div class="popup__content">
      <slot />
    </div>
  </div>
</template>

<script lang="ts" setup>
</script>

<style lang="scss" scoped>
.popup {
  z-index: 1000;

  position: absolute;
  right: 50%;
  top: 50%;
  transform: translate(50%, -50%);

  min-width: 46rem;
  padding: 1.8rem;

  background-color: white;
  border-radius: 1.4rem;

  filter:
    drop-shadow(0 0.1rem 0.2rem rgba(0, 0, 0, 0.06))
    drop-shadow(0 0.8rem 2rem rgba(0, 0, 0, 0.12));
}
</style>