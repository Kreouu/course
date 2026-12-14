---
title: 记录型信号量与 P/V 操作
course: 操作系统
kind: knowledge
---

# 记录型信号量与 P/V 操作

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 信号量机制的基本思想

对应课件第 101～102 页。

信号量（Semaphore）由 Dijkstra 提出，用于协调并发进程之间的同步与互斥关系。

信号量可以理解为一种受操作系统控制的资源计数机制。

对信号量有两种基本操作：

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>
P(S)
</strong>
<strong>Wait 操作</strong>
<hr>
申请一个单位的资源。
<small>
进入临界区或等待某个同步条件。
</small>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>
V(S)
</strong>
<strong>Signal 操作</strong>
<hr>
释放一个单位的资源或发出同步信号。
<small>
退出临界区或通知其他进程继续执行。
</small>
</div>
</div>
</figure>

P、V 操作与 Wait、Signal 操作分别等价，只是命名方式不同。

老师课件强调两个规则：

- 除初始化外，信号量只能通过 Wait、Signal 操作访问。
- Wait 和 Signal 都属于原子操作。

第一章学习过 Dijkstra 算法用于最短路径计算，这里是同一位计算机科学家提出的另一项重要成果。人物历史及其他贡献了解即可。

## 整数型信号量

对应课件第 102 页。

### 数据结构与 PV 操作

整数型信号量使用一个整数变量 S 表示当前可用资源数量。

```c
int S = 1;

void wait(int &S) {
    while (S <= 0);
    S = S - 1;
}

void signal(int &S) {
    S = S + 1;
}
```

这里是课件中的原语功能描述，检查资源与减 1 的成功获取操作必须受到原子性保护，而不能直接使用普通 C/C++ 代码实现。等待期间也不能一直禁止调度，否则持有资源的进程可能无法运行和释放资源。

### 执行过程

假设系统有两个相同的资源，令 S = 2。

| 操作 | 操作前 S | 操作后 S | 结果 |
|---|---:|---:|---|
| A 执行 P(S) | 2 | 1 | 获得资源 |
| B 执行 P(S) | 1 | 0 | 获得资源 |
| C 执行 P(S) | 0 | 0 | 忙等待 |
| A 执行 V(S) | 0 | 1 | 释放资源 |
| C 完成 P(S) | 1 | 0 | 获得资源 |

整数型信号量只有在 S 大于 0 时才执行减 1 操作，所以其值不会小于 0。

### 整数型信号量的缺点

```c
while (S <= 0);
```

当资源不足时，进程仍然不断检查 S 的值，消耗 CPU 时间。

因此，整数型信号量虽然可以实现互斥，但仍然违反**让权等待原则**。

这正是记录型信号量需要解决的问题。

## 记录型信号量

对应课件第 103～104 页。

### 数据结构

记录型信号量除了记录资源数量，还增加了一个阻塞队列。

```c
typedef struct {
    int value;       // 信号量数值
    ProcessList L;   // 阻塞进程队列
} semaphore;
```

**S.value = −3**，队首到队尾依次为 **P2 → P3 → P4**。

示例：当前没有空闲资源，3 个进程因申请该资源而阻塞。

`value` 用于表示资源分配情况，`L` 用于保存因资源不足而阻塞的进程。

### Wait（P）原语

严格按照课件第 103 页的写法：

```c
void wait(semaphore &S) {
    S.value--;

    if (S.value < 0)
        block(S.L);
}
```

执行步骤：

1. 先将 S.value 减 1。
2. 判断减 1 后是否小于 0。
3. 如果小于 0，说明资源不足，将当前进程阻塞并加入 S.L。
4. 否则获得资源，继续执行。

### Signal（V）原语

```c
void signal(semaphore &S) {
    S.value++;

    if (S.value <= 0)
        wakeup(S.L);
}
```

执行步骤：

1. 先将 S.value 加 1。
2. 判断加 1 后是否小于或等于 0。
3. 如果满足条件，从 S.L 中唤醒一个等待进程。
4. 被唤醒的进程进入就绪态，等待调度。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 242" role="img" aria-label="记录型信号量的两个原语流程，判断条件必须准确区分。">
    <text x="84" y="15" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Wait（P）</text>
    <rect x="22" y="25" width="124" height="35" rx="4" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="84" y="47" text-anchor="middle" font-size="12" fill="currentColor">S.value --</text>
    <path d="M84 60 V80 m-4 -5 l4 5 l4 -5" stroke="#8191A3" fill="none"/>
    <path d="M84 80 L162 116 L84 152 L6 116 Z" fill="#C18845" fill-opacity=".10" stroke="#C18845"/>
    <text x="84" y="120" text-anchor="middle" font-size="11" fill="currentColor">S.value &lt; 0 ?</text>
    <path d="M44 134 V187 m-4 -5 l4 5 l4 -5 M124 134 V187 m-4 -5 l4 5 l4 -5" stroke="#8191A3" fill="none"/>
    <text x="33" y="167" font-size="10" fill="currentColor">是</text>
    <text x="133" y="167" font-size="10" fill="currentColor">否</text>
    <rect x="5" y="187" width="77" height="40" rx="4" fill="#C18845" fill-opacity=".12" stroke="#C18845"/>
    <text x="43.5" y="211" text-anchor="middle" font-size="10.5" fill="currentColor">阻塞进程</text>
    <rect x="85" y="187" width="77" height="40" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888"/>
    <text x="123.5" y="211" text-anchor="middle" font-size="10.5" fill="currentColor">继续执行</text>
    <text x="255" y="15" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Signal（V）</text>
    <rect x="193" y="25" width="124" height="35" rx="4" fill="#29966D" fill-opacity=".14" stroke="#29966D"/>
    <text x="255" y="47" text-anchor="middle" font-size="12" fill="currentColor">S.value ++</text>
    <path d="M255 60 V80 m-4 -5 l4 5 l4 -5" stroke="#8191A3" fill="none"/>
    <path d="M255 80 L333 116 L255 152 L177 116 Z" fill="#C18845" fill-opacity=".10" stroke="#C18845"/>
    <text x="255" y="120" text-anchor="middle" font-size="11" fill="currentColor">S.value ≤ 0 ?</text>
    <path d="M215 134 V187 m-4 -5 l4 5 l4 -5 M295 134 V187 m-4 -5 l4 5 l4 -5" stroke="#8191A3" fill="none"/>
    <text x="204" y="167" font-size="10" fill="currentColor">是</text>
    <text x="304" y="167" font-size="10" fill="currentColor">否</text>
    <rect x="176" y="187" width="77" height="40" rx="4" fill="#C18845" fill-opacity=".12" stroke="#C18845"/>
    <text x="214.5" y="211" text-anchor="middle" font-size="10.5" fill="currentColor">唤醒一个进程</text>
    <rect x="256" y="187" width="77" height="40" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888"/>
    <text x="294.5" y="211" text-anchor="middle" font-size="10.5" fill="currentColor">直接返回</text>
  </svg>
  <figcaption>记录型信号量的两个原语流程，判断条件必须准确区分。</figcaption>
