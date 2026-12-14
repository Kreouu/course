---
title: 同步互斥、临界区和早期实现
course: 操作系统
kind: knowledge
---

# 同步互斥、临界区和早期实现

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 进程同步与互斥

对应课件第 90 页。

多个进程并发执行时，并不总是相互独立的。由于资源共享和任务合作，进程之间会产生两种形式的相互制约关系。

### 间接相互制约关系——互斥

多个进程因为竞争同一种临界资源而产生的制约关系。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 128" role="img" aria-label="两个进程没有直接合作关系，但因为竞争打印机而相互制约。">
    <rect x="9" y="9" width="91" height="39" rx="5" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="54.5" y="33" font-size="12" text-anchor="middle" fill="currentColor">进程 A</text>
    <rect x="9" y="79" width="91" height="39" rx="5" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="54.5" y="103" font-size="12" text-anchor="middle" fill="currentColor">进程 B</text>
    <path d="M100 28 L217 56 m-8 -6 l8 6 l-9 2" stroke="#29966D" stroke-width="2" fill="none"/>
    <path d="M100 98 L217 71" stroke="#888888" stroke-dasharray="4 3" stroke-width="1.5"/>
    <rect x="219" y="39" width="103" height="53" rx="5" fill="#29966D" fill-opacity=".14" stroke="#29966D"/>
    <text x="270" y="60" font-size="12" text-anchor="middle" fill="currentColor">打印机</text>
    <text x="270" y="78" font-size="10" text-anchor="middle" fill="#29966D">A 正在使用</text>
    <text x="153" y="25" font-size="10" fill="#29966D">获得资源</text>
    <text x="153" y="103" font-size="10" fill="currentColor">等待资源</text>
  </svg>
  <figcaption>两个进程没有直接合作关系，但因为竞争打印机而相互制约。</figcaption>
</figure>

例如两个进程都要使用打印机，一个进程正在打印时，另一个进程必须等待。

<figure class="lesson-visual">
  <strong>访问同一临界资源</strong>
  <svg viewBox="0 0 320 100" role="img" aria-label="访问同一临界资源">
    <rect x="12" y="3" width="126" height="30" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="75" y="22" font-size="11" text-anchor="middle" fill="currentColor">进程 A</text>
    <path d="M75 33 L160 63" stroke="#8191A3" stroke-width="1.5"/>
    <rect x="182" y="3" width="126" height="30" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="245" y="22" font-size="11" text-anchor="middle" fill="currentColor">进程 B</text>
    <path d="M245 33 L160 63" stroke="#8191A3" stroke-width="1.5"/>
    <rect x="97" y="63" width="126" height="32" rx="4" fill="#C18845" fill-opacity=".14" stroke="#C18845"/>
    <text x="160" y="83" font-size="11" text-anchor="middle" fill="currentColor">临界资源 R1</text>
  </svg>
  <figcaption>必须互斥执行相应临界区。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>访问不同临界资源</strong>
  <svg viewBox="0 0 320 100" role="img" aria-label="访问不同临界资源">
    <rect x="12" y="3" width="126" height="30" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="75" y="22" font-size="11" text-anchor="middle" fill="currentColor">进程 A</text>
    <path d="M75 33 L75 63" stroke="#8191A3" stroke-width="1.5"/>
    <rect x="182" y="3" width="126" height="30" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="245" y="22" font-size="11" text-anchor="middle" fill="currentColor">进程 B</text>
    <path d="M245 33 L245 63" stroke="#8191A3" stroke-width="1.5"/>
    <rect x="12" y="63" width="126" height="32" rx="4" fill="#29966D" fill-opacity=".14" stroke="#29966D"/>
    <text x="75" y="83" font-size="11" text-anchor="middle" fill="currentColor">临界资源 R1</text>
    <rect x="182" y="63" width="126" height="32" rx="4" fill="#29966D" fill-opacity=".14" stroke="#29966D"/>
    <text x="245" y="83" font-size="11" text-anchor="middle" fill="currentColor">临界资源 R2</text>
  </svg>
  <figcaption>资源相互独立，两个临界区可以并发执行。</figcaption>
</figure>

互斥强调的是：**不能同时做。**

### 直接相互制约关系——同步

多个进程因为合作完成某项任务，需要按照一定次序执行而产生的制约关系。

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-row">
<div class="lesson-flow-node">
<strong>进程 A</strong>
<small>
生产数据
</small>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<strong>缓冲区</strong>
<small>
传递数据
</small>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<strong>进程 B</strong>
<small>
消费数据
</small>
</div>
</div>
<small>
进程 B 必须等待进程 A 生产相应数据之后，才能消费这些数据。
</small>
</figure>

