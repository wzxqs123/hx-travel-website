<template>
  <LayoutHeader
    class="header"
    :class="navIsOpacity && !headClassChange ? 'header-default' : 'header-change'"
  >
    <Scrollbar
      :outer-style="{ height: '100%' }"
      style="width: 100%; height: 100%; overflow-x: auto"
    >
      <div class="flex justify-between items-center min-w-[980px] w-[1440px] h-full mx-[auto]">
        <img
          v-if="navIsOpacity && !headClassChange"
          class="w-[146px] cursor-pointer"
          src="https://hx-mp-res.hitrips.cn/b2b-official-website/logo-white.png"
          alt="logo"
          @click="goHome"
        />
        <img
          v-else
          class="w-[146px] cursor-pointer"
          src="https://hx-mp-res.hitrips.cn/b2b-official-website/logo-blue.png"
          alt="logo"
          @click="goHome"
        />
        <div class="flex items-center">
          <Popover
            v-if="authStore.token"
            content-class="rounded-[10px] px-[0] py-[10px]"
          >
            <div class="flex items-center cursor-pointer">
              <div
                class="text-[16px] leading-[22px]"
                :class="navIsOpacity && !headClassChange ? 'text-[#fff]' : 'text-[#2F2F2F]'"
              >
                {{ userStore.userDetails?.ext?.userInfo?.nickname || '-' }}
              </div>
              <IconDown
                :size="16"
                :class="navIsOpacity && !headClassChange ? 'text-[#fff]' : 'text-[#999A9F]'"
              />
            </div>
            <template #content>
              <div
                class="w-[104px] h-[32px] mb-[2px] leading-[32px] text-center text-[#2F2F2F] text-[16px] cursor-pointer hover:bg-[#F3F4F8] last:mb-[0]"
                @click="onPersonalCenter"
              >
                个人中心
              </div>
              <div
                class="w-[104px] h-[32px] mb-[2px] leading-[32px] text-center text-[#2F2F2F] text-[16px] cursor-pointer hover:bg-[#F3F4F8] last:mb-[0]"
                @click="logout"
              >
                退出登录
              </div>
            </template>
          </Popover>
          <div
            v-else
            class="text-[16px] leading-[22px] cursor-pointer hover:text-[#00D7E5]"
            :class="navIsOpacity && !headClassChange ? 'text-[#fff]' : 'text-[#2F2F2F]'"
            @click="goLogin"
          >
            登录
          </div>
        </div>
      </div>
    </Scrollbar>
  </LayoutHeader>
  <LogoutModal ref="logoutModalRef"></LogoutModal>
</template>
<script setup lang="ts">
import { watch, onMounted, ref, nextTick } from 'vue'
import { LayoutHeader, Popover, Scrollbar } from '@arco-design/web-vue'
import { IconDown } from '@arco-design/web-vue/es/icon'
import { useUserStore } from '@/store/user'
import { useRoute, useRouter } from 'vue-router'
import { useAccount } from '@/composable/account/use-account'
import LogoutModal from '@/components/logout-modal/index.vue'
import authStore from '@/auth/auth-store'
import useAuth from '@/auth/use-auth'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const { getInfo } = useAccount()
const headClassChange = ref(false)
const navIsOpacity = ref(false)
const { login } = useAuth()
const appId = ref('')

const logoutModalRef = ref()

const goLogin = () => {
  login(appId.value, 'b2b').then((res: string) => {
    window.location.href = res
  })
}
const logout = () => {
  logoutModalRef.value.openVisible()
}
const goHome = () => {
  userStore.setNavSel('Index')
  router.push('/')
}
const onPersonalCenter = () => {
  userStore.setNavSel('PersonalCenter')
  router.push('/personal-center/base-info')
}
const initNavSel = () => {
  nextTick(() => {
    const names = (route.name as string) || ''
    userStore.setNavSel(names)
  })
}
const getUserInfo = () => {
  getInfo().then((res) => {
    userStore.setUserDetails(res.data)
  })
}
watch(
  () => userStore.scrollTopNum,
  (val) => {
    if (val > 80) {
      headClassChange.value = true
    } else {
      headClassChange.value = false
    }
  }
)
watch(
  () => route.meta,
  () => {
    nextTick(() => {
      navIsOpacity.value = !!route.meta.navIsOpacity
    })
  }
)
watch(
  () => route.name,
  () => {
    initNavSel()
  }
)
watch(
  () => authStore.value.token,
  (val) => {
    if (val) {
      getUserInfo()
    }
  },
  { immediate: true }
)

onMounted(() => {
  appId.value = import.meta.env.VITE_APP_APPID || ''
  localStorage.setItem('appId', appId.value)
  localStorage.setItem('requestName', 'b2b')

  navIsOpacity.value = !!route.meta.navIsOpacity
  initNavSel()
})
</script>
<style scoped lang="less">
.header {
  position: fixed;
  z-index: 99;
  top: 0;
  left: 0;
  right: 0;
  margin: auto;
  box-sizing: border-box;
  height: 96px;
  padding: 0 20px;
}
.header-default {
  background-color: rgba(255, 255, 255, 0);
}
.header-change {
  background-color: rgba(255, 255, 255, 1);
}
:deep(.arco-tabs-nav-tab-list) {
  margin-left: 12px;
  .arco-tabs-nav-ink {
    height: 3px;
    background: #2f2f2f;
    border-radius: 22px;
  }
}
</style>
