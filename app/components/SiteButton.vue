<template>
	<button :class="['btn', `btn--${props.variant}`, `btn--${props.size}`]">
		<slot />
	</button>
</template>

<script lang="ts" setup>
type ButtonVariant = 'primary' | 'secondary' | 'transparent' | 'border';
type ButtonSize = 's' | 'm' | 'l';
interface ButtonProps {
	variant?: ButtonVariant,
	size?: ButtonSize
}

const props = withDefaults(defineProps<ButtonProps>(), {
	variant: 'primary',
	size: 'm'
});
</script>

<style></style>