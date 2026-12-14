---
title: 生产者与消费者问题
course: 操作系统
kind: knowledge
---

# 生产者与消费者问题

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 生产者—消费者问题的基本模型

对应课件第 115～117 页。

多个生产者和多个消费者通过一个容量为 n 的共享缓冲池 Buffer 进行协作。

需要解决三种制约关系。

| 制约关系 | 类型 | 解决要求 |
|---|---|---|
| 缓冲池满时，生产者不能继续写入 | 同步 | 等待空缓冲区 |
| 缓冲池空时，消费者不能继续读取 | 同步 | 等待满缓冲区 |
| 多个进程竞争访问共享缓冲池 | 互斥 | 保护缓冲池及相关指针 |

<figure class="lesson-visual">
  <svg viewBox="0 0 350 180" role="img" aria-label="生产进程经共享缓冲池把数据交给消费者。每条数据只被一个消费者取走。">
    <rect x="4" y="8" width="81" height="43" rx="5" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="44" y="33" font-size="11" text-anchor="middle" fill="currentColor">生产者 1</text>
    <path d="M85 29 L113 85" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="265" y="8" width="81" height="43" rx="5" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="305" y="33" font-size="11" text-anchor="middle" fill="currentColor">消费者 1</text>
    <path d="M237 85 L265 29" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="4" y="65" width="81" height="43" rx="5" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="44" y="90" font-size="11" text-anchor="middle" fill="currentColor">生产者 2</text>
    <path d="M85 86 L113 85" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="265" y="65" width="81" height="43" rx="5" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="305" y="90" font-size="11" text-anchor="middle" fill="currentColor">消费者 2</text>
    <path d="M237 85 L265 86" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="4" y="122" width="81" height="43" rx="5" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="44" y="147" font-size="11" text-anchor="middle" fill="currentColor">生产者 3</text>
    <path d="M85 143 L113 85" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="265" y="122" width="81" height="43" rx="5" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="305" y="147" font-size="11" text-anchor="middle" fill="currentColor">消费者 3</text>
    <path d="M237 85 L265 143" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="113" y="45" width="124" height="80" rx="6" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="175" y="35" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">共享缓冲池</text>
    <rect x="120" y="59" width="26" height="39" rx="3" fill="#C18845" fill-opacity=".25" stroke="#C18845"/>
    <text x="133" y="83" font-size="11" text-anchor="middle" fill="currentColor">A</text>
    <rect x="148" y="59" width="26" height="39" rx="3" fill="#C18845" fill-opacity=".25" stroke="#C18845"/>
    <text x="161" y="83" font-size="11" text-anchor="middle" fill="currentColor">B</text>
    <rect x="176" y="59" width="26" height="39" rx="3" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <text x="189" y="83" font-size="11" text-anchor="middle" fill="currentColor">空</text>
    <rect x="204" y="59" width="26" height="39" rx="3" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <text x="217" y="83" font-size="11" text-anchor="middle" fill="currentColor">空</text>
    <text x="175" y="115" font-size="10" text-anchor="middle" fill="currentColor">容量 n = 4</text>
    <text x="175" y="150" font-size="10" text-anchor="middle" fill="currentColor">每条数据必须且只被消费一次</text>
  </svg>
  <figcaption>生产进程经共享缓冲池把数据交给消费者。每条数据只被一个消费者取走。</figcaption>
</figure>

标准生产者—消费者问题要求每份数据只被某一个消费者消费一次，而不是所有消费者分别消费一次。

这两种要求的区别会在课件最后一道思考题中涉及。

## 循环缓冲区（Circular Buffer）

对应课件第 116～118 页。

缓冲池使用一个长度为 n 的数组实现，同时定义两个指针。

```c
item Buffer[n];

int in  = 0;  // 下一个写入位置
int out = 0;  // 下一个读取位置
```

生产者入队：

```c
Buffer[in] = nextp;
in = (in + 1) % n;
```

消费者出队：

```c
nextc = Buffer[out];
out = (out + 1) % n;
```

取模运算使指针在到达数组末尾后重新返回数组开头。

### 循环下标演算

