<template>
  <div class="gameTimer" :class="timerStarted ? 'gameTimer--started' : 'gameTimer--idle'">
    {{ timer }}
  </div>
</template>

<script lang="ts" setup>

  const props = withDefaults(defineProps<{ms?: number}>(), {
    ms: 0
  });

  const timerStarted = computed(() => props.ms > 0);
  
  const timer = computed(() => {
    const total = Math.floor(props.ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  })
</script>

<style lang="scss" scoped>
.gameTimer {
  justify-self: center;
  font-size: var(--text-2xl);
  font-weight: bold;
  font-family: var(--font-family-secondary);

  &--idle {
    color: var(--color-grey-dark);
  }

  &--started {
    color: var(--color-primary);
  }
}
</style>