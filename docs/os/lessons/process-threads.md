---
title: 线程与线程实现
course: 操作系统
kind: knowledge
---

# 线程与线程实现

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 为什么要引入线程？

对应课件第 164～165 页。

传统操作系统中的进程具有两个基本属性：

- 拥有资源的独立单位：拥有虚拟地址空间、文件、I/O 设备等资源。
- 调度和分派的基本单位：操作系统以进程为单位分配 CPU。

但将这两个属性都集中在进程上，会导致进程过于庞大，创建、撤销和切换的开销较大，限制系统的并发程度。

因此，现代操作系统将进程的两个基本属性分开。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>传统进程</strong><small>既分配资源，也参与 CPU 调度</small></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>两个基本属性分离</div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>进程</strong><small>资源分配的基本单位</small></div>
    <div class="lesson-flow-node"><strong>线程</strong><small>CPU 调度和分派的基本单位</small></div>
  </div>
</figure>

引入线程后，资源的拥有者与 CPU 的执行实体相分离。

线程（Thread）又称轻量级进程，是进程中的轻型运行实体，可以与其他线程并发执行，并共享所属进程的资源。

**引入线程的根本目的：减少并发执行的时间和空间开销，提高系统并发程度。**

## 线程与进程的关系

对应课件第 166 页。

<figure class="lesson-visual">
  <svg viewBox="0 0 350 235" role="img" aria-label="线程共享所属进程的资源，同时各自保留程序计数器、寄存器和运行栈。">
    <text x="85" y="16" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">单线程进程</text>
    <rect x="3" y="26" width="164" height="198" rx="5" fill="#888888" fill-opacity=".05" stroke="#888888"/>
    <rect x="9" y="35" width="47" height="30" rx="3" fill="#29966D" fill-opacity=".17" stroke="#29966D"/>
    <text x="32.5" y="54" font-size="10" text-anchor="middle" fill="currentColor">代码</text>
    <rect x="60" y="35" width="47" height="30" rx="3" fill="#29966D" fill-opacity=".17" stroke="#29966D"/>
    <text x="83.5" y="54" font-size="10" text-anchor="middle" fill="currentColor">数据</text>
    <rect x="111" y="35" width="47" height="30" rx="3" fill="#29966D" fill-opacity=".17" stroke="#29966D"/>
    <text x="134.5" y="54" font-size="10" text-anchor="middle" fill="currentColor">文件</text>
    <rect x="14" y="80" width="142" height="132" rx="4" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4"/>
    <rect x="22" y="88" width="126" height="25" rx="2" fill="#4D85D4" fill-opacity=".15"/>
    <text x="85" y="104" text-anchor="middle" font-size="10" fill="currentColor">寄存器</text>
    <rect x="22" y="118" width="126" height="25" rx="2" fill="#4D85D4" fill-opacity=".15"/>
    <text x="85" y="134" text-anchor="middle" font-size="10" fill="currentColor">栈</text>
    <path d="M85 148 q-10 8 0 15 t0 15 t0 15" stroke="#4D85D4" stroke-width="2" fill="none"/>
    <text x="85" y="205" text-anchor="middle" font-size="10" fill="currentColor">T1</text>
    <text x="265" y="16" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">多线程进程</text>
    <rect x="183" y="26" width="164" height="198" rx="5" fill="#888888" fill-opacity=".05" stroke="#888888"/>
    <rect x="189" y="35" width="47" height="30" rx="3" fill="#29966D" fill-opacity=".17" stroke="#29966D"/>
    <text x="212.5" y="54" font-size="10" text-anchor="middle" fill="currentColor">代码</text>
    <rect x="240" y="35" width="47" height="30" rx="3" fill="#29966D" fill-opacity=".17" stroke="#29966D"/>
    <text x="263.5" y="54" font-size="10" text-anchor="middle" fill="currentColor">数据</text>
    <rect x="291" y="35" width="47" height="30" rx="3" fill="#29966D" fill-opacity=".17" stroke="#29966D"/>
    <text x="314.5" y="54" font-size="10" text-anchor="middle" fill="currentColor">文件</text>
    <rect x="189" y="80" width="47" height="132" rx="4" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4"/>
    <rect x="192" y="88" width="41" height="25" rx="2" fill="#4D85D4" fill-opacity=".15"/>
    <text x="212.5" y="104" text-anchor="middle" font-size="10" fill="currentColor">寄存器</text>
    <rect x="192" y="118" width="41" height="25" rx="2" fill="#4D85D4" fill-opacity=".15"/>
    <text x="212.5" y="134" text-anchor="middle" font-size="10" fill="currentColor">栈</text>
    <path d="M212 148 q-10 8 0 15 t0 15 t0 15" stroke="#4D85D4" stroke-width="2" fill="none"/>
    <text x="212" y="205" text-anchor="middle" font-size="10" fill="currentColor">T1</text>
    <rect x="240" y="80" width="47" height="132" rx="4" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4"/>
    <rect x="243" y="88" width="41" height="25" rx="2" fill="#4D85D4" fill-opacity=".15"/>
    <text x="263.5" y="104" text-anchor="middle" font-size="10" fill="currentColor">寄存器</text>
    <rect x="243" y="118" width="41" height="25" rx="2" fill="#4D85D4" fill-opacity=".15"/>
    <text x="263.5" y="134" text-anchor="middle" font-size="10" fill="currentColor">栈</text>
    <path d="M263 148 q-10 8 0 15 t0 15 t0 15" stroke="#4D85D4" stroke-width="2" fill="none"/>
    <text x="263" y="205" text-anchor="middle" font-size="10" fill="currentColor">T2</text>
    <rect x="291" y="80" width="47" height="132" rx="4" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4"/>
    <rect x="294" y="88" width="41" height="25" rx="2" fill="#4D85D4" fill-opacity=".15"/>
    <text x="314.5" y="104" text-anchor="middle" font-size="10" fill="currentColor">寄存器</text>
    <rect x="294" y="118" width="41" height="25" rx="2" fill="#4D85D4" fill-opacity=".15"/>
    <text x="314.5" y="134" text-anchor="middle" font-size="10" fill="currentColor">栈</text>
    <path d="M314 148 q-10 8 0 15 t0 15 t0 15" stroke="#4D85D4" stroke-width="2" fill="none"/>
    <text x="314" y="205" text-anchor="middle" font-size="10" fill="currentColor">T3</text>
  </svg>
  <figcaption>线程共享所属进程的资源，同时各自保留程序计数器、寄存器和运行栈。</figcaption>
