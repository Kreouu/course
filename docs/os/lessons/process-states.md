---
title: 进程概念、组成与状态转换
course: 操作系统
kind: knowledge
---

# 进程概念、组成与状态转换

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 为什么要引入进程的概念？

对应课件第 69～70 页。

在多道程序环境下，程序的并发执行代替了顺序执行。仅仅使用静态的程序文件，已经无法描述程序运行时的状态、资源占用情况和执行进度。

例如，在磁盘中只有一个 `A.exe` 文件，但可以同时启动它的多个运行实例。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 238" role="img" aria-label="根据课件第69、72页重绘。同一个程序可以对应多个进程。">
    <text x="57" y="17" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">磁盘</text>
    <text x="250" y="17" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">内存中的进程</text>
    <rect x="7" y="27" width="101" height="195" rx="5" fill="#888888" fill-opacity=".08" stroke="#888888" stroke-opacity=".5"/>
    <rect x="165" y="27" width="168" height="195" rx="5" fill="#888888" fill-opacity=".05" stroke="#888888" stroke-opacity=".5"/>
    <rect x="17" y="53" width="81" height="36" rx="4" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="57" y="75" font-size="12" text-anchor="middle" fill="currentColor">A.exe</text>
    <rect x="17" y="167" width="81" height="36" rx="4" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="57" y="189" font-size="12" text-anchor="middle" fill="currentColor">B.exe</text>
    <path d="M98 71 L176 51" stroke="#4D85D4" stroke-width="1.4" opacity=".65"/>
    <rect x="176" y="33" width="146" height="36" rx="4" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="249" y="47" font-size="11" text-anchor="middle" fill="currentColor">进程 1（A）</text>
    <text x="249" y="61" font-size="9" text-anchor="middle" fill="currentColor">PID: 1001</text>
    <path d="M98 71 L176 95" stroke="#4D85D4" stroke-width="1.4" opacity=".65"/>
    <rect x="176" y="77" width="146" height="36" rx="4" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="249" y="91" font-size="11" text-anchor="middle" fill="currentColor">进程 2（A）</text>
    <text x="249" y="105" font-size="9" text-anchor="middle" fill="currentColor">PID: 1002</text>
    <path d="M98 71 L176 139" stroke="#4D85D4" stroke-width="1.4" opacity=".65"/>
    <rect x="176" y="121" width="146" height="36" rx="4" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="249" y="135" font-size="11" text-anchor="middle" fill="currentColor">进程 3（A）</text>
    <text x="249" y="149" font-size="9" text-anchor="middle" fill="currentColor">PID: 1003</text>
    <path d="M98 185 L176 183" stroke="#29966D" stroke-width="1.4" opacity=".65"/>
    <rect x="176" y="165" width="146" height="36" rx="4" fill="#29966D" fill-opacity=".16" stroke="#29966D"/>
    <text x="249" y="179" font-size="11" text-anchor="middle" fill="currentColor">进程 4（B）</text>
    <text x="249" y="193" font-size="9" text-anchor="middle" fill="currentColor">PID: 1004</text>
    <rect x="176" y="211" width="146" height="11" fill="#888888" fill-opacity=".25"/>
  </svg>
  <figcaption>根据课件第69、72页重绘。同一个程序可以对应多个进程。</figcaption>
</figure>

虽然进程 1、2、3 来自同一个程序，但它们可能具有不同的运行进度、变量值、CPU 寄存器状态和资源占用情况。

因此，操作系统必须分别管理这些动态运行实体。

课件第 70 页列举了历史上对进程的多种描述，例如程序在处理机上的一次执行过程、程序在某个数据集合上的一次运行活动等。

这些定义的共同核心是：**进程是程序的一次执行活动，而不是程序本身。**

## 进程的五大特征

对应课件第 71 页。

注意区分操作系统的四大基本特征、程序并发执行的三个特征以及进程的五大特征。

| 进程特征 | 含义 |
|---|---|
| 动态性 | 具有创建、运行、暂停和消亡的生命周期 |
| 并发性 | 多个进程可以在同一时间段内执行 |
| 独立性 | 在传统进程模型中，是独立运行、资源分配与调度的基本单位 |
| 异步性 | 以各自独立、不可预知的速度向前推进 |
| 结构特征 | 具有程序段、数据段和进程控制块 |

其中，动态性是进程区别于静态程序的最基本特征。

### 三组特征对照

| 考查对象 | 特征 |
|---|---|
| 操作系统 | 并发性、共享性、虚拟性、异步性 |
| 程序顺序执行 | 顺序性、封闭性、可再现性 |
| 程序并发执行 | 间断性、失去封闭性、不可再现性 |
| 进程 | 动态性、并发性、独立性、异步性、结构特征 |