同步强调的是：**必须按照一定的先后关系做。**

### 同步与互斥比较

| 比较项 | 同步（狭义） | 互斥 |
|---|---|---|
| 产生原因 | 进程间合作 | 进程间资源竞争 |
| 制约关系 | 直接相互制约 | 间接相互制约 |
| 核心要求 | 保证执行次序 | 保证排他访问 |
| 典型例子 | 生产者与消费者 | 多个进程使用打印机 |
| 解决的问题 | 谁先执行 | 谁能进入 |

广义的进程同步包括对这两种制约关系的协调。因此老师将互斥机制也放在“2.3 进程同步”这一节中讲解。

后面学习 PV 操作时，这两者的区分非常重要。

## 共享栈的并发错误（课件原例）

对应课件第 91～92 页。

假设两个进程 A、B 共享一个栈数组及栈顶指针 `top`。

初始 `top = -1`，两个进程分别向栈中存入 x 和 y。

**进程 A**
```c
top = (top+1)%n;
stack[top] = x;
```

**进程 B**
```c
top = (top+1)%n;
stack[top] = y;
```

如果两个入栈操作分别完整执行，最终栈中会包含 x、y 两个元素，顺序可能不同，但数据是正确的。

然而，如果进程 A 修改 `top` 后被切换出去，进程 B 恰好执行了自己的入栈操作，就可能产生数据错误。

<div class="lesson-lab" data-lesson-steps aria-label="共享栈竞态逐步推演">
  <p><strong>共享栈竞态逐步推演</strong>。假定每条语句不可分割，且栈容量充足。</p>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p><strong>初始状态</strong>。top = −1，栈为空。</p></div>
  <div class="lesson-step" data-step><p><strong>A 修改 top</strong>。top = 0。A 尚未写入 x，接着被切走。</p></div>
  <div class="lesson-step" data-step><p><strong>B 修改 top</strong>。top = 1。stack[0] 和 stack[1] 都还未写入。</p></div>
  <div class="lesson-step" data-step><p><strong>B 写入 y</strong>。top 仍等于 1，stack[1] = y。</p></div>
  <div class="lesson-step" data-step><p><strong>A 恢复后写入 x</strong>。它读取共享 top = 1，于是 stack[1] = x，覆盖了 y。stack[0] 未写入。</p></div>
</div>

错误执行顺序如下：

| 步骤 | 执行操作 | top | 结果 |
|---|---|---:|---|
| 1 | A 修改 top | 0 | 尚未写入 x |
| 2 | B 修改 top | 1 | 尚未写入 y |
| 3 | B 写入 y | 1 | stack[1] = y |
| 4 | A 写入 x | 1 | stack[1] = x |

最终 y 被覆盖，而 stack[0] 没有得到有效数据。

这属于竞态条件（Race Condition）：运行结果取决于多个执行实体访问共享数据的相对次序。

解决办法不是禁止 A、B 并发执行，而是保证它们访问共享栈的相关代码不能相互交叉执行。

## 临界资源与临界区

对应课件第 92～93 页。

**临界资源（Critical Resource）：**一次仅允许一个进程使用的资源。

**临界区（Critical Section）：**进程中访问临界资源的代码段。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 180" role="img" aria-label="多个进程具有各自的临界区，但它们访问的是同一个临界资源。">
    <rect x="6" y="5" width="154" height="99" rx="5" fill="#888888" fill-opacity=".06" stroke="#888888" stroke-opacity=".5"/>
    <text x="83" y="23" font-size="12" text-anchor="middle" fill="currentColor">进程 A</text>
    <rect x="15" y="36" width="136" height="55" rx="4" fill="#4D85D4" fill-opacity=".17" stroke="#4D85D4"/>
    <text x="83" y="54" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">临界区（代码）</text>
    <text x="83" y="70" font-size="10" text-anchor="middle" fill="currentColor">top++</text>
    <text x="83" y="83" font-size="10" text-anchor="middle" fill="currentColor">stack[top] = x</text>
    <rect x="180" y="5" width="154" height="99" rx="5" fill="#888888" fill-opacity=".06" stroke="#888888" stroke-opacity=".5"/>
    <text x="257" y="23" font-size="12" text-anchor="middle" fill="currentColor">进程 B</text>
    <rect x="189" y="36" width="136" height="55" rx="4" fill="#4D85D4" fill-opacity=".17" stroke="#4D85D4"/>
    <text x="257" y="54" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">临界区（代码）</text>
    <text x="257" y="70" font-size="10" text-anchor="middle" fill="currentColor">top++</text>
    <text x="257" y="83" font-size="10" text-anchor="middle" fill="currentColor">stack[top] = y</text>
    <path d="M83 104 L139 134 M257 104 L201 134" stroke="#8191A3" stroke-width="1.5"/>
    <rect x="91" y="134" width="158" height="42" rx="5" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="170" y="151" font-size="12" text-anchor="middle" fill="currentColor">临界资源</text>
    <text x="170" y="167" font-size="10" text-anchor="middle" fill="currentColor">共享栈及 top</text>
  </svg>
  <figcaption>多个进程具有各自的临界区，但它们访问的是同一个临界资源。</figcaption>
