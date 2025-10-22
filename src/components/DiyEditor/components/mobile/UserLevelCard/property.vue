<template>
  <ComponentContainerProperty v-model="formData.style" />
</template>

<script setup lang="ts">
import { UserLevelCardProperty } from './config'
import { useVModel } from '@vueuse/core'

// 用户&登记卡片属性面板
defineOptions({ name: 'UserLevelCardProperty' })

const props = defineProps<{ modelValue: UserLevelCardProperty }>()
const emit = defineEmits(['update:modelValue'])
const formData = useVModel(props, 'modelValue', emit)
</script>

<style scoped lang="scss"></style>
