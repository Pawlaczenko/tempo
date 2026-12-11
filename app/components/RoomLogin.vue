<template>
  <form class="room_login" @submit.prevent="submit">
    <div class="room_login__info">
      <p class="room_login__eyebrow">You're invited to a lyrics battle</p>
      <h1 class="room_login__song">{{ room.track }}</h1>
      <p class="room_login__artist">{{ room.artist }}</p>
      <p class="room_login__meta">
        Host: <strong>{{ room.hostNickname }}</strong>
        · {{ room.playerCount }}/2 players
        · Room {{ room.code }}
      </p>
    </div>

    <div class="room_login__group">
      <label for="room-nickname"><strong>Your nickname</strong></label>
      <TextInput
        id="room-nickname"
        v-model="nickname"
        size="s"
        type="text"
        placeholder="Your nickname"
        maxlength="16"
        autocomplete="nickname"
      />
    </div>

    <div v-if="room.hasPassword" class="room_login__group">
      <label for="room-password"><strong>Password</strong></label>
      <TextInput
        id="room-password"
        v-model="password"
        size="s"
        type="password"
        placeholder="Password"
        autocomplete="off"
      />
    </div>

    <p v-if="error" class="room_login__error" role="alert">{{ error }}</p>

    <SiteButton type="submit" variant="primary" :disabled="!canSubmit">
      {{ loading ? 'Joining...' : 'Join the room' }}
    </SiteButton>
  </form>
</template>

<script lang="ts" setup>
import type { RoomBasicInfo } from '#shared/types'
import TextInput from './ui/TextInput.vue'

const props = defineProps<{
  room: RoomBasicInfo
  loading?: boolean
  error?: string
}>()

const emit = defineEmits<{
  join: [payload: { nickname: string, password: string }]
}>()

const nickname = ref('')
const password = ref('')

const canSubmit = computed(() =>
  !props.loading
  && nickname.value.trim().length > 0
  && (!props.room.hasPassword || password.value.length > 0),
)

function submit() {
  if (!canSubmit.value) return
  emit('join', { nickname: nickname.value.trim(), password: password.value })
}
</script>

<style lang="scss" scoped>
.room_login {
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
  width: 100%;
  max-width: 42rem;
  margin: 0 auto;

  &__info {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  &__eyebrow {
    color: var(--color-text-light);
    font-size: 1.4rem;
  }

  &__song {
    font-size: 2.8rem;
    line-height: 1.2;
  }

  &__artist {
    font-size: 1.8rem;
    color: var(--color-text-light);
  }

  &__meta {
    margin-top: 0.8rem;
    font-size: 1.4rem;
    color: var(--color-text-light);
  }

  &__group {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  &__error {
    color: var(--color-warning);
    font-size: 1.4rem;
    font-weight: 600;
  }
}
</style>