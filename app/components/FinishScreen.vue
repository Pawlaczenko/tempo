<template>
  <div class="finish">
    <svg class="finish__border" aria-hidden="true">
      <rect
        width="100%"
        height="100%"
        rx="1rem"
        pathLength="100"
        class="finish__border-cover" />
    </svg>
    <span class="text-sm color-muted uppercase">
      Your result
    </span><br>
    <span class="highlight score font-bold">
      {{ wpm }} WPM
    </span>
    <hr>
    <span class="text-sm color-muted uppercase">
      Accuracy
    </span><br>
    <span class="highlight score font-bold">
      {{accuracy}}%
    </span>
    <hr>
    <span class="text-sm color-muted uppercase">
      Elapsed Time
    </span><br>
    <span class="highlight score font-bold">
      {{ time }}
    </span>
    <div class="letters text-sm ">
      <div>Correct: <span>{{ words }}</span></div>
      <div>Mistakes: <span class="wrong">{{ mistakes }}</span></div>
    </div>
    <div class="finish__buttons">
      <SiteButton @click="emits('retry')" :variant="'primary'" :size="'s'">
        Try again
        <Icon name="lucide:rotate-ccw" aria-hidden="true" />
      </SiteButton>
      <SiteButton @click="emits('home')" :variant="'border'" :size="'s'">
        Back to home
      </SiteButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Status } from '~~/shared/types';

  interface FinishDcreenProps {
    wpm: number,
    accuracy: number,
    seconds: number,
    statuses: Status[]
  };

  const props = defineProps<FinishDcreenProps>();
  const emits = defineEmits(['retry','home']);

  const words = computed(() => Math.floor(props.statuses.length / 5));
  const mistakes = computed(() => props.statuses.filter(s => s==='wrong').length);

  const time = computed(() => {
    const total = Math.floor(props.seconds / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  })
</script>

<style lang="scss" scoped>
  .finish {
    position: relative;
    border: .8rem solid transparent;
    border-radius: 1.4rem;
    padding: 1.4rem;
    background:
      linear-gradient(white, white) padding-box,
      linear-gradient(
        110deg,
        hsla(var(--base-color-primary), 42%, 100%) 0%,
        var(--color-primary) 50%,
        hsla(var(--base-color-primary), 42%, 100%) 100%
      ) border-box;
    background-size: 100% 100%, 200% 100%;
    background-position: 0 0, 0% 50%;
    animation: finish-shimmer 3s ease-in-out infinite alternate;

    &__border {
      position: absolute;
      top: -.4rem;
      left: -.4rem;
      overflow: visible;
      width: calc(100% + .8rem);
      height: calc(100% + .8rem);
      pointer-events: none;
    }

    &__border-cover {
      fill: none;
      stroke: white;
      stroke-width: .8rem;
      stroke-dasharray: 100 100;
      stroke-dashoffset: 0;
      animation: finish-border-reveal 1400ms cubic-bezier(.4, 0, .2, 1) forwards;
    }

    &__buttons {
      margin-top: 2.4rem;
      display: flex;
      flex-direction: column;
      gap: .8rem;
      & > * {
        width: 100%;
      }
    }
  }

  @keyframes finish-shimmer {
    from {
      background-position: 0 0, 0% 50%;
    }

    to {
      background-position: 0 0, 100% 50%;
    }
  }

  @keyframes finish-border-reveal {
    from {
      stroke-dasharray: 100 100;
      stroke-dashoffset: 0;
    }

    to {
      stroke-dasharray: 0 100;
      stroke-dashoffset: -100;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .finish {
      animation: none;
    }

    .finish__border-cover {
      animation: none;
      stroke-dasharray: 0 100;
      stroke-dashoffset: -100;
    }
  }

  .score {
    font-size: var(--text-2xl);
  }

  hr {
    border: 0;
    border-bottom: 1px solid var(--color-grey-lightest) !important;
    margin: 1.4rem 0;
  }

  .letters {
    margin-top: 1.6rem;
    div {
      display: flex;
      align-items: center;
      justify-content: space-between;

      span {
        font-weight: bold;

        &.wrong {
          color: var(--color-warning);
        }
      }
    }
  }
</style>