<div class="lesson-lab" data-lesson-steps aria-label="循环缓冲区中的读写指针">
<div class="lesson-controls" hidden>
  <button type="button" data-previous>上一步</button>
  <button type="button" data-next>下一步</button>
  <button type="button" data-play>播放</button>
  <button type="button" data-reset>重置</button>
  <output data-progress aria-live="polite"></output>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>初始为空，in 和 out 都指向槽 0</strong>
  <svg viewBox="0 0 340 250" role="img" aria-label="初始为空，in 和 out 都指向槽 0">
    <circle cx="170" cy="121" r="77" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="28"/>
    <rect x="146" y="22" width="48" height="44" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="170" y="37" text-anchor="middle" font-size="9" fill="currentColor">[0]</text>
    <text x="170" y="55" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">空</text>
    <text x="170" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#4D85D4">in</text>
    <text x="170" y="75" text-anchor="middle" font-size="10" font-weight="bold" fill="#29966D">out</text>
    <rect x="219.2313517547268" y="75.20569143312905" width="48" height="44" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="243.2313517547268" y="90.20569143312905" text-anchor="middle" font-size="9" fill="currentColor">[1]</text>
    <text x="243.2313517547268" y="108.20569143312905" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">空</text>
    <rect x="191.25946442652042" y="161.29430856687094" width="48" height="44" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="215.25946442652042" y="176.29430856687094" text-anchor="middle" font-size="9" fill="currentColor">[2]</text>
    <text x="215.25946442652042" y="194.29430856687094" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">空</text>
    <rect x="100.74053557347958" y="161.29430856687094" width="48" height="44" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="124.74053557347958" y="176.29430856687094" text-anchor="middle" font-size="9" fill="currentColor">[3]</text>
    <text x="124.74053557347958" y="194.29430856687094" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">空</text>
    <rect x="72.76864824527318" y="75.20569143312903" width="48" height="44" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="96.76864824527318" y="90.20569143312903" text-anchor="middle" font-size="9" fill="currentColor">[4]</text>
    <text x="96.76864824527318" y="108.20569143312903" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">空</text>
    <text x="170" y="117" font-size="12" text-anchor="middle" fill="currentColor">缓冲池</text>
    <text x="170" y="135" font-size="11" text-anchor="middle" fill="currentColor">n = 5</text>
  </svg>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>写入 1、2，再取出 1，in 指向槽 2，out 指向槽 1</strong>
  <svg viewBox="0 0 340 250" role="img" aria-label="写入 1、2，再取出 1，in 指向槽 2，out 指向槽 1">
    <circle cx="170" cy="121" r="77" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="28"/>
    <rect x="146" y="22" width="48" height="44" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="170" y="37" text-anchor="middle" font-size="9" fill="currentColor">[0]</text>
    <text x="170" y="55" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">空</text>
    <rect x="219.2313517547268" y="75.20569143312905" width="48" height="44" rx="5" fill="#4D85D4" fill-opacity=".23" stroke="#4D85D4"/>
    <text x="243.2313517547268" y="90.20569143312905" text-anchor="middle" font-size="9" fill="currentColor">[1]</text>
    <text x="243.2313517547268" y="108.20569143312905" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">2</text>
    <text x="216.60176929846253" y="108.85816727562758" text-anchor="middle" font-size="10" font-weight="bold" fill="#29966D">out</text>
    <rect x="191.25946442652042" y="161.29430856687094" width="48" height="44" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="215.25946442652042" y="176.29430856687094" text-anchor="middle" font-size="9" fill="currentColor">[2]</text>
    <text x="215.25946442652042" y="194.29430856687094" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">空</text>
    <text x="235.831948256757" y="214.60990336999413" text-anchor="middle" font-size="11" font-weight="bold" fill="#4D85D4">in</text>
    <rect x="100.74053557347958" y="161.29430856687094" width="48" height="44" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="124.74053557347958" y="176.29430856687094" text-anchor="middle" font-size="9" fill="currentColor">[3]</text>
    <text x="124.74053557347958" y="194.29430856687094" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">空</text>
    <rect x="72.76864824527318" y="75.20569143312903" width="48" height="44" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="96.76864824527318" y="90.20569143312903" text-anchor="middle" font-size="9" fill="currentColor">[4]</text>
    <text x="96.76864824527318" y="108.20569143312903" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">空</text>
    <text x="170" y="117" font-size="12" text-anchor="middle" fill="currentColor">缓冲池</text>
    <text x="170" y="135" font-size="11" text-anchor="middle" fill="currentColor">n = 5</text>
  </svg>
</figure>
</div>
</div>

另举容量为 3 的例子。in 与 out 初始都是 0。连续写 A、B 后 in=2。取出 A 后 out=1，写 C 后 in 回到 0，下一次生产可以复用槽 0。判定满和空要看计数或附加状态，仅看两个下标相等无法区分。

## 标准生产者—消费者算法

对应课件第 119 页。

### 定义三个信号量

| 信号量 | 初值 | 生产者操作 | 消费者操作 |
|---|---:|---|---|
| empty | n | P：申请空缓冲区 | V：释放空缓冲区 |
| full | 0 | V：产生满缓冲区 | P：申请满缓冲区 |
| mutex | 1 | P、V：互斥访问 | P、V：互斥访问 |

这里有两个同步信号量、一个互斥信号量。

### 标准算法代码（必须会独立写出）

```c
semaphore mutex = 1;
semaphore empty = n;
semaphore full  = 0;

int in = 0, out = 0;
item Buffer[n];
```

**生产者 Producer**

