export type AnyFunction<T = any> = (...args: any[]) => T

export type Primitive = string | number | boolean | null | undefined

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

export type DeepRequired<T> = {
  [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P]
}

export type PickRequired<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>

export type ValueOf<T> = T[keyof T]

export type Nullable<T> = T | null

export type Optional<T> = T | undefined