</figure>

| 比较项 | 临界资源 | 临界区 |
|---|---|---|
| 本质 | 资源、数据 | 程序代码 |
| 典型例子 | 打印机、共享栈、共享计数器 | 打印代码、入栈代码 |
| 控制要求 | 互斥访问 | 互斥执行 |

只要保证访问同一临界资源的各个临界区互斥执行，就可以实现临界资源的互斥访问。

老师课堂上特别强调共享变量、指针、数组等软件资源。这里需要限定为存在互斥访问要求的共享资源，并非所有内存变量都是临界资源。例如进程私有变量、无需修改的共享只读数据，通常不需要按上述方式互斥访问。

**另一个易错点：**访问不同临界资源的临界区，可以并发执行，不需要一律互斥。

## 临界区访问控制模型

对应课件第 94 页。

标准的临界区访问控制模型包含四个部分。

进入区 Entry Section
提出使用临界资源的申请

临界区 Critical Section
执行访问临界资源的代码

退出区 Exit Section
释放临界资源的访问权

剩余区 Remainder Section
执行其他不相关的代码

用伪代码表示：

```c
while (true) {
    entry_section();       // 进入区
    critical_section();    // 临界区
    exit_section();        // 退出区
    remainder_section();   // 剩余区
}
```

进入区负责检查和申请资源，退出区负责释放资源。

老师课堂上还强调，在这一应用程序编程模型中，进入区与退出区代码由应用程序开发者编写，操作系统负责提供相应的同步机制和接口。

这一结构非常重要。后面学习信号量后，进入区与退出区通常就会写成 `wait()` 和 `signal()`。

本校 2021—2022 学年 B 卷填空题第 1 题直接考查了进入区的名称。

## 同步机制的四个原则

对应课件第 94 页。

这是本节最重要的记忆及算法分析考点。

| 原则 | 标准含义 |
|---|---|
| 空闲让进 | 无进程处于临界区时，应允许提出申请的进程进入 |
| 忙则等待 | 已有进程处于临界区时，其他申请进入的进程必须等待 |
| 有限等待 | 保证申请访问临界资源的进程在有限时间内进入临界区 |
| 让权等待 | 进程不能进入临界区时，应释放处理机 |

### 空闲让进与忙则等待

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>空闲让进</strong>
<div class="lesson-flow-node">
<small>
临界区
</small>
<span>
空闲
</span>
</div>
<span>
进程 A 提出申请，应允许进入。
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>忙则等待</strong>
<div class="lesson-flow-node">
<small>
临界区
</small>
<span>
A 正在使用
</span>
</div>
<span>
进程 B 提出申请，必须等待。
</span>
</div>
</div>
</figure>

空闲让进保证资源不会无故闲置，忙则等待保证互斥正确性。

### 有限等待

即使临界资源一直被正常释放，如果每次都是其他进程抢先获得资源，某个进程也可能永远无法进入临界区。

<figure class="lesson-visual lesson-flow">
  <strong>临界区获准进入的顺序（从左到右）</strong>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>A</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong></div>
    <div class="lesson-flow-node"><strong>A</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong></div>
    <div class="lesson-flow-node"><strong>A</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong></div>
    <div class="lesson-flow-node"><strong>…</strong></div>
  </div>
  <figcaption>A、B、C 都在申请。若总是 A、B 先获准进入，C 会一直等待，这就是饥饿（Starvation）。</figcaption>
</figure>

有限等待就是为了避免这类无限期等待问题。

### 让权等待与忙等待

如果进程无法进入临界区，有两种典型等待方式。

```c
while (busy);  // 不断检查，忙等待
```

上面的代码虽然没有执行有效任务，但仍然占用 CPU 时间。

