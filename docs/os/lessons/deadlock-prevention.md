---
title: 预防死锁
course: 操作系统
kind: knowledge
---

# 预防死锁

[返回本章速查](../scheduling.md) · [资料与覆盖](../sources.md)

## 预防死锁的基本思想

对应 PPT 第234页。

上一节学习了死锁产生的四个必要条件。预防死锁就是通过限制资源分配策略，使这四个条件不能同时成立。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 155" role="img" aria-label="只要通过资源分配策略破坏任意一个必要条件，就能预防该类资源死锁。">
    <rect x="5" y="8" width="78" height="40" rx="4" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="44" y="32" font-size="11" text-anchor="middle" fill="currentColor">互斥</text>
    <path d="M44 48 V65 L170 85" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="89" y="8" width="78" height="40" rx="4" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="128" y="32" font-size="11" text-anchor="middle" fill="currentColor">请求和保持</text>
    <path d="M128 48 V65 L170 85" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="173" y="8" width="78" height="40" rx="4" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="212" y="32" font-size="11" text-anchor="middle" fill="currentColor">不剥夺</text>
    <path d="M212 48 V65 L170 85" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="257" y="8" width="78" height="40" rx="4" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="296" y="32" font-size="11" text-anchor="middle" fill="currentColor">环路等待</text>
    <path d="M296 48 V65 L170 85" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="106" y="85" width="128" height="29" rx="4" fill="#C18845" fill-opacity=".13" stroke="#C18845"/>
    <text x="170" y="103" font-size="12" text-anchor="middle" fill="currentColor">同时成立</text>
    <path d="M170 114 V128" stroke="#8191A3" stroke-width="1.5"/>
    <text x="170" y="145" font-size="13" font-weight="bold" text-anchor="middle" fill="currentColor">可能发生死锁</text>
  </svg>
  <figcaption>只要通过资源分配策略破坏任意一个必要条件，就能预防该类资源死锁。</figcaption>
</figure>

注意，预防死锁不是等死锁发生后再进行处理，而是在系统设计阶段就制定相应的限制规则。

## 四种死锁预防策略

### 破坏互斥条件

对应 PPT 第235页。

基本思想：使资源能够被多个进程同时使用，不再要求互斥访问。

但某些资源自身的性质决定了它们必须互斥使用。例如打印机、临界区内的共享变量等，不能简单取消互斥限制，否则可能导致运行结果错误。

因此，课件认为不能依靠普遍破坏互斥条件来预防死锁。

补充理解：对于本身可以共享的资源，例如只读文件，可以允许多个进程同时访问；但这不能解决所有独占资源的死锁问题。

### 破坏请求和保持条件——资源静态分配

对应 PPT 第236页。

要求进程在开始运行之前，一次性申请所需的全部资源。

- 全部资源均能获得：分配资源，进程开始运行。
- 任意资源不能获得：不分配任何资源，进程阻塞。

| 一次申请的资源 | 打印机 | 磁带机 | 磁盘 | 结果 |
| --- | --- | --- | --- | --- |
| 部分资源不可用 | 可用 | 已占用 | 可用 | 三个都不分配，进程阻塞 |
| 全部资源可用 | 可用 | 可用 | 可用 | 一次分配三个资源，进程开始运行 |

这种方法实际上与第二章的 AND 型信号量机制具有相同的基本思想。

优点：简单、易于实现，可以预防死锁。

缺点：资源利用率低，进程可能长时间占有暂时用不到的资源；必须等待全部资源满足后才能开始执行，延迟进程推进。

### 破坏不剥夺条件——资源剥夺策略

对应 PPT 第237页。

基本思想：进程申请新资源失败时，必须释放已经占有的全部资源，随后进入阻塞状态，等待重新申请。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
<strong>进程已经持有 R1</strong>
<small>
申请新资源 R2
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
<strong>R2 无法获得</strong>
<small>
释放已经占有的 R1
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
<strong>进程进入阻塞态</strong>
<small>
等待以后重新申请资源
</small>
</div>
</figure>

与静态分配不同，该方法允许进程在运行过程中继续申请资源，但不能在申请失败后一直占有原有资源。

主要缺点：

- 可能需要保存状态、恢复现场甚至重新执行。
- 反复申请和释放资源，代价较大。
- 进程执行进度可能受到严重影响。