</figure>

**必记：P 操作是先减后判断小于 0；V 操作是先加后判断小于等于 0。**

为什么两个判断条件不一样？

假设当前 S.value = -1，表示有一个进程正在等待资源。

此时执行 V 操作：

$$
S.value=-1+1=0
$$

虽然结果是 0，但释放的资源应当交给原来的等待进程，因此必须执行 wakeup。

如果 V 操作错误地使用小于 0 作为判断条件，最后一个等待进程就可能无法被唤醒。

## 信号量取值的物理含义

对应课件第 104 页。

记录型信号量的数值可以为正数、零或者负数。

| S.value | 空闲资源数 | 阻塞进程数 |
|---:|---:|---:|
| 3 | 3 | 0 |
| 1 | 1 | 0 |
| 0 | 0 | 0 |
| -1 | 0 | 1 |
| -5 | 0 | 5 |

两个计算公式：

$$
\boxed{N_{\text{空闲}}=\max(S.value,0)}
$$

$$
\boxed{N_{\text{阻塞}}=\max(-S.value,0)}
$$

注意，信号量数值不是正在使用资源的进程数量，也不是所有处于阻塞态的进程数量，而是与这个信号量对应的资源和等待队列有关。

如果是初值为 1 的互斥信号量：

| mutex.value | 持有访问权的进程数 | 等待进程数 |
|---:|---:|---:|
| 1 | 0 | 0 |
| 0 | 1 | 0 |
| -1 | 1 | 1 |
| -3 | 1 | 3 |

上述表格假设所有进程正确配对执行 P、V 操作，且只在持有资源时释放资源。持有访问权不等于此刻一定正在 CPU 上执行。

## 记录型信号量交互模拟 { #pv-demo }

把初值设为 1，让 P1、P2、P3 依次执行 P，再由 P1、P2、P3 依次执行 V。观察 S.value 为 0 时，最后一个等待进程仍会被唤醒。

<div class="lesson-lab" data-semaphore>
  <div class="lesson-controls" hidden>
    <label for="pv-capacity">信号量初值</label>
    <select id="pv-capacity"><option>1</option><option selected>2</option><option>3</option><option>4</option></select>
    <button type="button" data-reset>重置</button>
  </div>
  <p role="status">S.value：<output data-value>2</output> · 空闲资源数：<output data-free>2</output> · FIFO 阻塞队列：<output data-message>空</output></p>
  <div class="lesson-processes" data-processes></div>
  <ul data-log aria-label="最近的 P/V 操作"></ul>
</div>

V 唤醒的队首进程取得资源的访问权，进入就绪态，并等待 CPU 调度。它可以从阻塞前的 P 操作继续执行。

## 本校往年信号量计算题

2014—2015 学年 A 卷 · 选择题第5题
**使用 wait/signal 原语协调 n（n > 10）个进程共享临界资源，并为之设置一互斥信号量 S。若 S.value = 0，此时有多少个进程正在使用该临界资源？**

??? note "展开讲解或参考解"

    1 个进程持有资源访问权，没有进程因该信号量阻塞。原题正确选项为 B。

    mutex 初值为 1，当前值为 0，说明资源已分配且没有等待者。

2021—2022 学年 B 卷 · 选择题第4题
**使用 wait/signal 原语协调 n（n > 10）个进程共享临界资源。若互斥信号量 S.value = -6，有多少个进程因请求临界资源得不到满足而阻塞？**

??? note "展开讲解或参考解"

    6 个进程阻塞。原题正确选项为 A。

    另有 1 个进程持有临界资源访问权，共有 7 个进程已经申请但尚未完成本次资源访问。

信号量数值计算 · 自编变式
**某记录型信号量的初值为 3，系统先后执行了 8 次 P 操作和 2 次 V 操作，求最终信号量数值、空闲资源数及阻塞进程数。**

??? note "展开讲解或参考解"

    S.value = -3，空闲资源数为 0，阻塞进程数为 3。

    假设所述原语调用均已完成相应计数操作，且资源释放合法，则 S.value = 3 - 8 + 2 = -3。

一般情况下，记录型信号量的数值计算公式为：

$$
\boxed{S=S_0-N_P+N_V}
$$

其中 $N_P$ 是已经执行减 1 的 P 操作次数，$N_V$ 是已经执行加 1 的 V 操作次数。

即使某次 P 操作导致了进程阻塞，也要将它计入减 1 次数。

