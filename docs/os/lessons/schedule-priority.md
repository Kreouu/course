---
title: 优先权调度、倒置与继承
course: 操作系统
kind: knowledge
---

# 优先权调度、倒置与继承

[返回本章速查](../scheduling.md) · [资料与覆盖](../sources.md)

## 高优先权优先调度算法（FPF）

对应 PPT 第199～200页。

基本思想：每次调度时，选择当前候选队列中优先权最高的作业或进程。

既可用于作业调度，也可用于进程调度。优先权反映进程执行的迫切程度，通常用一个整数表示。

**注意：优先数大不一定意味着优先级高。** 有的系统规定数值越大优先级越高，有的则相反。计算题必须先看题目约定。

### 静态优先权与动态优先权

对应 PPT 第201页。

| 比较项 | 静态优先权 | 动态优先权 |
|---|---|---|
| 初始确定时间 | 进程创建时 | 进程创建时 |
| 确定依据 | 进程类型、资源需求、用户要求等 | 初始因素及运行中的实际情况 |
| 运行期间 | 保持不变 | 可以改变 |
| 优点 | 实现简单 | 调度更加灵活 |
| 缺点 | 低优先级进程可能饥饿 | 调整优先权存在额外开销 |

例如，一个低优先级进程已经等待了很长时间，系统可以逐步提高它的优先级，使其最终获得处理机。这种方法称为老化（Aging）。

上一节的 HRRN 也具有动态调整优先权的思想：等待时间越长，响应比越高。

## 抢占式与非抢占式优先权调度计算

下面使用一道自编例题，对比两种调度方式。假设单核 CPU、无 I/O 和切换开销，**优先数越小，优先级越高**。

| 进程 | 到达时间 | 服务时间 | 优先数 |
|---|---:|---:|---:|
| A | 0 | 5 | 3 |
| B | 1 | 3 | 2 |
| C | 2 | 2 | 1 |
| D | 4 | 2 | 4 |

### 非抢占式优先权调度

时刻0只有 A 到达，因此先运行 A。

虽然 B、C 在 A 执行期间到达，而且优先级更高，但不能抢占 A。直到时刻5，A 执行结束后，才从其余进程中选择优先级最高的 C。

执行顺序：A → C → B → D。

### 抢占式优先权调度

时刻1，B 到达，抢占 A；时刻2，C 到达，又抢占 B。

C 执行结束后，重新比较就绪队列中各进程的优先级，依次执行 B、A、D。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 150" role="img" aria-label="同一组进程在两种调度方式下的甘特图。">
    <text x="8" y="13" font-size="12" font-weight="bold" fill="currentColor">非抢占式</text>
    <rect x="14" y="22" width="130" height="29" rx="2" fill="#4D85D4"/>
    <text x="79" y="41" text-anchor="middle" font-size="12" fill="white">A</text>
    <text x="14" y="65" text-anchor="middle" font-size="11" fill="currentColor">0</text>
    <rect x="144" y="22" width="52" height="29" rx="2" fill="#9270C2"/>
    <text x="170" y="41" text-anchor="middle" font-size="12" fill="white">C</text>
    <text x="144" y="65" text-anchor="middle" font-size="11" fill="currentColor">5</text>
    <rect x="196" y="22" width="78" height="29" rx="2" fill="#29966D"/>
    <text x="235" y="41" text-anchor="middle" font-size="12" fill="white">B</text>
    <text x="196" y="65" text-anchor="middle" font-size="11" fill="currentColor">7</text>
    <rect x="274" y="22" width="52" height="29" rx="2" fill="#C18845"/>
    <text x="300" y="41" text-anchor="middle" font-size="12" fill="white">D</text>
    <text x="274" y="65" text-anchor="middle" font-size="11" fill="currentColor">10</text>
    <text x="326" y="65" font-size="11" text-anchor="middle" fill="currentColor">12</text>
    <text x="8" y="86" font-size="12" font-weight="bold" fill="currentColor">抢占式</text>
    <rect x="14" y="95" width="26" height="29" rx="2" fill="#4D85D4"/>
    <text x="27" y="114" text-anchor="middle" font-size="12" fill="white">A</text>
    <text x="14" y="138" text-anchor="middle" font-size="11" fill="currentColor">0</text>
    <rect x="40" y="95" width="26" height="29" rx="2" fill="#29966D"/>
    <text x="53" y="114" text-anchor="middle" font-size="12" fill="white">B</text>
    <text x="40" y="138" text-anchor="middle" font-size="11" fill="currentColor">1</text>
    <rect x="66" y="95" width="52" height="29" rx="2" fill="#9270C2"/>
    <text x="92" y="114" text-anchor="middle" font-size="12" fill="white">C</text>
    <text x="66" y="138" text-anchor="middle" font-size="11" fill="currentColor">2</text>
    <rect x="118" y="95" width="52" height="29" rx="2" fill="#29966D"/>
    <text x="144" y="114" text-anchor="middle" font-size="12" fill="white">B</text>
    <text x="118" y="138" text-anchor="middle" font-size="11" fill="currentColor">4</text>
    <rect x="170" y="95" width="104" height="29" rx="2" fill="#4D85D4"/>
    <text x="222" y="114" text-anchor="middle" font-size="12" fill="white">A</text>
    <text x="170" y="138" text-anchor="middle" font-size="11" fill="currentColor">6</text>
    <rect x="274" y="95" width="52" height="29" rx="2" fill="#C18845"/>
    <text x="300" y="114" text-anchor="middle" font-size="12" fill="white">D</text>
    <text x="274" y="138" text-anchor="middle" font-size="11" fill="currentColor">10</text>
    <text x="326" y="138" font-size="11" text-anchor="middle" fill="currentColor">12</text>
  </svg>
  <figcaption>同一组进程在两种调度方式下的甘特图。</figcaption>
