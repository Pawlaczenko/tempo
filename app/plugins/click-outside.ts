// app/plugins/click-outside.ts
type ClickOutsideEl = HTMLElement & { _clickOutside?: (e: PointerEvent) => void }

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('click-outside', {
    getSSRProps: () => ({}),

    mounted(el: ClickOutsideEl, binding) {
      el._clickOutside = (event) => {
        const target = event.target as Node;
        if (el === target || el.contains(target)) return;
        binding.value(event);
      }
      document.addEventListener('pointerdown', el._clickOutside);
    },

    unmounted(el: ClickOutsideEl) {
      if (el._clickOutside) document.removeEventListener('pointerdown', el._clickOutside);
      delete el._clickOutside;
    },
  })
})