选择题经常通过混用上述特征设置干扰项，需要分别记忆。

## 进程实体的组成

对应课件第 72 页。

一个进程实体（Process Entity，又称进程映像）由三个部分组成。

$$
\boxed{\text{进程实体}=\text{程序段}+\text{数据段}+\text{PCB}}
$$

<figure class="lesson-visual">
  <svg viewBox="0 0 340 248" role="img" aria-label="进程实体的逻辑组成及典型存储位置，依据课堂讲解整理。">
    <text x="90" y="15" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">进程实体</text>
    <text x="256" y="15" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">存储位置</text>
    <rect x="8" y="28" width="163" height="60" rx="5" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="89" y="52" font-size="13" font-weight="bold" text-anchor="middle" fill="currentColor">程序段</text>
    <text x="89" y="71" font-size="10" text-anchor="middle" fill="currentColor">存放程序指令</text>
    <rect x="8" y="100" width="163" height="60" rx="5" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="89" y="124" font-size="13" font-weight="bold" text-anchor="middle" fill="currentColor">数据段</text>
    <text x="89" y="143" font-size="10" text-anchor="middle" fill="currentColor">存放运行所需数据</text>
    <rect x="8" y="172" width="163" height="60" rx="5" fill="#9270C2" fill-opacity=".15" stroke="#9270C2"/>
    <text x="89" y="196" font-size="13" font-weight="bold" text-anchor="middle" fill="currentColor">PCB</text>
    <text x="89" y="215" font-size="10" text-anchor="middle" fill="currentColor">存放进程管理信息</text>
    <rect x="201" y="28" width="133" height="132" rx="5" fill="#4D85D4" fill-opacity=".07" stroke="#4D85D4" stroke-opacity=".6"/>
    <text x="267" y="84" font-size="12" text-anchor="middle" fill="currentColor">用户空间</text>
    <text x="267" y="102" font-size="10" text-anchor="middle" fill="currentColor">进程自身的内存</text>
    <rect x="201" y="172" width="133" height="60" rx="5" fill="#9270C2" fill-opacity=".15" stroke="#9270C2"/>
    <text x="267" y="195" font-size="12" text-anchor="middle" fill="currentColor">内核空间</text>
    <text x="267" y="213" font-size="10" text-anchor="middle" fill="currentColor">操作系统管理</text>
    <path d="M171 58 H201 m-5 -4 l5 4 l-5 4" stroke="currentColor" stroke-width="1.3" opacity=".55" fill="none"/>
    <path d="M171 130 H201 m-5 -4 l5 4 l-5 4" stroke="currentColor" stroke-width="1.3" opacity=".55" fill="none"/>
    <path d="M171 202 H201 m-5 -4 l5 4 l-5 4" stroke="currentColor" stroke-width="1.3" opacity=".55" fill="none"/>
  </svg>
  <figcaption>进程实体的逻辑组成及典型存储位置，依据课堂讲解整理。</figcaption>
</figure>

| 组成部分 | 作用 |
|---|---|
| 程序段 | 存放程序执行所需的指令代码 |
| 数据段 | 存放程序运行所需及产生的数据 |
| 进程控制块（PCB） | 记录进程的状态、标识、资源及调度信息 |

PCB（Process Control Block）是操作系统管理进程的数据结构。

**PCB 是进程存在的唯一标志。**

操作系统不是仅凭程序文件名判断进程是否存在，而是通过相应的 PCB 管理该进程。

进程控制块的具体内容、组织方式和真实系统实现将在下一节详细讲解。

## 进程的正式定义及与程序的区别

对应课件第 73 页。

课件给出的标准定义：

**进程是进程实体的运行过程，是系统进行资源分配和调度的独立单位。**

这里采用尚未引入线程的传统进程模型。引入线程以后，进程是资源分配的基本单位，线程是处理机调度和分派的基本单位。

### 进程与程序的关系

| 比较项 | 程序 | 进程 |
|---|---|---|
| 本质 | 静态的指令与数据 | 动态的执行活动 |
| 生命周期 | 可长期保存 | 有创建和消亡过程 |
| 并发性 | 程序本身是静态代码 | 可以与其他进程并发执行 |
| 独立性 | 不是资源分配和调度实体 | 传统模型中可独立运行和分配资源 |
| 组成 | 指令、数据等 | 程序段、数据段、PCB |
| 对应关系 | 一个程序可形成多个进程 | 不同进程可以执行同一程序 |

