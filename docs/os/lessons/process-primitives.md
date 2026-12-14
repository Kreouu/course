---
title: 进程控制与原语
course: 操作系统
kind: knowledge
---

# 进程控制与原语

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 进程控制与原语（Primitive）

进程控制是操作系统对进程整个生命周期进行的管理，包括创建、撤销以及各种状态转换。

老师将进程控制操作分为三组，共六种原语。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
<small>
生命周期管理
</small>
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
create()
</span>
<small>
创建
</small>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
exit()
</span>
<small>
撤销
</small>
</div>
</div>
</div>
</div>
<div class="lesson-flow-node">
<small>
运行条件管理
</small>
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
block()
</span>
<small>
阻塞
</small>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
wakeup()
</span>
<small>
唤醒
</small>
</div>
</div>
</div>
</div>
<div class="lesson-flow-node">
<small>
活动状态管理
</small>
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
suspend()
</span>
<small>
挂起
</small>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
activate()
</span>
<small>
激活
</small>
</div>
</div>
</div>
</div>
</figure>

### 什么是原语？

按照老师课堂上的定义，原语是由若干条指令组成、用于实现特定功能、执行过程不可被中断的程序段。

原语最重要的特征是**原子性（Atomicity）**。

在本课程的模型中，原语中的一系列操作必须作为一个不可分割的整体完成，不允许其他相关操作在执行中途插入，破坏数据的一致性。

### 为什么进程控制必须使用原语？

例如，将一个执行态进程转换为阻塞态，需要完成以下操作：

```c
P->state = BLOCKED;
insert(blocked_queue, P);
schedule();
```

假设只修改了 PCB 中的进程状态，还没有将 PCB 加入阻塞队列，此时就发生了不受控制的并发访问。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 189" role="img" aria-label="原语需要保证其他相关操作不会观察或破坏这种未完成的中间状态。">
    <text x="8" y="21" font-size="10.5" fill="#29966D">正常状态</text>
    <rect x="8" y="28" width="153" height="31" rx="4" fill="#29966D" fill-opacity=".11" stroke="#29966D"/>
    <text x="84" y="48" font-size="10.5" text-anchor="middle" fill="currentColor">状态：RUNNING</text>
    <rect x="177" y="28" width="155" height="31" rx="4" fill="#29966D" fill-opacity=".11" stroke="#29966D"/>
    <text x="254" y="48" font-size="11" text-anchor="middle" fill="currentColor">执行指针</text>
    <text x="325" y="21" font-size="10" text-anchor="end" fill="#29966D">一致</text>
    <text x="8" y="83" font-size="10.5" fill="#C84646">中间状态</text>
    <rect x="8" y="90" width="153" height="31" rx="4" fill="#C84646" fill-opacity=".11" stroke="#C84646"/>
    <text x="84" y="110" font-size="10.5" text-anchor="middle" fill="currentColor">状态：BLOCKED</text>
    <rect x="177" y="90" width="155" height="31" rx="4" fill="#C84646" fill-opacity=".11" stroke="#C84646"/>
    <text x="254" y="110" font-size="11" text-anchor="middle" fill="currentColor">执行指针</text>
    <text x="325" y="83" font-size="10" text-anchor="end" fill="#C84646">不一致</text>
    <text x="8" y="145" font-size="10.5" fill="#29966D">转换完成</text>
    <rect x="8" y="152" width="153" height="31" rx="4" fill="#29966D" fill-opacity=".11" stroke="#29966D"/>
    <text x="84" y="172" font-size="10.5" text-anchor="middle" fill="currentColor">状态：BLOCKED</text>
    <rect x="177" y="152" width="155" height="31" rx="4" fill="#29966D" fill-opacity=".11" stroke="#29966D"/>
    <text x="254" y="172" font-size="11" text-anchor="middle" fill="currentColor">阻塞队列</text>
    <text x="325" y="145" font-size="10" text-anchor="end" fill="#29966D">一致</text>
  </svg>
  <figcaption>原语需要保证其他相关操作不会观察或破坏这种未完成的中间状态。</figcaption>
</figure>

PCB 中记录的状态与操作系统中的队列关系出现了不一致，可能导致错误调度或唤醒失败。

因此，进程状态修改、队列调整等相关操作必须受到原子性保护。

### 原语如何实现不可分割性？

在经典单处理机模型中，可以通过关中断、执行关键操作、恢复中断等方式保护原语的关键部分。

```text
关中断
    执行需要保护的操作
恢复中断
```