这一公式不能直接套用到整数型信号量，因为整数型信号量在资源不足时会先忙等待，还没有执行减 1。

## 整数型与记录型信号量比较

| 比较项 | 整数型 | 记录型 |
|---|---|---|
| 数据结构 | 一个整数 | 整数＋阻塞队列 |
| P 操作 | 先检查，再减 1 | 先减 1，再检查 |
| 资源不足时 | 忙等待 | 阻塞 |
| 信号量能否为负数 | 不能 | 能 |
| V 操作 | 加 1 | 加 1，必要时唤醒 |
| 让权等待 | 不满足 | 满足 |

从这一节开始，除非题目特别说明，后续同步算法设计均采用记录型信号量。

---

## 利用信号量实现互斥

对应课件第 105～108 页。

### 互斥算法的通用模板

对于一次只能允许一个进程访问的临界资源，设置互斥信号量：

```c
semaphore mutex = 1;
```

所有访问该资源的进程都执行：

```c
while (true) {
    P(mutex);

    critical_section();

    V(mutex);

    remainder_section();
}
```

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>进入区</strong><small>P(mutex) 申请临界资源</small></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>临界区</strong><small>critical_section() 访问临界资源</small></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>退出区</strong><small>V(mutex) 释放临界资源</small></div>
  </div>
</figure>

**remainder_section()**
执行其他任务

剩余区

互斥信号量初值必须设为 1，因为临界资源初始空闲，并且只允许一个进程持有访问权。

### 课件例1：共享栈入栈问题

上一节的共享栈并发错误，可以直接通过一个互斥信号量解决。

```c
semaphore mutex = 1;
int top = -1;
item stack[n];
```

**进程 P1**

```c
while (true) {
    P(mutex);

    top = (top+1)%n;
    stack[top] = x;

    V(mutex);
}
```

**进程 P2**

```c
while (true) {
    P(mutex);

    top = (top+1)%n;
    stack[top] = y;

    V(mutex);
}
```

两个入栈语句必须放在同一个 P、V 操作之间，不能分别对两个语句加锁。

否则，在两次加锁之间，其他进程仍然可能修改 top，导致数据错误。

课件第 106 页将该问题扩展为 n 个进程。解决方式不变：所有进程共用同一个初值为 1 的 mutex。

这里按课件的入栈模型分析互斥，不额外处理栈满、栈空及循环覆盖问题。

### 课件例2：独木桥问题

对应课件第 107～108 页。

南北两岸均有人需要过桥，桥上一次只允许一个人通行。

mutex.value

等待队列

假定所有等待者按FIFO顺序获得过桥权限，动画省略实际过桥耗时。