本校往年卷曾直接考查：两次打开 Word 程序编辑同一篇文章，因为程序和数据相同，所以这两个运行实例属于同一个进程。

按照题目的两个独立运行实例假设，该判断错误。进程的身份取决于其执行实体及 PCB，而不是程序名和数据是否相同。

### 老师原作业第6题

教材第84页 · 第二章第6题
**试从动态性、并发性和独立性上比较进程和程序。**

??? note "展开讲解或参考解"

    | 特征 | 进程 | 程序 |
    |---|---|---|
    | 动态性 | 程序的一次执行过程，具有生命周期 | 静态的指令和数据集合 |
    | 并发性 | 可以与其他进程并发执行 | 本身是静态的，须通过进程执行 |
    | 独立性 | 传统模型中是资源分配和调度的独立单位 | 不能作为独立的资源分配和调度单位 |

    依据课程作业汇编第2页压缩整理，考试按三方面对比即可。

## 进程的三种基本状态

对应课件第 74 页。

在宏观上，多个进程似乎都在运行；但在微观上，每个进程在某个时刻可能正在使用 CPU，也可能在等待 CPU 或其他资源。

因此，操作系统将进程划分为三种基本状态。

**就绪态（Ready）**
已经具备运行条件，只缺少 CPU。一旦获得 CPU，就可以立即执行。

**执行态（Running）**
已经获得所需资源，正在处理机上执行指令。

**阻塞态（Blocked）**
由于等待某个事件发生，暂时无法继续执行，又称等待态。

### 就绪态与阻塞态的区别

这两个状态的共同点是都没有占用 CPU，但它们不能混淆。

| 比较项 | 就绪态 | 阻塞态 |
|---|---|---|
| 是否占用 CPU | 否 | 否 |
| 等待什么 | CPU 调度 | I/O、数据、资源等事件 |
| 分配 CPU 后能否立即执行 | 能 | 不能 |
| 所在队列 | 就绪队列 | 阻塞队列 |

记住：**就绪态是想运行但没有 CPU；阻塞态是即使给它 CPU，也暂时无法继续运行。**

老师课堂上特别指出，就绪队列中的“队列”是对等待调度的进程集合的统称，并不意味着一定采用先进先出（FIFO）数据结构。

### 三种状态的进程数量

假设系统采用传统单线程进程模型，共有 n 个进程、m 个可同时执行任务的处理单元。

| 状态 | 数量 |
|---|---|
| 执行态 | 最多 min(n,m) 个 |
| 就绪态 | 可以有多个，也可以没有 |
| 阻塞态 | 可以有多个，也可以没有 |

对于单核 CPU，同一时刻最多只有一个执行态进程。

这里是“最多”，而不是“一定有”。当所有用户进程都阻塞时，CPU 可能处于空闲状态或运行系统空闲任务。

## 进程三种基本状态的转换

对应课件第 75 页。

下面这张图需要能够在考试中独立画出。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 238" role="img" aria-label="依据课件第75页重绘。三种状态之间存在四条基本转换路径。">
    <defs>
      <marker id="process-states-0-stateArrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <rect x="115" y="14" width="110" height="45" rx="22" fill="#29966D" fill-opacity=".17" stroke="#29966D" stroke-width="1.5"/>
    <text x="170" y="41" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">执行态</text>
    <rect x="9" y="175" width="110" height="45" rx="22" fill="#4D85D4" fill-opacity=".17" stroke="#4D85D4" stroke-width="1.5"/>
    <text x="64" y="202" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">就绪态</text>
    <rect x="221" y="175" width="110" height="45" rx="22" fill="#C18845" fill-opacity=".17" stroke="#C18845" stroke-width="1.5"/>
    <text x="276" y="202" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">阻塞态</text>
    <g stroke="#8191A3" stroke-width="1.6" fill="none" marker-end="url(#process-states-0-stateArrow)">
      <path d="M51 175 L138 56"/>
      <path d="M157 59 L84 175"/>
      <path d="M202 56 L269 175"/>
      <path d="M221 198 H119"/>
    </g>
    <text x="20" y="109" font-size="11" fill="currentColor">进程调度</text>
    <text x="116" y="126" font-size="11" fill="currentColor">时间片到</text>
    <text x="255" y="108" font-size="11" fill="currentColor">等待事件</text>
    <text x="170" y="189" font-size="11" text-anchor="middle" fill="currentColor">事件发生</text>
  </svg>
  <figcaption>依据课件第75页重绘。三种状态之间存在四条基本转换路径。</figcaption>
</figure>