在多核处理器中，仅关闭当前 CPU 的中断无法阻止其他 CPU 访问共享数据，还需要锁、硬件原子指令等机制。

这属于原理补充。考试中如果问原语的定义和特点，按照老师强调的“执行不可中断、具有原子性”作答即可。实际内核的原子性不意味着所有原语内部的任何指令在物理上都绝对不会被中断。

## 进程的创建（Create）

对应课件第 82～83 页。

### 引起进程创建的事件

课件给出了四种典型情况。

| 事件 | 示例 |
|---|---|
| 用户登录 | 为用户建立相关进程 |
| 作业调度 | 将选中的作业装入内存并建立进程 |
| 提供服务 | 创建打印服务进程 |
| 应用请求 | 一个应用程序请求创建新进程 |

### 创建进程的基本流程

进程创建原语为 `create()`。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 312" role="img" aria-label="依据课件第82页创建流程图重绘。">
    <defs>
      <marker id="process-primitives-0-createArr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <rect x="78" y="4" width="140" height="28" rx="5" fill="#4D85D4" fill-opacity=".12" stroke="#7296CC"/>
    <text x="148.0" y="22.0" font-size="11" text-anchor="middle" fill="currentColor">create()</text>
    <rect x="48" y="51" width="200" height="34" rx="5" fill="#4D85D4" fill-opacity=".12" stroke="#7296CC"/>
    <text x="148.0" y="72.0" font-size="11" text-anchor="middle" fill="currentColor">申请空白 PCB</text>
    <rect x="48" y="184" width="200" height="43" rx="5" fill="#4D85D4" fill-opacity=".12" stroke="#7296CC"/>
    <text x="148.0" y="209.5" font-size="11" text-anchor="middle" fill="currentColor">初始化 PCB、分配资源</text>
    <rect x="48" y="246" width="200" height="34" rx="5" fill="#4D85D4" fill-opacity=".12" stroke="#7296CC"/>
    <text x="148.0" y="267.0" font-size="11" text-anchor="middle" fill="currentColor">置就绪态，加入就绪队列</text>
    <rect x="78" y="291" width="140" height="20" rx="5" fill="#4D85D4" fill-opacity=".12" stroke="#7296CC"/>
    <text x="148.0" y="305.0" font-size="11" text-anchor="middle" fill="currentColor">返回</text>
    <path d="M148 103 L218 139 L148 175 L78 139 Z" fill="#C18845" fill-opacity=".13" stroke="#C18845"/>
    <text x="148" y="143" font-size="11" text-anchor="middle" fill="currentColor">有空闲 PCB？</text>
    <rect x="249" y="123" width="85" height="32" rx="4" fill="#C84646" fill-opacity=".1" stroke="#C84646"/>
    <text x="291" y="143" font-size="11" text-anchor="middle" fill="currentColor">创建失败</text>
    <g stroke="#8191A3" stroke-width="1.5" fill="none" marker-end="url(#process-primitives-0-createArr)">
      <path d="M148 32 V51"/>
      <path d="M148 85 V103"/>
      <path d="M218 139 H249"/>
      <path d="M148 175 V184"/>
      <path d="M148 227 V246"/>
      <path d="M148 280 V291"/>
    </g>
    <text x="229" y="131" font-size="10" fill="#C84646">否</text>
    <text x="160" y="182" font-size="10" fill="#29966D">是</text>
  </svg>
  <figcaption>依据课件第82页创建流程图重绘。</figcaption>
</figure>

考试简答题可以概括为四步：申请空白 PCB，分配必要资源，初始化 PCB，加入就绪队列。

注意，创建进程不代表该进程立即获得 CPU。新进程在课件模型中首先进入就绪状态，再等待调度。

### 进程树与父子进程

对应课件第 83 页。

创建其他进程的进程称为父进程，被创建的进程称为子进程。根据进程之间的创建关系，可以建立一棵进程家族树。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 190" role="img" aria-label="进程树描述的是创建关系，而不是程序的执行先后关系。">
    <circle cx="170" cy="23" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="170" y="27" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">P0</text>
    <circle cx="90" cy="94" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="90" y="98" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">P1</text>
    <circle cx="254" cy="94" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="254" y="98" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">P2</text>
    <circle cx="42" cy="163" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="42" y="167" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">P3</text>
    <circle cx="138" cy="163" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="138" y="167" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">P4</text>
    <circle cx="254" cy="163" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="254" y="167" font-size="12" font-weight="medium" text-anchor="middle" fill="currentColor">P5</text>
    <g stroke="#8191A3" stroke-width="1.5" fill="none">
      <path d="M155 39 L105 78 M185 39 L239 78 M78 111 L54 146 M102 111 L126 146 M254 115 V142"/>
    </g>
    <text x="170" y="59" font-size="10" text-anchor="middle" fill="currentColor">根进程</text>
    <text x="46" y="94" font-size="10" text-anchor="end" fill="currentColor">父进程</text>
    <text x="181" y="164" font-size="10" fill="currentColor">子进程</text>
  </svg>
  <figcaption>进程树描述的是创建关系，而不是程序的执行先后关系。</figcaption>
