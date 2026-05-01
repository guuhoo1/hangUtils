# hangutils v2 重构计划

## 1. 项目概述

### 1.1 当前状态
- 仅有 `package.json`，无实际源代码
- 目标：重构为模块化、类型安全、可 tree-shaking 的工具库

### 1.2 重构目标
- 按模块拆分（string/array/number/object/function/browser/async）
- 支持按需引入（tree-shaking friendly）
- 完整 TypeScript 类型支持
- 无隐式依赖（shared 统一管理）
- 标准化函数结构
- 可扩展文档体系

---

## 2. 目录结构设计

```
src/
├── array/           # 数组工具
│   ├── appendOrRemove.ts
│   ├── unique.ts
│   ├── flatten.ts
│   ├── groupBy.ts
│   ├── index.ts
│   └── types.ts
├── string/          # 字符串工具
│   ├── truncate.ts
│   ├── camelCase.ts
│   ├── snakeCase.ts
│   ├── index.ts
│   └── types.ts
├── number/          # 数字工具
│   ├── random.ts
│   ├── clamp.ts
│   ├── index.ts
│   └── types.ts
├── object/          # 对象工具
│   ├── pick.ts
│   ├── omit.ts
│   ├── deepClone.ts
│   ├── index.ts
│   └── types.ts
├── function/         # 函数工具
│   ├── debounce.ts
│   ├── throttle.ts
│   ├── once.ts
│   ├── index.ts
│   └── types.ts
├── browser/         # 浏览器工具
│   ├── copyToClipboard.ts
│   ├── download.ts
│   ├── forceFileDownload.ts
│   ├── blinkDomElement.ts
│   ├── index.ts
│   └── types.ts
├── async/           # 异步工具
│   ├── sleep.ts
│   ├── retry.ts
│   ├── index.ts
│   └── types.ts
├── shared/          # 共享层（禁止跨模块依赖）
│   ├── is.ts        # 基础类型判断
│   ├── type.ts      # 通用类型定义
│   ├── constant.ts  # 常量定义
│   └── index.ts
└── index.ts         # 主入口
```

---

## 3. 实施步骤

### 3.1 初始化项目配置

**步骤 1.1**: 更新 `package.json`
- 设置 `type: "module"`
- 添加 `sideEffects: false`
- 配置 `exports` 字段支持按模块引入
- 添加 scripts（build, test, lint, typecheck）

**步骤 1.2**: 创建 `tsconfig.json`
- 配置 ESNext 模块、严格类型检查
- 配置 outDir、rootDir

**步骤 1.3**: 创建 `tsup.config.ts`
- 使用 tsup 构建
- 输出 ESM 和 CJS 格式
- 生成类型声明文件（.d.ts）

**步骤 1.4**: 创建 vitest 配置
- 新建 `vitest.config.ts`
- 配置测试目录为 `test/`

**步骤 1.5**: 创建 eslint/prettier 配置（如需要）

### 3.2 创建 shared 层

**步骤 2.1**: 创建 `src/shared/is.ts`
- `isString()`
- `isNumber()`
- `isBoolean()`
- `isFunction()`
- `isArray()`
- `isObject()`
- `isPlainObject()`
- `isNull()`
- `isUndefined()`
- `isEmpty()`
- `isPromise()`

**步骤 2.2**: 创建 `src/shared/type.ts`
- 通用类型别名
- 函数类型定义
- 工具类型（Partial、Required、DeepPartial 等）

**步骤 2.3**: 创建 `src/shared/constant.ts`
- 定义常量（DEFAULT_DELAY、MAX_RETRIES 等）

**步骤 2.4**: 创建 `src/shared/index.ts`
- 统一导出 shared 层模块

### 3.3 实现各模块函数

#### 3.3.1 function 模块

**步骤 3.1.1**: 实现 `debounce.ts`
- 标准函数模板
- JSDoc 注释
- 完整类型定义

**步骤 3.1.2**: 实现 `throttle.ts`

**步骤 3.1.3**: 实现 `once.ts`

**步骤 3.1.4**: 创建 `src/function/index.ts`
- 导出所有函数模块

#### 3.3.2 array 模块