| 状态转换 | 典型原因 |
|---|---|
| 就绪 → 执行 | 被调度，获得 CPU |
| 执行 → 就绪 | 时间片用完，或被其他进程抢占 CPU |
| 执行 → 阻塞 | 等待 I/O、数据或其他资源 |
| 阻塞 → 就绪 | 等待的事件发生，进程被唤醒 |

### 两种不能直接发生的状态转换

| 转换 | 原因 |
|---|---|
| 就绪 → 阻塞 | 就绪进程尚未执行，不能因自身执行新的等待操作而阻塞 |
| 阻塞 → 执行 | 必须先被唤醒成为就绪进程，再经过调度 |

上述结论针对课件的三状态模型。

尤其是阻塞态到执行态，必须经过就绪态，这是本校往年题的高频考点。

### 跟着一次输入走三状态

先在就绪队列等待，调度后开始执行 `scanf`。若输入还没到，进程因等待输入进入阻塞。输入到达后进入就绪队列，下一次得到 CPU 才继续计算和打印。若输入早已可读，该次操作可能直接完成。

<div class="lesson-lab" data-process-states>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node" data-node="ready">就绪态</div>
    <div class="lesson-flow-node" data-node="running">运行态</div>
    <div class="lesson-flow-node" data-node="blocked">阻塞态</div>
  </div>
  <p data-message role="status"></p>
  <div class="lesson-controls" hidden>
    <button type="button" data-from="ready" data-to="running" data-reason="调度器分配 CPU，进程开始运行。">调度运行</button>
    <button type="button" data-from="running" data-to="ready" data-reason="时间片结束，进程回到就绪队列。">时间片到</button>
    <button type="button" data-from="running" data-to="blocked" data-reason="进程需要等待输入，主动让出 CPU。">等待 I/O</button>
    <button type="button" data-from="blocked" data-to="ready" data-reason="I/O 完成，先进入就绪队列，等待下一次调度。">I/O 完成</button>
    <button type="button" data-reset>重置</button>
  </div>
</div>

### 新建态与终止态（补充）

三状态模型还可以进一步扩展为五状态模型，增加新建态和终止态。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 178" role="img" aria-label="五状态模型在就绪、执行、阻塞之外增加新建和终止。">
    <defs>
      <marker id="process-states-431-0-fiveArr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <rect x="4" y="10" width="88" height="37" rx="6" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="48" y="33" font-size="12" text-anchor="middle" fill="currentColor">新建态</text>
    <rect x="126" y="10" width="88" height="37" rx="6" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="170" y="33" font-size="12" text-anchor="middle" fill="currentColor">就绪态</text>
    <rect x="126" y="77" width="88" height="37" rx="6" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="170" y="100" font-size="12" text-anchor="middle" fill="currentColor">执行态</text>
    <rect x="248" y="77" width="88" height="37" rx="6" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="292" y="100" font-size="12" text-anchor="middle" fill="currentColor">终止态</text>
    <rect x="4" y="77" width="88" height="37" rx="6" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="48" y="100" font-size="12" text-anchor="middle" fill="currentColor">阻塞态</text>
    <g stroke="#8191A3" stroke-width="1.4" fill="none" marker-end="url(#process-states-431-0-fiveArr)">
      <path d="M92 28 H126"/>
      <path d="M157 47 V77"/>
      <path d="M185 77 V47"/>
      <path d="M214 95 H248"/>
      <path d="M126 95 H92"/>
      <path d="M48 77 V58 H116 V36 H126"/>
    </g>
    <text x="170" y="145" font-size="10.5" text-anchor="middle" fill="currentColor">新建：完成进程创建后进入就绪</text>
    <text x="170" y="162" font-size="10.5" text-anchor="middle" fill="currentColor">终止：执行结束后进入终止处理流程</text>
  </svg>
  <figcaption>五状态模型在就绪、执行、阻塞之外增加新建和终止。</figcaption>
</figure>

老师课堂上也介绍了进程从创建到终止的完整生命周期。不过，课件第75页主要采用三状态模型。如果考试明确要求画三种基本状态的转换图，不需要额外画新建态和终止态。

### 老师原作业第11题

教材第84页 · 第二章第11题
**试说明进程在三个基本状态之间转换的典型原因。**

??? note "展开讲解或参考解"

    1. 就绪态→执行态：进程被调度，获得处理机。
    2. 执行态→就绪态：时间片用完，或者处理机被其他进程抢占。
    3. 执行态→阻塞态：等待 I/O 完成、资源或某事件发生。
    4. 阻塞态→就绪态：等待的事件发生，进程被唤醒。

    依据课程作业汇编第2页整理。考试写出四种转换及其原因即可。

