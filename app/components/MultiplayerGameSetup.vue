<template>
  <div class="multi_setup">
    <div>
        <div class="multi_setup__group multi_setup__password">
          <p>
              <strong>Set your nickname</strong>
          </p>
          <div class="">
            <TextInput v-model="nickname" :size="'s'" type="text" :placeholder="'Set your nickname'" />
        </div>
      </div>
      <div class="multi_setup__group multi_setup__password">
          <p>
              <strong>Enable password:</strong>
          </p>
          <div class="">
            <SiteToggle v-model="enablePassword" />
            <TextInput v-model="password" :size="'s'" type="password" :disabled="!enablePassword" :placeholder="'Set password'" />
          </div>
      </div>
    </div>
    <div class="multi_setup__buttons">
      <SiteButton @click="emits('back')" :size="'s'" :variant="'secondary'">
        <Icon name="lucide:arrow-left" />
        Go back
      </SiteButton>
      <SiteButton :size="'s'" :variant="'primary'" @click="createRoom" :loading="creating">
        Create a room
        <Icon :name="creating ? 'lucide:loader-circle' : 'lucide:users'" />
      </SiteButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import type { LyricsLength } from '~~/shared/types.ts';
  import SiteToggle from './ui/SiteToggle.vue';
  import TextInput from './ui/TextInput.vue';

  interface MultiplayerGameProps {
    songId: number | undefined
    lyricsLength: LyricsLength
  }

  const props = defineProps<MultiplayerGameProps>();
  const emits = defineEmits(['back']);

  const enablePassword = ref(false);
  const nickname = ref('');
  const password = ref();

  const creating = ref(false)
  const createError = ref('')

  async function createRoom() {
    creating.value = true;
    createError.value = '';

    try {
      const {code} = await $fetch<{code: string}>('/api/rooms', {
        method: 'POST',
        body: {
          songId: props.songId,
          lyricsLength: props.lyricsLength,
          nickname: nickname.value,
          password: enablePassword.value ? password.value : undefined,
          playerId: getPlayerId()
        }
      })
      await navigateTo({path: `/song/${props.songId}`, query: {room: code}});
    } catch(e){
      createError.value = (e as {statusMessage?: string}).statusMessage ?? "Something went wrong";
    } finally {
      creating.value = false;
    }
  }
</script>

<style lang="scss" scoped>
  .multi_setup {
    &__buttons {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2.4rem;
      margin-top: 2.4rem;

      .btn-wrap {
          flex: 1;
      }
    }

    &__group:not(:last-child) {
      margin-bottom: 2.4rem;
    }

    &__password {
      & > p {
        margin-bottom: .8rem;
      }
      & > div {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 1.4rem;
      }
    }
  }
</style>