<div class="lesson-lab" data-lesson-steps aria-label="独木桥的三个状态">
<div class="lesson-controls" hidden>
  <button type="button" data-previous>上一步</button>
  <button type="button" data-next>下一步</button>
  <button type="button" data-play>播放</button>
  <button type="button" data-reset>重置</button>
  <output data-progress aria-live="polite"></output>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>空桥</strong>
  <svg viewBox="0 0 340 193" role="img" aria-label="空桥">
    <rect x="0" y="48" width="340" height="96" rx="4" fill="#4D85D4" fill-opacity=".16"/>
    <path d="M0 65 Q18 59 36 65 T72 65 T108 65 T144 65 M196 65 Q214 59 232 65 T268 65 T304 65 T340 65" fill="none" stroke="#4D85D4" opacity=".5"/>
    <path d="M0 86 Q18 80 36 86 T72 86 T108 86 T144 86 M196 86 Q214 80 232 86 T268 86 T304 86 T340 86" fill="none" stroke="#4D85D4" opacity=".5"/>
    <path d="M0 107 Q18 101 36 107 T72 107 T108 107 T144 107 M196 107 Q214 101 232 107 T268 107 T304 107 T340 107" fill="none" stroke="#4D85D4" opacity=".5"/>
    <path d="M0 128 Q18 122 36 128 T72 128 T108 128 T144 128 M196 128 Q214 122 232 128 T268 128 T304 128 T340 128" fill="none" stroke="#4D85D4" opacity=".5"/>
    <rect x="0" y="4" width="340" height="44" rx="4" fill="#29966D" fill-opacity=".13"/>
    <rect x="0" y="144" width="340" height="44" rx="4" fill="#29966D" fill-opacity=".13"/>
    <rect x="145" y="39" width="50" height="113" rx="3" fill="#C18845" fill-opacity=".5" stroke="#C18845"/>
    <line x1="145" y1="50" x2="195" y2="50" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="64" x2="195" y2="64" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="78" x2="195" y2="78" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="92" x2="195" y2="92" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="106" x2="195" y2="106" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="120" x2="195" y2="120" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="134" x2="195" y2="134" stroke="#9D703E" stroke-opacity=".6"/>
    <text x="170" y="29" text-anchor="middle" font-size="12" fill="currentColor">北岸 N</text>
    <text x="170" y="173" text-anchor="middle" font-size="12" fill="currentColor">南岸 S</text>
    <text x="205" y="100" font-size="11" fill="currentColor">桥上无人</text>
  </svg>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>由南向北通行</strong>
  <svg viewBox="0 0 340 193" role="img" aria-label="由南向北通行">
    <rect x="0" y="48" width="340" height="96" rx="4" fill="#4D85D4" fill-opacity=".16"/>
    <path d="M0 65 Q18 59 36 65 T72 65 T108 65 T144 65 M196 65 Q214 59 232 65 T268 65 T304 65 T340 65" fill="none" stroke="#4D85D4" opacity=".5"/>
    <path d="M0 86 Q18 80 36 86 T72 86 T108 86 T144 86 M196 86 Q214 80 232 86 T268 86 T304 86 T340 86" fill="none" stroke="#4D85D4" opacity=".5"/>
    <path d="M0 107 Q18 101 36 107 T72 107 T108 107 T144 107 M196 107 Q214 101 232 107 T268 107 T304 107 T340 107" fill="none" stroke="#4D85D4" opacity=".5"/>
    <path d="M0 128 Q18 122 36 128 T72 128 T108 128 T144 128 M196 128 Q214 122 232 128 T268 128 T304 128 T340 128" fill="none" stroke="#4D85D4" opacity=".5"/>
    <rect x="0" y="4" width="340" height="44" rx="4" fill="#29966D" fill-opacity=".13"/>
    <rect x="0" y="144" width="340" height="44" rx="4" fill="#29966D" fill-opacity=".13"/>
    <rect x="145" y="39" width="50" height="113" rx="3" fill="#C18845" fill-opacity=".5" stroke="#C18845"/>
    <line x1="145" y1="50" x2="195" y2="50" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="64" x2="195" y2="64" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="78" x2="195" y2="78" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="92" x2="195" y2="92" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="106" x2="195" y2="106" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="120" x2="195" y2="120" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="134" x2="195" y2="134" stroke="#9D703E" stroke-opacity=".6"/>
    <text x="170" y="29" text-anchor="middle" font-size="12" fill="currentColor">北岸 N</text>
    <text x="170" y="173" text-anchor="middle" font-size="12" fill="currentColor">南岸 S</text>
    <circle cx="170" cy="88" r="9" fill="#4D85D4"/>
    <path d="M170 99 V113 M160 106 H180 M170 113 L161 126 M170 113 L179 126" stroke="#4D85D4" stroke-width="3" stroke-linecap="round" fill="none"/>
    <text x="206" y="101" font-size="11" fill="currentColor">向北通行</text>
    <path d="M220 86 V59 m-5 7 l5 -7 l5 7" stroke="#4D85D4" stroke-width="1.6" fill="none"/>
  </svg>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>由北向南通行</strong>
  <svg viewBox="0 0 340 193" role="img" aria-label="由北向南通行">
    <rect x="0" y="48" width="340" height="96" rx="4" fill="#4D85D4" fill-opacity=".16"/>
    <path d="M0 65 Q18 59 36 65 T72 65 T108 65 T144 65 M196 65 Q214 59 232 65 T268 65 T304 65 T340 65" fill="none" stroke="#4D85D4" opacity=".5"/>
    <path d="M0 86 Q18 80 36 86 T72 86 T108 86 T144 86 M196 86 Q214 80 232 86 T268 86 T304 86 T340 86" fill="none" stroke="#4D85D4" opacity=".5"/>
    <path d="M0 107 Q18 101 36 107 T72 107 T108 107 T144 107 M196 107 Q214 101 232 107 T268 107 T304 107 T340 107" fill="none" stroke="#4D85D4" opacity=".5"/>
    <path d="M0 128 Q18 122 36 128 T72 128 T108 128 T144 128 M196 128 Q214 122 232 128 T268 128 T304 128 T340 128" fill="none" stroke="#4D85D4" opacity=".5"/>
    <rect x="0" y="4" width="340" height="44" rx="4" fill="#29966D" fill-opacity=".13"/>
    <rect x="0" y="144" width="340" height="44" rx="4" fill="#29966D" fill-opacity=".13"/>
    <rect x="145" y="39" width="50" height="113" rx="3" fill="#C18845" fill-opacity=".5" stroke="#C18845"/>
    <line x1="145" y1="50" x2="195" y2="50" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="64" x2="195" y2="64" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="78" x2="195" y2="78" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="92" x2="195" y2="92" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="106" x2="195" y2="106" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="120" x2="195" y2="120" stroke="#9D703E" stroke-opacity=".6"/>
    <line x1="145" y1="134" x2="195" y2="134" stroke="#9D703E" stroke-opacity=".6"/>
    <text x="170" y="29" text-anchor="middle" font-size="12" fill="currentColor">北岸 N</text>
    <text x="170" y="173" text-anchor="middle" font-size="12" fill="currentColor">南岸 S</text>
    <circle cx="170" cy="88" r="9" fill="#4D85D4"/>
    <path d="M170 99 V113 M160 106 H180 M170 113 L161 126 M170 113 L179 126" stroke="#4D85D4" stroke-width="3" stroke-linecap="round" fill="none"/>
    <text x="206" y="101" font-size="11" fill="currentColor">向南通行</text>
    <path d="M220 109 V136 m-5 -7 l5 7 l5 -7" stroke="#4D85D4" stroke-width="1.6" fill="none"/>
  </svg>
</figure>
</div>
</div>

南向北、北向南两个方向使用完全相同的互斥信号量。

```c
semaphore mutex = 1;

Process S2N {
    while (true) {
        P(mutex);
        go_across_bridge();
        V(mutex);
    }
}

Process N2S {
    while (true) {
        P(mutex);
        go_across_bridge();
        V(mutex);
    }
}
```

这里不需要为两个方向各设置一个互斥信号量，因为它们竞争的是同一座桥。

如果设置两个独立的信号量，就可能出现两个方向各有一人成功获得访问权，破坏互斥。

## 利用信号量实现同步

互斥解决的是不能同时执行的问题，而同步解决的是必须按照某种先后次序执行的问题。

### 同步算法的基本模板

假设要求进程 A 执行操作 X 后，进程 B 才允许执行操作 Y。

$$
X\rightarrow Y
$$

