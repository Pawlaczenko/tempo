export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('button-sound', {
    getSSRProps: () => ({}),

    async mounted(el: HTMLElement, binding) {
      const { wireUp } = await import('~/utils/button-sounds');

      const { sound, volume } =
        typeof binding.value === 'string'
          ? { sound: binding.value, volume: 0.3 }
          : { volume: 0.3, ...binding.value }

      wireUp(el, sound, { volume });
    },
  })
})