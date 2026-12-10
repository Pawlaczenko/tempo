<template>
    <div
        v-bind="rootAttrs"
        class="text-input"
        :class="[
            `text-input--${size}`,
            { 'text-input--has-action': isPassword, 'text-input--disabled': disabled },
        ]"
    >
        <input
            ref="inputRef"
            v-model="model"
            v-bind="inputAttrs"
            class="text-input__control"
            :type="inputType"
            :disabled="disabled"
            :aria-label="label"
        >

        <div v-if="isPassword" class="text-input__action">
            <SiteButton
                type="button"
                :size="size === 's' ? 'icon-s' : 's'"
                :disabled="disabled"
                :aria-label="visible ? 'Hide password' : 'Show password'"
                :aria-pressed="visible"
                @click="toggleVisible"
            >
                <Icon :name="visible ? 'lucide:eye-off' : 'lucide:eye'" aria-hidden="true" />
            </SiteButton>
        </div>
    </div>
</template>

<script lang="ts" setup>
defineOptions({ inheritAttrs: false })

type InputType = 'text' | 'password' | 'email' | 'search' | 'url' | 'tel' | 'number'

const props = withDefaults(defineProps<{
    type?: InputType
    size?: 's' | 'm' | 'l'
    label?: string // aria-label, gdy pole nie ma widocznej etykiety
    disabled?: boolean
}>(), {
    type: 'text',
    size: 'm',
})

const model = defineModel<string>({ default: '' })

// class i style trafiają na wrapper, reszta (placeholder, name, autocomplete...) na input
const attrs = useAttrs()
const rootAttrs = computed(() => ({ class: attrs.class, style: attrs.style }))
const inputAttrs = computed(() => {
    const { class: _class, style: _style, ...rest } = attrs
    return rest
})

const inputRef = ref<HTMLInputElement>()
const visible = ref(false)

const isPassword = computed(() => props.type === 'password')
const inputType = computed(() => (isPassword.value && visible.value ? 'text' : props.type))

function toggleVisible() {
    visible.value = !visible.value
    inputRef.value?.focus() // kursor zostaje w polu
}
</script>

<style scoped lang="scss">
.text-input {
    --field-height: 5.6rem;
    --field-pad: 2.4rem;
    --field-font: 1.7rem;
    --action-room: 7.2rem; // miejsce po prawej na przycisk
    --action-right: 0.8rem;
    --action-shift: 0.2rem; // korekta środka o połowę krawędzi 3D przycisku

    position: relative;
    width: 100%;

    &--s {
        --field-height: 4.8rem;
        --field-pad: 1.8rem;
        --field-font: 1.5rem;
        --action-room: 5.6rem;
        --action-right: 0.4rem;
        --action-shift: 0.1rem;
    }

    &--l {
        --field-height: 6.4rem;
        --field-pad: 2.8rem;
        --field-font: 1.9rem;
    }

    &__control {
        width: 100%;
        height: var(--field-height);
        padding: 0 var(--field-pad);
        font-family: var(--font-family-primary);
        font-size: var(--field-font);
        font-weight: 400;
        color: inherit;

        background: var(--color-white, #fff);
        border: 2px solid var(--color-grey-light);
        border-radius: 9999px;
        // wgłębienie: cień wewnętrzny od góry i jasna "krawędź" pod spodem
        box-shadow:
            inset 0 0.2rem 0.5rem rgba(0, 0, 0, 0.1),
            0 0.2rem 0 rgba(255, 255, 255, 0.9);
        transition: border-color 0.12s ease-out, box-shadow 0.12s ease-out;

        &::placeholder {
            color: var(--color-grey-dark);
            opacity: 1;
        }

        &:focus {
            outline: none;
            border-color: var(--color-primary);
            box-shadow:
                inset 0 0.2rem 0.5rem rgba(0, 0, 0, 0.12),
                0 0 0 0.35rem color-mix(in srgb, var(--color-primary) 22%, transparent);
        }

        &:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }
    }

    // z przyciskiem tekst nie wchodzi pod niego
    &--has-action &__control {
        padding-right: var(--action-room);
    }

    &__action {
        position: absolute;
        right: var(--action-right);
        top: 50%;
        transform: translateY(calc(-50% - var(--action-shift)));
    }
}
</style>