<template>
  <div class="progressBar" :style="`--progress: ${props.progress}%`">
    
  </div>
</template>

<script lang="ts" setup>
  interface ProgressBarProps {
    progress: number //0-100
  }
  const props = withDefaults(defineProps<ProgressBarProps>(), {
    progress: 0
  });
</script>

<style lang="scss" scoped>
  .progressBar {
    flex-shrink: 0;
    width: 100%;
    height: .8rem;
    border-radius: .4rem;
    background-color: var(--color-grey-lightest);
    position: relative;
    margin-top: .8rem;

    &::before {
      content: "";
      width: var(--progress);
      height: 100%;

      transition: width .1s ease;

      border-radius: inherit;
      position: absolute;
      left: 0;
      top: 0;

      background-image: linear-gradient(
        110deg,
        hsla(var(--base-color-primary), 42%, 100%) 0%,
        var(--color-primary) 50%,
        hsla(var(--base-color-primary), 42%, 100%) 100%
      );
      background-size: 200% 100%;
      animation: progress-shimmer 3s ease-in-out infinite alternate;
    }
  }

  @keyframes progress-shimmer {
    from {
      background-position: 0% 50%;
    }

    to {
      background-position: 100% 50%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .progressBar::before {
      animation: none;
    }
  }
</style>