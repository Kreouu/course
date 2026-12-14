---
title: 三级调度与性能指标
course: 操作系统
kind: knowledge
---

# 三级调度与性能指标

[返回本章速查](../scheduling.md) · [资料与覆盖](../sources.md)

## 处理机调度的基本流程

对应 PPT 第178页。

当多个作业或进程竞争有限的处理机资源时，操作系统必须按照一定的策略进行资源分配，这就是处理机调度。

根据调度对象和调度目的，可以分为三个层次。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 270" role="img" aria-label="依据课件第178、188页重绘，省略交互型作业入口及进程完成出口。">
    <defs>
      <marker id="schedule-basics-b32-schedArrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8492A4"/>
      </marker>
    </defs>
    <rect x="3" y="26" width="91" height="210" rx="6" fill="#888888" fill-opacity=".05" stroke="#888888" stroke-opacity=".5"/>
    <rect x="142" y="26" width="195" height="210" rx="6" fill="#4D85D4" fill-opacity=".04" stroke="#4D85D4" stroke-opacity=".5"/>
    <text x="48" y="17" font-size="12" text-anchor="middle" fill="currentColor">外存</text>
    <text x="239" y="17" font-size="12" text-anchor="middle" fill="currentColor">内存及 CPU</text>
    <rect x="10" y="48" width="77" height="43" rx="4" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="48.5" y="65" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">后备队列</text>
    <text x="48.5" y="80" font-size="10" text-anchor="middle" fill="currentColor">作业</text>
    <rect x="149" y="48" width="101" height="43" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="199.5" y="65" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">就绪队列</text>
    <text x="199.5" y="80" font-size="10" text-anchor="middle" fill="currentColor">就绪进程</text>
    <rect x="274" y="48" width="55" height="43" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="301.5" y="65" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">CPU</text>
    <text x="301.5" y="80" font-size="10" text-anchor="middle" fill="currentColor">执行</text>
    <rect x="149" y="173" width="101" height="43" rx="4" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="199.5" y="190" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">阻塞队列</text>
    <text x="199.5" y="205" font-size="10" text-anchor="middle" fill="currentColor">阻塞进程</text>
    <rect x="10" y="113" width="77" height="43" rx="4" fill="#9270C2" fill-opacity=".15" stroke="#9270C2"/>
    <text x="48.5" y="130" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">就绪挂起</text>
    <text x="48.5" y="145" font-size="10" text-anchor="middle" fill="currentColor">进程</text>
    <rect x="10" y="173" width="77" height="43" rx="4" fill="#9270C2" fill-opacity=".15" stroke="#9270C2"/>
    <text x="48.5" y="190" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">阻塞挂起</text>
    <text x="48.5" y="205" font-size="10" text-anchor="middle" fill="currentColor">进程</text>
    <g stroke="#8492A4" stroke-width="1.5" fill="none" marker-end="url(#schedule-basics-b32-schedArrow)">
      <path d="M87 70 H149"/>
      <path d="M250 70 H274"/>
      <path d="M301 48 V37 H200 V48"/>
      <path d="M301 91 V194 H250"/>
      <path d="M199 173 V91"/>
      <path d="M87 126 H127 V82 H149"/>
      <path d="M149 88 H135 V146 H87"/>
      <path d="M87 184 H149"/>
      <path d="M149 205 H87"/>
      <path d="M48 173 V156"/>
    </g>
    <text x="118" y="61" font-size="10" text-anchor="middle" fill="#4D85D4">高级</text>
    <text x="263" y="61" font-size="9" text-anchor="middle" fill="#29966D">低级</text>
    <text x="116" y="118" font-size="10" text-anchor="middle" fill="#9270C2">中级</text>
    <text x="118" y="169" font-size="10" text-anchor="middle" fill="#9270C2">中级</text>
    <text x="212" y="155" font-size="10" fill="currentColor">事件发生</text>
    <text x="306" y="130" font-size="10" fill="currentColor">等待</text>
    <text x="245" y="34" font-size="10" text-anchor="middle" fill="currentColor">时间片完</text>
    <text x="170" y="258" font-size="10" text-anchor="middle" fill="currentColor">三级调度队列模型（简化）</text>
  </svg>
  <figcaption>依据课件第178、188页重绘，省略交互型作业入口及进程完成出口。</figcaption>
