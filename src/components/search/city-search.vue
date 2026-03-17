<template>
  <Input
    placeholder="全部"
    allow-clear
    :style="{
      width: '100px',
      padding: 0,
      border: 'none',
      backgroundColor: 'transparent',
    }"
    class="custom-input"
    @click="handleFocus"
    @input="handleInput"
    @blur="handleBlur"
    @clear="handleClear"
    v-model="cityKeyword"
  ></Input>
  <Trigger
    :popup-visible="searchStore.cityVisible"
    show-arrow
    position="bl"
    :popup-translate="[0, 30]"
    :arrow-style="{
      width: '14px',
      height: '14px',
      boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.15)',
    }"
    update-at-scroll
    :click-to-close="false"
  >
    <div></div>
    <template #content>
      <div class="bg-[#fff] w-[560px] max-h-[50vh] overflow-y-auto rounded-[16px] p-[30px] custom-trigger">
        <Tabs v-model:active-key="activeKey">
          <TabPane
            v-for="item in tabsItem"
            :title="item.title"
            :key="item.key"
          ></TabPane>
        </Tabs>
        <div class="grid grid-cols-4 gap-[20px]">
          <div
            class="cursor-pointer text-[16px] hover:text-[#00D7E5]"
            v-for="item in filterCityList"
            :class="[searchStore.searchInfo.adCode && item?.adCode === searchStore.searchInfo.adCode ? 'text-[#00D7E5]' : '']"
            :key="item?.adCode"
            @click.stop.prevent="handleSelectHot(item as AdCodeVO)"
          >
            {{ item?.fullName }}
          </div>
        </div>
      </div>
    </template>
  </Trigger>
  <Trigger
    :popup-visible="searchStore.citySearchVisible"
    show-arrow
    position="bl"
    :popup-translate="[0, 30]"
    :arrow-style="{
      width: '14px',
      height: '14px',
      boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.15)',
    }"
    update-at-scroll
    :click-to-close="false"
  >
    <div></div>
    <template #content>
      <div class="bg-[#fff] w-[863px] h-[400px] rounded-[16px] pt-[30px] px-[24px] overflow-y-auto custom-trigger relative">
        <div class="mb-[20px] font-bold text-[18px]">当前城市的查询结果</div>
        <div
          class="absolute top-[200px] left-[420px]"
          v-if="loading"
        >
          <Spin
            :loading="loading"
            :size="30"
          ></Spin>
        </div>
        <div
          class="absolute top-[200px] left-[420px]"
          v-if="cityList.length === 0 && !loading"
        >
          <Empty />
        </div>
        <div class="text-center">
          <div
            class="flex items-center justify-between px-[24px] py-[16px] hover:bg-[#FAFAFA] rounded-[6px] relative cursor-pointer city-item"
            v-for="item in cityList"
            :key="item.id"
            @click="handleSelect(item)"
          >
            <div class="flex items-center">
              <Image
                src="https://hx-mp-res.hitrips.cn/b2b-official-website/position.png"
                mode="scaleToFill"
              />
              <div class="ml-[10px] text-[16px]">
                <!-- <template v-for="(hit, index) in item.hits" :key="hit">
                  <span v-html="hit"></span>
                  <template v-if="index < item.hits.length - 1">，</template>
                </template> -->
                {{ item.hits.join('，') }}
              </div>
            </div>
            <div class="text-[#999A9F] text-[16px]">{{ item.typeName }}</div>
          </div>
        </div>
      </div>
    </template>
  </Trigger>
</template>

<script setup lang="ts">
import { Image, Input, Trigger, Empty, Spin, TabPane, Tabs } from '@arco-design/web-vue'
import { ref } from 'vue'
import { useSearch, useUserStore } from '@/store'
import { useHotel } from '@/composable/hotel/hotel'
import { AdCodeKeyVO, AdCodeVO, SuggestRes } from '@/composable/hotel/hotel.d'