<figure class="lesson-visual">
  <svg viewBox="0 0 330 142" role="img" aria-label="同步信号量 S 初值为 0：A 完成 X 后发出信号，B 收到信号后执行 Y。">
    <rect x="9" y="7" width="140" height="126" rx="6" fill="#4D85D4" fill-opacity=".06" stroke="#4D85D4"/>
    <rect x="181" y="7" width="140" height="126" rx="6" fill="#29966D" fill-opacity=".06" stroke="#29966D"/>
    <text x="79" y="24" text-anchor="middle" font-size="12" fill="currentColor">进程 A</text>
    <text x="251" y="24" text-anchor="middle" font-size="12" fill="currentColor">进程 B</text>
    <rect x="20" y="36" width="118" height="30" rx="4" fill="#888888" fill-opacity=".13"/>
    <text x="79" y="55" font-size="12" text-anchor="middle" fill="currentColor">执行 X</text>
    <rect x="20" y="86" width="118" height="30" rx="4" fill="#888888" fill-opacity=".13"/>
    <text x="79" y="105" font-size="12" text-anchor="middle" fill="currentColor">V(S)</text>
    <rect x="192" y="36" width="118" height="30" rx="4" fill="#888888" fill-opacity=".13"/>
    <text x="251" y="55" font-size="12" text-anchor="middle" fill="currentColor">P(S)</text>
    <rect x="192" y="86" width="118" height="30" rx="4" fill="#888888" fill-opacity=".13"/>
    <text x="251" y="105" font-size="12" text-anchor="middle" fill="currentColor">执行 Y</text>
    <path d="M79 66 V86 m-4 -6 l4 6 l4 -6 M251 66 V86 m-4 -6 l4 6 l4 -6" stroke="currentColor" opacity=".6" fill="none"/>
    <path d="M138 101 L192 51 m-8 2 l8 -2 l-3 8" stroke="#4D85D4" stroke-dasharray="4 3" stroke-width="1.6" fill="none"/>
  </svg>
  <figcaption>同步信号量 S 初值为 0：A 完成 X 后发出信号，B 收到信号后执行 Y。</figcaption>
</figure>

代码：

```c
semaphore S = 0;

Process A {
    X();
    V(S);
}

Process B {
    P(S);
    Y();
}
```

如果 B 先执行，P(S) 使 S 变为 -1，B 被阻塞；等 A 完成 X 并执行 V(S) 后，B 被唤醒。

如果 A 先执行，V(S) 使 S 变为 1，B 随后执行 P(S) 时不需要等待。

无论哪个进程先得到 CPU，都能保证 X 在 Y 之前完成。

记忆方法：**前趋操作之后放 V，后继操作之前放 P。**

注意，这是一次性前趋约束的模板。如果两个操作反复执行，还要求 A 不能连续超前执行，就需要额外的同步信号量。

## 课件例3：单缓冲区数据打印问题

对应课件第 109～110 页。

两个进程 PI、PO 共享一个只能存放一份数据的缓冲区 B。

- PI：从输入设备读取数据，存入 B。
- PO：从 B 取出数据并打印。
- 要求：每个数据必须且只打印一次，不得漏打或重复打印。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>PI</strong><small>输入进程</small></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>写入</div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong><small>缓冲区，容量为 1</small></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>取出并打印</div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>PO</strong><small>打印进程</small></div>
  </div>
</figure>

### 分析两种同步关系

PI 不允许在 PO 取走原数据之前再次写入，否则会覆盖数据，造成漏打。

PO 不允许在 PI 写入新数据之前再次读取，否则会打印旧数据，造成重复打印。

因此这里存在两个不同的同步条件。

| 信号量 | 表示的资源或条件 | 初值 |
|---|---|---:|
| S1 | 空缓冲区，可以写入 | 1 |
| S2 | 满缓冲区，可以读取 | 0 |

缓冲区初始为空，所以 S1 = 1、S2 = 0。

### 完整算法

下面严格保持老师课件第 110 页中的信号量名称和操作次序。

```c
semaphore S1 = 1;
semaphore S2 = 0;
item B;
```

**进程 PI（输入）**

```c
while (true) {
    read(x);

    P(S1);
    B = x;
    V(S2);
}
```

**进程 PO（打印）**

```c
while (true) {
    P(S2);
    y = B;
    V(S1);

    print(y);
}
```

注意 V 操作释放的不是自己刚刚申请的信号量。

PI 消耗一个空缓冲区，同时产生一个满缓冲区，所以执行 P(S1)、V(S2)。

PO 消耗一个满缓冲区，同时产生一个空缓冲区，所以执行 P(S2)、V(S1)。

### 用一条数据检查 S1 与 S2

初始 (S1, S2)=(1,0)。PI 得到空槽，写入 12，再 V(S2)，完成后的状态是 (0,1)。PO 取得满槽许可，把 12 复制到局部变量，再 V(S1)，状态回到 (1,0)。此后 PO 可以继续打印，PI 也可以写下一条。

### 为什么打印操作放在 V(S1) 之后？

```c
P(S2);
y = B;
V(S1);
print(y);
```

由于 y 是进程的局部变量，PO 将数据从 B 复制到 y 后，就不再需要占用缓冲区。

此时可以让 PI 写入下一份数据，同时 PO 打印上一份数据，提高并发程度。

同理，PI 的 `read(x)` 放在 P(S1) 之前，是因为从设备读取到局部变量 x 并不需要访问共享缓冲区 B。

这体现了同步算法的设计原则：**尽量缩短共享资源的占用时间。**

## 课件例4：奇偶数分类打印问题

对应课件第 111～112 页。

这是上一道题的进一步扩展，也是非常典型的 10 分同步算法设计题。

### 题目要求

PI、PE、PO 三个进程共享缓冲区 B。