课件将这一方案的优点栏直接写为“无”，主要强调其实际实施成本较高。

### 破坏环路等待条件——资源有序分配

对应 PPT 第238页，也是往年选择题重点。

基本思想：为系统中的各类资源统一编号，规定所有进程必须按照编号递增的顺序申请资源。

课件原例：

| 编号 | 资源 |
|---|---|
| R1 | 打印机 |
| R2 | 磁带机 |
| R3 | 磁盘 |
| R4 | 输入机 |

即使进程的实际使用顺序是：

$$
R_4\rightarrow R_2\rightarrow R_1\rightarrow R_3
$$

其申请顺序也必须是：

$$
R_1\rightarrow R_2\rightarrow R_3\rightarrow R_4
$$

**为什么能够预防死锁？**

<figure class="lesson-visual">
  <strong>不允许的循环申请顺序</strong>
  <svg viewBox="0 0 330 89" role="img" aria-label="不允许的循环申请顺序">
    <defs>
      <marker id="deadlock-prevention-169-0-orderarr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#C84646"/>
      </marker>
    </defs>
    <rect x="5" y="5" width="70" height="34" rx="4" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <text x="40" y="26" font-size="12" text-anchor="middle" fill="currentColor">R1</text>
    <path d="M75 22 H88" stroke="#8191A3"/>
    <rect x="88" y="5" width="70" height="34" rx="4" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <text x="123" y="26" font-size="12" text-anchor="middle" fill="currentColor">R2</text>
    <path d="M158 22 H171" stroke="#8191A3"/>
    <rect x="171" y="5" width="70" height="34" rx="4" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <text x="206" y="26" font-size="12" text-anchor="middle" fill="currentColor">R3</text>
    <path d="M241 22 H254" stroke="#8191A3"/>
    <rect x="254" y="5" width="70" height="34" rx="4" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <text x="289" y="26" font-size="12" text-anchor="middle" fill="currentColor">R4</text>
    <path d="M289 39 V61 H40 V39" stroke="#C84646" stroke-width="1.5" fill="none" marker-end="url(#deadlock-prevention-169-0-orderarr)"/>
    <text x="165" y="81" font-size="11" text-anchor="middle" fill="#C84646">禁止持有高编号资源后申请低编号资源</text>
    <path d="M158 53 L172 69 M172 53 L158 69" stroke="#C84646" stroke-width="2.5"/>
  </svg>
  <figcaption>若允许从高编号资源回头申请低编号资源，就可能形成循环等待。</figcaption>
</figure>

假设存在循环等待，那么沿等待链所涉及的资源编号必须不断增大。然而最终又必须回到起点：

$$
R_1<R_2<\cdots<R_k<R_1
$$

这显然不可能成立，因此环路等待被破坏。

优点：相对于一次性分配策略，资源利用率和系统吞吐量有所提高。

缺点：仍可能提前占用资源；资源编号困难；新增资源时可能需要调整编号体系。

之前学习的哲学家进餐无死锁算法，让所有哲学家按照筷子编号递增顺序申请筷子，就是这种策略的应用。

## 四种策略对比

| 破坏的条件 | 对应策略 | 主要缺点 |
|---|---|---|
| 互斥 | 允许资源共享 | 不适用于必须互斥的资源 |
| 请求和保持 | 一次性静态分配 | 资源利用率低 |
| 不剥夺 | 申请失败则释放已有资源 | 释放和重新申请的代价大 |
| 环路等待 | 资源有序分配 | 资源编号及管理困难 |

最容易混淆的是静态分配与资源剥夺：

静态分配是在获得全部资源之前，**从未持有资源**；资源剥夺是在已经持有资源后，如果新申请失败，**释放已有资源**。

---

## 本校往年题

2022年B卷 · 简答题第40题
**1. 试说明资源的静态分配策略能防止死锁的原因。**

??? note "展开讲解或参考解"

    资源静态分配策略要求进程在开始执行前一次性申请所需的全部资源，只有全部资源分配成功后才能运行，否则不分配任何资源。

    因此，进程不会出现占有资源的同时等待其他资源的情况，破坏了死锁的请求和保持条件，从而预防死锁。

2022年B卷 · 简答题第41题
**2. 简述死锁的防止与死锁的避免的区别。**