</figure>

### 计算周转时间与带权周转时间

| 进程 | 非抢占完成时间 | 抢占完成时间 | 非抢占周转时间 | 抢占周转时间 |
|---|---:|---:|---:|---:|
| A | 5 | 10 | 5 | 10 |
| B | 10 | 6 | 9 | 5 |
| C | 7 | 4 | 5 | 2 |
| D | 12 | 12 | 8 | 8 |

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>非抢占式</strong>
<small>
平均周转时间
</small>
<strong>
6.75
</strong>
<small>
平均带权周转时间
</small>
<strong>
2.625
</strong>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>抢占式</strong>
<small>
平均周转时间
</small>
<strong>
6.25
</strong>
<small>
平均带权周转时间
</small>
<strong>
2.167
</strong>
</div>
</div>
</figure>

抢占式的关键不是重新执行被抢占的进程，而是**从其剩余服务时间继续执行**。例如 A 最初执行了1个时间单位，恢复执行时只剩4个时间单位。

计算题的调度时刻也发生变化：非抢占式主要在进程完成或阻塞时重新调度；抢占式还需检查新进程到达、进程被唤醒等事件是否触发抢占。

## Windows 2000 的优先级机制

对应 PPT 第201～202页，了解即可。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 175" role="img" aria-label="依据PPT第202页简化重绘：按照优先级组织多个线程队列，优先选择最高的非空队列。">
    <rect x="70" y="9" width="78" height="76" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <rect x="70" y="85" width="78" height="69" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <rect x="70" y="154" width="78" height="12" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <path d="M70 14 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 24 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 34 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 44 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 54 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 64 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 74 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 84 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 94 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 104 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 114 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 124 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 134 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 144 H148" stroke="currentColor" stroke-opacity=".13"/>
    <path d="M70 154 H148" stroke="currentColor" stroke-opacity=".13"/>
    <text x="60" y="17" font-size="10" text-anchor="end" fill="currentColor">31</text>
    <text x="60" y="46" font-size="10" text-anchor="end" fill="currentColor">25</text>
    <text x="60" y="82" font-size="10" text-anchor="end" fill="currentColor">16</text>
    <text x="60" y="122" font-size="10" text-anchor="end" fill="currentColor">8</text>
    <text x="60" y="150" font-size="10" text-anchor="end" fill="currentColor">1</text>
    <text x="60" y="165" font-size="10" text-anchor="end" fill="currentColor">0</text>
    <path d="M148 42 H195" stroke="#8191A3"/>
    <circle cx="176" cy="42" r="9" fill="#888888" fill-opacity=".13" stroke="#8191A3"/>
    <path d="M148 67 H225" stroke="#8191A3"/>
    <circle cx="176" cy="67" r="9" fill="#888888" fill-opacity=".13" stroke="#8191A3"/>
    <circle cx="206" cy="67" r="9" fill="#888888" fill-opacity=".13" stroke="#8191A3"/>
    <path d="M148 116 H285" stroke="#8191A3"/>
    <circle cx="176" cy="116" r="9" fill="#888888" fill-opacity=".13" stroke="#8191A3"/>
    <circle cx="206" cy="116" r="9" fill="#888888" fill-opacity=".13" stroke="#8191A3"/>
    <circle cx="236" cy="116" r="9" fill="#888888" fill-opacity=".13" stroke="#8191A3"/>
    <circle cx="266" cy="116" r="9" fill="#888888" fill-opacity=".13" stroke="#8191A3"/>
    <path d="M148 145 H225" stroke="#8191A3"/>
    <circle cx="176" cy="145" r="9" fill="#888888" fill-opacity=".13" stroke="#8191A3"/>
    <circle cx="206" cy="145" r="9" fill="#888888" fill-opacity=".13" stroke="#8191A3"/>
    <text x="197" y="25" font-size="11" fill="#4D85D4">下一执行线程</text>
    <path d="M211 30 L186 38" stroke="#4D85D4" stroke-width="1.5"/>
  </svg>
  <figcaption>依据PPT第202页简化重绘：按照优先级组织多个线程队列，优先选择最高的非空队列。</figcaption>