PI 负责产生随机整数并存入 B；PE 负责打印偶数；PO 负责打印奇数。要求每个数必须且只打印一次，不得漏打或重复打印。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 169" role="img" aria-label="生产者需要根据数据类型，通知正确的消费者读取缓冲区。">
    <defs>
      <marker id="process-semaphores-5da7-oddEvenArrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <rect x="3" y="61" width="80" height="46" rx="5" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="43.0" y="79" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">PI</text>
    <text x="43.0" y="95" text-anchor="middle" font-size="10" fill="currentColor">产生数据</text>
    <rect x="118" y="61" width="88" height="46" rx="5" fill="#C18845" fill-opacity=".14" stroke="#C18845"/>
    <text x="162.0" y="79" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">缓冲区 B</text>
    <text x="162.0" y="95" text-anchor="middle" font-size="10" fill="currentColor">容量为1</text>
    <rect x="251" y="8" width="86" height="46" rx="5" fill="#29966D" fill-opacity=".14" stroke="#29966D"/>
    <text x="294.0" y="26" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">PE</text>
    <text x="294.0" y="42" text-anchor="middle" font-size="10" fill="currentColor">打印偶数</text>
    <rect x="251" y="115" width="86" height="46" rx="5" fill="#9270C2" fill-opacity=".14" stroke="#9270C2"/>
    <text x="294.0" y="133" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">PO</text>
    <text x="294.0" y="149" text-anchor="middle" font-size="10" fill="currentColor">打印奇数</text>
    <g stroke="#8191A3" stroke-width="1.6" marker-end="url(#process-semaphores-5da7-oddEvenArrow)" fill="none">
      <path d="M83 84 H118"/>
      <path d="M206 84 L251 31"/>
      <path d="M206 84 L251 138"/>
    </g>
    <text x="222" y="46" font-size="11" fill="#29966D">偶数</text>
    <text x="222" y="134" font-size="11" fill="#9270C2">奇数</text>
  </svg>
  <figcaption>生产者需要根据数据类型，通知正确的消费者读取缓冲区。</figcaption>
</figure>

### 分析信号量

与上一题相比，现在满缓冲区需要区分两种情况：里面是偶数，或者里面是奇数。

| 信号量 | 物理含义 | 初值 |
|---|---|---:|
| S | 空缓冲区数量 | 1 |
| SE | 可供读取的偶数数据数量 | 0 |
| SO | 可供读取的奇数数据数量 | 0 |

不能只设置一个满缓冲区信号量，否则可能唤醒错误的打印进程。

### 完整算法

按照课件第 112 页的算法：

```c
semaphore S  = 1;
semaphore SO = 0;
semaphore SE = 0;

int B;
```

生产者 PI：

```c
Process PI {
    while (true) {
        x = random();

        P(S);
        B = x;

        if (x % 2 != 0)
            V(SO);
        else
            V(SE);
    }
}
```

**偶数打印进程 PE**

```c
while (true) {
    P(SE);
    y = B;
    V(S);

    print(y);
}
```

**奇数打印进程 PO**

```c
while (true) {
    P(SO);
    z = B;
    V(S);

    print(z);
}
```

注意生产者写入数据后，只能执行 V(SO) 或 V(SE) 中的一个，不能两个都执行。

### 代入 7 和 8 验证

写入 7 后只 V(SO)，唤醒等待奇数的进程或保留一个奇数许可。PO 读取后释放空槽。下一轮写入 8，走同样的步骤但只 V(SE)。即使两个消费者都先发起等待，生产者每轮也只会给对应的一方发信号。

### 为什么不需要额外设置 mutex？

因为缓冲区容量只有 1，且三个同步信号量已经保证：

- PI 写入时，PE 和 PO 不具备读取条件。
- PE 和 PO 中只有符合数据类型的进程才能读取。
- 数据被读取之前，PI 不能再次写入。

这些同步约束已经实现了缓冲区的互斥访问，因此不需要重复设置 mutex。

下一节的多生产者、多消费者、多缓冲区问题则不同，需要进一步分析资源竞争关系。

## PV 算法设计的通用方法

这是后面所有信号量设计题的解题框架。

**确定进程及其任务**

有哪些进程？每个进程需要执行哪些操作？

**分析互斥关系**

哪些操作竞争同一临界资源？是否需要 mutex？

**分析同步关系**

哪些操作必须等待其他操作完成？需要几个同步条件？

**定义信号量及初值**

写出每个信号量的物理含义，再根据初始资源数量确定初值。

**在正确位置添加 P、V 操作**

消耗资源之前 P，产生资源之后 V；互斥区前 P、后 V。

**验证算法**

检查初始状态、任意执行顺序、是否漏读或重复读取，以及是否可能死锁。

### 信号量初值速查表

| 使用场景 | 初值 |
|---|---:|
| 一个互斥资源 | 1 |
| k 个相同的可分配资源 | k |
| 尚未发生的同步事件 | 0 |
| 初始为空的单缓冲区 | 1 |
| 初始无数据的满缓冲区信号量 | 0 |

不要机械地记忆“同步信号量初值都是 0”。同步信号量初值应由初始条件决定，例如空缓冲区的同步信号量初值就是 1。

---

## 同步算法设计练习

以下为本节课件知识点的自编变式，采用隐藏答案的方式。重点是能够自己确定信号量及 P、V 操作的位置。

练习1 · 前趋关系与 PV 操作
**有三个进程 A、B、C。要求 A、B 均执行完成后，C 才允许执行。请利用信号量实现同步。**