</figure>

例如 P1 是 P3、P4 的父进程，同时也是 P0 的子进程。

**进程树与前趋图不要混淆。** 前趋图描述执行次序约束，进程树描述创建关系。

实际系统中的进程创建接口，课堂上还介绍了 Windows 的 `CreateProcess()` 和 Unix/Linux 的 `fork()`。这里只需认识名称。

## 进程的撤销（Exit）

对应课件第 84 页。

### 引起进程撤销的事件

| 事件 | 示例 |
|---|---|
| 正常结束 | 程序执行完毕 |
| 异常结束 | 非法访问、无法处理的运行错误 |
| 外界干预 | 用户或管理员强制结束进程 |

### 撤销进程的基本流程

进程撤销原语为 `exit()`。

根据进程标识符查找对应 PCB，读取进程状态。

若进程正在执行，终止其执行，并设置重新调度标志。

按照课件的级联终止模型，撤销其子孙进程。

将进程占用的资源归还给父进程或操作系统。

将 PCB 从所在队列中移出，等待退出信息收集及最终回收。

依据课件第84页的五步撤销流程整理。

### 级联终止（Cascading Termination）

在课件介绍的模型中，如果撤销某个父进程，其所有子孙进程也需要被终止。

<div class="lesson-lab" data-lesson-steps aria-label="课件模型中的级联终止">
<div class="lesson-controls" hidden>
  <button type="button" data-previous>上一步</button>
  <button type="button" data-next>下一步</button>
  <button type="button" data-play>播放</button>
  <button type="button" data-reset>重置</button>
  <output data-progress aria-live="polite"></output>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>撤销前：父进程和子孙进程均在进程树中</strong>
  <svg viewBox="0 0 340 188" role="img" aria-label="撤销前：父进程和子孙进程均在进程树中">
    <circle cx="170" cy="25" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4" opacity="1"/>
    <text x="170" y="29" font-size="12" text-anchor="middle" fill="currentColor">P0</text>
    <circle cx="90" cy="94" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4" opacity="1"/>
    <text x="90" y="98" font-size="12" text-anchor="middle" fill="currentColor">P1</text>
    <circle cx="254" cy="94" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4" opacity="1"/>
    <text x="254" y="98" font-size="12" text-anchor="middle" fill="currentColor">P2</text>
    <circle cx="42" cy="163" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4" opacity="1"/>
    <text x="42" y="167" font-size="12" text-anchor="middle" fill="currentColor">P3</text>
    <circle cx="138" cy="163" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4" opacity="1"/>
    <text x="138" y="167" font-size="12" text-anchor="middle" fill="currentColor">P4</text>
    <circle cx="254" cy="163" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4" opacity="1"/>
    <text x="254" y="167" font-size="12" text-anchor="middle" fill="currentColor">P5</text>
    <g stroke="#8191A3" stroke-width="1.4" fill="none">
      <path d="M155 41 L105 78 M185 41 L239 78 M78 111 L54 146 M102 111 L126 146 M254 115 V142"/>
    </g>
  </svg>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>撤销后：课件模型将子孙进程一并终止</strong>
  <svg viewBox="0 0 340 188" role="img" aria-label="撤销后：课件模型将子孙进程一并终止">
    <circle cx="170" cy="25" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4" opacity="1"/>
    <text x="170" y="29" font-size="12" text-anchor="middle" fill="currentColor">P0</text>
    <circle cx="90" cy="94" r="21" fill="#C84646" fill-opacity=".16" stroke="#C84646" opacity="0.55"/>
    <text x="90" y="98" font-size="12" text-anchor="middle" fill="currentColor">P1</text>
    <path d="M75 79 l30 30 m0 -30 l-30 30" stroke="#C84646" stroke-width="1.5"/>
    <circle cx="254" cy="94" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4" opacity="1"/>
    <text x="254" y="98" font-size="12" text-anchor="middle" fill="currentColor">P2</text>
    <circle cx="42" cy="163" r="21" fill="#C84646" fill-opacity=".16" stroke="#C84646" opacity="0.55"/>
    <text x="42" y="167" font-size="12" text-anchor="middle" fill="currentColor">P3</text>
    <path d="M27 148 l30 30 m0 -30 l-30 30" stroke="#C84646" stroke-width="1.5"/>
    <circle cx="138" cy="163" r="21" fill="#C84646" fill-opacity=".16" stroke="#C84646" opacity="0.55"/>
    <text x="138" y="167" font-size="12" text-anchor="middle" fill="currentColor">P4</text>
    <path d="M123 148 l30 30 m0 -30 l-30 30" stroke="#C84646" stroke-width="1.5"/>
    <circle cx="254" cy="163" r="21" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4" opacity="1"/>
    <text x="254" y="167" font-size="12" text-anchor="middle" fill="currentColor">P5</text>
    <g stroke="#8191A3" stroke-width="1.4" fill="none">
      <path d="M155 41 L105 78 M185 41 L239 78 M78 111 L54 146 M102 111 L126 146 M254 115 V142"/>
    </g>
  </svg>