</figure>

三个层次实际上分别回答三个问题：

- 高级调度：哪些作业可以进入内存？
- 中级调度：哪些已经存在的进程应该被调入或调出内存？
- 低级调度：内存中哪个就绪进程可以使用 CPU？

## 高级、中级、低级三级调度

### 高级调度（Long-Term Scheduling）

又称作业调度、长程调度、接纳调度。

从外存后备队列中选择符合条件的作业，调入内存，为其分配必要资源、创建进程并加入就绪队列。

它决定系统接纳多少作业，从而影响多道程序度。课件中的典型调度周期为几分钟或几十分钟，调度频率低，可以使用较复杂的算法。

### 低级调度（Low-Level Scheduling）

又称进程调度、短程调度。

从就绪队列中选择一个进程，再由分派程序将 CPU 分配给它，使其由就绪态转为执行态。

课件中的典型调度周期为几毫秒或几十毫秒，调度频率高，因此算法应尽量高效。

这是三种调度中最基本的一种。后面学习的时间片轮转算法就是典型的低级调度算法。

### 中级调度（Intermediate-Level Scheduling）

又称中程调度、交换调度。

主要目的是提高内存利用率和系统吞吐量。将暂时不能运行或暂不适合留在内存中的进程调至外存，待条件满足后再调回内存。

课件将它与存储管理中的对换（Swapping）功能联系起来。

注意，中级调度处理的是**已经创建的进程**，而高级调度处理的是尚未被接纳的作业。

### 三级调度对比表（必记）

| 比较项 | 高级调度 | 中级调度 | 低级调度 |
|---|---|---|---|
| 又称 | 作业调度 | 交换调度 | 进程调度 |
| 调度对象 | 作业 | 就绪、阻塞进程 | 就绪进程 |
| 主要功能 | 接纳作业 | 进程换入换出 | 分配CPU |
| 涉及位置 | 外存→内存 | 内存↔外存 | 就绪队列→CPU |
| 调度频率 | 最低 | 居中 | 最高 |

课件给出的调度周期只是典型数量级，不是所有现代操作系统必须遵循的固定时间。

## 抢占式与非抢占式调度

对应 PPT 第183页，也是第三章原作业第8题的知识点。

假设进程 A 正在运行，此时优先级更高的进程 B 到达。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 180" role="img" aria-label="假设 A 需要6个时间单位，B需要2个时间单位，B在t=2到达，且优先级高于A。">
    <text x="10" y="15" font-size="12" font-weight="bold" fill="currentColor">非抢占式调度</text>
    <rect x="25" y="27" width="216" height="30" rx="2" fill="#4D85D4"/>
    <text x="133" y="46" font-size="12" text-anchor="middle" fill="white">A</text>
    <rect x="241" y="27" width="72" height="30" rx="2" fill="#29966D"/>
    <text x="277" y="46" font-size="12" text-anchor="middle" fill="white">B</text>
    <text x="25" y="70" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="97" y="70" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="169" y="70" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <text x="241" y="70" font-size="10" text-anchor="middle" fill="currentColor">6</text>
    <text x="313" y="70" font-size="10" text-anchor="middle" fill="currentColor">8</text>
    <path d="M97 20 V60" stroke="#C18845" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="10" y="98" font-size="12" font-weight="bold" fill="currentColor">抢占式调度</text>
    <rect x="25" y="110" width="72" height="30" rx="2" fill="#4D85D4"/>
    <text x="61" y="129" font-size="12" text-anchor="middle" fill="white">A</text>
    <rect x="97" y="110" width="72" height="30" rx="2" fill="#29966D"/>
    <text x="133" y="129" font-size="12" text-anchor="middle" fill="white">B</text>
    <rect x="169" y="110" width="144" height="30" rx="2" fill="#4D85D4"/>
    <text x="241" y="129" font-size="12" text-anchor="middle" fill="white">A</text>
    <text x="25" y="153" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="97" y="153" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="169" y="153" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <text x="241" y="153" font-size="10" text-anchor="middle" fill="currentColor">6</text>
    <text x="313" y="153" font-size="10" text-anchor="middle" fill="currentColor">8</text>
    <path d="M97 103 V143" stroke="#C18845" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="97" y="177" font-size="10" text-anchor="middle" fill="#C18845">B到达</text>
  </svg>
  <figcaption>假设 A 需要6个时间单位，B需要2个时间单位，B在t=2到达，且优先级高于A。</figcaption>