<figure class="lesson-visual">
  <strong>有三个进程 A、B、C。要求 A、B 均执行完成后，C 才允许执行。请利用信号量实现同步。</strong>
  <svg viewBox="0 0 320 108" role="img" aria-label="有三个进程 A、B、C。要求 A、B 均执行完成后，C 才允许执行。请利用信号量实现同步。">
    <circle cx="55" cy="27" r="22" fill="#4D85D4" fill-opacity=".17" stroke="#4D85D4"/>
    <text x="55" y="31" text-anchor="middle" font-size="13" fill="currentColor">A</text>
    <circle cx="55" cy="81" r="22" fill="#4D85D4" fill-opacity=".17" stroke="#4D85D4"/>
    <text x="55" y="85" text-anchor="middle" font-size="13" fill="currentColor">B</text>
    <circle cx="255" cy="54" r="22" fill="#4D85D4" fill-opacity=".17" stroke="#4D85D4"/>
    <text x="255" y="58" text-anchor="middle" font-size="13" fill="currentColor">C</text>
    <path d="M77 27 L232 51 m-7 -5 l7 5 l-8 3 M77 81 L232 58 m-8 -3 l8 3 l-7 6" stroke="#8191A3" stroke-width="1.5" fill="none"/>
  </svg>
  <figcaption>A、B 可以并行，C 必须等到 A 和 B 都已完成。</figcaption>
</figure>

??? note "展开讲解或参考解"

    ```c
    semaphore SA = 0;
    semaphore SB = 0;

    Process A {
        execute_A();
        V(SA);
    }

    Process B {
        execute_B();
        V(SB);
    }

    Process C {
        P(SA);
        P(SB);
        execute_C();
    }
    ```
    SA 和 SB 分别表示 A 和 B 完成的事件。C 必须获得两个信号后才可以执行。

    如果 A、B 都只执行一次，也可以使用一个初值为 0 的计数信号量，A、B 各执行一次 V，C 连续执行两次 P。

练习2 · 容量受限的资源
**某停车场共有 5 个停车位，每辆车进入前必须申请一个停车位，离开时释放停车位。请使用信号量控制车辆的进入和离开。**

??? note "展开讲解或参考解"

    ```c
    semaphore space = 5;

    Process Car_i {
        P(space);
        enter_parking_lot();

        park();

        leave_parking_lot();
        V(space);
    }
    ```
    space 表示空闲停车位数量，初值为 5。当停车位用完后，后续车辆对应的进程进入阻塞队列。

    本题仅控制停车容量，不额外考虑停车场入口、出口通道的互斥。

练习3 · 单缓冲区分类传递
**桌上有一个盘子，每次只能放一个水果。父亲专门放苹果和橘子，儿子只吃苹果，女儿只吃橘子。请用 PV 操作实现同步。**

??? note "展开讲解或参考解"

    ```c
    semaphore plate  = 1;
    semaphore apple  = 0;
    semaphore orange = 0;

    Process Father {
        while (true) {
            prepare(fruit);
            P(plate);
            put(fruit);

            if (fruit == APPLE)
                V(apple);
            else
                V(orange);
        }
    }

    Process Son {
        while (true) {
            P(apple);
            take_apple();
            V(plate);
            eat_apple();
        }
    }

    Process Daughter {
        while (true) {
            P(orange);
            take_orange();
            V(plate);
            eat_orange();
        }
    }
    ```
    本题与课件中的奇偶数分类打印问题本质相同，只是更换了具体应用场景。

## 本节考前速记

| 知识点 | 核心结论 |
|---|---|
| 整数型信号量 | 先检查再减 1，忙等待 |
| 记录型信号量 | value＋阻塞队列 |
| P 操作 | 先减 1，小于 0 则阻塞 |
| V 操作 | 先加 1，小于等于 0 则唤醒 |
| S 大于 0 | 空闲资源数量 |
| S 等于 0 | 无空闲资源，无等待者 |
| S 小于 0 | 绝对值为阻塞进程数量 |
| 数值计算 | 初值－P 次数＋V 次数 |
| 互斥操作 | 同一临界区前 P、后 V |
| 前趋同步 | 前趋操作后 V、后继操作前 P |
| 单缓冲区问题 | S1=1，S2=0 |
| 奇偶数打印问题 | S=1，SO=0，SE=0 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

整数型信号量与记录型信号量的主要区别是（ ）。

*来源：PPT第102～103页*

- A. 整数型信号量不能实现互斥
- B. 记录型信号量不需要原子操作
- C. 记录型信号量可以通过阻塞与唤醒实现让权等待
- D. 整数型信号量的值可以为负数

??? note "展开答案"

    **参考答案：** C · 记录型信号量可以通过阻塞与唤醒实现让权等待

    整数型信号量采用忙等待，记录型信号量增加阻塞队列，实现让权等待。

### 自测 2 { #self-2 }

记录型信号量的P操作应当先执行S.value--，然后在什么条件下阻塞当前进程？

*来源：PPT第103页*

- A. S.value < 0
- B. S.value ≤ 0
- C. S.value = 0
- D. S.value > 0

??? note "展开答案"

    **参考答案：** A · S.value < 0

    先减1，减后小于0才阻塞。减后恰好为0表示当前进程获得了最后一个资源。

### 自测 3 { #self-3 }

记录型信号量执行V操作后，S.value从-1变为0，此时应该（ ）。

*来源：PPT第103～104页*

- A. 不唤醒任何进程
- B. 阻塞执行V操作的进程
- C. 将信号量重新设置为1
- D. 唤醒一个等待进程

??? note "展开答案"

    **参考答案：** D · 唤醒一个等待进程

    V操作是先加1，加后小于等于0就唤醒。最后一个等待者不能遗漏。

### 自测 4 { #self-4 }

使用wait/signal原语协调n（n > 10）个进程共享临界资源。若互斥信号量S.value为-6，则正确的是（ ）。

*来源：2021—2022学年B卷 · 选择题第4题*

- A. 有6个进程因申请该资源而阻塞
- B. 有6个进程正在使用该资源
- C. 有n-6个进程阻塞
- D. 有n-6个进程正在使用该资源

??? note "展开答案"

    **参考答案：** A · 有6个进程因申请该资源而阻塞

    记录型信号量为负数时，其绝对值表示因申请该信号量而阻塞的进程数。