</figure>

### 哪些资源共享，哪些资源独立？

| 同一进程内的共享资源 | 每个线程独立拥有 |
|---|---|
| 程序代码段 | 程序计数器 PC |
| 数据段、全局变量 | 寄存器执行现场 |
| 堆空间 | 栈空间 |
| 打开的文件 | 线程控制块 TCB |
| 进程地址空间 | 线程标识、运行状态 |

线程必须拥有独立的程序计数器和栈，因为每个线程可能执行不同的函数，或者处于同一函数的不同执行阶段。

例如两个线程同时调用：

```c
void func() {
    int x = 0;   // 普通栈上局部变量
    x++;
}
```

通常每个线程拥有各自的函数调用栈，因此这里的 x 分别属于各次函数调用。

如果改成全局变量：

```c
int x = 0;

void func() {
    x++;
}
```

同一进程中的两个线程访问的是同一个 x，可能产生竞态条件，需要进行同步控制。

注意，线程具有各自的栈，并不意味着线程拥有相互隔离的地址空间。同一进程的线程仍然共享整个进程地址空间。

### 进程与线程的区别

| 比较项 | 进程 | 线程 |
|---|---|---|
| 基本职责 | 资源分配与管理 | 调度与执行 |
| 地址空间 | 通常相互独立 | 共享所属进程的地址空间 |
| 管理结构 | PCB | TCB |
| 并发层次 | 进程之间 | 进程之间及进程内部 |
| 创建、撤销开销 | 较大 | 通常较小 |
| 切换开销 | 较大 | 同进程内通常较小 |
| 通信 | 需要 IPC 等机制 | 可直接通过共享变量通信 |

