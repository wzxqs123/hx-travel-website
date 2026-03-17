<template>
  <div class="text-[20px] flex items-center justify-between font-bold">
    <span> 用户信息 </span>
    <Button
      class="!rounded-[6px] !text-[#1D2129]"
      @click="updateType('name')"
      >编辑</Button
    >
  </div>
  <div class="mx-[1px] w-auto h-[1px] bg-[#E5E6EB] mt-[14px]"></div>

  <div class="mt-[0px] flex items-center justify-between flex-wrap">
    <div class="w-1/2 flex flex-col text-[16px] mt-[24px]">
      <span class="text-[#999A9F]">姓名</span>
      <span class="mt-[10px]">{{ userStore.userDetails?.ext?.userInfo?.nickname || '-' }}</span>
    </div>

    <div class="w-1/2 flex flex-col text-[16px] mt-[24px]">
      <span class="text-[#999A9F]">手机号码</span>
      <span class="mt-[10px]">{{ userStore.userDetails?.ext?.userInfo?.phone || '-' }}</span>
    </div>
  </div>

  <div class="text-[20px] font-bold mt-[40px]">安全设置</div>
  <div class="mx-[1px] w-auto h-[1px] bg-[#E5E6EB] mt-[14px]"></div>
  <div class="flex items-center justify-between pb-[20px] flex-no-wrap">
    <div class="bg-[#F8F8FA] box-border min-w-[320px] mt-[20px] mr-[20px] px-[24px] py-[15px] flex items-center justify-between flex-1 rounded-[6px]">
      <div class="box-border flex truncate">
        <img
          src="https://hx-mp-res.hitrips.cn/b2b-official-website/update-password.png"
          mode="scaleToFill"
          class="w-[44px] h-[40px]"
        />
        <div class="flex flex-col ml-[12px]">
          <span>登录密码</span>
          <div class="text-[#999A9F]">确保您的账号安全，每个月可以修改3次密码</div>
        </div>
      </div>

      <Button
        status="warning"
        class="!bg-[#FF5D15] !rounded-[6px] !w-[60px] !h-[32px]"
        type="primary"
        @click="updateType('password')"
        >修改</Button
      >
    </div>
  </div>

  <div class="pb-[30px]"></div>
</template>
<script lang="ts" setup>
import { Button } from '@arco-design/web-vue'
import { useUserStore } from '@/store/user'

const userStore = useUserStore()

const emit = defineEmits(['updateType'])

const updateType = (type: string) => {
  if (type === 'password') return goUpdatePwd()
  emit('updateType', type)
}

import useAuth from '@/auth/use-auth'

const { updatePwd } = useAuth()

//跳转修改密码
const goUpdatePwd = () => {
  updatePwd(userStore.userDetails?.ext?.userInfo?.phone)
}
</script>
<style lang="less" scoped>
:deep(.arco-form-item-label-required-symbol) {
  display: none;
}
:deep(.arco-input-wrapper) {
  border-radius: 6px;
  border: 1px solid #d3d9e0;
  background: #fff;
  padding: 6px 14px;
}
.demo-arrow {
  background: rgba(0, 0, 0, 0.6);
  box-shadow: 0px 5px 30px -12px rgba(71, 71, 71, 0.1);
  border-radius: 10px 10px 10px 10px;
  padding: 13px 16px;
  color: #fff;
}
:deep(.custom-btn) {
  &.arco-btn-outline.arco-btn-status-warning {
    color: #ff5d15;
    border-color: #ff5d15;
  }
}
</style>