```c
while (true) {
    produce(nextp);

    P(empty);
    P(mutex);

    Buffer[in] = nextp;
    in = (in+1)%n;

    V(mutex);
    V(full);

}
```

**消费者 Consumer**

```c
while (true) {
    P(full);
    P(mutex);

    nextc = Buffer[out];
    out = (out+1)%n;

    V(mutex);
    V(empty);

    consume(nextc);
}
```

上面就是老师 PPT 第 119 页的标准程序，将 Wait/Signal 简写为 P/V。

可以将两段代码抽象成一个对称结构：

生产者

消费者

蓝色：同步操作。橙色：互斥操作。灰色：访问共享缓冲池。

记忆顺序：

**先申请资源，再获取互斥锁；先释放互斥锁，再通知其他进程。**

### 为什么 produce 和 consume 放在互斥区外？

生产数据到局部变量 nextp，不需要访问共享缓冲池；消费者从缓冲池取出数据到 nextc 之后，也不再需要占用共享缓冲池。

因此，生产和消费操作本身可以在临界区外并发进行，缩短互斥锁的持有时间。

## empty 和 full 的数值分析

在完整的生产、消费操作都已结束，且没有未完成的申请时：

$$
empty+full=n
$$

但对于记录型信号量，**不能认为任意时刻都有 empty + full = n。**

例如 n = 5，生产者执行 P(empty) 后，尚未执行 V(full)：

| 执行位置 | empty | full | mutex |
|---|---:|---:|---:|
| 初始状态 | 5 | 0 | 1 |
| P(empty) | 4 | 0 | 1 |
| P(mutex) | 4 | 0 | 0 |
| 写入数据 | 4 | 0 | 0 |
| V(mutex) | 4 | 0 | 1 |
| V(full) | 4 | 1 | 1 |

中间阶段 empty + full = 4，因为一个缓冲区已经被预留给生产者，但尚未作为满缓冲区公布。

如果存在阻塞等待的进程，empty 或 full 还可能为负数。

考试中必须根据题目给出的具体执行位置，逐次计算 P、V 操作，而不能直接假设两者之和恒定。

## P 操作顺序与死锁分析

对应课件第 128～130 页。

这是老师专门安排三页课件讨论的问题，务必能够解释错误原因。

### 调换生产者的两个 P 操作

标准写法：

```c
P(empty);
P(mutex);
```

错误写法：

```c
P(mutex);
P(empty);
```

假设缓冲池已经全部填满，此时：

$$
empty=0,\quad full=n,\quad mutex=1
$$

生产者先执行 P(mutex)，获得互斥锁；接下来执行 P(empty)，由于没有空缓冲区而阻塞。

此时消费者虽然能够申请到满缓冲区，却无法获得被生产者持有的 mutex，因而也会阻塞。

### 调换消费者的两个 P 操作

错误写法：

```c
P(mutex);
P(full);
```

假设缓冲池为空，消费者先获得 mutex，然后等待 full。

生产者虽然能够申请到空缓冲区，却无法获得 mutex，也无法写入数据并执行 V(full)。

结果同样发生死锁。

### 满缓冲区下复现等待环

若生产者先 P(mutex)，随后在 P(empty) 阻塞，此时消费者可以通过 P(full)，却拿不到 mutex 来取走任何数据。生产者须等消费者释放槽位，消费者须等生产者释放互斥锁，形成相互等待。把 P(empty) 放在 P(mutex) 前可避免这段等待环。

### 两边同时调换 P 操作呢？

对应课件第 130 页。

同样可能发生死锁，因为缓冲池为空或为满时，都可能有进程持有 mutex 并阻塞在同步信号量上。

| 修改方式 | 可能死锁的条件 |
|---|---|
| 仅调换生产者的 P 顺序 | 缓冲池已满 |
| 仅调换消费者的 P 顺序 | 缓冲池为空 |
| 两边均调换 | 缓冲池为空或为满 |

<figure class="lesson-visual">
  <strong>生产者持有 mutex 并等待空缓冲区</strong>
  <svg viewBox="0 0 320 112" role="img" aria-label="生产者持有 mutex 并等待空缓冲区">
    <rect x="3" y="8" width="90" height="96" rx="5" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <rect x="227" y="8" width="90" height="96" rx="5" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <text x="48" y="51" font-size="12" text-anchor="middle" fill="currentColor">生产者</text>
    <text x="272" y="51" font-size="12" text-anchor="middle" fill="currentColor">消费者</text>
    <path d="M93 30 H227 m-7 -5 l7 5 l-7 5 M227 81 H93 m7 -5 l-7 5 l7 5" stroke="#C84646" stroke-width="1.8" fill="none"/>
    <text x="160" y="22" text-anchor="middle" font-size="10" fill="currentColor">等待空缓冲区</text>
    <text x="160" y="72" text-anchor="middle" font-size="10" fill="currentColor">等待 mutex</text>
  </svg>
</figure>

