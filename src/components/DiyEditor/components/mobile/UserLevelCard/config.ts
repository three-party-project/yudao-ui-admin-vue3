import { ComponentStyle, DiyComponent } from '@/components/DiyEditor/util'

/** 用户&等级属性 */
export interface UserLevelCardProperty {
  // 组件样式
  style: ComponentStyle
}

// 定义组件
export const component = {
  id: 'UserLevelCard',
  name: '用户&等级卡片',
  icon: 'mdi:user-card-details',
  property: {
    style: {
      bgType: 'color',
      bgColor: '',
      marginBottom: 48
    } as ComponentStyle
  }
} as DiyComponent<UserLevelCardProperty>