下面两条时间轴从左往右看，每格表示一段 CPU 时间。A 正在使用临界资源，B 想进入临界区，C 是另一个可运行的进程。

<figure class="lesson-visual lesson-flow">
  <strong>忙等待（Busy Waiting）</strong>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>A</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong><small>空转</small></div>
    <div class="lesson-flow-node"><strong>A</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong><small>空转</small></div>
    <div class="lesson-flow-node"><strong>A</strong></div>
  </div>
  <figcaption>B 在拿到 CPU 时反复检查资源是否可用，消耗了 CPU 时间。</figcaption>
</figure>

<figure class="lesson-visual lesson-flow">
  <strong>让权等待</strong>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>A</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>C</strong></div>
    <div class="lesson-flow-node"><strong>A</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>C</strong></div>
    <div class="lesson-flow-node"><strong>A</strong></div>
  </div>
  <figcaption>B 进入阻塞态，原本用于空转的 CPU 时间可以交给 C 执行其他任务。</figcaption>
</figure>

**忙则等待与让权等待不是同一个原则。**

忙则等待关注能否进入临界区；让权等待关注等待期间是否占用 CPU。

例如一个算法可以正确实现互斥，却使用空循环等待，这就满足忙则等待，但违反让权等待。

这一点正是后续记录型信号量机制相对于早期互斥方法的重要改进。

## 软件解法1：按需访问（单标志位法）

对应课件第 95 页。

设置共享变量 `busy`：

- `busy = false`：资源空闲。
- `busy = true`：资源忙。

两个进程采用完全相同的进入区和退出区代码。

```c
bool busy = false;  // 共享变量

// P1、P2 均执行
while (true) {
    while (busy);
    busy = true;

    critical_section();

    busy = false;
    remainder_section();
}
```

这个算法看起来很合理：资源空闲就进入，资源忙就等待。

但它存在严重错误，因为检查 `busy` 与设置 `busy = true` 是两个独立操作，不具有原子性。

<div class="lesson-lab" data-lesson-steps aria-label="单标志位失效过程">
  <p><strong>单标志位失效过程</strong></p>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p>初始 busy = false。P1 检查 busy，判断可以进入，还没有写 true。</p></div>
  <div class="lesson-step" data-step><p>P1 被调度出去。P2 检查同一个 busy，也看到 false。</p></div>
  <div class="lesson-step" data-step><p>P2 将 busy 置为 true，进入临界区。</p></div>
  <div class="lesson-step" data-step><p>P1 恢复执行，沿着已通过的检查将 busy 再次置 true。</p></div>
  <div class="lesson-step" data-step><p>P1 也进入了临界区。P2 尚未退出，互斥已经被破坏。</p></div>
</div>

注意，“同时处于临界区”不要求两个进程在物理上同时执行指令。在单核 CPU 中，P2 尚未退出临界区，P1 就进入自己的临界区，同样破坏了互斥。

按照课件，这个算法违反三个原则：

| 违反的原则 | 原因 |
|---|---|
| 忙则等待 | 可能有两个进程同时进入临界区 |
| 有限等待 | 没有防止进程长期抢不到资源的机制 |
| 让权等待 | 使用空循环进行忙等待 |

最根本的问题是违反了忙则等待，连基本的互斥都不能保证。

## 软件解法2：轮询（严格轮转法）

对应课件第 96 页。

设置共享变量 `turn`，表示轮到哪个进程使用临界资源。

初始 `turn = 1`。

**进程 P1**
```c
while (true) {
    while (turn == 2);

    critical_section();

    turn = 2;
    remainder_section();
}
```

**进程 P2**
```c
while (true) {
    while (turn == 1);

    critical_section();

    turn = 1;
    remainder_section();
}
```

它可以保证同一时刻只有一个进程进入临界区。但是要求两个进程必须严格交替访问资源。

<figure class="lesson-visual lesson-layout">
<small>
假设 P1 需要连续访问两次，而 P2 暂时不需要访问
</small>
<div class="lesson-layout-row">
<div class="lesson-flow-node">
<strong>P1</strong>
<small>
第一次访问完成
</small>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<strong>turn = 2</strong>
</div>
</div>
<hr>
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>P1</strong>
<span>
想访问，但必须等待
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>P2</strong>
<small>
正在执行剩余区
</small>
</div>
</div>
</div>
<div class="lesson-flow-node">
<strong>临界区明明空闲，却不允许 P1 进入</strong>
</div>
</figure>

P1 必须等待 P2 使用完临界资源并将 `turn` 修改为 1。

