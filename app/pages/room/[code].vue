<template>
    <div class="room_page">

    </div>
</template>
<script setup lang="ts">
    import type { RoomBasicInfo } from '~~/server/utils/rooms';

    const route = useRoute();
    const roomCode = computed(() => route.params.code as string);    

    const { data: room, status, error } = await useAsyncData(
        () => `room:${roomCode.value}`,
        () => $fetch<RoomBasicInfo>(`/api/rooms/${roomCode.value}`),
        { watch: [roomCode], default: () => null, lazy: true },
    );

</script>
<style lang="scss" scoped>

</style>