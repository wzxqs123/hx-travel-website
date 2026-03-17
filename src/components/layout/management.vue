<template>
  <div class="bg-[#F3F5F7] min-h-[100vh] pt-[120px] pb-[20px] box-border">
    <div class="mx-[auto] w-[1440px] bg-[#fff] rounded-[10px] mb-[60px] min-h-[700px] flex box-border">
      <!-- 左边菜单 -->
      <div class="w-[240px] h-full bg-[#FAFBFB] rounded-[10px] shrink-1">
        <div
          class="bg-[#fff] p-[24px] rounded-[10px] box-border flex items-center justify-center"
          v-for="tab in manageRouter"
          :key="tab.path"
          @click="tapTab(tab.path)"
        >
          <div
            class="w-full h-[88px] rounded-[6px] flex items-center justify-center"
            :class="currentRoute.includes(tab.path) ? 'bg-[#F2F3F5] font-bold' : ''"
          >
            <template v-if="tab.meta?.icon">
              <img
                :src="tab.meta?.icon"
                mode="scaleToFill"
                class="w-[48px] h-[48px] mr-[20px]"
                v-if="!currentRoute.includes(tab.path)"
              />

              <img
                :src="tab.meta?.iconSelect"
                mode="scaleToFill"
                class="w-[48px] h-[48px] mr-[20px]"
                v-else
              />
            </template>

            {{ tab.meta.title }}
          </div>
        </div>
      </div>
      <!-- 右边内容 -->
      <div class="box-border w-[1200px] px-[48px] py-[32px]">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { manageRouter } from '@/router/manage'

const route = useRoute()
const router = useRouter()
const currentRoute = ref('')

watch(
  () => route.path,
  (val) => {
    currentRoute.value = val as string
  },
  { immediate: true }
)

const tapTab = (path: string) => {
  router.push(`/personal-center/${path}`)
}
</script>