## 引入挂起状态后的进程状态转换

对应课件第 76 页。

### 为什么要引入挂起状态？

有时操作系统需要暂停某个进程的活动，即使该进程具备执行条件，也不允许它参与正常调度。

典型的挂起原因包括用户暂停请求、父进程或系统管理需要、程序调试，以及内存资源紧张等。

挂起（Suspend）与激活（Activate）是一对相反的操作。

在涉及内存对换的教学模型中，挂起进程可以被换出到外存，以释放内存空间。不过，挂起并不必然意味着进程已经被完整换出内存。

### 引入挂起后的五种状态

| 状态 | 含义 |
|---|---|
| 执行态 | 正在使用 CPU |
| 活动就绪 | 具备运行条件，可以参与调度 |
| 静止就绪 | 已被挂起，具备运行条件但不能参与调度 |
| 活动阻塞 | 正在等待某个事件 |
| 静止阻塞 | 已被挂起，同时仍在等待某个事件 |

活动与静止表示进程是否被挂起；就绪与阻塞表示进程是否具备继续执行的条件。

因此可以用两个独立维度来理解。

| 挂起情况 | 具备运行条件 | 仍需等待事件 |
| --- | --- | --- |
| 未挂起 | 活动就绪，可以参与调度 | 活动阻塞，等待事件发生 |
| 已挂起 | 静止就绪，等待激活 | 静止阻塞，等待事件及激活 |

### 挂起状态转换图

<figure class="lesson-visual">
  <svg viewBox="0 0 350 288" role="img" aria-label="按课件第76页原图重绘，保留其挂起、激活、释放等标记。普通的执行→就绪转换仍适用。">
    <defs>
      <marker id="process-states-41ac-suspArr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <rect x="125" y="6" width="100" height="36" rx="8" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="175.0" y="29" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">执行</text>
    <rect x="8" y="102" width="106" height="36" rx="8" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="61.0" y="125" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">活动就绪</text>
    <rect x="236" y="102" width="106" height="36" rx="8" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="289.0" y="125" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">静止就绪</text>
    <rect x="8" y="237" width="106" height="36" rx="8" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="61.0" y="260" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">活动阻塞</text>
    <rect x="236" y="237" width="106" height="36" rx="8" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="289.0" y="260" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">静止阻塞</text>
    <g stroke="#8191A3" stroke-width="1.5" fill="none" marker-end="url(#process-states-41ac-suspArr)">
      <path d="M85 102 L147 42"/>
      <path d="M204 42 L267 102"/>
      <path d="M125 24 H2 V255 H8"/>
      <path d="M114 114 H236"/>
      <path d="M236 130 H114"/>
      <path d="M61 237 V138"/>
      <path d="M289 237 V138"/>
      <path d="M114 249 H236"/>
      <path d="M236 265 H114"/>
    </g>
    <g font-size="10.5" fill="currentColor" text-anchor="middle">
      <text x="110" y="65">调度</text>
      <text x="244" y="66">挂起</text>
      <text x="31" y="191">释放</text>
      <text x="318" y="191">释放</text>
      <text x="175" y="108">挂起</text>
      <text x="175" y="145">激活</text>
      <text x="175" y="243">挂起</text>
      <text x="175" y="280">激活</text>
      <text x="54" y="19">请求I/O</text>
    </g>
  </svg>
  <figcaption>按课件第76页原图重绘，保留其挂起、激活、释放等标记。普通的执行→就绪转换仍适用。</figcaption>
</figure>

新增的重点转换关系如下：

| 状态转换 | 原因 |
|---|---|
| 执行 → 静止就绪 | 执行进程被挂起 |
| 活动就绪 → 静止就绪 | 挂起 |
| 静止就绪 → 活动就绪 | 激活 |
| 活动阻塞 → 静止阻塞 | 挂起 |
| 静止阻塞 → 活动阻塞 | 激活，但所等待事件尚未发生 |
| 静止阻塞 → 静止就绪 | 等待事件已经发生，但进程仍被挂起 |

**最后一条是最容易考查的转换。**

例如，某个进程正在等待磁盘 I/O，此时被系统挂起。之后磁盘 I/O 完成。

它会变成静止就绪态，而不是活动就绪态，更不是执行态。因为 I/O 完成只解决了阻塞原因，并没有解除挂起状态。

### 挂起与 I/O 完成的先后顺序

从静止阻塞开始。如果先来 I/O 完成事件，进程变成静止就绪，之后激活才变成活动就绪。如果先激活，进程变成活动阻塞，等事件完成再进入活动就绪。最终状态相同，中间状态不同。