但 P2 可能根本没有访问需求。

| 原则 | 是否满足 |
|---|---|
| 空闲让进 | 不满足，严格限制访问顺序 |
| 忙则等待 | 满足 |
| 有限等待 | 不满足，可能无限期等待对方 |
| 让权等待 | 不满足，存在忙等待 |

课件将第一个缺陷描述为“严格限制资源访问顺序”，其本质就是不能满足空闲让进。

## 软件解法3：访前先看（双标志先检查意愿）

对应课件第 97 页。

设置两个共享布尔变量：

```c
bool pturn = false;
bool qturn = false;
```

其中 `pturn = true` 表示 P 想进入临界区，`qturn = true` 表示 Q 想进入临界区。

**进程 P**
```c
while (true) {
    pturn = true;
    while (qturn);

    critical_section();

    pturn = false;
    remainder_section();
}
```

**进程 Q**
```c
while (true) {
    qturn = true;
    while (pturn);

    critical_section();

    qturn = false;
    remainder_section();
}
```

这个算法不再要求轮流访问，而是先声明自己的访问意愿，再检查对方是否也想访问。

问题是，如果两个进程都设置了自己的意愿标志，随后再进行检查，就会出现相互等待。

**进程 P**
pturn = true
while (qturn);
等待 Q 撤销意愿

**进程 Q**
qturn = true
while (pturn);
等待 P 撤销意愿

<figure class="lesson-visual">
  <svg viewBox="0 0 320 65" role="img" aria-label="双方先设置标志再检查对方，会同时等待，即使临界区本身空闲。">
    <path d="M70 7 H250 m-8 -4 l8 4 l-8 4 M250 38 H70 m8 -4 l-8 4 l8 4" stroke="#C84646" stroke-width="1.7" fill="none"/>
    <text x="160" y="24" font-size="10" text-anchor="middle" fill="currentColor">P 等 Q</text>
    <text x="160" y="56" font-size="10" text-anchor="middle" fill="currentColor">Q 等 P</text>
  </svg>
  <figcaption>双方先设置标志再检查对方，会同时等待，即使临界区本身空闲。</figcaption>
</figure>

**临界区空闲，两个进程均无法进入**

| 原则 | 是否满足 |
|---|---|
| 空闲让进 | 不满足 |
| 忙则等待 | 满足 |
| 有限等待 | 不满足，可能发生死等 |
| 让权等待 | 不满足 |

注意，本课件的访前先看算法是**先设置自己的标志，再检查对方的标志**。其他教材可能将它称为“双标志后检查法”，考试以具体代码逻辑为准，不要仅根据算法名称判断。

## 软件解法4：Peterson 算法

对应课件第 98 页。

Peterson 算法将前面两种方法结合起来，同时使用访问意愿标志和轮流标志，解决两个进程同时提出申请时的冲突。

### 老师 PPT 原算法

下面按照课件代码的写法整理，而不是其他教材常见的另一种等价写法。

```c
#define N 2

int turn;
int interested[N] = {0, 0};

void enter_region(int process)
{
    int other = 1 - process;

    interested[process] = 1;
    turn = process;

    while (turn == process &&
           interested[other] == 1);
}

void leave_region(int process)
{
    interested[process] = 0;
}
```

进程 0 和进程 1 分别执行：

```c
enter_region(i);
critical_section();
leave_region(i);
remainder_section();
```

这里有一个容易弄反的地方：在这份 PPT 的写法中，`turn = process` 表示本进程在双方竞争时让出优先权。

### 为什么 Peterson 算法能够工作？

进入区的等待条件：

```c
while (turn == process &&
       interested[other] == 1);
```

只有同时满足两个条件才需要等待：

- 对方也想进入临界区。
- `turn` 等于自己，即自己在此次竞争中让对方优先。

如果对方没有访问需求，当前进程不必等待。

如果双方都想访问，就利用 `turn` 决定谁先进入。

| 进程 | 根据本课件变量约定的等待条件 |
| --- | --- |
| P0 | <code>turn == 0 &amp;&amp; interested[1]</code> |
| P1 | <code>turn == 1 &amp;&amp; interested[0]</code> |

先完成意愿设置，再按等待条件判断能否进入。

### 双方同时申请的例子

| 步骤 | 操作 | interested[0] | interested[1] | turn |
|---|---|---:|---:|---:|
| 1 | P0 声明意愿 | 1 | 0 | — |
| 2 | P1 声明意愿 | 1 | 1 | — |
| 3 | P0 设置 turn | 1 | 1 | 0 |
| 4 | P1 设置 turn | 1 | 1 | 1 |