</figure>

课件介绍的 Windows 2000 支持32级线程优先级：

| 优先数 | 类别 |
|---|---|
| 16～31 | 系统优先级 |
| 1～15 | 用户优先级 |
| 0 | 零页线程 |

该历史系统示例采用数值越大、优先级越高的规则，与前面的计算例题约定相反。

---

## 优先级倒置（Priority Inversion）

这是第三章原作业第23题，也是本校往年简答题。

### 产生原因

假设存在三个进程：

| 进程 | 优先级 | 特征 |
|---|---|---|
| H（High） | 高 | 需要访问临界资源 |
| M（Medium） | 中 | 不需要该临界资源 |
| L（Low） | 低 | 已经持有该临界资源的锁 |

满足优先级关系：

$$
H>M>L
$$

问题在于 H 虽然优先级最高，但如果它需要的锁被 L 持有，H 就必须阻塞等待。此时 M 可以抢占 L，使 L 迟迟无法释放锁，进而间接延长 H 的等待时间。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 153" role="img" aria-label="M 虽然优先级低于 H，却可以通过抢占 L 间接阻碍 H 执行。">
    <rect x="4" y="8" width="92" height="52" rx="5" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="50" y="29" font-weight="bold" font-size="14" text-anchor="middle" fill="currentColor">H</text>
    <text x="50" y="45" font-size="10" text-anchor="middle" fill="currentColor">高优先级</text>
    <rect x="124" y="8" width="92" height="52" rx="5" fill="#C18845" fill-opacity=".16" stroke="#C18845"/>
    <text x="170" y="29" font-weight="bold" font-size="14" text-anchor="middle" fill="currentColor">M</text>
    <text x="170" y="45" font-size="10" text-anchor="middle" fill="currentColor">中优先级</text>
    <rect x="244" y="8" width="92" height="52" rx="5" fill="#29966D" fill-opacity=".16" stroke="#29966D"/>
    <text x="290" y="29" font-weight="bold" font-size="14" text-anchor="middle" fill="currentColor">L</text>
    <text x="290" y="45" font-size="10" text-anchor="middle" fill="currentColor">低优先级</text>
    <path d="M216 33 H244 m-6 -4 l6 4 l-6 4" stroke="#C18845" stroke-width="1.8" fill="none"/>
    <text x="230" y="22" font-size="10" text-anchor="middle" fill="#C18845">抢占</text>
    <rect x="124" y="101" width="92" height="43" rx="5" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="170" y="118" font-size="11" text-anchor="middle" fill="currentColor">临界资源</text>
    <text x="170" y="134" font-size="10" text-anchor="middle" fill="currentColor">mutex</text>
    <path d="M50 60 V122 H124 m-6 -4 l6 4 l-6 4" stroke="#4D85D4" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/>
    <path d="M290 60 V122 H216 m6 -4 l-6 4 l6 4" stroke="#29966D" stroke-width="1.6" fill="none"/>
    <text x="86" y="111" font-size="10" text-anchor="middle" fill="#4D85D4">等待锁</text>
    <text x="254" y="111" font-size="10" text-anchor="middle" fill="#29966D">持有锁</text>
  </svg>
  <figcaption>M 虽然优先级低于 H，却可以通过抢占 L 间接阻碍 H 执行。</figcaption>
