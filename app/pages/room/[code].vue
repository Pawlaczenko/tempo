<template>
    <div class="room_page" :class="`room_page--${view}`">
        <LoadingSpinner v-if="view === 'loading'" />
        <ErrorPage v-else-if="view === 'notFound'" :text="`This room doesn't exist.`" />
        <ErrorPage v-else-if="view === 'error'" />
        <ErrorPage v-else-if="view === 'full'" :text="`This room is full (2/2).`" />

        <RoomLogin
            v-else-if="view === 'join' && room"
            :room="room"
            :loading="joining"
            :error="joinError"
            @join="join"
        />
        <div v-else-if="view === 'lobby'">
            <p>Connected as {{ room?.me?.nickname }} ({{ room?.me?.isHost ? 'host' : 'guest' }})</p>
        </div>
    </div>
</template>
<script setup lang="ts">
    import type { RoomBasicInfo } from '~~/shared/types';

    const route = useRoute();
    const roomCode = computed(() => route.params.code as string);
    const playerId = getPlayerId();

    const nickname = ref('');
    const password = ref('');

    type View = 'loading' | 'notFound' | 'error' | 'full' | 'join' | 'lobby';

    const { data: room, status, error, refresh } = await useAsyncData(
        () => `room:${roomCode.value}`,
        () => $fetch<RoomBasicInfo>(`/api/rooms/${roomCode.value}`, { query: { playerId } }),
        { watch: [roomCode], default: () => null, lazy: true },
    );

    const view = computed<View>(() => {
        if (error.value) return error.value.status === 404 ? 'notFound' : 'error';
        if (status.value === 'pending' || !room.value) return 'loading';
        if (room.value.me) return 'lobby';
        if (room.value.full) return 'full';
        return 'join';
    });

    const joining = ref(false)
    const joinError = ref('')

    async function join(payload: { nickname: string, password: string }) {
        joining.value = true
        joinError.value = ''

        try {
            await $fetch(`/api/rooms/${roomCode.value}/join`, {
                method: 'POST',
                body: {
                    playerId,
                    nickname: payload.nickname,
                    password: payload.password || undefined,
                },
            })
            await refresh();
        } catch (e) {
            const err = e as { data?: { statusMessage?: string }, statusMessage?: string }
            joinError.value = err.data?.statusMessage ?? err.statusMessage ?? 'Could not join the room'
        } finally {
            joining.value = false
        }
    }

</script>
<style lang="scss" scoped>
    .room_page {
        &--loading,
        &--error,
        &--full,
        &--notFound {
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }
</style>