</figure>

| 比较项 | 非抢占式 | 抢占式 |
|---|---|---|
| 别称 | 非剥夺式 | 剥夺式 |
| 正在执行的进程 | 执行至完成或阻塞 | 可以被强制暂停 |
| 系统开销 | 较小 | 相对较大 |
| 实时性 | 较差 | 较好 |
| 实现难度 | 简单 | 相对复杂 |

<figure class="lesson-visual">
  <svg viewBox="0 0 340 148" role="img" aria-label="高优先级任务到达后，立即抢占与等到时钟中断再抢占的时间对照。">
    <text x="8" y="13" font-size="11" font-weight="bold" fill="currentColor">基于时钟中断的抢占</text>
    <rect x="15" y="23" width="180" height="28" rx="2" fill="#8191A3"/>
    <rect x="195" y="23" width="130" height="28" rx="2" fill="#4D85D4"/>
    <text x="90" y="41" font-size="10" text-anchor="middle" fill="white">低优先级</text>
    <text x="260" y="41" font-size="10" text-anchor="middle" fill="white">高优先级</text>
    <path d="M105 19 V55" stroke="#C18845" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="105" y="65" font-size="10" text-anchor="middle" fill="currentColor">高优先级任务到达</text>
    <text x="225" y="65" font-size="10" text-anchor="middle" fill="currentColor">时钟中断后切换</text>
    <text x="8" y="86" font-size="11" font-weight="bold" fill="currentColor">立即抢占（允许抢占时）</text>
    <rect x="15" y="96" width="90" height="28" rx="2" fill="#8191A3"/>
    <rect x="105" y="96" width="220" height="28" rx="2" fill="#4D85D4"/>
    <text x="57" y="114" font-size="10" text-anchor="middle" fill="white">低优先级</text>
    <text x="215" y="114" font-size="10" text-anchor="middle" fill="white">高优先级</text>
    <path d="M105 92 V128" stroke="#C18845" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="105" y="138" font-size="10" text-anchor="middle" fill="currentColor">高优先级任务到达</text>
  </svg>
  <figcaption>高优先级任务到达后，立即抢占与等到时钟中断再抢占的时间对照。</figcaption>
</figure>

课件把非抢占式描述为可能霸占 CPU，把抢占式描述为不会霸占 CPU。其含义是抢占机制可以强制收回处理机，但并不意味着抢占式算法一定能够消除饥饿。

### 抢占调度的三个原则（必记）

| 原则 | 触发抢占的条件 |
|---|---|
| 优先权原则 | 更高优先级的进程进入就绪队列 |
| 短作业（进程）优先原则 | 抢占式实现中，新进程所需时间短于当前进程的剩余时间 |
| 时间片原则 | 当前进程的时间片用完 |

被抢占的进程通常由执行态转为**就绪态**，而不是阻塞态，因为它并不缺少其他资源，只是暂时失去了 CPU。

## 三种调度队列模型

对应 PPT 第186～188页。

课件通过逐步增加队列，展示三种不同的调度系统。