## Windows 与 Linux 的进程状态

对应老师 9 月 17 日课堂拓展内容及拓展作业第 3 题。

真实操作系统中的状态划分比教材模型更加复杂。本节按课程作业汇编中的实现介绍掌握，不额外深入内核源代码。

### Windows 的主要线程状态

Windows 以线程为处理机调度的基本单位。

| 状态 | 含义 |
|---|---|
| Initialized | 初始化 |
| Ready | 就绪，等待调度 |
| Standby | 已被选中，即将运行 |
| Running | 正在执行 |
| Waiting | 等待事件 |
| Terminated | 已终止 |

<figure class="lesson-visual">
  <svg viewBox="0 0 340 220" role="img" aria-label="Windows 主要线程状态转换简化图，不包含全部内核中间状态。">
    <defs>
      <marker id="process-states-1-winArr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <rect x="4" y="8" width="100" height="30" rx="5" fill="#7296CC" fill-opacity=".15" stroke="#7296CC"/>
    <text x="54" y="27" font-size="11" text-anchor="middle" fill="currentColor">Initialized</text>
    <rect x="120" y="8" width="100" height="30" rx="5" fill="#7296CC" fill-opacity=".15" stroke="#7296CC"/>
    <text x="170" y="27" font-size="11" text-anchor="middle" fill="currentColor">Ready</text>
    <rect x="236" y="8" width="100" height="30" rx="5" fill="#7296CC" fill-opacity=".15" stroke="#7296CC"/>
    <text x="286" y="27" font-size="11" text-anchor="middle" fill="currentColor">Standby</text>
    <rect x="236" y="107" width="100" height="30" rx="5" fill="#7296CC" fill-opacity=".15" stroke="#7296CC"/>
    <text x="286" y="126" font-size="11" text-anchor="middle" fill="currentColor">Running</text>
    <rect x="120" y="107" width="100" height="30" rx="5" fill="#7296CC" fill-opacity=".15" stroke="#7296CC"/>
    <text x="170" y="126" font-size="11" text-anchor="middle" fill="currentColor">Waiting</text>
    <rect x="236" y="181" width="100" height="30" rx="5" fill="#7296CC" fill-opacity=".15" stroke="#7296CC"/>
    <text x="286" y="200" font-size="11" text-anchor="middle" fill="currentColor">Terminated</text>
    <g stroke="#8191A3" stroke-width="1.4" fill="none" marker-end="url(#process-states-1-winArr)">
      <path d="M104 23 H120"/>
      <path d="M220 23 H236"/>
      <path d="M286 38 V107"/>
      <path d="M236 122 H220"/>
      <path d="M170 107 V38"/>
      <path d="M251 107 V65 H190 V38"/>
      <path d="M286 137 V181"/>
    </g>
    <text x="300" y="76" font-size="10" fill="currentColor">运行</text>
    <text x="201" y="59" font-size="10" fill="currentColor">抢占</text>
    <text x="162" y="75" font-size="10" text-anchor="end" fill="currentColor">唤醒</text>
    <text x="299" y="163" font-size="10" fill="currentColor">结束</text>
  </svg>
  <figcaption>Windows 主要线程状态转换简化图，不包含全部内核中间状态。</figcaption>
</figure>

Standby 状态可以理解为就绪与执行之间的一个中间状态。

### Linux 的主要任务状态

Linux 使用 `task_struct` 数据结构描述可调度任务。

| 状态 | 含义 |
|---|---|
| TASK_RUNNING | 正在运行或就绪等待运行 |
| TASK_INTERRUPTIBLE | 可被信号等事件唤醒的睡眠状态 |
| TASK_UNINTERRUPTIBLE | 通常等待特定条件满足的睡眠状态 |
| 停止、跟踪状态 | 任务因停止信号或调试而暂停 |
| EXIT_ZOMBIE | 任务已经退出，但退出信息尚未被父进程回收 |

其中最值得注意的是：

**Linux 的 TASK_RUNNING 同时包含教材中的就绪态和执行态。**