这张表是本节简答题的核心内容。

在纯用户级线程模型中，操作系统内核仍然以进程等承载实体为调度单位，而线程库负责在其内部调度线程。后面会具体讨论。

## 线程的属性、开销及优势

对应课件第 167 页。

### 线程的属性与管理信息

线程虽不需要独立拥有完整的进程资源，但仍需要维护自身的执行信息。

| 信息 | 作用 |
|---|---|
| 线程控制块 TCB | 描述、管理线程 |
| 寄存器状态 | 保存和恢复执行现场 |
| 堆栈及局部变量 | 支持独立函数调用 |
| 运行状态 | 就绪、执行、阻塞 |
| 优先级 | 用于线程调度 |
| 信号屏蔽信息 | 控制相应信号的处理 |

线程可以创建、撤销其他线程，也可以发生状态转换。

因此，线程是轻量级的，但不是没有管理开销的。

### 引入线程的四个好处

课件明确列出了四点：

| 优势 | 原因 |
|---|---|
| 创建、撤销速度较快 | 不需要重新建立完整的进程资源环境 |
| 同进程内切换速度较快 | 通常不需要切换整个地址空间 |
| 线程间通信方便 | 可以直接访问共享内存和文件 |
| 适合多处理机系统 | 多个线程可以在不同处理器上并行执行 |

这里的多处理机并行能力，需要有相应的线程实现方式和内核调度支持。

例如，一个应用程序可以划分为界面线程、文件读取线程和计算线程。文件读取线程等待 I/O 时，其他线程仍可能继续执行，从而提高程序的响应能力。

---

## 线程的三种实现方式

对应课件第 168 页。

课件将线程实现方式分为三类。

| 实现方式 | 英文简称 | 管理者 |
|---|---|---|
| 内核支持线程 | KST | 操作系统内核 |
| 用户级线程 | ULT | 用户空间线程库 |
| 两者结合 | 混合方式 | 线程库与内核共同管理 |