<figure class="lesson-visual">
  <strong>模型一：仅有低级调度</strong>
  <svg viewBox="0 0 340 95" role="img" aria-label="模型一：仅有低级调度">
    <rect x="120" y="15" width="100" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="170" y="32" font-size="11" text-anchor="middle" fill="currentColor">就绪队列</text>
    <rect x="256" y="15" width="65" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="288.5" y="32" font-size="11" text-anchor="middle" fill="currentColor">CPU</text>
    <rect x="120" y="65" width="100" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="170" y="82" font-size="11" text-anchor="middle" fill="currentColor">阻塞队列</text>
    <path d="M220 28 H256 m-5 -4 l5 4 l-5 4 M288 42 V78 H220 m5 -4 l-5 4 l5 4 M170 65 V42 m-4 5 l4 -5 l4 5 M288 15 V5 H170 V15" stroke="#8191A3" stroke-width="1.4" fill="none"/>
  </svg>
  <figcaption>只有就绪、执行及阻塞相关的队列转换。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>模型二：高级＋低级调度</strong>
  <svg viewBox="0 0 340 95" role="img" aria-label="模型二：高级＋低级调度">
    <rect x="5" y="15" width="84" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="47" y="32" font-size="11" text-anchor="middle" fill="currentColor">后备队列</text>
    <rect x="120" y="15" width="100" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="170" y="32" font-size="11" text-anchor="middle" fill="currentColor">就绪队列</text>
    <rect x="256" y="15" width="65" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="288.5" y="32" font-size="11" text-anchor="middle" fill="currentColor">CPU</text>
    <rect x="120" y="65" width="100" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="170" y="82" font-size="11" text-anchor="middle" fill="currentColor">阻塞队列</text>
    <path d="M220 28 H256 m-5 -4 l5 4 l-5 4 M288 42 V78 H220 m5 -4 l-5 4 l5 4 M170 65 V42 m-4 5 l4 -5 l4 5 M288 15 V5 H170 V15" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <path d="M89 28 H120 m-5 -4 l5 4 l-5 4" stroke="#8191A3" stroke-width="1.4" fill="none"/>
  </svg>
  <figcaption>增加后备队列，由作业调度决定哪些作业进入内存。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>模型三：高级＋中级＋低级调度</strong>
  <svg viewBox="0 0 340 145" role="img" aria-label="模型三：高级＋中级＋低级调度">
    <rect x="5" y="15" width="84" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="47" y="32" font-size="11" text-anchor="middle" fill="currentColor">后备队列</text>
    <rect x="120" y="15" width="100" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="170" y="32" font-size="11" text-anchor="middle" fill="currentColor">就绪队列</text>
    <rect x="256" y="15" width="65" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="288.5" y="32" font-size="11" text-anchor="middle" fill="currentColor">CPU</text>
    <rect x="120" y="65" width="100" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="170" y="82" font-size="11" text-anchor="middle" fill="currentColor">阻塞队列</text>
    <rect x="5" y="65" width="84" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="47" y="82" font-size="11" text-anchor="middle" fill="currentColor">就绪挂起</text>
    <rect x="5" y="113" width="84" height="27" rx="4" fill="#4D85D4" fill-opacity=".11" stroke="#8191A3"/>
    <text x="47" y="130" font-size="11" text-anchor="middle" fill="currentColor">阻塞挂起</text>
    <path d="M220 28 H256 m-5 -4 l5 4 l-5 4 M288 42 V78 H220 m5 -4 l-5 4 l5 4 M170 65 V42 m-4 5 l4 -5 l4 5 M288 15 V5 H170 V15" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <path d="M89 28 H120 m-5 -4 l5 4 l-5 4" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <path d="M89 75 H101 V35 H120 M120 39 H108 V85 H89 M89 126 H170 V92 M165 92 V134 H89 M47 113 V92" stroke="#9270C2" stroke-width="1.5" stroke-dasharray="3 2" fill="none"/>
  </svg>
  <figcaption>进一步增加就绪挂起与阻塞挂起队列，支持进程换入换出。</figcaption>
</figure>

结合第二章的进程状态知识，需要区分两个维度：

| 状态 | 是否具备执行条件 | 所在位置（课件模型） |
|---|---|---|
| 就绪 | 具备，只缺CPU | 内存 |
| 阻塞 | 不具备，等待事件 | 内存 |
| 就绪挂起 | 具备，但需先激活 | 外存 |
| 阻塞挂起 | 不具备，且被挂起 | 外存 |