此时：

P0 的等待条件为：

$$
(1=0)\land(1=1)=\mathrm{false}
$$

P0 可以进入临界区。

P1 的等待条件为：

$$
(1=1)\land(1=1)=\mathrm{true}
$$

P1 必须等待。

等 P0 离开临界区并将 `interested[0]` 置为 0，P1 就能够进入。

### Peterson 算法满足哪些原则？

| 原则 | 是否满足 |
|---|---|
| 空闲让进 | 满足 |
| 忙则等待 | 满足 |
| 有限等待 | 满足 |
| 让权等待 | 不满足 |

在经典双进程、顺序一致性内存模型及正常调度等假设下，Peterson 算法能够正确实现互斥，并解决前面软件算法的主要错误。

但是仍然使用 `while` 空循环，因此没有实现让权等待。

实际现代处理器和编译器可能进行指令或内存访问重排序，不能直接将上述教学伪代码作为生产环境的线程同步代码使用。本轮只需掌握课件的算法模型。

## 硬件解法：SWAP 指令

对应课件第 99 页。

前面按需访问算法失败的根本原因，是检查资源状态和占用资源这两个操作不具有原子性。

那么，如果硬件能够提供不可分割的读写操作，就可以解决这个问题。

### SWAP 指令

SWAP 的作用是原子地交换两个变量的值。

课件用以下伪代码说明其功能：

```c
void SWAP(bool &lock, bool &key) {
    bool tmp = lock;
    lock = key;
    key = tmp;
}
```

**注意：这三条赋值语句是对 SWAP 功能的描述，实际硬件 SWAP 操作必须是原子的。** 如果将其直接实现为三个普通的软件赋值操作，就不能保证正确的互斥。

### 使用 SWAP 实现互斥

共享变量：

```c
bool lock = false;
```

`lock = false` 表示资源空闲，`lock = true` 表示资源被占用。

每个进程拥有自己的局部变量 `key`。

```c
void enter_region(bool &lock) {
    bool key = true;

    while (key)
        SWAP(lock, key);
}

void leave_region(bool &lock) {
    lock = false;
}
```

分析两种情况：

| 交换前 lock | 交换前 key | 交换后 lock | 交换后 key | 结果 |
|---|---|---|---|---|
| false | true | true | false | 成功获得锁 |
| true | true | true | true | 继续等待 |

成功获得锁的进程会同时将共享 `lock` 设置为 true，并使自己的局部变量 `key` 变为 false，从而退出等待循环。

### 算一轮 SWAP

初始 lock=false，进程的局部 key=true。原子交换后若得到 key=false，说明该进程取得了锁，公共 lock 已变成 true。另一进程交换时得到 key=true，仍留在等待循环。持锁者退出时将 lock 清零，才允许下一次成功交换。

### SWAP 算法的优缺点

| 原则 | 是否满足 |
|---|---|
| 空闲让进 | 满足 |
| 忙则等待 | 满足 |
| 有限等待 | 不保证 |
| 让权等待 | 不满足 |

这种简单的硬件锁没有规定等待进程获得锁的先后次序，因此不能保证有限等待，同时仍然存在忙等待问题。

### 补充：Test-and-Set 指令（TS）

本次合订本 PPT 从第 98 页的软件解法4直接跳到第 99 页的硬件解法2，未单独展示编号为（5）的硬件解法。这里补充一个经典的硬件互斥方法，便于完整理解。

Test-and-Set 的基本功能是原子地读取锁的原值，并将其设置为 true。

```c
bool TS(bool &lock) {
    bool old = lock;
    lock = true;
    return old;
}
```

使用方式：

```c
while (TS(lock));

critical_section();

lock = false;
```

如果返回 false，说明原来资源空闲，当前进程成功获得锁；如果返回 true，说明资源已经被占用，必须继续等待。

TS 与 SWAP 的核心思想相同：通过硬件原子操作实现加锁。两者都可以用于构造自旋锁（Spinlock）。

在实际多核系统中，自旋锁并非完全没有价值。等待时间很短时，自旋可能比阻塞和上下文切换更高效。但从本课程的同步机制四原则来看，它仍然不满足让权等待。

## 早期同步方法总结（重点记忆）

对应课件第 100 页。