<figure class="lesson-visual">
  <strong>消费者持有 mutex 并等待满缓冲区</strong>
  <svg viewBox="0 0 320 112" role="img" aria-label="消费者持有 mutex 并等待满缓冲区">
    <rect x="3" y="8" width="90" height="96" rx="5" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <rect x="227" y="8" width="90" height="96" rx="5" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <text x="48" y="51" font-size="12" text-anchor="middle" fill="currentColor">生产者</text>
    <text x="272" y="51" font-size="12" text-anchor="middle" fill="currentColor">消费者</text>
    <path d="M93 30 H227 m-7 -5 l7 5 l-7 5 M227 81 H93 m7 -5 l-7 5 l7 5" stroke="#C84646" stroke-width="1.8" fill="none"/>
    <text x="160" y="22" text-anchor="middle" font-size="10" fill="currentColor">等待 mutex</text>
    <text x="160" y="72" text-anchor="middle" font-size="10" fill="currentColor">等待满缓冲区</text>
  </svg>
</figure>

核心原因不是 P 操作本身有问题，而是进程**持有互斥锁时，等待一个必须由其他竞争该锁的进程提供的资源。**

## V 操作顺序能否交换？

对应课件第 131 页。

与 P 操作不同，标准算法中的两个 V 操作可以交换次序。

例如消费者原本为：

```c
V(mutex);
V(empty);
```

改为：

```c
V(empty);
V(mutex);
```

执行 V(empty) 可能唤醒一个正在等待空缓冲区的生产者。

该生产者随后执行 P(mutex)，如果消费者尚未释放 mutex，它就暂时阻塞。但是消费者仍能继续执行 V(mutex)，最终释放锁。

因此，这种调整不会导致上述死锁。

不过，先通知对方、后释放互斥锁，可能使被唤醒的进程再次阻塞，产生额外的调度及切换开销。

| 操作顺序 | 能否交换 | 原因 |
|---|---|---|
| 两个 P 操作 | 不能随意交换 | 可能持锁阻塞，产生死锁 |
| 两个 V 操作 | 本题中可以交换 | V 操作不会因资源不足而阻塞 |

**P 操作可能阻塞，V 操作不会因信号量资源不足而阻塞。** 这是理解两者区别的关键。

---

## 生产者—消费者问题的各种变式

对应课件第 120～127 页。

这部分主要考查：在改变进程数量、缓冲区容量或者读写限制后，哪些信号量可以省略，哪些必须保留。

### 单生产者、单消费者、多缓冲区

对应课件第 120 页。

在标准模型中：

- 只有生产者修改 in。
- 只有消费者修改 out。
- empty 和 full 保证生产者不会覆盖未消费的数据，消费者不会读取尚未写入的数据。

因此，在课件的循环缓冲区模型下，可以省略 mutex。

**生产者**

```c
while (true) {
    produce(x);
    P(empty);

    Buffer[in] = x;
    in = (in+1)%n;

    V(full);
}
```

**消费者**

```c
while (true) {
    P(full);

    y = Buffer[out];
    out = (out+1)%n;

    V(empty);
    consume(y);
}
```

信号量初值仍为 empty = n、full = 0。

这里假设 P/V 具有正确的同步语义，且不存在其他需要互斥维护的共享变量，例如由双方共同修改的 count。

### 多生产者、多消费者、单缓冲区

对应课件第 121～122 页。

即使存在多个生产者和多个消费者，只要缓冲区容量为 1，也可以省略 mutex。

原因是：

- empty 初值为 1，最多只有一个生产者能够成功获取空缓冲区。
- full 对应唯一的数据，最多只有一个消费者能够成功获取该数据。
- 生产者完成写入并执行 V(full) 后，消费者才能读取。
- 消费者完成读取并执行 V(empty) 后，其他生产者才能再次写入。

两个同步信号量已经实现对唯一缓冲区的排他访问。

### 单生产者、单消费者、单缓冲区

对应课件第 123 页。

这就是上一节课件例 3 的输入—打印问题。

```c
semaphore empty = 1;
semaphore full  = 0;
```

同样不需要额外设置 mutex。

### 各种模型对比

设缓冲区容量为 n，开始时没有数据，empty = n、full = 0。判断互斥时再结合生产者、消费者的数量和共享的读写位置。

限定在课件的固定容量循环缓冲池模型中，不考虑额外共享状态。

### 允许生产者写入时，消费者同时读取（往年10分题）

对应课件第 124～125 页。

标准算法只有一个 mutex，因此生产者和消费者之间也被强制互斥。

但如果写入和读取的是不同缓冲区，就没有必要限制两者同时访问。