如果阻塞挂起的进程等待的事件已经发生，它可以变为就绪挂起，但仍需调入内存才能参与低级调度。

---

## 衡量调度算法的性能指标（计算题基础）

对应 PPT 第189～190页。

### 面向用户的准则

主要包括周转时间短、响应时间快、截止时间得到保证。

其中周转时间是第三章计算题中最常用的指标。

设作业到达时间为 $A_i$，完成时间为 $C_i$，要求服务时间为 $S_i$。

**周转时间：**

$$
T_i=C_i-A_i
$$

**带权周转时间：**

$$
W_i=\frac{T_i}{S_i}
$$

**平均周转时间与平均带权周转时间：**

$$
\overline T=\frac{1}{n}\sum_{i=1}^{n}T_i
$$

$$
\overline W=\frac{1}{n}\sum_{i=1}^{n}\frac{T_i}{S_i}
$$

周转时间包括后备队列等待、就绪队列等待、CPU执行以及I/O等事件等待时间。

### 周转时间计算例题

假设有一个作业：

<figure class="lesson-visual">
  <svg viewBox="0 0 340 100" role="img" aria-label="周转时间为10，累计CPU执行时间为4，首次获得CPU的时刻为3。">
    <rect x="20" y="27" width="30" height="32" rx="2" fill="#888888" fill-opacity=".85"/>
    <text x="35" y="47" font-size="10" fill="white" text-anchor="middle">后备</text>
    <rect x="50" y="27" width="60" height="32" rx="2" fill="#C18845" fill-opacity=".85"/>
    <text x="80" y="47" font-size="10" fill="white" text-anchor="middle">就绪</text>
    <rect x="110" y="27" width="60" height="32" rx="2" fill="#4D85D4" fill-opacity=".85"/>
    <text x="140" y="47" font-size="10" fill="white" text-anchor="middle">执行</text>
    <rect x="170" y="27" width="90" height="32" rx="2" fill="#9270C2" fill-opacity=".85"/>
    <text x="215" y="47" font-size="10" fill="white" text-anchor="middle">I/O</text>
    <rect x="260" y="27" width="60" height="32" rx="2" fill="#4D85D4" fill-opacity=".85"/>
    <text x="290" y="47" font-size="10" fill="white" text-anchor="middle">执行</text>
    <text x="20" y="75" font-size="11" text-anchor="middle" fill="currentColor">0</text>
    <text x="50" y="75" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <text x="110" y="75" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <text x="170" y="75" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <text x="260" y="75" font-size="11" text-anchor="middle" fill="currentColor">8</text>
    <text x="320" y="75" font-size="11" text-anchor="middle" fill="currentColor">10</text>
    <text x="20" y="16" font-size="10" fill="currentColor">提交</text>
    <text x="320" y="16" font-size="10" text-anchor="end" fill="currentColor">完成</text>
  </svg>
  <figcaption>周转时间为10，累计CPU执行时间为4，首次获得CPU的时刻为3。</figcaption>
</figure>

周转时间为 $10-0=10$。若题目将累计CPU执行时间4作为要求服务时间，则带权周转时间为 $10/4=2.5$。

通常在后续纯CPU调度计算题中，没有额外的I/O等待，因此还可以直接使用：

$$
等待时间=周转时间-CPU服务时间
$$

如果存在I/O等待，则不能将两者之差直接认定为就绪队列等待时间。

### 手算周转和带权周转

进程时刻 2 到达，时刻 5 首次运行，CPU 服务时间 4，时刻 9 完成。响应时间为 3，周转为 7，带权周转为 7/4=1.75。在没有 I/O 等待及切换开销的这个例子里，就绪队列等待也是 3。

### 其他性能指标

| 指标 | 含义 |
|---|---|
| 响应时间 | 用户提交请求到系统首次响应的时间 |
| 截止时间 | 作业或进程必须开始或完成的最晚时间 |
| 系统吞吐量 | 单位时间内完成的作业或进程数量 |
| CPU利用率 | CPU忙碌时间占总时间的比例 |
| 资源利用均衡 | 避免部分资源过载而其他资源长期空闲 |

