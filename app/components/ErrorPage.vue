<template>
  <div class="errorPage">
    <h3 class="text-center">
      {{ props.text || "Something went wrong." }}
    </h3>
    <SiteButton :variant="'primary'" :size="'m'" to="/">
      Go home
    </SiteButton>
  </div>
</template>

<script lang="ts" setup>
  const props = defineProps<{text?: string}>();
</script>

<style scoped lang="scss">
  .errorPage {
    display: flex;
    flex-direction: column;
    gap: 2.4rem;
    max-width: 50rem;
    margin-inline: auto;
  }
</style>