解决方法：将一个 mutex 拆分为两个独立的互斥信号量。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 190" role="img" aria-label="生产者之间互斥，消费者之间互斥；生产者与消费者可以访问不同缓冲区。">
    <rect x="8" y="8" width="95" height="32" rx="4" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="55" y="28" font-size="11" text-anchor="middle" fill="currentColor">生产者 1</text>
    <rect x="237" y="8" width="95" height="32" rx="4" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="284" y="28" font-size="11" text-anchor="middle" fill="currentColor">消费者 1</text>
    <rect x="8" y="51" width="95" height="32" rx="4" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="55" y="71" font-size="11" text-anchor="middle" fill="currentColor">生产者 2</text>
    <rect x="237" y="51" width="95" height="32" rx="4" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="284" y="71" font-size="11" text-anchor="middle" fill="currentColor">消费者 2</text>
    <path d="M55 83 V97" stroke="#4D85D4"/>
    <rect x="8" y="97" width="95" height="28" rx="4" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="55" y="115" text-anchor="middle" font-size="11" fill="currentColor">mutexP</text>
    <path d="M284 83 V97" stroke="#29966D"/>
    <rect x="237" y="97" width="95" height="28" rx="4" fill="#29966D" fill-opacity=".16" stroke="#29966D"/>
    <text x="284" y="115" text-anchor="middle" font-size="11" fill="currentColor">mutexC</text>
    <rect x="35" y="151" width="51" height="30" rx="3" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="60" y="170" font-size="10" text-anchor="middle" fill="currentColor">[0]</text>
    <rect x="89" y="151" width="51" height="30" rx="3" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="114" y="170" font-size="10" text-anchor="middle" fill="currentColor">写入</text>
    <rect x="143" y="151" width="51" height="30" rx="3" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="168" y="170" font-size="10" text-anchor="middle" fill="currentColor">[2]</text>
    <rect x="197" y="151" width="51" height="30" rx="3" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="222" y="170" font-size="10" text-anchor="middle" fill="currentColor">读取</text>
    <rect x="251" y="151" width="51" height="30" rx="3" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="276" y="170" font-size="10" text-anchor="middle" fill="currentColor">[4]</text>
    <path d="M55 125 L114 151 M284 125 L222 151" stroke="currentColor" stroke-width="1.5" opacity=".6"/>
  </svg>
  <figcaption>生产者之间互斥，消费者之间互斥；生产者与消费者可以访问不同缓冲区。</figcaption>
</figure>

| 信号量 | 初值 | 作用 |
|---|---:|---|
| mutexP | 1 | 生产者之间互斥 |
| mutexC | 1 | 消费者之间互斥 |
| empty | n | 控制空缓冲区数量 |
| full | 0 | 控制满缓冲区数量 |

完整代码：

**生产者**

```c
while (true) {
    produce(x);

    P(empty);
    P(mutexP);

    Buffer[in] = x;
    in = (in+1)%n;

    V(mutexP);
    V(full);
}
```

**消费者**

```c
while (true) {
    P(full);
    P(mutexC);

    y = Buffer[out];
    out = (out+1)%n;

    V(mutexC);
    V(empty);

    consume(y);
}
```

为什么不需要再加一个公共 mutex？

因为 empty 和 full 已经保证生产者只能写入可用空缓冲区，消费者只能读取可用满缓冲区；两个独立的互斥锁则分别保护 in 和 out 及对应操作。

这道题的代码一定要熟练掌握，往年试卷出现过几乎完全相同的题目。

### 缓冲池无限大

对应课件第 126～127 页。

假设缓冲池理论上具有无限容量，生产者永远不需要等待空缓冲区。

因此可以删除 empty 信号量及其全部操作，保留：

```c
semaphore mutex = 1;
semaphore full  = 0;
```

**生产者**

```c
while (true) {
    produce(x);

    P(mutex);
    enqueue(x);
    V(mutex);

    V(full);
}
```

**消费者**

```c
while (true) {
    P(full);

    P(mutex);
    y = dequeue();
    V(mutex);

    consume(y);
}
```

消费者仍然可能遇到空缓冲池，因此 full 不能省略。

注意：课件第 127 页仍然沿用了有限数组和取模运算的写法。严格实现无限缓冲池时，应改用理论上可无限扩展的队列，而不能继续在固定长度的数组中循环覆盖。上面的代码明确使用了可扩展队列进行表达。

## 每个消费者都必须消费每条消息一次

对应课件第 132 页。这是老师留给大家课后解决的思考题，课件没有提供完整答案。

标准模型是竞争消费，而这里要求的是广播消费。