响应时间不等于周转时间。一个进程可能很快给出首次响应，但需要很长时间才能彻底完成任务。

课件将前三项归为面向用户的准则，后三项归为面向系统的准则。

## 原作业与本校往年题

本节有一道原课后作业，以及三道与三级调度直接相关的往年主观题。

第三章原作业第8题
**在抢占调度方式中，抢占的原则是什么？**

??? note "展开讲解或参考解"

    （1）优先权原则：高优先级进程可以抢占低优先级进程的处理机。（2）短作业（进程）优先原则：在抢占式实现中，剩余执行时间较短的进程优先获得处理机。（3）时间片原则：当前进程时间片用完后，系统收回处理机。

2022年宣城校区A卷 · 简答题第37题
**试比较进程调度与作业调度的不同点。**

??? note "展开讲解或参考解"

    作业调度属于高级调度，从后备作业队列中选择作业调入内存，为其创建进程并分配资源，调度频率低。进程调度属于低级调度，从就绪队列中选择进程，为其分配处理机，调度频率高。

2022年宣城校区A卷 · 简答题第41题
**处理机调度分为哪三级？各自的主要任务是什么？**

??? note "展开讲解或参考解"

    （1）高级调度：从后备作业队列中选择作业调入内存，分配资源并创建进程。（2）中级调度：将暂时不能运行的进程调出内存，适时将挂起进程重新调入内存，以提高内存利用率和系统吞吐量。（3）低级调度：从就绪队列中选择进程，为其分配处理机。

2022年宣城校区A卷 · 名词解释第32、33题
**解释响应时间和进程调度。**

??? note "展开讲解或参考解"

    响应时间：从用户提交请求开始，到系统首次给出响应为止的时间。进程调度：又称低级调度，从就绪队列中选择进程，将处理机分配给该进程，使其投入运行。

## 本节考前速记

| 知识点 | 核心结论 |
|---|---|
| 高级调度 | 作业→内存，频率最低 |
| 中级调度 | 进程换入换出，提高内存利用率 |
| 低级调度 | 就绪进程→CPU，频率最高 |
| 抢占原则 | 优先权、短作业优先、时间片 |
| 被抢占进程 | 执行态→就绪态 |
| 周转时间 | 完成时间－到达时间 |
| 带权周转时间 | 周转时间÷服务时间 |
| 平均带权周转时间 | 分别计算带权周转时间再取平均 |
| 响应时间 | 提交请求至首次响应 |
| 吞吐量 | 单位时间内完成的作业数 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

从外存的后备作业队列中选择作业，调入内存并为其创建进程，属于（ ）。

*来源：PPT第179～180页*

- A. 低级调度
- B. 中级调度
- C. 高级调度
- D. 设备调度

??? note "展开答案"

    **参考答案：** C · 高级调度

    高级调度又称作业调度，负责接纳作业、分配资源及创建进程。

### 自测 2 { #self-2 }

三级处理机调度按照调度频率从高到低排列，正确的是（ ）。

*来源：PPT第180～185页*

- A. 低级、中级、高级
- B. 高级、中级、低级
- C. 中级、高级、低级
- D. 低级、高级、中级

??? note "展开答案"

    **参考答案：** A · 低级、中级、高级

    低级调度频率最高，中级调度次之，高级调度频率最低。

### 自测 3 { #self-3 }

中级调度的主要目的是（ ）。

*来源：PPT第185页*

- A. 提高CPU主频
- B. 决定新作业的提交时间
- C. 直接选择获得CPU的进程
- D. 提高内存利用率和系统吞吐量

??? note "展开答案"

    **参考答案：** D · 提高内存利用率和系统吞吐量

    中级调度通过进程换入换出调整内存中的进程数量，提高内存利用率和吞吐量。

### 自测 4 { #self-4 }

将已经创建的进程从外存交换区调回内存，属于哪一级调度？

*来源：PPT第184～185页*

- A. 高级调度
- B. 中级调度
- C. 低级调度
- D. 作业调度