<figure class="lesson-visual">
  <svg viewBox="0 0 345 224" role="img" aria-label="三种典型映射模型：多对一、一对一、多对多。K 表示内核可调度实体，图中 CPU 调度框不代表只有一颗 CPU。">
    <text x="57" y="13" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">用户级线程</text>
    <rect x="4" y="26" width="106" height="75" rx="4" fill="#4D85D4" fill-opacity=".07" stroke="#4D85D4" stroke-opacity=".5"/>
    <circle cx="24" cy="47" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="24" y="51" font-size="9" text-anchor="middle" fill="currentColor">T1</text>
    <path d="M24 59 L57 124" stroke="#8191A3" stroke-width="1.3" fill="none"/>
    <circle cx="57" cy="47" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="57" y="51" font-size="9" text-anchor="middle" fill="currentColor">T2</text>
    <path d="M57 59 L57 124" stroke="#8191A3" stroke-width="1.3" fill="none"/>
    <circle cx="90" cy="47" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="90" y="51" font-size="9" text-anchor="middle" fill="currentColor">T3</text>
    <path d="M90 59 L57 124" stroke="#8191A3" stroke-width="1.3" fill="none"/>
    <text x="57" y="90" text-anchor="middle" font-size="10" fill="currentColor">线程库</text>
    <circle cx="57" cy="136" r="12" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="57" y="140" text-anchor="middle" font-size="9" fill="currentColor">K</text>
    <path d="M57 148 L57 188" stroke="#8191A3" fill="none"/>
    <rect x="21" y="188" width="72" height="28" rx="4" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="57" y="206" text-anchor="middle" font-size="10" fill="currentColor">CPU 调度</text>
    <text x="172" y="13" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">内核支持线程</text>
    <rect x="119" y="26" width="106" height="75" rx="4" fill="#4D85D4" fill-opacity=".07" stroke="#4D85D4" stroke-opacity=".5"/>
    <circle cx="139" cy="47" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="139" y="51" font-size="9" text-anchor="middle" fill="currentColor">T1</text>
    <path d="M139 59 L139 124" stroke="#8191A3" stroke-width="1.3" fill="none"/>
    <circle cx="172" cy="47" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="172" y="51" font-size="9" text-anchor="middle" fill="currentColor">T2</text>
    <path d="M172 59 L172 124" stroke="#8191A3" stroke-width="1.3" fill="none"/>
    <circle cx="205" cy="47" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="205" y="51" font-size="9" text-anchor="middle" fill="currentColor">T3</text>
    <path d="M205 59 L205 124" stroke="#8191A3" stroke-width="1.3" fill="none"/>
    <text x="172" y="90" text-anchor="middle" font-size="10" fill="currentColor">应用程序</text>
    <circle cx="139" cy="136" r="12" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="139" y="140" text-anchor="middle" font-size="9" fill="currentColor">K</text>
    <path d="M139 148 L172 188" stroke="#8191A3" fill="none"/>
    <circle cx="172" cy="136" r="12" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="172" y="140" text-anchor="middle" font-size="9" fill="currentColor">K</text>
    <path d="M172 148 L172 188" stroke="#8191A3" fill="none"/>
    <circle cx="205" cy="136" r="12" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="205" y="140" text-anchor="middle" font-size="9" fill="currentColor">K</text>
    <path d="M205 148 L172 188" stroke="#8191A3" fill="none"/>
    <rect x="136" y="188" width="72" height="28" rx="4" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="172" y="206" text-anchor="middle" font-size="10" fill="currentColor">CPU 调度</text>
    <text x="287" y="13" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">混合方式</text>
    <rect x="234" y="26" width="106" height="75" rx="4" fill="#4D85D4" fill-opacity=".07" stroke="#4D85D4" stroke-opacity=".5"/>
    <circle cx="254" cy="47" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="254" y="51" font-size="9" text-anchor="middle" fill="currentColor">T1</text>
    <path d="M254 59 L262 124" stroke="#8191A3" stroke-width="1.3" fill="none"/>
    <circle cx="287" cy="47" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="287" y="51" font-size="9" text-anchor="middle" fill="currentColor">T2</text>
    <path d="M287 59 L295 124" stroke="#8191A3" stroke-width="1.3" fill="none"/>
    <circle cx="320" cy="47" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="320" y="51" font-size="9" text-anchor="middle" fill="currentColor">T3</text>
    <path d="M320 59 L295 124" stroke="#8191A3" stroke-width="1.3" fill="none"/>
    <text x="287" y="90" text-anchor="middle" font-size="10" fill="currentColor">线程库</text>
    <circle cx="262" cy="136" r="12" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="262" y="140" text-anchor="middle" font-size="9" fill="currentColor">K</text>
    <path d="M262 148 L287 188" stroke="#8191A3" fill="none"/>
    <circle cx="295" cy="136" r="12" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="295" y="140" text-anchor="middle" font-size="9" fill="currentColor">K</text>
    <path d="M295 148 L287 188" stroke="#8191A3" fill="none"/>
    <rect x="251" y="188" width="72" height="28" rx="4" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="287" y="206" text-anchor="middle" font-size="10" fill="currentColor">CPU 调度</text>
    <path d="M0 110 H345 M0 169 H345" stroke="#888888" stroke-dasharray="4 3" opacity=".6"/>
  </svg>
  <figcaption>三种典型映射模型：多对一、一对一、多对多。K 表示内核可调度实体，图中 CPU 调度框不代表只有一颗 CPU。</figcaption>
</figure>

课件中列举了 Windows 2000/XP、Macintosh、OS/2、Solaris、Linux 等历史系统实例。复习时以实现原理为主，不需要记忆这些较早的系统版本分类。

## 内核支持线程（KST）

对应课件第 169～171 页。

Kernel Supported Threads 指在操作系统内核支持下运行的线程。