</figure>
</div>
</div>

**课堂资料辨析：**9 月 17 日课堂 AI 笔记将 Unix 描述为递归撤销子孙进程的系统，但这一表述不能作为真实 Unix/Linux 的通用规则。通常父进程退出后，仍然存活的子进程可以被重新托管，并不必然随父进程终止。Windows 默认结束一个进程时也不必然结束其子进程。

期末若要求写出课件中的撤销流程，按第 84 页的五步模型回答；若问真实 Linux 的进程行为，则要区分实际实现。这里明确保留了课件的教学模型，没有把它等同于所有现代操作系统的行为。

## 进程的阻塞（Block）

对应课件第 85 页。

阻塞是指正在执行的进程由于等待某种事件而暂时不能继续执行，主动放弃 CPU。

### 引起进程阻塞的事件

课件列举了四类：

| 事件 | 示例 |
|---|---|
| 请求系统服务 | 等待磁盘读取完成 |
| 请求操作 | 等待某种操作被允许 |
| 等待数据、资源 | 等待网络数据、共享资源 |
| 等待工作任务 | 服务进程等待新任务到来 |

### 阻塞原语的执行流程

```text
block():
    保存当前进程的必要执行现场
    将进程状态置为阻塞
    将PCB加入相应阻塞队列
    重新进行进程调度
```

以上为根据课堂原理整理的示意伪代码，并非具体内核源码。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>执行态</strong><small>占用 CPU</small></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>执行 block()，释放 CPU</div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>阻塞态</strong><small>等待事件</small></div>
  </div>
</figure>

老师在课件上特别强调：

**进程自己阻塞自己。**

这里的主动阻塞是指当前进程在自己的执行过程中，由于某种操作无法继续，内核在其执行上下文中将它阻塞，并不意味着应用程序必须显式编写 `block()` 调用。

例如 `scanf()` 在等待输入时可能发生阻塞。

## 进程的唤醒（Wakeup）

对应课件第 86 页。

唤醒是指阻塞进程所等待的事件已经发生，使它重新具备运行条件。

### 引起进程唤醒的事件

| 阻塞原因 | 对应的唤醒条件 |
|---|---|
| 请求系统服务 | 系统服务可以继续 |
| 请求操作 | 操作被允许 |
| 等待数据、资源 | 数据或资源到达 |
| 等待工作任务 | 新任务到达 |

### 唤醒原语的执行流程

```text
wakeup(P):
    将P从相应阻塞队列移出
    将P的状态置为就绪
    将P加入就绪队列
```

唤醒后是否立即进行调度、能否抢占当前进程，由具体调度策略决定。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>阻塞态</strong></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>事件发生，wakeup()</div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>就绪态</strong></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>被调度，获得 CPU</div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>执行态</strong></div>
  </div>
</figure>

老师强调的另一条结论：

**进程被其他进程或操作系统内核唤醒，不能自己唤醒自己。**

因为处于阻塞态的进程没有 CPU 使用权，无法继续执行唤醒自己的代码。

### 阻塞与唤醒的完整过程

假设进程 A 请求读取磁盘，而进程 B 已经处于就绪态。