const searchStore = useSearch()
const useStore = useUserStore()
const { getHotCityList, getCitySuggest, getCityList } = useHotel()

const tabsItem = ref([
  { title: '热门', key: '1' },
  { title: 'ABCDEF', key: 'ABCDEF' },
  { title: 'GHIJK', key: 'GHIJK' },
  { title: 'LMNOPQ', key: 'LMNOPQ' },
  { title: 'RSTUVW', key: 'RSTUVW' },
  { title: 'XYZ', key: 'XYZ' },
])

watch(
  () => useStore.scrollTopNum,
  () => {
    searchStore.setCityVisible(false)
    searchStore.setCitySearchVisible(false)
  }
)

const loading = ref(false)
const cityKeyword = ref('')
const timer = ref()
const activeKey = ref('1')
const hotCityList = ref<AdCodeVO[]>([])
const searchCityList = ref<AdCodeKeyVO[]>([])
const filterCityList = computed(() => {
  if (activeKey.value === '1') {
    return hotCityList.value
  } else {
    const data = searchCityList.value
      ?.filter((item) => activeKey.value.includes(item.key!))
      ?.map((item) => item.list)
      .flat(1)

    return data || []
  }
})
const cityList = ref<SuggestRes[]>([])

const handleFocus = () => {
  searchStore.setCitySearchVisible(false)
  searchStore.setCityVisible(true)
}

const handleInput = () => {
  searchStore.setCityVisible(false)
  if (timer.value) {
    clearTimeout(timer.value)
    timer.value = null
  }
  timer.value = setTimeout(() => {
    loading.value = true
    getCitySuggest({
      keyword: cityKeyword.value || '',
    })
      .then((res) => {
        cityList.value = res.rows || []
        searchStore.setCitySearchVisible(true)
      })
      .finally(() => {
        loading.value = false
      })
  }, 500)
}

const handleSelectHot = (record: AdCodeVO) => {
  searchStore.setSearchInfo({
    cityName: record.fullName,
    adCode: record.adCode + '',
  })
  cityKeyword.value = record.fullName
  handleKeywordClear()
  searchStore.setCityVisible(false)
}

const handleSelect = (record: SuggestRes) => {
  searchStore.setCitySearchVisible(false)
  cityKeyword.value = record.hits[0]
  searchStore.setSearchInfo({
    cityName: record.hits[0],
    adCode: record.id,
  })
  handleKeywordClear()
}

const handleBlur = () => {
  cityKeyword.value = searchStore.searchInfo.cityName || ''
}

const handleClear = () => {
  searchStore.setSearchInfo({
    cityName: '',
    adCode: '',
  })
}
const handleKeywordClear = () => {
  searchStore.setSearchInfo({
    keyword: '',
  })
}
const handleHotCityList = () => {
  hotCityList.value = searchStore.hotCityList
  if (hotCityList.value?.length === 0) {
    // 热门城市
    getHotCityList().then((res) => {
      hotCityList.value =
        res.rows?.map((item) => {
          return {
            adCode: item.id + '',
            fullName: item.cityName,
          }
        }) || []
      searchStore.setHotCityList(hotCityList.value)
    })
  }
}
const handleCityList = () => {
  searchCityList.value = searchStore.searchCityList
  if (searchCityList.value?.length === 0) {
    // 城市列表
    getCityList().then((res) => {
      searchCityList.value = res.rows || []
      searchStore.setSearchCityList(searchCityList.value)
    })
  }
}

onMounted(() => {
  cityKeyword.value = searchStore.searchInfo.cityName || ''
  handleHotCityList()
  handleCityList()
})

const clearCityName = () => {
  handleClear()
  cityKeyword.value = ''
}

defineExpose({
  clearCityName,
})
</script>

<style scoped lang="less">
.custom-trigger {
  box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.15);
}

.custom-input {
  :deep(.arco-input-size-medium) {
    padding: 0;
    font-size: 19px;
  }
}
.city-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: block;
  width: 100%;
  height: 1px;
  background-color: #f3f4f8;
}
</style>