### 基本工作方式

内核负责线程的创建、撤销、切换和调度等操作，并在内核空间为每个内核支持线程建立 TCB。

因此，内核能够感知每个线程的存在，并以线程为单位分配处理机。

### 优缺点

| 优点 | 缺点 |
|---|---|
| 同一进程中的多个线程可以在多个处理器上并行执行 | 线程管理需要内核支持 |
| 一个线程阻塞，不必导致整个进程阻塞 | 同进程内线程切换需要进入内核，开销较大 |
| 内核例程本身也可以采用多线程 | 相比纯用户级线程，管理成本较高 |

其中最重要的是：**阻塞发生在线程一级，而不是整个进程一级。**

## 用户级线程（ULT）

对应课件第 172～175 页。

User Level Threads 由用户空间中的线程库负责管理，线程控制块也设置在用户空间。

在课件介绍的纯用户级线程模型下，内核不知道进程内部各个用户级线程的存在，只对进程等承载实体进行调度。

进程获得 CPU 后，由线程库决定运行哪个用户级线程。

### 优点

- 同进程内线程切换不需要调用内核，速度较快。
- 应用程序可以采用适合自身需求的线程调度算法。
- 对操作系统内核的线程支持要求较低，具有较好的可移植性。

### 缺点

纯多对一的用户级线程模型存在两个重要缺陷。

第一，当一个用户级线程执行阻塞式系统调用，导致其整个承载实体被阻塞时，其他用户级线程也无法继续执行。

第二，内核只能将处理器分配给该承载实体，不能将其中多个用户级线程分别调度到多个处理器上并行执行。

### 同一个进程内的一次阻塞调用

多对一 ULT 模型中，线程 A 的阻塞系统调用会让承载它的唯一内核调度实体阻塞，用户线程 B 也无法继续运行。若 A 和 B 分别对应可独立调度的内核线程，A 阻塞时 B 仍可进入就绪队列等待 CPU。

## ULT 与 KST 的 CPU 时间分配（课件计算例题）

对应课件第 170、173 页。

假设系统中有两个进程：

进程 A 只有一个线程，进程 B 有 100 个线程。所有线程始终就绪，采用等时间片轮转调度。

### 使用内核支持线程 KST

内核以线程为单位分配 CPU。

每个线程获得相同的 CPU 时间，因此：

$$
CPU_A:CPU_B=1:100
$$

B 进程整体获得的 CPU 时间是 A 进程的 100 倍。

### 使用纯用户级线程 ULT

内核以进程为单位分配 CPU。

进程 A 和 B 各获得一半 CPU 时间，B 内部的 100 个线程再平分所属进程的时间。

因此：

$$
CPU_A:CPU_B=1:1
$$

但 A 中的单个线程与 B 中的单个线程相比，其 CPU 时间之比为：

$$
T_A:T_{B_i}=100:1
$$

### 先确定调度器看得见谁

若两个进程由内核按同优先级轮转，每个进程各有 50%。其中有 5 个同等优先级 ULT 的进程，在它获得的 50% 时间里再轮转，每个 ULT 平均约占总时间的 10%。如果内核直接轮转 1+5 个同等条件的 KST，每个 KST 平均约占 1/6。

## 两种线程的比较

| 比较项 | 用户级线程 ULT | 内核支持线程 KST |
|---|---|---|
| 管理者 | 用户空间线程库 | 操作系统内核 |
| TCB 位置 | 用户空间 | 内核空间 |
| 内核是否感知线程 | 否 | 是 |
| 内核调度单位 | 进程等承载实体 | 线程 |
| 线程切换 | 不需要调用内核 | 需要内核支持 |
| 切换开销 | 较小 | 相对较大 |
| 一个线程发生阻塞式系统调用 | 可能导致整个承载实体阻塞 | 不必阻塞其他线程 |
| 同进程多线程能否在多核上并行 | 不能（纯多对一） | 可以 |
| 调度策略 | 线程库自行选择 | 由内核决定 |