<figure class="lesson-visual">
  <strong>竞争消费（标准模型）</strong>
  <svg viewBox="0 0 330 112" role="img" aria-label="竞争消费（标准模型）">
    <rect x="3" y="35" width="88" height="38" rx="5" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="47" y="58" font-size="12" text-anchor="middle" fill="currentColor">消息 A</text>
    <path d="M91 54 L221 17" stroke="#888888" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.3"/>
    <rect x="221" y="3" width="105" height="29" rx="4" fill="#29966D" fill-opacity=".03" stroke="#29966D" stroke-opacity="0.25"/>
    <text x="273" y="21" text-anchor="middle" font-size="11" fill="currentColor">消费者 1</text>
    <path d="M91 54 L221 56" stroke="#29966D" stroke-width="1.6" opacity="1"/>
    <rect x="221" y="42" width="105" height="29" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D" stroke-opacity="1"/>
    <text x="273" y="60" text-anchor="middle" font-size="11" fill="currentColor">消费者 2</text>
    <path d="M91 54 L221 95" stroke="#888888" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.3"/>
    <rect x="221" y="81" width="105" height="29" rx="4" fill="#29966D" fill-opacity=".03" stroke="#29966D" stroke-opacity="0.25"/>
    <text x="273" y="99" text-anchor="middle" font-size="11" fill="currentColor">消费者 3</text>
  </svg>
  <figcaption>同一条消息只能被其中一个消费者读取。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>广播消费（思考题）</strong>
  <svg viewBox="0 0 330 112" role="img" aria-label="广播消费（思考题）">
    <rect x="3" y="35" width="88" height="38" rx="5" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="47" y="58" font-size="12" text-anchor="middle" fill="currentColor">消息 A</text>
    <path d="M91 54 L221 17" stroke="#29966D" stroke-width="1.6" opacity="1"/>
    <rect x="221" y="3" width="105" height="29" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D" stroke-opacity="1"/>
    <text x="273" y="21" text-anchor="middle" font-size="11" fill="currentColor">消费者 1</text>
    <path d="M91 54 L221 56" stroke="#29966D" stroke-width="1.6" opacity="1"/>
    <rect x="221" y="42" width="105" height="29" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D" stroke-opacity="1"/>
    <text x="273" y="60" text-anchor="middle" font-size="11" fill="currentColor">消费者 2</text>
    <path d="M91 54 L221 95" stroke="#29966D" stroke-width="1.6" opacity="1"/>
    <rect x="221" y="81" width="105" height="29" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D" stroke-opacity="1"/>
    <text x="273" y="99" text-anchor="middle" font-size="11" fill="currentColor">消费者 3</text>
  </svg>
  <figcaption>同一条消息必须被每个消费者分别读取一次。</figcaption>
</figure>

假设有 m 个消费者，缓冲池容量为 n。

可以为每个消费者设置独立的读取指针 `out[i]` 和同步信号量 `full[i]`，为每个缓冲区设置剩余读取次数 `remain[k]`。

只有最后一个消费者读完某条消息后，才能释放对应缓冲区。

消息 A 的剩余读取次数

最后一个消费者完成读取，执行 V(empty)。

**课件第132页思考题：完整算法参考**

??? note "展开讲解或参考解"

    初始化：

    ```c
    semaphore empty = n;
    semaphore mutex = 1;
    semaphore full[m] = {0};

    int in = 0;
    int out[m] = {0};
    int remain[n] = {0};
    item Buffer[n];
    ```

    生产者：

    ```c
    while (true) {
        produce(x);

        P(empty);
        P(mutex);

        Buffer[in] = x;
        remain[in] = m;
        in = (in+1)%n;

        for (int i=0; i<m; i++)
            V(full[i]);

        V(mutex);
    }
    ```

    第 i 个消费者：

    ```c
    while (true) {
        P(full[i]);
        P(mutex);

        int k = out[i];
        y = Buffer[k];
        out[i] = (out[i]+1)%n;

        remain[k]--;

        if (remain[k] == 0)
            V(empty);

        V(mutex);
        consume(y);
    }
    ```

    每个消费者按照各自的 out 指针依次读取消息。remain 记录当前消息还有多少消费者尚未完成读取，只有当 remain 变为 0 时，才允许释放该缓冲区。

    该方案假定消费者数量固定，每个消费者按照消息产生顺序读取数据，且复制到局部变量后即可释放其对缓冲区的使用权。

这部分是根据课件题意独立推导的参考算法，并非 PPT 原答案。优先掌握标准模型及双 mutex 变式，有余力再记忆广播消费模型。

## 所有生产者—消费者模型汇总

| 模型 | empty | full | 互斥信号量 |
|---|---:|---:|---|
| 多生产者、多消费者、多缓冲区 | n | 0 | mutex = 1 |
| 单生产者、单消费者、多缓冲区 | n | 0 | 可省略 |
| 多生产者、多消费者、单缓冲区 | 1 | 0 | 可省略 |
| 单生产者、单消费者、单缓冲区 | 1 | 0 | 可省略 |
| 允许读写不同缓冲区并发 | n | 0 | mutexP = 1、mutexC = 1 |
| 无限缓冲池 | 不需要 | 0 | mutex = 1 |
| 广播消费模型 | n | 每个 full[i] = 0 | mutex = 1 |

