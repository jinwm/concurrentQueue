# ConcurrentQueue

一个轻量级的并发队列控制器，用于控制 Promise 任务的并发执行数量。

## 安装

```bash
npm install @jinwm/concurrentqueue
```

## 用法

### ES6 模块方式
```javascript
import ConcurrentQueue from '@jinwm/concurrentqueue';

const queue = new ConcurrentQueue({ concurrency: 3 });

// 添加任务（支持同步和异步函数）
queue.run(async () => {
  await someAsyncOperation();
});

// 也支持同步函数
queue.run(() => {
  return 'sync result';
});
```

### CommonJS 方式
```javascript
const ConcurrentQueue = require('@jinwm/concurrentqueue');

const queue = new ConcurrentQueue({ concurrency: 3 });

queue.run(async () => {
  await someAsyncOperation();
});
```

## API

### 构造函数

```javascript
new ConcurrentQueue(options)
```

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| concurrency | number | 6 | 最大并发数（最小为1） |
| maxQueueLength | number | Infinity | 队列最大长度，超过后新任务会被拒绝 |

### 方法

#### `run(task)`

添加一个任务到队列并执行。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| task | function | 同步或异步函数（返回值会被包装为 Promise） |

**返回值：**

`Promise` - 任务执行的结果

**抛出错误：**

- `Queue is full` - 当队列长度超过 `maxQueueLength` 时

### 属性

#### `status`

获取队列当前状态。

**返回值：**

```javascript
{
  queueLength: number,    // 等待中的任务数
  activeCount: number,    // 当前正在执行的任务数
  concurrency: number,    // 最大并发数
  maxQueueLength: number  // 队列最大长度
}
```

## 示例

```javascript
import ConcurrentQueue from '@jinwm/concurrentqueue';

// 创建并发队列，最多同时执行 3 个任务
const queue = new ConcurrentQueue({ 
  concurrency: 3,
  maxQueueLength: 1000
});

// 添加多个任务
const tasks = [1, 2, 3, 4, 5, 6].map((id) => async () => {
  console.log(`任务 ${id} 开始`);
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log(`任务 ${id} 完成`);
  return id;
});

// 执行所有任务
Promise.all(tasks.map(task => queue.run(task)))
  .then(results => {
    console.log('所有任务完成:', results);
  });

// 查看队列状态
console.log(queue.status);
```

## 许可证

ISC