<div class="lesson-lab" data-lesson-steps aria-label="阻塞与唤醒过程演示">
  <p><strong>阻塞与唤醒过程演示</strong></p>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p>A 正在使用 CPU，B 在就绪队列等待。</p></div>
  <div class="lesson-step" data-step><p>A 发出磁盘读请求，进入该设备的阻塞队列。</p></div>
  <div class="lesson-step" data-step><p>调度 B 执行，磁盘继续服务 A 的 I/O。</p></div>
  <div class="lesson-step" data-step><p>磁盘完成读取并发出中断。内核把 A 移到就绪队列，B 继续执行。</p></div>
  <div class="lesson-step" data-step><p>后续调度选中 A，A 恢复运行。</p></div>
</div>

采用唤醒后不立即抢占 B 的示例调度策略。

这也是第一章多道程序设计提高 CPU 利用率的具体实现过程。

## 进程的挂起与激活

对应课件第 87 页。

上一节已经学习了挂起状态的转换关系，本节主要补充触发条件及对应原语。

| 比较项 | 挂起 | 激活 |
|---|---|---|
| 原语 | suspend() | activate() |
| 触发事件 | 调试系统、暂停程序执行 | 调试结束、恢复程序执行 |
| 作用 | 暂停进程参与调度 | 解除挂起限制 |
| 就绪进程 | 活动就绪→静止就绪 | 静止就绪→活动就绪 |
| 阻塞进程 | 活动阻塞→静止阻塞 | 静止阻塞→活动阻塞 |

上表假设阻塞进程等待的事件尚未完成。若事件已经完成，则其状态已经转换为静止就绪，激活后进入活动就绪。

### 阻塞与挂起的区别

| 比较项 | 阻塞 | 挂起 |
|---|---|---|
| 主要原因 | 等待事件或资源 | 管理、调试、暂停需求 |
| 典型发起者 | 当前进程自身 | 自身或其他具有权限的实体 |
| 解除方式 | 唤醒 wakeup() | 激活 activate() |
| 是否必然涉及外存 | 否 | 不一定 |
| 能否同时存在 | 可以同时处于静止阻塞态 | 可以 |

挂起与唤醒不是一对相反操作；挂起与激活、阻塞与唤醒才是对应关系。

---

## 本节主观题

本节没有新增的独立课后作业，主要与之前的原作业第 11 题（进程状态转换）相关。以下根据课件和课堂重点整理四道简答题。

9月17日课堂重点
**什么是原语？为什么进程控制操作必须采用原语实现？**

??? note "展开讲解或参考解"

    原语是由若干条指令组成、执行过程不可分割的程序段，具有原子性。进程控制涉及PCB状态及队列等共享数据的修改，采用原语可以防止其他相关操作在执行中途插入，保证系统数据的一致性和正确性。
    得分关键词：不可分割、原子性、数据一致性

PPT第82页 · 创建流程
**简述进程创建的主要步骤。**

??? note "展开讲解或参考解"

    申请空白PCB，为新进程分配必要资源，初始化PCB中的进程标识、处理机状态和资源信息等，将进程状态置为就绪，并插入就绪队列。
    得分关键词：申请PCB、分配资源、初始化、就绪队列

PPT第84页 · 撤销流程
**简述进程撤销的主要步骤。**

??? note "展开讲解或参考解"

    查找被撤销进程的PCB；若该进程正在执行，则终止执行并重新调度；按照课件的级联终止模型撤销其子孙进程；回收进程所占用的资源；将PCB从所在队列中移出，等待最终回收。
    得分关键词：查找PCB、终止执行、撤销子孙、回收资源、移出队列

PPT第85～86页 · 往年题相关考点
**为什么进程可以自己阻塞自己，却不能自己唤醒自己？**

??? note "展开讲解或参考解"

    执行进程因等待某事件而主动调用阻塞原语，放弃CPU并进入阻塞态。阻塞进程不占有CPU，不能继续执行指令，因此只能由其他进程或操作系统在等待事件发生后调用唤醒原语，使其进入就绪态。
    得分关键词：主动阻塞、不占用CPU、被动唤醒、就绪态

## 本节知识速记

| 原语 | 核心操作 | 状态或队列变化 |
|---|---|---|
| create() | 建立进程 | 初始化 PCB，加入就绪队列 |
| exit() | 撤销进程 | 终止执行，回收资源 |
| block() | 主动阻塞 | 执行→阻塞 |
| wakeup() | 被动唤醒 | 阻塞→就绪 |
| suspend() | 挂起进程 | 活动→静止 |
| activate() | 激活进程 | 静止→活动 |

六种进程控制操作均采用原语实现，原语的核心特征是原子性。

---

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