<figure class="lesson-visual">
  <svg viewBox="0 0 340 183" role="img" aria-label="Linux 主要运行与睡眠状态的关系。停止、跟踪和退出状态未在本图展开。">
    <rect x="7" y="6" width="326" height="96" rx="6" fill="#29966D" fill-opacity=".08" stroke="#29966D"/>
    <text x="170" y="25" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">TASK_RUNNING</text>
    <rect x="20" y="39" width="125" height="37" rx="5" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <rect x="195" y="39" width="125" height="37" rx="5" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="82" y="62" text-anchor="middle" font-size="12" fill="currentColor">教材就绪态</text>
    <text x="257" y="62" text-anchor="middle" font-size="12" fill="currentColor">教材执行态</text>
    <path d="M145 50 H195 m-5 -4 l5 4 l-5 4 M195 65 H145 m5 -4 l-5 4 l5 4" fill="none" stroke="currentColor" opacity=".6"/>
    <text x="170" y="93" font-size="10" text-anchor="middle" fill="currentColor">调度切换不一定改变任务状态字段</text>
    <rect x="7" y="130" width="158" height="45" rx="5" fill="#C18845" fill-opacity=".12" stroke="#C18845"/>
    <rect x="175" y="130" width="158" height="45" rx="5" fill="#C18845" fill-opacity=".12" stroke="#C18845"/>
    <text x="86" y="147" text-anchor="middle" font-size="9" fill="currentColor">TASK_INTERRUPTIBLE</text>
    <text x="86" y="163" text-anchor="middle" font-size="10" fill="currentColor">可中断睡眠</text>
    <text x="254" y="147" text-anchor="middle" font-size="9" fill="currentColor">TASK_UNINTERRUPTIBLE</text>
    <text x="254" y="163" text-anchor="middle" font-size="10" fill="currentColor">不可中断睡眠</text>
    <path d="M81 102 V130 m-4 -5 l4 5 l4 -5 M91 130 V102 m-4 5 l4 -5 l4 5" stroke="currentColor" opacity=".5" fill="none"/>
    <path d="M249 102 V130 m-4 -5 l4 5 l4 -5 M259 130 V102 m-4 5 l4 -5 l4 5" stroke="currentColor" opacity=".5" fill="none"/>
  </svg>
  <figcaption>Linux 主要运行与睡眠状态的关系。停止、跟踪和退出状态未在本图展开。</figcaption>
</figure>

僵尸进程（Zombie）也需要简单认识。它已经结束执行，但操作系统仍保留部分退出信息，等待父进程回收，并不是仍在执行代码的进程。

### 拓展作业第3题

9月17日课堂拓展内容
**综述 Windows/Linux 的进程状态及其转换关系图。**

??? note "展开讲解或参考解"

    **Windows：**以线程为调度单位，主要状态包括就绪、运行、等待和终止等。线程获得CPU后进入运行态，时间片用完后返回就绪态，等待I/O等事件时进入等待态，事件发生后重新成为可运行线程。

    **Linux：**采用TASK_RUNNING统一表示就绪和执行状态；等待事件时进入TASK_INTERRUPTIBLE或TASK_UNINTERRUPTIBLE等睡眠状态，唤醒后重新进入TASK_RUNNING。此外还具有停止、跟踪及僵尸等状态。

    状态转换图见本节上方两图。

    依据课程作业与拓展作业汇编第14页压缩整理。

这部分属于拓展知识，优先掌握课件中的三状态模型和挂起状态模型即可。

---

## 本节知识速记

| 知识点 | 核心结论 |
|---|---|
| 进程定义 | 进程实体的运行过程 |
| 进程最基本特征 | 动态性 |
| 进程实体 | 程序段＋数据段＋PCB |
| 进程存在的唯一标志 | PCB |
| 就绪态 | 只缺 CPU |
| 执行态 | 正在 CPU 上执行 |
| 阻塞态 | 等待事件发生 |
| 时间片用完 | 执行→就绪 |
| 请求 I/O 并等待 | 执行→阻塞 |
| I/O 完成 | 阻塞→就绪 |
| 进程调度 | 就绪→执行 |
| 静止阻塞的事件完成 | 静止阻塞→静止就绪 |
| 静止就绪被激活 | 静止就绪→活动就绪 |
| Linux TASK_RUNNING | 就绪态＋执行态 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

进程区别于程序的最基本特征是（ ）。

*来源：PPT第69～73页*

- A. 共享性
- B. 动态性
- C. 封闭性
- D. 可再现性

??? note "展开答案"

    **参考答案：** B · 动态性

    程序是静态的指令与数据集合，进程是程序的一次动态执行过程。

### 自测 2 { #self-2 }

进程实体包括程序段、数据段和________，其中后者也是进程存在的唯一标志。

*来源：2021—2022学年B卷 · 填空题第3题改编*

- A. 程序计数器
- B. 文件控制块FCB
- C. 进程控制块PCB
- D. 程序源文件

??? note "展开答案"

    **参考答案：** C · 进程控制块PCB

    PCB记录操作系统管理进程所需的信息，是进程存在的唯一标志。

### 自测 3 { #self-3 }

