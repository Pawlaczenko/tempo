<template>
  <Teleport to="body">
    <Transition name="popup" appear @after-leave="emit('close')">
      <div v-if="isOpen" class="popup-layer">
        <div class="popup-backdrop" aria-hidden="true" @click="requestClose" />
        <section
          ref="dialog"
          class="popup"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="labelledby"
          tabindex="-1"
          @keydown="onDialogKeydown"
        >
          <div class="popup__close">
            <SiteButton
              size="icon"
              variant="transparent"
              aria-label="Close dialog"
              @click="requestClose"
            >
              <Icon name="lucide:x" aria-hidden="true" />
            </SiteButton>
          </div>
          <div class="popup__content">
            <slot />
          </div>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script lang="ts" setup>
defineProps<{
  labelledby: string
}>();

const emit = defineEmits<{
  close: []
}>();

const isOpen = ref(true);
const dialog = ref<HTMLElement>();
let previouslyFocusedElement: HTMLElement | null = null;
let previousBodyOverflow = '';

function requestClose() {
  isOpen.value = false;
}

function onDocumentKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !isOpen.value) return;
  event.preventDefault();
  event.stopPropagation();
  requestClose();
}

function onDialogKeydown(event: KeyboardEvent) {
  if (event.key !== 'Tab') return;

  const focusableElements = dialog.value?.querySelectorAll<HTMLElement>(
    'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
  );
  const focusable = Array.from(focusableElements ?? []).filter(element => element.getClientRects().length > 0);

  if (!focusable.length) {
    event.preventDefault();
    dialog.value?.focus();
    return;
  }

  const first = focusable[0]!;
  const last = focusable[focusable.length - 1]!;

  if (event.shiftKey && (document.activeElement === first || !dialog.value?.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !dialog.value?.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
}

onMounted(async () => {
  previouslyFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  document.addEventListener('keydown', onDocumentKeydown);

  await nextTick();
  dialog.value?.focus({ preventScroll: true });
});

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onDocumentKeydown);
  document.body.style.overflow = previousBodyOverflow;

  if (previouslyFocusedElement?.isConnected) {
    previouslyFocusedElement.focus({ preventScroll: true });
  }
});
</script>

<style lang="scss" scoped>
.popup-layer {
  position: fixed;
  z-index: 1000;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 1.6rem;
  opacity: 1;
  transition: opacity 0.24s ease;
}

.popup-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(15, 15, 20, 0.58);
  backdrop-filter: blur(0.2rem);
}

.popup {
  position: relative;
  width: fit-content;
  min-width: min(46rem, 100%);
  max-width: min(60.9rem, 100%);
  max-height: calc(100vh - 3.2rem);
  max-height: calc(100dvh - 3.2rem);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 1.8rem;
  color: var(--color-text, #000);
  background-color: var(--color-white, #fff);
  border-radius: 1.4rem;
  box-shadow:
    0 0.1rem 0.2rem rgba(0, 0, 0, 0.06),
    0 0.8rem 2rem rgba(0, 0, 0, 0.2);
  opacity: 1;
  transform: translateY(0) scale(1);
  transition:
    opacity 0.24s ease,
    transform 0.24s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.popup:focus {
  outline: none;
}

.popup__close {
  position: absolute;
  z-index: 1;
  top: 1.2rem;
  right: 1.2rem;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
}

.popup-enter-from .popup,
.popup-leave-to .popup {
  opacity: 0;
  transform: translateY(1.2rem) scale(0.97);
}

.popup-enter-active .popup,
.popup-leave-active .popup {
  transition:
    opacity 0.24s ease,
    transform 0.24s cubic-bezier(0.2, 0.8, 0.2, 1);
}

@media (prefers-reduced-motion: reduce) {
  .popup-layer,
  .popup-enter-active .popup,
  .popup-leave-active .popup {
    transition: none;
  }
}
</style>