</figure>

这就是优先级倒置：高优先级进程反而受到低优先级进程及中间优先级进程的影响。

### 优先级倒置不等于死锁

L 仍有可能在 M 执行结束后继续运行并释放锁。因此，优先级倒置并不必然导致死锁，但可能使高优先级任务无法满足实时性要求。

## 优先级继承（Priority Inheritance）

解决思想：**当高优先级进程等待低优先级进程持有的锁时，临时提高持锁进程的优先级。**

具体过程为：H 请求锁并阻塞，L 临时继承 H 的优先级，M 无法再抢占 L。L 尽快完成临界区操作并释放锁，随后恢复原优先级，H 获得锁后继续运行。

<figure class="lesson-visual">
  <strong>不使用优先级继承：H 等待 6 个时间单位</strong>
  <svg viewBox="0 0 340 103" role="img" aria-label="不使用优先级继承：H 等待 6 个时间单位">
    <rect x="14" y="17" width="68" height="33" rx="2" fill="#29966D" opacity="1"/>
    <text x="48" y="38" text-anchor="middle" font-size="13" fill="currentColor">L</text>
    <rect x="82" y="17" width="102" height="33" rx="2" fill="#C18845" opacity="1"/>
    <text x="133" y="38" text-anchor="middle" font-size="13" fill="currentColor">M</text>
    <rect x="184" y="17" width="68" height="33" rx="2" fill="#29966D" opacity="1"/>
    <text x="218" y="38" text-anchor="middle" font-size="13" fill="currentColor">L</text>
    <rect x="252" y="17" width="68" height="33" rx="2" fill="#4D85D4" opacity="1"/>
    <text x="286" y="38" text-anchor="middle" font-size="13" fill="currentColor">H</text>
    <text x="14" y="65" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="48" y="65" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="82" y="65" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="116" y="65" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="150" y="65" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <text x="184" y="65" font-size="10" text-anchor="middle" fill="currentColor">5</text>
    <text x="218" y="65" font-size="10" text-anchor="middle" fill="currentColor">6</text>
    <text x="252" y="65" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <text x="286" y="65" font-size="10" text-anchor="middle" fill="currentColor">8</text>
    <text x="320" y="65" font-size="10" text-anchor="middle" fill="currentColor">9</text>
    <path d="M320 7 V74" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 3"/>
    <rect x="48" y="79" width="204" height="16" rx="3" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="150" y="90" font-size="10" text-anchor="middle" fill="currentColor">H 等待锁</text>
  </svg>
</figure>

<figure class="lesson-visual">
  <strong>使用优先级继承：H 等待 3 个时间单位</strong>
  <svg viewBox="0 0 340 103" role="img" aria-label="使用优先级继承：H 等待 3 个时间单位">
    <rect x="14" y="17" width="136" height="33" rx="2" fill="#29966D" opacity="1"/>
    <text x="82" y="38" text-anchor="middle" font-size="13" fill="currentColor">L</text>
    <rect x="150" y="17" width="68" height="33" rx="2" fill="#4D85D4" opacity="1"/>
    <text x="184" y="38" text-anchor="middle" font-size="13" fill="currentColor">H</text>
    <rect x="218" y="17" width="102" height="33" rx="2" fill="#C18845" opacity="1"/>
    <text x="269" y="38" text-anchor="middle" font-size="13" fill="currentColor">M</text>
    <text x="14" y="65" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="48" y="65" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="82" y="65" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="116" y="65" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="150" y="65" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <text x="184" y="65" font-size="10" text-anchor="middle" fill="currentColor">5</text>
    <text x="218" y="65" font-size="10" text-anchor="middle" fill="currentColor">6</text>
    <text x="252" y="65" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <text x="286" y="65" font-size="10" text-anchor="middle" fill="currentColor">8</text>
    <text x="320" y="65" font-size="10" text-anchor="middle" fill="currentColor">9</text>
    <path d="M320 7 V74" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 3"/>
    <rect x="48" y="79" width="102" height="16" rx="3" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="99" y="90" font-size="10" text-anchor="middle" fill="currentColor">H 等待锁</text>
  </svg>
</figure>

### 顺着 H、M、L 验证优先级继承

L 正持锁时，H 尝试取得同一把锁而阻塞。若 M 抢占 L，释放锁被迫延后。采用继承后，L 临时以 H 的优先级完成锁内工作，并在释放后恢复优先级；H 这时可以获得锁。

