# @loary/hang-utils

> 基于 Ramda 的函数式工具类库，模块化拆分，支持按需引入

[![npm version](https://img.shields.io/npm/v/@loary/hang-utils.svg)](https://www.npmjs.com/package/@loary/hang-utils)
[![license](https://img.shields.io/npm/l/@loary/hang-utils.svg)](https://www.npmjs.com/package/@loary/hang-utils)

## ✨ 特性

- **模块化拆分**：函数按类型拆分到独立模块
- **按需引入**：Tree-shaking 友好，支持 `import { debounce } from '@loary/hang-utils/function'`
- **TypeScript 完整支持**：所有函数都有类型声明
- **函数式编程风格**：支持柯里化、管道等函数式模式
- **无隐式依赖**：跨模块依赖统一管理

## 📦 安装

```bash
# npm
npm install @loary/hang-utils

# yarn
yarn add @loary/hang-utils

# pnpm
pnpm add @loary/hang-utils
```

## 🔨 使用

### 全量引入

```typescript
import { debounce, unique, classNames, go } from '@loary/hang-utils'
```

### 按需引入（推荐）

```typescript
// 函数工具
import { debounce, go, OR } from '@loary/hang-utils/function'

// 数组工具
import { unique, idEqual, updateBy } from '@loary/hang-utils/array'

// 字符串工具
import { classNames, removeExt } from '@loary/hang-utils/string'

// 浏览器工具
import { copyToClipboard, download } from '@loary/hang-utils/browser'

// URL 工具
import { getQueryParams, setQueryParams } from '@loary/hang-utils/url'

// 异步工具
import { sleep, retry } from '@loary/hang-utils/async'
```

## 📖 API 文档

### Array 模块

```typescript
import { appendOrRemove, unique, idEqual, updateBy, removeBy } from '@loary/hang-utils/array'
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
const users = [{ id: 1 }, { id: 2 }]
users.find(idEqual(1))

// 指定属性名
users.find(idEqual('id', 2))

// 柯里化
const findById = idEqual('id')
users.find(findById(1))
```

### String 模块

```typescript
import { classNames, removeExt, getFileName } from '@loary/hang-utils/string'
```

#### classNames / clsNms
根据条件动态生成 CSS 类名字符串

```typescript
classNames('btn', { active: true, disabled: false })
// 'btn btn-primary active'

clsNms({ buttonActive: true })
// 'button-active'
```

#### removeExt
移除文件名的扩展名

```typescript
removeExt('file.txt') // 'file'
removeExt('archive.tar.gz', { removeAll: true }) // 'archive'
```

### Function 模块

```typescript
import { debounce, go, OR, AND, oneOf } from '@loary/hang-utils/function'
```

#### debounce
防抖函数，延迟执行直到停止调用后指定时间

```typescript
const handleInput = debounce(value => {
  console.log('Search for:', value)
}, 500)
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

### URL 模块

```typescript
import { getQueryParams, queryObjToStr, setQueryParams } from '@loary/hang-utils/url'
```

#### getQueryParams
解析 URL 查询参数为对象

```typescript
getQueryParams('https://example.com?page=2&q=test')
// → { page: '2', q: 'test' }
```

#### setQueryParams
设置当前 URL 的查询参数并更新浏览器地址栏

```typescript
setQueryParams({ page: 2 }) // 更新地址栏
```

### Browser 模块

```typescript
import { copyToClipboard, download } from '@loary/hang-utils/browser'
```

#### copyToClipboard
复制文本到剪贴板

```typescript
copyToClipboard('要复制的文本')
```

### Async 模块

```typescript
import { sleep, retry, timer } from '@loary/hang-utils/async'
```

#### sleep
延迟指定时间

```typescript
await sleep(1000) // 等待 1 秒
```

#### retry
重试异步函数直到成功或达到最大重试次数

```typescript
await retry(fetchData, { maxRetries: 3 })
```

## 📁 目录结构

```
src/
├── array/              # 数组操作
├── string/             # 字符串处理
├── number/             # 数字工具
├── object/             # 对象工具
├── function/           # 函数组合
├── browser/            # 浏览器 API
├── async/              # 异步工具
├── url/                # URL/查询参数
├── debug/              # 调试工具
├── shared/             # 共享基础
└── index.ts            # 主入口
```

## 📝 开发

```bash
# 安装依赖
npm install

# 构建
npm run build

# 测试
npm run test:run
```

## 🔗 相关

- [Ramda](https://ramdajs.com/) - 函数式编程库

## 📄 License

MIT