??? note "展开讲解或参考解"

    死锁预防是预先制定资源分配策略，通过破坏死锁产生的必要条件防止死锁。

    死锁避免是在进程提出资源申请时检查分配后的安全性，仅当系统仍处于安全状态时才允许分配。

以上参考答案依据往年题汇编第18、20页整理。另外，2014—2015学年A卷选择题第3题直接考查了资源有序分配策略，放在下方测试中。

## 考前速记

记住下面四组对应关系即可：

| 策略 | 破坏条件 |
|---|---|
| 共享资源 | 互斥 |
| 一次性分配 | 请求和保持 |
| 申请失败释放资源 | 不剥夺 |
| 按编号递增申请 | 环路等待 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

预防死锁的基本思想是（ ）。

*来源：PPT第234页*

- A. 发生死锁后撤销进程
- B. 增加所有资源的数量
- C. 使死锁的四个必要条件不能同时成立
- D. 每次分配前执行安全性算法

??? note "展开答案"

    **参考答案：** C · 使死锁的四个必要条件不能同时成立

    死锁预防通过事先制定资源分配规则，破坏必要条件；安全性算法属于死锁避免。

### 自测 2 { #self-2 }

对于必须独占使用的资源，通常不能直接破坏哪个死锁必要条件？

*来源：PPT第235页*

- A. 互斥条件
- B. 请求和保持条件
- C. 环路等待条件
- D. 不剥夺条件

??? note "展开答案"

    **参考答案：** A · 互斥条件

    资源本身的性质决定了其必须互斥使用，不能随意取消互斥限制。

### 自测 3 { #self-3 }

进程开始执行前一次性申请所需的全部资源，这种策略破坏了（ ）。

*来源：2022年B卷 · 简答题第40题变式*

- A. 互斥条件
- B. 环路等待条件
- C. 不剥夺条件
- D. 请求和保持条件

??? note "展开答案"

    **参考答案：** D · 请求和保持条件

    进程要么获得全部资源，要么一个也不获得，不会持有部分资源等待其他资源。

### 自测 4 { #self-4 }

进程申请新资源失败时，必须释放已经占有的全部资源。这种策略主要破坏了（ ）。

*来源：PPT第237页*

- A. 环路等待条件
- B. 不剥夺条件
- C. 互斥条件
- D. 资源有限条件

??? note "展开答案"

    **参考答案：** B · 不剥夺条件

    该策略不允许进程在资源申请失败后继续持有已有资源，属于破坏不剥夺条件的方法。

### 自测 5 { #self-5 }

采用为系统中的所有资源编号，并在分配资源时严格按编号从小到大进行分配的方法，破坏了产生死锁的（ ）条件。

*来源：2014—2015学年A卷 · 选择题第3题原题*

- A. 互斥条件
- B. 请求和保持条件
- C. 不剥夺条件
- D. 环路等待条件

??? note "展开答案"

    **参考答案：** D · 环路等待条件

    资源编号沿申请关系严格递增，因此不可能形成循环等待。

### 自测 6 { #self-6 }

采用资源有序分配策略，某进程已持有R2和R4。若所有资源按编号严格递增申请，则该进程接下来可以申请（ ）。

*来源：PPT第238页变式*

- A. R1
- B. R3
- C. R5
- D. R2

??? note "展开答案"

    **参考答案：** C · R5

    当前持有的最大资源编号为4，继续申请的资源编号必须大于4。

### 自测 7 { #self-7 }

资源静态分配策略的主要缺点是（ ）。

*来源：PPT第236页*

- A. 资源利用率较低，进程开始执行的时间可能延迟
- B. 无法预防死锁
- C. 必须进行银行家算法计算
- D. 必然形成循环等待

??? note "展开答案"

    **参考答案：** A · 资源利用率较低，进程开始执行的时间可能延迟

    一次性申请全部资源可能导致资源被提前占用，并且进程必须等待全部资源可用后才能开始执行。

### 自测 8 { #self-8 }

死锁预防和死锁避免都必须破坏死锁产生的四个必要条件之一。

*来源：2022年B卷 · 简答题第41题变式*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    死锁避免允许必要条件存在，但通过安全性检查保证资源分配后的系统状态是安全的。


下一节：[**避免死锁与银行家算法**](deadlock-banker.md)

*讲解整理自《开始操作系统复习》“第三章第七节：预防死锁”。课件页码沿用阅读版合订本。*