### 其他解决方法

原作业还给出了另外两种方法。

| 方法 | 基本思想 |
|---|---|
| 优先级继承 | 持锁进程临时继承等待者的高优先级 |
| 优先级上限协议 | 根据共享资源的优先级上限约束加锁和调度 |
| 禁止抢占 | 在适合的短临界区内禁止进程被抢占 |

考试优先回答优先级继承，另外两种作为补充。

---

## 原作业与本校往年题

第三章原作业第23题、2022—2023学年A卷简答题第2题（5分）
**1. 何谓优先级倒置现象？可采取什么方法来解决？**

??? note "展开讲解或参考解"

    当高优先级进程请求低优先级进程持有的资源时，高优先级进程被阻塞。若中优先级进程抢占低优先级进程，使其无法及时释放资源，就会导致高优先级进程长期等待，产生优先级倒置。

    可采用优先级继承法，临时将持有资源的低优先级进程提升至等待者的优先级，使其尽快释放资源，释放后恢复原优先级。也可采用优先级上限协议等方法。

    得分关键词：低优先级持锁、高优先级阻塞、中优先级抢占、临时提升、释放后恢复。

2022年B卷 · 综合题第43题
**2. 动态优先数的设计问题**

某进程调度程序选择优先数 `priority` 最小的进程运行，进程创建时由用户指定 `nice` 作为静态优先数。

系统引入两个变量：

- cpuTime：执行时定时加1，就绪时清零。
- waitTime：就绪时定时加1，执行时清零。

两个变量的初值均为0。

（1）如果 priority = nice，为什么可能发生饥饿？

（2）使用 nice、cpuTime 和 waitTime 设计动态优先数计算方法，避免产生饥饿，并说明 waitTime 的作用。

??? note "展开讲解或参考解"

    **（1）**采用静态优先数时，如果就绪队列中一直存在优先数较小的进程，则优先数较大的进程可能长期得不到处理机，从而产生饥饿。

    **（2）**可设计如下动态优先数计算公式：

    $$
    priority=nice+k_1cpuTime-k_2waitTime
    $$

    其中 $k_1>0,\ k_2>0$。

    cpuTime 增大时，优先数增大，优先级降低；waitTime 增大时，优先数减小，优先级提高，从而使长时间等待的进程逐步获得调度机会。

    依据往年题汇编第20页参考答案整理。这是题目设定的调度模型，不是 Linux 实际调度器的计算公式。防止饥饿还依赖于公平调度及合理的优先数范围等条件。

第二道真题的易错点是公式中的正负号。因为题目规定优先数越小优先级越高，所以等待时间必须对应减号。

## 动态优先数计算练习

例如 nice = 20、cpuTime = 7、waitTime = 3。取 k1 = k2 = 1 得到动态优先数 20 + 7 − 3 = 24，比初始值大 4，优先级因此降低。

取 k1=k2=1，仅用于演示公式。按照原题的状态转换规则，cpuTime 和 waitTime 不会同时持续累积。

---

## 考前速记

| 知识点 | 核心结论 |
|---|---|
| FPF | 选择优先权最高的候选进程 |
| 静态优先权 | 创建时确定，运行期间不变 |
| 动态优先权 | 运行期间可以调整 |
| 抢占式 | 高优先级进程可抢占低优先级进程 |
| 非抢占式 | 等待当前进程完成或主动释放CPU |
| 防止饥饿 | 随等待时间提高优先级 |
| 优先级倒置 | H等待L的锁，M抢占L |
| 优先级继承 | 临时提高L的优先级，释放锁后恢复 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

高优先权优先调度算法FPF适用于（ ）。

*来源：PPT第199页*

- A. 仅作业调度
- B. 仅进程调度
- C. 作业调度和进程调度
- D. 仅设备调度

??? note "展开答案"

    **参考答案：** C · 作业调度和进程调度

    课件第199页明确指出FPF既可以用于作业调度，也可以用于进程调度。

### 自测 2 { #self-2 }

进程创建时确定优先权，在整个运行过程中保持不变，这种优先权称为（ ）。

*来源：PPT第201页*

- A. 静态优先权
- B. 动态优先权
- C. 响应比
- D. 继承优先权

??? note "展开答案"

    **参考答案：** A · 静态优先权

    静态优先权在进程创建时确定，动态优先权则允许在运行期间改变。