| 算法 | 空闲让进 | 忙则等待 | 有限等待 | 让权等待 |
|---|---|---|---|---|
| 按需访问 | 满足 | 不满足 | 不保证 | 不满足 |
| 轮询法 | 不满足 | 满足 | 不保证 | 不满足 |
| 访前先看 | 不满足 | 满足 | 不保证 | 不满足 |
| Peterson | 满足 | 满足 | 满足 | 不满足 |
| SWAP / TS | 满足 | 满足 | 不保证 | 不满足 |

对照课件第 95～100 页及本节的教学模型整理。

| 算法 | 核心问题 |
|---|---|
| 按需访问 | 检查与设置不是原子操作，互斥失败 |
| 轮询法 | 强制两个进程严格交替访问 |
| 访前先看 | 双方同时声明意愿后可能相互等待 |
| Peterson | 可以实现正确互斥，但存在忙等待 |
| SWAP、TS | 硬件保证原子性，但存在忙等待且不保证公平性 |

课件最后对早期方法的总结：

- 软件解法：实现复杂，需要较高的编程技巧，并存在忙等待。
- 硬件解法：简单、有效，特别适用于多处理机，但仍存在忙等待。

既然这些方法都没有很好地解决让权等待的问题，就需要引入下一节的信号量机制。

---

## 本节主观题及往年题

2022年B卷 · 名词解释第31题
**什么是临界资源？**

??? note "展开讲解或参考解"

    一次仅允许一个进程使用的共享资源称为临界资源。
    得分关键词：一次仅允许一个进程使用

PPT第92～93页 · 概念辨析
**什么是临界资源和临界区？二者有何关系？**

??? note "展开讲解或参考解"

    临界资源是一次仅允许一个进程使用的资源。临界区是进程中访问临界资源的代码段。通过保证访问同一临界资源的各个临界区互斥执行，实现临界资源的互斥访问。
    得分关键词：资源、代码段、互斥执行

PPT第94页 · 课堂重点
**实现进程同步的机制应遵循哪些原则？**

??? note "展开讲解或参考解"

    （1）空闲让进：临界资源空闲时，应允许申请进程进入临界区。（2）忙则等待：临界资源被占用时，其他申请进程必须等待。（3）有限等待：保证申请进程在有限时间内进入临界区。（4）让权等待：进程无法进入临界区时，应释放处理机。
    得分关键词：空闲让进、忙则等待、有限等待、让权等待

PPT第95页 · 课堂算法分析
**为什么使用 while(busy); busy=true; 的方法不能正确实现进程互斥？**

??? note "展开讲解或参考解"

    检查busy与设置busy不是原子操作。若P1检查busy为false后尚未设置busy就被切换，P2也可能检查到false并进入临界区。P1恢复执行后同样进入临界区，导致两个进程同时处于临界区，违反忙则等待原则。
    得分关键词：非原子操作、进程切换、同时进入临界区

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

两个进程由于合作完成某项任务，必须按照一定的先后次序执行。这属于（ ）。

*来源：PPT第90页*

- A. 间接相互制约关系
- B. 直接相互制约关系
- C. 处理机虚拟技术
- D. 进程挂起

??? note "展开答案"

    **参考答案：** B · 直接相互制约关系

    直接相互制约关系主要源于进程间合作，即狭义的同步；间接相互制约主要源于共享资源竞争。

### 自测 2 { #self-2 }

临界区是指（ ）。

*来源：PPT第92～93页*

- A. 操作系统内核所在的内存空间
- B. 进程占用的全部资源
- C. 存放PCB的区域
- D. 进程中访问临界资源的代码段

??? note "展开答案"

    **参考答案：** D · 进程中访问临界资源的代码段

    临界区是代码，临界资源是被访问的资源。不要将临界区误认为物理内存区域。

### 自测 3 { #self-3 }

两个进程分别访问两个相互独立的临界资源，则这两个进程的临界区必须互斥执行。

*来源：临界区概念辨析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    互斥针对的是同一临界资源。访问不同且相互独立资源的临界区可以并发执行。

### 自测 4 { #self-4 }

标准临界区访问控制模型中，在访问临界区代码之前须加入一段什么代码，用来提出使用临界资源的请求？

*来源：2021—2022学年B卷 · 填空题第1题改编*

- A. 进入区
- B. 退出区
- C. 剩余区
- D. 中断处理区

??? note "展开答案"

    **参考答案：** A · 进入区

    标准访问模型为进入区→临界区→退出区→剩余区。进入区负责申请访问资源。

### 自测 5 { #self-5 }

操作系统协调进程执行的同步机制应遵循的原则不应包括（ ）。

*来源：2014—2015学年A卷 · 选择题第2题*