进程控制原语最重要的特征是（ ）。

*来源：9月17日课堂重点*

- A. 可再现性
- B. 原子性
- C. 异步性
- D. 可移植性

??? note "展开答案"

    **参考答案：** B · 原子性

    原语中的相关操作作为不可分割的整体执行，避免并发访问破坏系统数据的一致性。

### 自测 2 { #self-2 }

下列哪一项通常不属于引起进程创建的事件？

*来源：PPT第82页*

- A. 用户登录
- B. 作业调度
- C. 应用程序请求创建新进程
- D. 正在执行的进程时间片用完

??? note "展开答案"

    **参考答案：** D · 正在执行的进程时间片用完

    时间片用完通常引起执行态向就绪态转换，并不需要创建新的进程。

### 自测 3 { #self-3 }

在课件的进程创建模型中，新进程完成PCB初始化和资源分配后，通常首先进入（ ）。

*来源：PPT第82页*

- A. 执行态
- B. 阻塞态
- C. 就绪态
- D. 静止阻塞态

??? note "展开答案"

    **参考答案：** C · 就绪态

    新进程具备运行条件后进入就绪队列，等待调度程序分配CPU。

### 自测 4 { #self-4 }

进程树主要用于描述进程之间的什么关系？

*来源：PPT第83页*

- A. 创建关系
- B. CPU执行先后关系
- C. 资源竞争关系
- D. 优先级关系

??? note "展开答案"

    **参考答案：** A · 创建关系

    进程树描述父进程与子进程的创建关系，前趋图才用于描述执行先后约束。

### 自测 5 { #self-5 }

一个被阻塞的进程可以被其他进程或自己唤醒。

*来源：2014—2015学年A卷 · 判断题第1题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    阻塞进程不占用CPU，无法自己执行唤醒原语，只能由其他进程或内核完成唤醒。

### 自测 6 { #self-6 }

用wakeup操作唤醒一个等待进程时，被唤醒进程的状态应变成（ ）。

*来源：2021—2022学年B卷 · 选择题第3题*

- A. 阻塞
- B. 就绪
- C. 执行
- D. 挂起

??? note "展开答案"

    **参考答案：** B · 就绪

    在三状态模型中，唤醒操作将阻塞进程转为就绪态，之后还需要经过调度才能执行。

### 自测 7 { #self-7 }

按照课件第84页的撤销模型，撤销一个正在执行的进程时，下列哪项操作是不正确的？

*来源：PPT第84页*

- A. 查找该进程对应的PCB
- B. 终止其执行并设置重新调度标志
- C. 回收其占用的资源
- D. 将该进程重新插入就绪队列继续参与调度

??? note "展开答案"

    **参考答案：** D · 将该进程重新插入就绪队列继续参与调度

    被撤销的进程应退出正常调度集合，回收资源并处理退出信息，而不是重新参与CPU调度。

### 自测 8 { #self-8 }

一个静止阻塞进程被执行activate()操作，但其等待的I/O事件尚未完成，该进程将转换为（ ）。

*来源：PPT第76、87页综合辨析*

- A. 活动阻塞态
- B. 活动就绪态
- C. 执行态
- D. 静止就绪态

??? note "展开答案"

    **参考答案：** A · 活动阻塞态

    激活只解除挂起限制，不能自动消除原有阻塞原因，因此转换为活动阻塞态。

### 自测 9 { #self-9 }

【错题复测】PCB中保存的栈指针SP和程序计数器PC属于（ ）。

*来源：上一节第3题变式*

- A. 进程控制信息
- B. 进程调度信息
- C. 处理机状态信息
- D. 进程标志信息

??? note "展开答案"

    **参考答案：** C · 处理机状态信息

    SP、PC、PSW及通用寄存器用于保存和恢复CPU现场，属于处理机状态信息。

### 自测 10 { #self-10 }

【错题复测】系统采用固定PCB池及单链表空闲队列，现有10000个空闲PCB，并已知队列头指针。仅取出队首PCB并更新头指针的时间复杂度为（ ）。

*来源：上一节第7题变式*

- A. O(n)
- B. O(1)
- C. O(log n)
- D. O(n²)

??? note "展开答案"

    **参考答案：** B · O(1)

    摘取队首只涉及固定次数的指针操作，与队列长度无关，因此为O(1)。


下一节：[**同步互斥、临界区和早期实现**](process-mutual-exclusion.md)

*讲解整理自《开始操作系统复习》“第二章第五节：进程控制与原语”。课件页码沿用阅读版合订本。*