以上均以缓冲池初始为空为前提，互斥信号量配置采用本节讨论的对应算法。

---

## 本校往年真题

### 真题1：信号量最小值

2022—2023 学年 A 卷 · 填空题第2题（2分）
有10个进程共享同一程序段 A，每次最多允许2个进程进入并执行程序段 A。各进程均使用以下代码序列调用 A：

```c
Wait(S);
execute_A();
Signal(S);
```

则各进程并发执行过程中信号量 S 的最小值是 ________。

??? note "展开讲解或参考解"

    信号量初值为2。如果10个进程全部申请访问且尚未有进程释放资源，则2个进程获得访问权，8个进程阻塞。

    $$
    S_{\min}=2-10=\boxed{-8}
    $$

    一般情况下，N 个进程竞争 k 个资源且每个进程最多申请一个，信号量最小值为 k－N。

### 真题2：允许读写同时进行的生产者—消费者问题

2014—2015 学年 A 卷 · 五、计算题第2题（10分）
2022—2023 学年 A 卷 · 五、计算/算法题第2题
在生产者—消费者问题中，如果允许生产者和消费者同时访问缓冲池，即生产者写时允许消费者读，但不能同时访问缓冲池相同位置，其他条件不变。

（1）分析此问题中进程的同步与互斥关系。

（2）编写并发程序，并使用记录型信号量机制 Wait/Signal 协调进程。

??? note "展开讲解或参考解"

    **（1）同步与互斥关系**

    生产者之间互斥访问写入位置，消费者之间互斥访问读取位置。生产者与消费者通过空缓冲区和满缓冲区建立同步关系，可以同时访问不同位置的缓冲区。

    **（2）定义信号量**

    ```c
    semaphore empty = n;
    semaphore full = 0;
    semaphore mutexP = 1;
    semaphore mutexC = 1;

    int in = 0, out = 0;
    item Buffer[n];
    ```

    **Producer**
    ```c
    while (true) {
        produce(x);
        Wait(empty);
        Wait(mutexP);

        Buffer[in] = x;
        in = (in+1)%n;

        Signal(mutexP);
        Signal(full);
    }
    ```

    **Consumer**
    ```c
    while (true) {
        Wait(full);
        Wait(mutexC);

        y = Buffer[out];
        out = (out+1)%n;

        Signal(mutexC);
        Signal(empty);
        consume(y);
    }
    ```

    得分要点：正确分析关系、定义四个信号量及初值、正确安排 Wait/Signal 顺序、正确维护循环缓冲区。

这道题在往年题汇编的试卷1、试卷5中重复出现，且对应老师 PPT 第125页的完整算法，应列入考前重点复习范围。

## 本节考前速记

| 知识点 | 核心结论 |
|---|---|
| 标准模型 | mutex=1，empty=n，full=0 |
| 生产者 | P(empty) → P(mutex) → 写入 → V(mutex) → V(full) |
| 消费者 | P(full) → P(mutex) → 读取 → V(mutex) → V(empty) |
| 循环缓冲区 | 指针加1后对n取模 |
| 调换 P 顺序 | 可能产生死锁 |
| 调换 V 顺序 | 本题中允许，可能影响效率 |
| 单缓冲区 | 可省略 mutex |
| 单生产者、单消费者 | 可省略 mutex |
| 允许读写并发 | mutex 拆为 mutexP、mutexC |
| 无限缓冲池 | 删除 empty |
| 广播消费 | 最后一个消费者读完才释放缓冲区 |


## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

容量为n、初始为空的标准多生产者多消费者缓冲池中，mutex、empty、full的初值分别为（ ）。

*来源：PPT第119页*

- A. 1，0，n
- B. 1，n，0
- C. n，1，0
- D. 0，n，1

??? note "展开答案"

    **参考答案：** B · 1，n，0

    缓冲池初始有n个空缓冲区，没有满缓冲区，且标准模型要求互斥访问缓冲池。

### 自测 2 { #self-2 }

循环缓冲区容量为8，当前in=7。生产者成功写入一个数据后，in的值应为（ ）。

*来源：PPT第116～118页*

- A. 8
- B. 7
- C. 1
- D. 0

??? note "展开答案"

    **参考答案：** D · 0

    in=(in+1)%n=(7+1)%8=0，指针循环回到数组起点。

### 自测 3 { #self-3 }

标准生产者—消费者问题中，empty+full在任意执行时刻都必然等于缓冲池容量n。

*来源：信号量数值综合分析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    生产者执行P(empty)后、V(full)前，两个信号量之和可能暂时小于n；存在阻塞进程时信号量还可能为负数。

### 自测 4 { #self-4 }

有10个进程共享同一程序段A，最多允许2个进程同时进入。若使用记录型信号量控制访问，每个进程一次申请一个资源，则S的最小值为（ ）。

*来源：2022—2023学年A卷 · 填空题第2题改编*