记忆方法：ULT 的优势是管理轻便、切换快；KST 的优势是阻塞独立、能够充分利用多核。

## Solaris 的混合线程机制

对应课件第 174 页。

老师 PPT 展示了早期 Solaris 系统中用户级线程、轻型线程（LWP）、内核级线程与处理器之间的映射关系。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 224" role="img" aria-label="依据课件第174页简化为一个多对多映射示例，并非固定线程绑定关系。">
    <rect x="28" y="7" width="56" height="28" rx="4" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="56" y="25" font-size="11" text-anchor="middle" fill="currentColor">ULT 1</text>
    <path d="M56 35 L105 68" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="104" y="7" width="56" height="28" rx="4" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="132" y="25" font-size="11" text-anchor="middle" fill="currentColor">ULT 2</text>
    <path d="M132 35 L105 68" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="180" y="7" width="56" height="28" rx="4" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="208" y="25" font-size="11" text-anchor="middle" fill="currentColor">ULT 3</text>
    <path d="M208 35 L235 68" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="256" y="7" width="56" height="28" rx="4" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="284" y="25" font-size="11" text-anchor="middle" fill="currentColor">ULT 4</text>
    <path d="M284 35 L235 68" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="67" y="68" width="76" height="30" rx="4" fill="#C18845" fill-opacity=".14" stroke="#C18845"/>
    <text x="105" y="87" text-anchor="middle" font-size="11" fill="currentColor">LWP 1</text>
    <path d="M105 98 V125" stroke="#8191A3"/>
    <rect x="67" y="125" width="76" height="30" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="105" y="144" text-anchor="middle" font-size="11" fill="currentColor">KST 1</text>
    <path d="M105 155 V186" stroke="#8191A3"/>
    <rect x="67" y="186" width="76" height="30" rx="4" fill="#888888" fill-opacity=".09" stroke="#888888"/>
    <text x="105" y="205" text-anchor="middle" font-size="11" fill="currentColor">CPU 1</text>
    <rect x="197" y="68" width="76" height="30" rx="4" fill="#C18845" fill-opacity=".14" stroke="#C18845"/>
    <text x="235" y="87" text-anchor="middle" font-size="11" fill="currentColor">LWP 2</text>
    <path d="M235 98 V125" stroke="#8191A3"/>
    <rect x="197" y="125" width="76" height="30" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="235" y="144" text-anchor="middle" font-size="11" fill="currentColor">KST 2</text>
    <path d="M235 155 V186" stroke="#8191A3"/>
    <rect x="197" y="186" width="76" height="30" rx="4" fill="#888888" fill-opacity=".09" stroke="#888888"/>
    <text x="235" y="205" text-anchor="middle" font-size="11" fill="currentColor">CPU 2</text>
    <path d="M0 112 H340 M0 173 H340" stroke="#888888" stroke-dasharray="4 3" opacity=".5"/>
  </svg>
  <figcaption>依据课件第174页简化为一个多对多映射示例，并非固定线程绑定关系。</figcaption>
</figure>

其基本思想是将多个用户级线程映射到若干内核可调度实体上，兼顾用户空间线程管理的灵活性与多处理器并行能力。

这部分了解即可。课件属于 2014 年版本，具体操作系统的现代线程实现不一定继续采用其中列举的历史模型。

---

## 第二章原作业及本校往年简答题

以下三道原作业均来自课程作业汇编第 3 页。答案按照考试书写需要进行压缩。

第二章原作业第19题
**为什么要在 OS 中引入线程？**

??? note "展开讲解或参考解"

    为了减少程序并发执行的时间和空间开销，提高系统的并发程度。引入线程后，进程作为资源分配的基本单位，线程作为调度和分派的基本单位，从而降低创建、撤销和切换的开销，方便线程间通信，并充分利用多处理机系统。
    得分关键词：降低开销、提高并发度、资源分配与调度分离

第二章原作业第20题
**试说明线程具有哪些属性？**

