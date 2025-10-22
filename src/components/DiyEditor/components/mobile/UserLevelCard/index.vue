<template>
  <div class="flex flex-col">
    <!-- 用户信息 -->
    <div class="flex items-center justify-between p-x-18px p-y-24px m-b-24px">
      <div class="flex flex-1 items-center gap-16px">
        <el-avatar :size="60">
          <Icon icon="ep:avatar" :size="60" />
        </el-avatar>
        <div class="flex items-center justify-between gap-2px">
          <span class="text-18px font-bold">会员名称</span>
          <Icon icon="ep:arrow-right" />
        </div>
      </div>
    </div>

    <!-- 经验条 -->
    <div class="level-box p-8px">
      <div class="m-b-8px">Lv1 白银</div>
      <el-progress :percentage="10" :show-text="false" />
      <div class="text-12px m-t-4px"> 升级中？ 已获得1/100经验 </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { UserLevelCardProperty } from './config'

/** 用户卡片 */
defineOptions({ name: 'UserLevelCard' })
// 定义属性
defineProps<{ property: UserLevelCardProperty }>()
</script>

<style scoped lang="scss">
.level-box {
  position: absolute;
  bottom: -38px;
  left: 8px;
  right: 8px;
  background-color: white;
  border-radius: 8px;
}

.bg {
  width: 100%;
  height: 40px;
}
</style>