- A. -10
- B. -2
- C. -8
- D. 0

??? note "展开答案"

    **参考答案：** C · -8

    初值为2，最多10个进程均执行减1操作而尚未释放资源，所以最小值为2−10=−8。

### 自测 5 { #self-5 }

若生产者将进入区的两个P操作改为P(mutex)、P(empty)，而消费者代码不变，在哪种情况下可能发生死锁？

*来源：PPT第128页*

- A. 缓冲池已满
- B. 缓冲池为空且没有任何进程申请资源
- C. 只要缓冲池存在空位就一定死锁
- D. 无论如何都不会死锁

??? note "展开答案"

    **参考答案：** A · 缓冲池已满

    缓冲池满时，生产者持有mutex并阻塞在empty上，消费者因无法获得mutex而无法释放空缓冲区。

### 自测 6 { #self-6 }

如果消费者的退出区从V(mutex)、V(empty)改为V(empty)、V(mutex)，其他代码不变，则（ ）。

*来源：PPT第131页*

- A. 一定发生死锁
- B. 一定破坏互斥
- C. 消费者永远无法释放资源
- D. 算法仍然正确，但可能产生额外的切换开销

??? note "展开答案"

    **参考答案：** D · 算法仍然正确，但可能产生额外的切换开销

    V操作不会因信号量资源不足而阻塞。消费者最终能够释放mutex，因此交换这两个V操作不会产生上述死锁。

### 自测 7 { #self-7 }

在课件的循环缓冲池模型中，多个生产者、多个消费者共用一个容量为1的缓冲区。empty与full已经用于正确的同步控制，能否省略mutex？

*来源：PPT第121～122页*

- A. 不能，因为进程数量大于1
- B. 能，因为同步信号量已经实现该单缓冲区的排他访问
- C. 不能，因为任何共享变量都必须额外使用mutex
- D. 能，但必须将empty初值设为生产者数量

??? note "展开答案"

    **参考答案：** B · 能，因为同步信号量已经实现该单缓冲区的排他访问

    容量只有1时，empty/full保证只有一个生产者或消费者能够访问缓冲区，因此不需要额外互斥锁。

### 自测 8 { #self-8 }

若允许多个生产者与多个消费者同时访问缓冲池的不同位置，应采用哪种方案？

*来源：2014—2015学年A卷、2022—2023学年A卷算法题变式*

- A. 删除所有信号量
- B. 保留一个公共mutex，不作任何修改
- C. 保留empty/full，并分别设置mutexP和mutexC
- D. 删除empty/full，仅保留两个互斥信号量

??? note "展开答案"

    **参考答案：** C · 保留empty/full，并分别设置mutexP和mutexC

    两个独立互斥信号量分别保护生产者和消费者各自的访问操作，empty/full负责缓冲区之间的同步。

### 自测 9 { #self-9 }

对于容量无限大的多生产者多消费者缓冲池，在采用公共互斥锁的模型下，可以省略哪个信号量？

*来源：PPT第126～127页*

- A. empty
- B. full
- C. mutex
- D. 三个信号量都可以省略

??? note "展开答案"

    **参考答案：** A · empty

    生产者永远有空缓冲区可用，但消费者仍可能等待数据，多个进程也仍需要互斥访问队列。

### 自测 10 { #self-10 }

【错题复测】某记录型信号量S.value=-1，执行一次V操作后，阻塞队列应发生什么变化？

*来源：上一节第3题变式*

- A. 不唤醒进程
- B. 增加一个阻塞进程
- C. 清空信号量并设置为1
- D. 唤醒最后一个等待进程

??? note "展开答案"

    **参考答案：** D · 唤醒最后一个等待进程

    加1后S.value=0，仍然满足V操作的小于等于0判断条件，所以必须唤醒一个进程。

### 自测 11 { #self-11 }

【错题复测】20个进程竞争同一个只能由一个进程占用的临界资源，互斥信号量应初始化为（ ）。

*来源：上一节第8题变式*

- A. 20
- B. 1
- C. 0
- D. -19

??? note "展开答案"

    **参考答案：** B · 1

    互斥信号量初值取决于初始可用资源数量，而不是参与竞争的进程数量。

### 自测 12 { #self-12 }

【错题复测】奇偶数分类打印问题中，SO表示奇数数据，SE表示偶数数据。生产者成功写入整数12之后，应执行（ ）。

*来源：上一节第12题变式*

- A. P(SE)
- B. V(SO)
- C. V(SE)
- D. V(SO)和V(SE)

??? note "展开答案"

    **参考答案：** C · V(SE)

    12是偶数，因此产生了一个可读取的偶数数据，应执行V(SE)通知偶数消费者。


下一节：[**读者与写者问题**](process-readers.md)

*讲解整理自《开始操作系统复习》“第二章第八节：经典进程同步问题——生产者与消费者问题”。课件页码沿用阅读版合订本。*