??? note "展开讲解或参考解"

    （1）线程是轻型执行实体，具有自己的线程标识、运行状态、寄存器及栈。（2）线程是调度和分派的基本单位。（3）多个线程能够并发执行，具备条件时可以并行执行。（4）同一进程中的线程共享该进程的地址空间、代码及文件等资源。
    得分关键词：轻型实体、独立调度、并发执行、共享进程资源

第二章原作业第23题
**何谓用户级线程和内核支持线程？**

??? note "展开讲解或参考解"

    用户级线程由用户空间中的线程库管理，其创建、撤销和切换等操作无须内核支持，TCB位于用户空间。内核支持线程由操作系统内核管理，其创建、撤销、切换和调度均依靠内核实现，TCB位于内核空间。
    得分关键词：线程库与内核、TCB位置、是否需要内核支持

2021—2022学年B卷 · 简答题第1题（5分）
**试比较进程和线程的区别和联系。**

??? note "展开讲解或参考解"

    区别：（1）进程是资源分配的基本单位，线程是调度和分派的基本单位。（2）进程通常拥有独立的地址空间，同一进程中的线程共享地址空间。（3）线程的创建、撤销和同进程内切换开销通常比进程小。（4）进程间通信需要IPC机制，同一进程内线程可以通过共享数据通信。联系：线程是进程中的执行实体，一个进程可以包含多个线程，这些线程共享进程资源并可并发执行。
    得分关键词：调度、资源、开销、通信、包含关系

至此，第二章全部七道原课后作业均已覆盖。

## 本节考前速记

| 知识点 | 核心结论 |
|---|---|
| 引入线程 | 降低并发开销，提高并发度 |
| 进程 | 资源分配的基本单位 |
| 线程 | 调度和分派的基本单位 |
| 线程共享 | 代码、数据、文件、地址空间 |
| 线程独立 | PC、寄存器、栈、TCB |
| ULT | 用户级线程库管理 |
| KST | 内核管理 |
| ULT 最大优势 | 切换不需要调用内核 |
| KST 最大优势 | 独立阻塞、多核并行 |
| 纯 ULT 轮转调度 | 内核以进程为单位分配 CPU |
| KST 轮转调度 | 内核以线程为单位分配 CPU |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

在引入线程的系统中，进程是资源分配的基本单位，线程是调度和分派的基本单位。

*来源：2014—2015学年A卷 · 判断题第3题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    引入线程的核心思想就是将传统进程的资源分配属性与调度执行属性分离。

### 自测 2 { #self-2 }

引入线程的主要目的是（ ）。

*来源：原作业第19题变式*

- A. 使所有进程拥有同一个地址空间
- B. 彻底消除进程切换
- C. 提高磁盘存储容量
- D. 减少并发执行的开销，提高系统并发程度

??? note "展开答案"

    **参考答案：** D · 减少并发执行的开销，提高系统并发程度

    通过轻量级执行实体共享所属进程资源，降低创建、撤销和切换开销。

### 自测 3 { #self-3 }

同一进程中的多个线程通常不会共同使用同一份执行信息的是（ ）。

*来源：PPT第166～167页*

- A. 程序代码
- B. 打开的文件
- C. 程序计数器及寄存器执行现场
- D. 全局变量

??? note "展开答案"

    **参考答案：** C · 程序计数器及寄存器执行现场

    每个线程需要独立的程序计数器、寄存器现场和栈，但共享所属进程的代码、数据和文件。

### 自测 4 { #self-4 }

下列关于进程和线程的叙述中，正确的是（ ）。

*来源：2022年宣城校区A卷 · 选择题第5题*

- A. 不管系统是否支持线程，进程都是资源分配的基本单位
- B. 线程是资源分配的基本单位，进程是调度的基本单位
- C. 系统级线程和用户级线程的切换都需要内核的支持
- D. 同一进程中的各个线程拥有各自不同的地址空间

??? note "展开答案"

    **参考答案：** A · 不管系统是否支持线程，进程都是资源分配的基本单位

    按照教材模型，进程仍是资源分配的基本单位。用户级线程的切换不需要内核支持，同进程内线程共享地址空间。

