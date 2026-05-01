# hangUtils (v2.0.0)

> 基于 Ramda 的函数式工具类库，模块化拆分，支持按需引入

---

## 📌 基本信息

- **name**: hangutils
- **version**: 2.0.0
- **category**: utils
- **author**: wuguohang
- **since**: 2026-05-01

---

## 🎯 能力描述

这个 Skill 提供了常用的函数式编程工具：

- **数组操作** - `appendOrRemove`、`unique`、`updateById` 等
- **字符串处理** - `camelCase`、`classNames`、`removeExt` 等
- **URL 工具** - `getQueryParams`、`queryObjToStr` 等
- **函数组合** - `debounce`、`throttle`、`go`、`OR`、`AND` 等
- **浏览器操作** - `copyToClipboard`、`download` 等

👉 核心目标：提供一套统一、类型安全、支持柯里化的工具函数集合，简化日常开发

---

## 📦 模块目录

| 模块 | 导入路径 | 说明 |
|------|----------|------|
| array | `hangUtils/array` | 数组操作工具 |
| string | `hangUtils/string` | 字符串处理 |
| number | `hangUtils/number` | 数字格式化 |
| object | `hangUtils/object` | 对象操作 |
| function | `hangUtils/function` | 函数组合工具 |
| browser | `hangUtils/browser` | 浏览器 API |
| async | `hangUtils/async` | 异步工具 |
| url | `hangUtils/url` | URL 处理 |
| debug | `hangUtils/debug` | 调试工具 |

---

## 🛠️ 函数说明

### Array (数组模块)

```typescript
import { appendOrRemove, unique, idEqual, removeById } from 'hangUtils/array'
```

#### appendOrRemove
根据目标值是否存在，将其添加到列表或从列表中移除

```typescript
appendOrRemove('item', list) // 添加
appendOrRemove('existed', list) // 移除
```

#### unique
数组去重

```typescript
unique([1, 2, 2, 3]) // [1, 2, 3]
```

#### idEqual
检查对象的指定属性是否等于目标值

```typescript
// 基本使用
users.find(idEqual(1))
// 指定属性
idEqual('id', 2)
// 柯里化
const findUser = idEqual('id')
users.find(findUser(1))
```

#### removeBy / removeById
根据条件移除数组元素

```typescript
removeBy(u => !u.active, users)
removeById(1, users)
```

#### updateBy / updateById
根据条件更新数组元素

```typescript
updateById(1, { ...user, role: 'admin' }, users)
```

---

### String (字符串模块)

```typescript
import { camelCase, classNames, clsNms, removeExt } from 'hangUtils/string'
```

#### classNames / clsNms
根据条件动态生成 CSS 类名字符串

```typescript
classNames('btn', { active: true, disabled: false })
clsNms({ a: true, b: false }, { c: true })
```

#### removeExt
移除文件名的扩展名

```typescript
removeExt('file.txt') // 'file'
removeExt('archive.tar.gz', { removeAll: true }) // 'archive'
```

---

### Function (函数组合模块)

```typescript
import { debounce, go, OR, AND, oneOf } from 'hangUtils/function'
```

#### go
函数管道，从左到右依次执行函数

```typescript
// 立即执行模式
go(5, double, increment) // → 11

// 返回管道函数模式
const pipeline = go(double, increment)
pipeline(5) // → 11
```

#### OR / AND
逻辑或/与组合器

```typescript
const check = OR(isEven, isPositive)
const validate = AND(hasMinLength, hasSpecialChar)
```

#### oneOf
条件匹配器，返回第一个匹配条件的值

```typescript
const config = oneOf([
  [env === 'dev', devConfig],
  [env === 'prod', prodConfig]
], defaultConfig)
```

---

### URL (查询参数模块)

```typescript
import { getQueryParams, queryObjToStr, setQueryParams } from 'hangUtils/url'
```

#### getQueryParams
解析 URL 查询参数为对象

```typescript
getQueryParams('https://example.com?a=1&b=2')
// → { a: '1', b: '2' }
```

#### setQueryParams
设置当前 URL 的查询参数并更新浏览器地址栏

```typescript
setQueryParams({ page: 2 })
```

---

### Async (异步工具)

```typescript
import { sleep, timer, delay, retry } from 'hangUtils/async'
```

#### sleep
延迟指定时间

```typescript
await sleep(1000) // 等待1秒
```

#### retry
重试异步函数直到成功或达到最大重试次数

```typescript
await retry(fetchData, { maxRetries: 3 })
```

---

### Browser (浏览器模块)

```typescript
import { copyToClipboard, download } from 'hangUtils/browser'
```

#### copyToClipboard
复制文本到剪贴板

```typescript
await copyToClipboard('text')
```

---

### Shared (共享基础)

```typescript
import { isNotNil, isArray, isFunction } from 'hangUtils'
```

#### isNotNil
检查值是否不为 null 或 undefined

```typescript
isNotNil(null) // false
isNotNil(0) // true
data.filter(isNotNil)
```

---

## ⚙️ 配置与导出

```json
// package.json
{
  "type": "module",
  "sideEffects": false,
  "exports": {
    ".": "./dist/index.js",
    "./array": "./dist/array/index.js"
    // ...
  }
}
```

```typescript
// tsconfig.json
{
  "strict": true,
  "module": "ESNext"
}
```

---

## 🔧 构建与使用

### 构建

```bash
npm run build
```

### 测试

```bash
npm run test:run
```

### 导入使用

```typescript
// 全量导入
import { debounce, unique } from 'hangUtils'

// 按需导入
import { go } from 'hangUtils/function'
import { classNames } from 'hangUtils/string'
```

---

## 📝 规范说明

### 函数签名设计

```typescript
// 支持柯里化模式
func(option1, option2, data)
// 或
const curried = func(option1, option2)
curried(data)
```

### 类型安全

- 所有函数都有完整的 TypeScript 类型声明
- `d.ts` 文件自动生成
- 严格的 `strict: true` 模式