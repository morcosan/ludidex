import type { GenshinElementType, GenshinEnemyMovement, GenshinEnemyWeakness } from './_core'

interface GenshinEnemy {
  count: number
  damageTypes: GenshinElementType[]
  resistTypes?: GenshinElementType[]
  shieldTypes?: GenshinElementType[]
  weaknesses?: GenshinEnemyWeakness[]
  required?: GenshinEnemyWeakness[]
  movement?: GenshinEnemyMovement
}

export { type GenshinEnemy }