**步骤 3.2.1**: 实现 `appendOrRemove.ts`
**步骤 3.2.2**: 实现 `unique.ts`
**步骤 3.2.3**: 实现 `flatten.ts`
**步骤 3.2.4**: 实现 `groupBy.ts`
**步骤 3.2.5**: 创建 `src/array/index.ts`

#### 3.3.3 string 模块

**步骤 3.3.1**: 实现 `truncate.ts`
**步骤 3.3.2**: 实现 `camelCase.ts`
**步骤 3.3.3**: 实现 `snakeCase.ts`
**步骤 3.3.4**: 创建 `src/string/index.ts`

#### 3.3.4 其他模块

**步骤 3.4**: 实现 `number/` 模块
**步骤 3.5**: 实现 `object/` 模块
**步骤 3.6**: 实现 `browser/` 模块
**步骤 3.7**: 实现 `async/` 模块

### 3.4 创建主入口

**步骤 4.1**: 创建 `src/index.ts`
- 导出所有模块的函数
- 保持与 exports 字段一致的结构

### 3.5 编写测试

**步骤 5.1**: 创建测试目录结构
```
test/
├── function/
│   ├── debounce.test.ts
│   ├── throttle.test.ts
│   └── once.test.ts
├── array/
│   ├── appendOrRemove.test.ts
│   └── unique.test.ts
└── ...
```

**步骤 5.2**: 为每个函数编写单元测试
- 使用 vitest
- 测试覆盖率要求：核心函数 100%

### 3.6 构建和验证

**步骤 6.1**: 运行构建命令
- `pnpm build` 或 `npm run build`

**步骤 6.2**: 验证构建输出
- 检查 `dist/` 目录结构
- 验证 ESM 和 CJS 格式
- 验证类型声明文件

**步骤 6.3**: 运行测试
- `pnpm test` 或 `npm run test`

---

## 4. 函数模板标准

每个函数必须遵循以下模板：

```typescript
/**
 * 函数描述
 * @param paramName - 参数描述
 * @returns 返回值描述
 * @example
 * ```typescript
 * const result = myFunction(input)
 * ```
 */
export function myFunction<T extends SomeType>(param: T): ReturnType {
  // 实现
}
```

---

## 5. package.json 目标配置

```json
{
  "name": "@wuguohang/hangutils",
  "version": "2.0.0",
  "type": "module",
  "sideEffects": false,
  "main": "./dist/index.js",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./array": {
      "import": "./dist/array/index.js",
      "types": "./dist/array/index.d.ts"
    },
    "./string": {
      "import": "./dist/string/index.js",
      "types": "./dist/string/index.d.ts"
    },
    "./function": {
      "import": "./dist/function/index.js",
      "types": "./dist/function/index.d.ts"
    },
    "./number": "./dist/number/index.js",
    "./object": "./dist/object/index.js",
    "./browser": "./dist/browser/index.js",
    "./async": "./dist/async/index.js"
  },
  "scripts": {
    "build": "tsup src/index.ts --dts --format esm,cjs",
    "test": "vitest",
    "test:run": "vitest run",
    "lint": "eslint src --ext .ts",
    "typecheck": "tsc --noEmit"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "tsup": "^8.0.0",
    "vitest": "^1.0.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "eslint": "^8.0.0"
  }
}
```

---

## 6. 优先级排序

### 高优先级（必须实现）
1. 项目基础配置（package.json, tsconfig.json, tsup.config.ts）
2. shared 层（is.ts, type.ts, constant.ts）
3. function 模块（debounce, throttle, once）
4. 主入口和模块入口
5. 基础测试覆盖

### 中优先级（核心功能）
6. array 模块
7. string 模块
8. browser 模块

### 低优先级（扩展功能）
9. number 模块
10. object 模块
11. async 模块
12. 完整测试覆盖
13. 文档

---

## 7. 注意事项

1. **禁止跨模块依赖**：所有模块只能依赖 shared 层
2. **类型安全**：所有函数必须有完整的 TypeScript 类型
3. **Tree-shaking**：确保 `sideEffects: false` 正确配置
4. **测试先行**：优先编写测试，确保重构正确性
5. **渐进式**：按优先级分阶段实现，避免一次性大规模改动