### 自测 5 { #self-5 }

同一进程内的多个线程分别拥有自己的栈，因此它们拥有完全相互隔离的虚拟地址空间。

*来源：PPT第166页概念辨析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    独立的栈与独立的地址空间是不同概念。多个线程的栈仍然处于同一进程的共享地址空间中。

### 自测 6 { #self-6 }

在同时具有进程和线程（内核级）的系统中，线程是系统进行独立调度和执行的基本单位，而进程则是拥有资源的基本单位。

*来源：2022—2023学年A卷 · 判断题第4题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    内核支持线程由内核直接调度，所属进程负责拥有和管理相关资源。

### 自测 7 { #self-7 }

用户级线程的线程控制块TCB通常设置在（ ）。

*来源：PPT第169、172页*

- A. 磁盘交换区
- B. CPU的通用寄存器中
- C. 内核空间
- D. 用户空间

??? note "展开答案"

    **参考答案：** D · 用户空间

    ULT由用户空间的线程库维护，因此其TCB位于用户空间。KST的TCB由内核维护。

### 自测 8 { #self-8 }

在纯多对一用户级线程模型中，某个线程执行阻塞式系统调用，导致其承载实体被阻塞，则（ ）。

*来源：PPT第175页*

- A. 只有当前线程可能阻塞，其他线程一定继续执行
- B. 同一承载实体中的其他用户级线程也无法继续执行
- C. 所有其他进程同时阻塞
- D. 所有线程立即被撤销

??? note "展开答案"

    **参考答案：** B · 同一承载实体中的其他用户级线程也无法继续执行

    内核只感知承载实体，不知道其中各个ULT的存在，因此其阻塞会影响内部其他用户级线程。

### 自测 9 { #self-9 }

下列哪一项是内核支持线程相对于纯用户级线程的重要优势？

*来源：PPT第171页*

- A. 同进程内线程切换完全不需要内核
- B. 不需要维护TCB
- C. 同进程内多个线程可以在不同CPU核心上并行执行
- D. 一个线程阻塞后必然使整个进程阻塞

??? note "展开答案"

    **参考答案：** C · 同进程内多个线程可以在不同CPU核心上并行执行

    KST由内核分别调度，可利用多核并行执行，且阻塞可以在线程一级完成。

### 自测 10 { #self-10 }

单核系统采用等时间片的内核线程轮转调度。进程A有2个KST，进程B有8个KST，所有线程持续就绪。A、B两个进程整体获得的CPU时间之比为（ ）。

*来源：PPT第170页计算变式*

- A. 1:4
- B. 1:1
- C. 4:1
- D. 1:8

??? note "展开答案"

    **参考答案：** A · 1:4

    内核以线程为单位公平分配时间，因此两个进程整体的时间比例为2:8，即1:4。

### 自测 11 { #self-11 }

单核系统采用纯多对一ULT模型，进程A有2个线程，进程B有8个线程。内核对两个进程公平轮转，各进程内部也公平轮转，则A中单个线程与B中单个线程获得的CPU时间之比为（ ）。

*来源：PPT第173页计算变式*

- A. 1:4
- B. 1:1
- C. 1:8
- D. 4:1

??? note "展开答案"

    **参考答案：** D · 4:1

    两个进程各获得一半CPU时间。A单线程获得1/4，B单线程获得1/16，比例为4:1。

### 自测 12 { #self-12 }

早期Solaris系统采用的混合线程机制，其基本思想是（ ）。

*来源：PPT第174页*

- A. 取消所有用户级线程
- B. 将多个用户级线程映射到若干内核可调度实体
- C. 每个进程只能包含一个线程
- D. 内核完全不参与线程执行

??? note "展开答案"

    **参考答案：** B · 将多个用户级线程映射到若干内核可调度实体

    混合模型利用线程库管理用户级线程，并通过内核可调度实体获得CPU执行机会。


*讲解整理自《开始操作系统复习》“第二章第十三节：线程（Thread）”。课件页码沿用阅读版合订本。*