### 自测 3 { #self-3 }

采用静态优先权调度时，若高优先级进程不断进入就绪队列，低优先级进程可能发生（ ）。

*来源：2022年B卷 · 综合题第43题变式*

- A. 死锁必然发生
- B. 地址越界
- C. 内部碎片
- D. 饥饿

??? note "展开答案"

    **参考答案：** D · 饥饿

    低优先级进程可能始终得不到调度机会，但其他进程仍可正常运行。

### 自测 4 { #self-4 }

三个进程A、B、C分别在0、1、2时刻到达，服务时间分别为5、3、2，优先数分别为3、2、1（数值越小优先级越高）。采用非抢占式优先权调度时，执行顺序为（ ）。

*来源：非抢占式调度计算变式*

- A. C→B→A
- B. A→C→B
- C. A→B→C
- D. B→A→C

??? note "展开答案"

    **参考答案：** B · A→C→B

    A先到达且不能被抢占，时刻5结束后，C的优先级最高，因此顺序是A、C、B。

### 自测 5 { #self-5 }

沿用第4题的数据，改用抢占式优先权调度，进程C的完成时间为（ ）。

*来源：抢占式调度计算变式*

- A. 2
- B. 5
- C. 4
- D. 7

??? note "展开答案"

    **参考答案：** C · 4

    A执行0～1，B执行1～2，C到达后抢占B并执行2～4，因此时刻4完成。

### 自测 6 { #self-6 }

沿用第4题的数据，采用抢占式优先权调度时，三个进程的平均周转时间为（ ）。

*来源：抢占式调度计算变式*

- A. 17/3
- B. 6
- C. 7
- D. 19/3

??? note "展开答案"

    **参考答案：** A · 17/3

    执行序列A(0～1)、B(1～2)、C(2～4)、B(4～6)、A(6～10)。三个进程周转时间为10、5、2，平均为17/3。

### 自测 7 { #self-7 }

某调度器规定优先数越小优先级越高。为了缓解饥饿，下列动态优先数计算公式中最合理的是（ ）。

*来源：2022年B卷 · 综合题第43题改编*

- A. nice+cpuTime+waitTime
- B. nice−cpuTime+waitTime
- C. nice+waitTime
- D. nice+cpuTime−waitTime

??? note "展开答案"

    **参考答案：** D · nice+cpuTime−waitTime

    等待时间增长应使优先数减小、优先级升高；运行时间增长则可使优先级降低。

### 自测 8 { #self-8 }

高优先级进程H等待低优先级进程L持有的锁，中优先级进程M不断抢占L，从而延长H的等待时间。这种现象称为（ ）。

*来源：第三章原作业第23题变式*

- A. 循环等待
- B. 优先级倒置
- C. 优先级继承
- D. 时间片轮转

??? note "展开答案"

    **参考答案：** B · 优先级倒置

    中优先级进程通过抢占持锁的低优先级进程，间接拖延高优先级进程，属于优先级倒置。

### 自测 9 { #self-9 }

采用优先级继承解决优先级倒置时，正确的方法是（ ）。

*来源：2022—2023学年A卷 · 简答题第2题改编*

- A. 降低H的优先级
- B. 永久提高M的优先级
- C. 临时提高持锁进程L的优先级，释放锁后恢复
- D. 强制撤销所有低优先级进程

??? note "展开答案"

    **参考答案：** C · 临时提高持锁进程L的优先级，释放锁后恢复

    通过临时提高持锁进程的优先级，使其尽快释放资源，而不是永久改变其基础优先级。

### 自测 10 { #self-10 }

【错题复测】关于非抢占式短作业优先SJF，下列说法正确的是（ ）。

*来源：上一节第4题变式*

- A. 有利于短作业，但长作业可能饥饿
- B. 有利于长作业而不利于短作业
- C. 完全不需要知道服务时间
- D. 在任意到达条件下都能保证平均周转时间全局最小

??? note "展开答案"

    **参考答案：** A · 有利于短作业，但长作业可能饥饿

    SJF选择当前服务时间最短的作业，能够照顾短作业，但可能使长作业长期等待。其最优性具有条件限制。


下一节：[**RR 时间片轮转与多级反馈队列**](schedule-rr-mfq.md)

*讲解整理自《开始操作系统复习》“第三章第三节：高优先权优先调度算法与优先级倒置”。课件页码沿用阅读版合订本。*