??? note "展开答案"

    **参考答案：** B · 中级调度

    中级调度针对已经存在的进程。高级调度针对尚未被接纳的作业。

### 自测 5 { #self-5 }

非抢占式调度中，当前运行的进程A尚未完成或阻塞，此时一个优先级更高的进程B进入就绪队列，通常应当（ ）。

*来源：PPT第183页*

- A. 立即终止A
- B. 将A转入阻塞态
- C. 继续执行A
- D. 立即让B抢占CPU

??? note "展开答案"

    **参考答案：** C · 继续执行A

    非抢占式调度不会仅因更高优先级进程到达而强制收回当前进程的CPU。

### 自测 6 { #self-6 }

下列哪一项不属于课件介绍的三个抢占调度原则？

*来源：第三章原作业第8题变式*

- A. 优先权原则
- B. 短作业优先原则
- C. 时间片原则
- D. 先来先服务原则

??? note "展开答案"

    **参考答案：** D · 先来先服务原则

    三个抢占原则为优先权、短作业（进程）优先、时间片原则。

### 自测 7 { #self-7 }

在按时间片轮转的系统中，时间片未用完不会发生进程调度。

*来源：2021—2022学年B卷 · 判断题第2题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    即使时间片尚未用完，进程也可能因主动等待I/O、执行结束等原因释放CPU并触发调度。

### 自测 8 { #self-8 }

某作业在时刻2到达，要求服务时间为4，在时刻10完成。其周转时间和带权周转时间分别为（ ）。

*来源：PPT第189页 · 计算变式*

- A. 8，2
- B. 10，2.5
- C. 4，1
- D. 8，0.5

??? note "展开答案"

    **参考答案：** A · 8，2

    周转时间=10−2=8，带权周转时间=8/4=2。

### 自测 9 { #self-9 }

两个作业的周转时间分别为6和12，服务时间分别为2和8，则平均带权周转时间为（ ）。

*来源：PPT第189页 · 计算变式*

- A. 1.8
- B. 4.5
- C. 9
- D. 2.25

??? note "展开答案"

    **参考答案：** D · 2.25

    分别计算带权周转时间6/2=3、12/8=1.5，再求平均值(3+1.5)/2=2.25。不能直接用平均周转时间除以平均服务时间。

### 自测 10 { #self-10 }

下列哪一项属于面向系统的调度性能准则？

*来源：PPT第190页*

- A. 响应时间快
- B. 系统吞吐量高
- C. 周转时间短
- D. 截止时间得到保证

??? note "展开答案"

    **参考答案：** B · 系统吞吐量高

    系统吞吐量、CPU利用率和资源利用均衡属于面向系统的准则。

### 自测 11 { #self-11 }

【错题复测】按照本课程的经典系统调用模型，下列哪一项主要由处理器硬件机制直接完成？

*来源：第二章综合测试第1题变式*

- A. 执行系统调用服务例程
- B. 执行系统调用的具体业务逻辑
- C. 由用户态切换为内核态
- D. 选择下一个就绪进程

??? note "展开答案"

    **参考答案：** C · 由用户态切换为内核态

    特权级转换由硬件机制完成，系统调用服务例程和调度程序属于操作系统软件。

### 自测 12 { #self-12 }

【错题复测】某记录型互斥信号量初值为1。当前S.value=0，在正确配对使用P、V的前提下，持有资源访问权的进程数和因该信号量阻塞的进程数分别为（ ）。

*来源：第二章综合测试第7题变式*

- A. 1，0
- B. 0，1
- C. 0，0
- D. 1，1

??? note "展开答案"

    **参考答案：** A · 1，0

    S=0意味着一个访问许可已经被分配，但没有等待者。阻塞进程数=max(-S,0)=0。


下一节：[**FCFS、SJF/SPF 和 HRRN 调度**](schedule-fcfs-sjf-hrrn.md)

*讲解整理自《开始操作系统复习》“第三章第一节：处理机调度的基本概念与三级调度”。课件页码沿用阅读版合订本。*
