<template>
  <!-- 用户信息 -->
  <UserInfo
    v-if="activityId == 0"
    @updateType="updateType"
  />

  <!-- 修改名字 -->
  <UpdateName
    v-if="activityId == 1"
    @updateType="updateType"
  />
</template>
<script lang="ts" setup>
import UserInfo from './components/user-info.vue'
import UpdateName from './components/update-name.vue'

const activityId = ref(0)

const updateType = (type: string) => {
  if (type == 'name') {
    activityId.value = 1
  } else {
    activityId.value = 0
  }
}
</script>

<style lang="less" scoped></style>