### 自测 5 { #self-5 }

某互斥信号量S初值为1。若当前S.value=0，则下列说法正确的是（ ）。

*来源：2014—2015学年A卷 · 选择题第5题改编*

- A. 有一个进程因该信号量阻塞
- B. 有一个进程持有临界资源访问权
- C. 所有进程都处于阻塞态
- D. 临界资源处于空闲状态

??? note "展开答案"

    **参考答案：** B · 有一个进程持有临界资源访问权

    互斥信号量为0时，资源已被一个进程获得，但没有等待该资源的阻塞进程。

### 自测 6 { #self-6 }

某记录型信号量初值为4，先后进行了9次P操作和3次V操作。假定所有相关计数操作均已执行且释放合法，最终信号量及阻塞进程数分别为（ ）。

*来源：PPT第104页计算变式*

- A. 2，0
- B. -5，5
- C. -2，2
- D. -2，0

??? note "展开答案"

    **参考答案：** C · -2，2

    S=4−9+3=−2，所以有2个进程阻塞。发生阻塞的P操作也计入减1次数。

### 自测 7 { #self-7 }

某记录型信号量阻塞队列中的进程被V操作唤醒后，必须再次执行一次完整的P操作，才能获得该资源。

*来源：PPT第103页算法分析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    进程阻塞之前已经执行过减1。被唤醒后继续完成此前的P操作，不应重新减1。

### 自测 8 { #self-8 }

有10个并发进程共同访问一个临界资源。为实现互斥，应该设置（ ）。

*来源：PPT第105～108页*

- A. 1个初值为10的信号量
- B. 10个初值为1的独立信号量
- C. 1个初值为0的信号量
- D. 1个初值为1的共享信号量

??? note "展开答案"

    **参考答案：** D · 1个初值为1的共享信号量

    互斥信号量的初值取决于允许同时访问资源的数量，而不是参与竞争的进程数量。

### 自测 9 { #self-9 }

要求进程A完成操作X后，进程B才能执行操作Y。设同步信号量S初值为0，下列操作安排正确的是（ ）。

*来源：同步算法设计基础*

- A. A执行X后V(S)，B执行Y前P(S)
- B. A执行X前V(S)，B执行Y后P(S)
- C. A执行X前P(S)，B执行Y后V(S)
- D. A、B均在执行各自操作前P(S)

??? note "展开答案"

    **参考答案：** A · A执行X后V(S)，B执行Y前P(S)

    前趋操作之后V，后继操作之前P，才能保证正确的执行次序。

### 自测 10 { #self-10 }

初始为空的单缓冲区数据打印问题中，S1表示空缓冲区，S2表示满缓冲区。生产者写入数据的正确操作顺序为（ ）。

*来源：PPT第109～110页*

- A. P(S2)→写入→V(S1)
- B. V(S1)→写入→P(S2)
- C. P(S1)→写入→V(S2)
- D. P(S1)→写入→V(S1)

??? note "展开答案"

    **参考答案：** C · P(S1)→写入→V(S2)

    生产者消耗空缓冲区，产生满缓冲区，因此先P(S1)，写入后V(S2)。

### 自测 11 { #self-11 }

在奇偶数分类打印问题中，S、SO、SE分别表示空缓冲区、奇数数据和偶数数据的数量，其初值分别为（ ）。

*来源：PPT第111～112页*

- A. 0，1，1
- B. 1，0，0
- C. 1，1，1
- D. 0，0，0

??? note "展开答案"

    **参考答案：** B · 1，0，0

    初始有一个空缓冲区，尚未产生任何奇数或偶数数据。

### 自测 12 { #self-12 }

奇偶数分类打印问题中，生产者PI在P(S)后写入偶数8，此时接下来应执行（ ）。

*来源：PPT第112页*

- A. V(SO)
- B. V(S)
- C. V(SO)和V(SE)
- D. V(SE)

??? note "展开答案"

    **参考答案：** D · V(SE)

    缓冲区产生了一份偶数数据，应通知偶数打印进程PE，而不是释放空缓冲区或通知奇数打印进程。

### 自测 13 { #self-13 }

【错题复测】两个进程分别使用相互独立的打印机R1和R2，且无其他共享资源访问。为了正确工作，它们是否必须使用同一个互斥信号量？

*来源：上一节第3题变式*

- A. 必须
- B. 不必须

??? note "展开答案"

    **参考答案：** B · 不必须

    互斥针对同一个临界资源。两个独立资源可以分别设置互斥信号量，不需要相互排斥。

### 自测 14 { #self-14 }

【错题复测】某锁能够保证临界区互斥，但等待者始终执行空循环。该锁违反的原则一定包括（ ）。

*来源：上一节第6题变式*

- A. 空闲让进
- B. 忙则等待
- C. 让权等待
- D. 有限等待

??? note "展开答案"

    **参考答案：** C · 让权等待

    空循环消耗CPU时间，必然违反让权等待；仅凭空循环不能断定其是否满足有限等待。

### 自测 15 { #self-15 }

【错题复测】两个进程都使用while(busy); busy=true;申请访问临界资源。若检查与设置之间发生切换，可能导致（ ）。

*来源：上一节第7题变式*

- A. 两个进程均通过检查，先后进入但同时处于临界区
- B. CPU永久失去调度能力
- C. 信号量自动变为负数
- D. 两个进程必然进入阻塞态

??? note "展开答案"

    **参考答案：** A · 两个进程均通过检查，先后进入但同时处于临界区

    检查和设置不是原子操作，两个进程都可能观察到busy=false，最终破坏互斥。


下一节：[**生产者与消费者问题**](process-producer.md)

*讲解整理自《开始操作系统复习》“第二章第七节：信号量机制及 PV 操作”。课件页码沿用阅读版合订本。*
