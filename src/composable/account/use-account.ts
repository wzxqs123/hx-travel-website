import useFetch from '@/fetch/use-fetch'
import { Result } from '@/types/fetch'
import { UserInfo, UpdateUserInfoQuery } from './info'
import { B2B_GATEWAY } from '../constant'

const fetch = useFetch()

export const useAccount = () => {
  // 获取账户信息
  const getInfo = () => {
    return fetch.get<Result<UserInfo>>(`/app/${B2B_GATEWAY}/uaa/auth/userinfo`)
  }
  // 更新用户信息
  const updateUserInfo = (params: Partial<UpdateUserInfoQuery>) => {
    return fetch.post<Result<boolean>>(`/app/${B2B_GATEWAY}/command/user/info/update`, params)
  }

  return {
    getInfo,
    updateUserInfo,
  }
}
