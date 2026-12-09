<template>
	<div
		:class="[
			'btn-wrap',
			`btn-wrap--${variant}`,
			`btn-wrap--${size}`,
			{ 'btn-wrap--disabled': disabled || loading },
			{ 'btn-wrap--active': active },
			{'btn-wrap--spin': loading}
		]"
	>
		<component :is="tag" v-button-sound="{ sound: sound, volume: 0.3 }" class="btn" v-bind="{ ...$attrs, ...tagAttrs }">
			<slot />
		</component>
	</div>
</template>

<script lang="ts" setup>
import { NuxtLink } from '#components'

defineOptions({ inheritAttrs: false })

type ButtonVariant = 'primary' | 'secondary' | 'transparent' | 'border'
type ButtonSize = 's' | 'm' | 'l' | 'icon' | 'icon-s'

interface ButtonProps {
	variant?: ButtonVariant
	size?: ButtonSize
	to?: string
	type?: 'button' | 'submit' | 'reset'
	disabled?: boolean,
	active?: boolean,
	muted?: boolean,
	loading?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
	variant: 'primary',
	size: 'm',
	type: 'button',
	active: false
})

const sound = computed(() => props.muted ? null : 'ps4-dull');
const tag = computed(() => (props.to ? NuxtLink : 'button'));

const tagAttrs = computed(() =>
	props.to
		? {
				to: props.to,
				'aria-disabled': props.disabled || undefined,
				tabindex: props.disabled ? -1 : undefined,
			}
		: { type: props.type, disabled: props.disabled || props.loading },
);
</script>