- A. 资源空闲时立即满足进程的访问申请
- B. 资源被占用时，其他申请进程必须等待
- C. 保证等待的进程在有限时间内得到资源
- D. 等待进程应不断测试临界资源是否已经使用完毕

??? note "展开答案"

    **参考答案：** D · 等待进程应不断测试临界资源是否已经使用完毕

    不断测试资源属于忙等待，违反让权等待原则。其他三个选项分别对应空闲让进、忙则等待和有限等待。

### 自测 6 { #self-6 }

某同步算法能够保证任意时刻最多一个进程处于临界区，但等待进程始终执行while空循环。它满足和违反的原则分别是（ ）。

*来源：PPT第94页综合辨析*

- A. 满足空闲让进，违反忙则等待
- B. 满足忙则等待，违反让权等待
- C. 满足让权等待，违反有限等待
- D. 满足有限等待，违反忙则等待

??? note "展开答案"

    **参考答案：** B · 满足忙则等待，违反让权等待

    能够保证互斥说明满足忙则等待，而反复执行空循环仍然消耗CPU，因此违反让权等待。

### 自测 7 { #self-7 }

【按需访问】进入区使用while(busy); busy=true;。如果P1检测到busy=false后、设置busy之前被切换到P2，最严重的问题是（ ）。

*来源：PPT第95页*

- A. 所有进程必然永久阻塞
- B. 资源始终无法被释放
- C. 可能有两个进程进入临界区
- D. 进程无法被调度

??? note "展开答案"

    **参考答案：** C · 可能有两个进程进入临界区

    P2也可能检测到false并进入临界区。P1恢复时不会重新检查busy，而是直接设置true并进入，破坏互斥。

### 自测 8 { #self-8 }

【轮询法】共享变量turn初始为1。P1完成一次临界区访问后将turn置为2，但P2一直不需要访问资源。此时P1再次申请访问却不能进入，最直接违反了什么原则？

*来源：PPT第96页*

- A. 忙则等待
- B. 原子性
- C. 互斥性
- D. 空闲让进

??? note "展开答案"

    **参考答案：** D · 空闲让进

    临界区实际空闲，但P1因轮转标志而无法进入，违反空闲让进。长期如此还会违反有限等待。

### 自测 9 { #self-9 }

【访前先看】P、Q分别先设置自己的意愿标志为true，再检查对方标志。如果双方都完成了意愿设置后才进行检查，将发生什么？

*来源：PPT第97页*

- A. 双方相互等待，均不能进入临界区
- B. P必然先进入
- C. Q必然先进入
- D. 双方都进入临界区

??? note "展开答案"

    **参考答案：** A · 双方相互等待，均不能进入临界区

    双方都看到对方的意愿标志为true，因此陷入相互等待，临界区空闲却无人能够进入。

### 自测 10 { #self-10 }

【Peterson算法】按照老师PPT的写法，进程i执行turn=i，并使用while(turn==i && interested[other])等待。若两个进程的interested均为true，且turn=0，则谁可以进入临界区？

*来源：PPT第98页算法分析*

- A. P0
- B. P0和P1均可进入
- C. P1
- D. P0和P1均不能进入

??? note "展开答案"

    **参考答案：** C · P1

    P0的等待条件为true，P1的等待条件为false，因此P1可以进入。注意这是老师PPT中的turn定义。

### 自测 11 { #self-11 }

【SWAP指令】若共享lock=false，局部key=true，执行一次原子SWAP(lock,key)后，两者的值分别为（ ）。

*来源：PPT第99页*

- A. false、false
- B. true、false
- C. false、true
- D. true、true

??? note "展开答案"

    **参考答案：** B · true、false

    交换后lock变为true，表示占用资源；key变为false，进程退出等待循环并获得访问权。

### 自测 12 { #self-12 }

在经典教学模型中，下列哪种算法同时满足空闲让进、忙则等待和有限等待，但仍不满足让权等待？

*来源：PPT第95～100页综合比较*

- A. 单标志按需访问法
- B. 严格轮询法
- C. 访前先看法
- D. Peterson算法

??? note "展开答案"

    **参考答案：** D · Peterson算法

    Peterson算法利用意愿标志及轮流标志正确实现两个进程的互斥和有限等待，但仍采用忙等待。


下一节：[**记录型信号量与 P/V 操作**](process-semaphores.md)

*讲解整理自《开始操作系统复习》“第二章第六节：进程同步与互斥的基本概念及早期实现方法”。课件页码沿用阅读版合订本。*