两次打开Word程序，编辑同一篇文章，因为程序一样、数据一样，所以系统中运行的这两个程序是同一个进程。

*来源：2014—2015学年A卷 · 判断题第2题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    按题目中的两个独立运行实例理解，同一个静态程序可以形成多个进程，各进程拥有独立的管理信息。

### 自测 4 { #self-4 }

某进程已经获得除CPU之外所需的全部资源，此时该进程处于（ ）。

*来源：PPT第74页*

- A. 阻塞态
- B. 执行态
- C. 静止阻塞态
- D. 就绪态

??? note "展开答案"

    **参考答案：** D · 就绪态

    就绪进程只等待CPU资源，一旦获得CPU即可执行。

### 自测 5 { #self-5 }

进程申请CPU得不到满足时，其状态变为等待（阻塞）态。

*来源：2022年宣城校区A卷 · 判断题第25题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    仅仅缺少CPU意味着进程处于就绪态，而不是阻塞态。

### 自测 6 { #self-6 }

一个正在执行的进程时间片用完后，通常发生的状态转换是（ ）。

*来源：原作业第11题变式*

- A. 执行态→就绪态
- B. 执行态→阻塞态
- C. 执行态→静止阻塞态
- D. 执行态→终止态

??? note "展开答案"

    **参考答案：** A · 执行态→就绪态

    时间片用完后，进程被剥夺CPU，但仍然具备执行条件，因此返回就绪态。

### 自测 7 { #self-7 }

一个进程被唤醒意味着（ ）。

*来源：2022年B卷 · 选择题第4题*

- A. 该进程可以重新占用CPU
- B. 优先级变为最大
- C. PCB移到就绪队列之首
- D. 进程变为运行态

??? note "展开答案"

    **参考答案：** A · 该进程可以重新占用CPU

    唤醒意味着解除阻塞并进入就绪态，获得重新参与CPU调度的资格，而不是立即执行。

### 自测 8 { #self-8 }

在单核系统的三状态模型中，下列说法错误的是（ ）。

*来源：PPT第74～75页*

- A. 可以存在多个就绪进程
- B. 可以存在多个阻塞进程
- C. 阻塞进程等待的事件发生后直接进入执行态
- D. 同一时刻最多有一个执行态进程

??? note "展开答案"

    **参考答案：** C · 阻塞进程等待的事件发生后直接进入执行态

    阻塞进程必须先进入就绪态，再经过调度进入执行态。

### 自测 9 { #self-9 }

某进程处于静止阻塞态，此时它所等待的I/O操作已经完成，但系统尚未激活该进程。此时进程进入什么状态？

*来源：PPT第76页*

- A. 执行态
- B. 活动阻塞态
- C. 活动就绪态
- D. 静止就绪态

??? note "展开答案"

    **参考答案：** D · 静止就绪态

    I/O完成解除了阻塞条件，但进程仍然被挂起，因此进入静止就绪态。

### 自测 10 { #self-10 }

Linux的TASK_RUNNING状态对应教材三状态模型中的（ ）。

*来源：拓展作业第3题*

- A. 仅执行态
- B. 仅就绪态
- C. 执行态和就绪态
- D. 执行态和阻塞态

??? note "展开答案"

    **参考答案：** C · 执行态和就绪态

    Linux用TASK_RUNNING统一表示正在CPU上运行或具备运行条件、等待CPU的任务。

### 自测 11 { #self-11 }

【错题复测】某前趋图存在有向边A→C和B→C。当A已经完成，但B刚开始执行时，C是否可以开始执行？

*来源：上一节第1题变式*

- A. 可以，因为A已经完成
- B. 不可以，因为必须等待A和B全部完成
- C. 可以，因为B已经开始
- D. 可以，只要CPU空闲

??? note "展开答案"

    **参考答案：** B · 不可以，因为必须等待A和B全部完成

    前趋约束要求所有直接前趋结点均已完成，才允许后继结点开始执行。

### 自测 12 { #self-12 }

【错题复测】程序A执行a=b+1，程序B执行b=c+1。按照A在B之前的执行顺序分析，变量b产生哪种数据依赖？

*来源：上一节第8题变式*

- A. RAW，写后读
- B. WAW，写后写
- C. WAR，读后写
- D. RAR，读后读

??? note "展开答案"

    **参考答案：** C · WAR，读后写

    A先读取b，B后写入b，属于Write After Read，即WAR依赖。


下一节：[**进程控制块 PCB 及组织方式**](process-pcb.md)

*讲解整理自《开始操作系统复习》“第二章第三节：进程的概念、特征、结构及状态”。课件页码沿用阅读版合订本。*
