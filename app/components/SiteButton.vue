<template>
	<div
		:class="[
			'btn-wrap',
			`btn-wrap--${variant}`,
			`btn-wrap--${size}`,
			{ 'btn-wrap--disabled': disabled },
		]"
	>
		<component :is="tag" v-button-sound="'ps4-dull'" class="btn" v-bind="{ ...$attrs, ...tagAttrs }">
			<slot />
		</component>
	</div>
</template>

<script lang="ts" setup>
import { NuxtLink } from '#components'

defineOptions({ inheritAttrs: false })

type ButtonVariant = 'primary' | 'secondary' | 'transparent' | 'border'
type ButtonSize = 's' | 'm' | 'l'

interface ButtonProps {
	variant?: ButtonVariant
	size?: ButtonSize
	to?: string
	type?: 'button' | 'submit' | 'reset'
	disabled?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
	variant: 'primary',
	size: 'm',
	type: 'button',
})

const tag = computed(() => (props.to ? NuxtLink : 'button'));

const tagAttrs = computed(() =>
	props.to
		? {
				to: props.to,
				'aria-disabled': props.disabled || undefined,
				tabindex: props.disabled ? -1 : undefined,
			}
		: { type: props.type, disabled: props.disabled },
);
</script>