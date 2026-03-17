export interface UserInfo {
  userId: string
  orginfo: string
  phone: string
  ext: EXT
}
export interface EXT {
  userInfo: UserInfoItem
}

export interface UserInfoItem {
  id: string
  username: string
  nickname: string
  name: string
  phone: string
  email: string
  profilePhoto: string
  gender: string
  remark: string
}
export interface UpdateUserInfoQuery {
  nickname: string
  profilePhoto: string
}
