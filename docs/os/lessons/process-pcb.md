---
title: 进程控制块 PCB 及组织方式
course: 操作系统
kind: knowledge
---

# 进程控制块 PCB 及组织方式

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 进程控制块的基本概念

对应课件第 77 页。

进程控制块（Process Control Block，PCB）是操作系统用于描述和管理进程的数据结构，存放于操作系统内核空间中。

上一节已经学习过进程实体的三个组成部分：

$$
\text{进程实体}=\text{程序段}+\text{数据段}+\text{PCB}
$$

<figure class="lesson-visual">
  <svg viewBox="0 0 340 245" role="img" aria-label="根据课件第77页简化重绘，操作系统通过PCB管理各个进程。">
    <text x="170" y="16" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">内存中的进程与 PCB</text>
    <rect x="5" y="27" width="330" height="110" rx="5" fill="#4D85D4" fill-opacity=".06" stroke="#4D85D4" stroke-opacity=".5"/>
    <text x="15" y="42" font-size="10" fill="currentColor">用户空间</text>
    <rect x="15" y="54" width="98" height="71" rx="4" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="64" y="72" text-anchor="middle" font-size="12" fill="currentColor">进程 1</text>
    <text x="64" y="93" text-anchor="middle" font-size="11" fill="currentColor">程序段</text>
    <text x="64" y="111" text-anchor="middle" font-size="11" fill="currentColor">数据段</text>
    <path d="M64 125 V181" stroke="#7790AC" stroke-width="1.5" stroke-dasharray="4 3"/>
    <rect x="121" y="54" width="98" height="71" rx="4" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="170" y="72" text-anchor="middle" font-size="12" fill="currentColor">进程 2</text>
    <text x="170" y="93" text-anchor="middle" font-size="11" fill="currentColor">程序段</text>
    <text x="170" y="111" text-anchor="middle" font-size="11" fill="currentColor">数据段</text>
    <path d="M170 125 V181" stroke="#7790AC" stroke-width="1.5" stroke-dasharray="4 3"/>
    <rect x="227" y="54" width="98" height="71" rx="4" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="276" y="72" text-anchor="middle" font-size="12" fill="currentColor">进程 3</text>
    <text x="276" y="93" text-anchor="middle" font-size="11" fill="currentColor">程序段</text>
    <text x="276" y="111" text-anchor="middle" font-size="11" fill="currentColor">数据段</text>
    <path d="M276 125 V181" stroke="#7790AC" stroke-width="1.5" stroke-dasharray="4 3"/>
    <rect x="5" y="153" width="330" height="87" rx="5" fill="#9270C2" fill-opacity=".08" stroke="#9270C2" stroke-opacity=".6"/>
    <text x="15" y="169" font-size="10" fill="currentColor">操作系统内核空间</text>
    <rect x="15" y="181" width="98" height="43" rx="4" fill="#9270C2" fill-opacity=".22" stroke="#9270C2"/>
    <text x="64" y="207" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">PCB 1</text>
    <rect x="121" y="181" width="98" height="43" rx="4" fill="#9270C2" fill-opacity=".22" stroke="#9270C2"/>
    <text x="170" y="207" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">PCB 2</text>
    <rect x="227" y="181" width="98" height="43" rx="4" fill="#9270C2" fill-opacity=".22" stroke="#9270C2"/>
    <text x="276" y="207" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">PCB 3</text>
  </svg>
  <figcaption>根据课件第77页简化重绘，操作系统通过PCB管理各个进程。</figcaption>
</figure>

PCB 有三个必须记住的结论：

- PCB 是操作系统管理进程的数据结构。
- PCB 是进程存在的唯一标志。
- PCB 位于操作系统内核中，普通用户程序不能直接修改它。

创建进程时，操作系统需要建立相应的 PCB；进程运行过程中不断更新 PCB；进程被彻底回收时，相应的 PCB 也被回收。

## PCB 的四大组成部分

对应课件第 78 页。

Process Control Block

① 进程标志符

进程标识符（PID）

进程名

回答：这是哪个进程？

② 处理机状态

程序计数器 PC

通用寄存器

程序状态字 PSW

栈指针

回答：进程执行到哪里了？

③ 进程调度信息

当前状态

进程优先级

已执行时间

等待事件

回答：何时允许该进程运行？

④ 进程控制信息

程序与数据地址

资源清单

家族关系

队列链接指针等

回答：进程有哪些资源和管理关系？

### 进程标志符

用于唯一标识进程，例如 PID（Process Identifier）。

两个进程即使运行同一个程序，也需要拥有各自的进程标识及管理信息。

### 处理机状态

用于保存进程的 CPU 执行现场，主要包括程序计数器、通用寄存器、程序状态字和栈指针等。

这部分信息是实现进程切换的基础。

### 进程调度信息

用于决定进程何时获得处理机，包括当前状态、优先级、运行时间以及等待事件等。

例如优先级调度算法需要读取 PCB 中的优先级信息。

### 进程控制信息

用于记录进程的资源占用和控制关系，包括程序与数据地址、资源清单、父子进程关系及队列链接指针等。

**易错字段分类：**

| 字段 | 所属类别 |
|---|---|
| PID、进程名 | 进程标志符 |
| PC、PSW、CPU 寄存器 | 处理机状态 |
| 当前进程状态、优先级 | 进程调度信息 |
| 资源清单、内存地址、家族关系 | 进程控制信息 |

尤其注意，进程的就绪、执行、阻塞状态属于进程调度信息，不等同于处理机状态信息。

## PCB 如何支持进程切换？

这是老师课堂上对 PCB 中处理机状态信息的补充讲解。

假设 CPU 正在执行进程 A，时间片用完后切换到进程 B。

<div class="lesson-lab" data-lesson-steps aria-label="进程上下文切换演示">
  <p><strong>进程上下文切换演示</strong></p>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p>A 正在运行。CPU 的 PC = 0x1040，R1 = 15。</p></div>
  <div class="lesson-step" data-step><p>A 用完时间片。内核把 PC = 0x1040、R1 = 15 保存到与 A 的 PCB 关联的现场记录。</p></div>
  <div class="lesson-step" data-step><p>A 回到就绪队列，调度器选择 B。</p></div>
  <div class="lesson-step" data-step><p>内核加载 B 保存的现场。CPU 的 PC 变为 0x2080，R1 变为 32。</p></div>
  <div class="lesson-step" data-step><p>B 从保存的 PC 继续运行。之后 A 被再次选中时，也可以从自己保存的位置继续。</p></div>
</div>

寄存器数值为自编示例。实际系统的现场可能保存在内核栈等与PCB关联的结构中。

<figure class="lesson-visual">
  <strong>切换前：A 正在执行</strong>
  <svg viewBox="0 0 340 222" role="img" aria-label="切换前：A 正在执行">
    <rect x="100" y="6" width="140" height="75" rx="6" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="170" y="24" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">CPU 寄存器</text>
    <text x="170" y="44" font-size="12" text-anchor="middle" fill="currentColor">PC = 0x1040</text>
    <text x="170" y="62" font-size="11" text-anchor="middle" fill="currentColor">R1 = 15</text>
    <rect x="6" y="133" width="153" height="83" rx="5" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <rect x="181" y="133" width="153" height="83" rx="5" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="82" y="151" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">PCB A</text>
    <text x="257" y="151" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">PCB B</text>
    <text x="82" y="173" font-size="11" text-anchor="middle" fill="currentColor">PC = 旧现场</text>
    <text x="82" y="191" font-size="11" text-anchor="middle" fill="currentColor">R1 = 旧值</text>
    <text x="257" y="173" font-size="11" text-anchor="middle" fill="currentColor">PC = 0x2080</text>
    <text x="257" y="191" font-size="11" text-anchor="middle" fill="currentColor">R1 = 32</text>
    <path d="M127 81 L82 133 m-1 -9 l1 9 l9 -2" fill="none" stroke="#4D85D4" stroke-width="1.2" opacity="0.2"/>
    <path d="M257 133 L213 81 m1 9 l-1 -9 l9 2" fill="none" stroke="#29966D" stroke-width="1.2" opacity="0.2"/>
    <text x="60" y="105" font-size="10" fill="currentColor" opacity="0.4">保存现场</text>
    <text x="249" y="105" font-size="10" fill="currentColor" opacity="0.4">恢复现场</text>
  </svg>
</figure>

<figure class="lesson-visual">
  <strong>切换后：恢复 B 的寄存器</strong>
  <svg viewBox="0 0 340 222" role="img" aria-label="切换后：恢复 B 的寄存器">
    <rect x="100" y="6" width="140" height="75" rx="6" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="170" y="24" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">CPU 寄存器</text>
    <text x="170" y="44" font-size="12" text-anchor="middle" fill="currentColor">PC = 0x2080</text>
    <text x="170" y="62" font-size="11" text-anchor="middle" fill="currentColor">R1 = 32</text>
    <rect x="6" y="133" width="153" height="83" rx="5" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <rect x="181" y="133" width="153" height="83" rx="5" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="82" y="151" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">PCB A</text>
    <text x="257" y="151" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">PCB B</text>
    <text x="82" y="173" font-size="11" text-anchor="middle" fill="currentColor">PC = 0x1040</text>
    <text x="82" y="191" font-size="11" text-anchor="middle" fill="currentColor">R1 = 15</text>
    <text x="257" y="173" font-size="11" text-anchor="middle" fill="currentColor">PC = 0x2080</text>
    <text x="257" y="191" font-size="11" text-anchor="middle" fill="currentColor">R1 = 32</text>
    <path d="M127 81 L82 133 m-1 -9 l1 9 l9 -2" fill="none" stroke="#4D85D4" stroke-width="1.2" opacity="0.2"/>
    <path d="M257 133 L213 81 m1 9 l-1 -9 l9 2" fill="none" stroke="#29966D" stroke-width="1.2" opacity="0.2"/>
    <text x="60" y="105" font-size="10" fill="currentColor" opacity="0.4">保存现场</text>
    <text x="249" y="105" font-size="10" fill="currentColor" opacity="0.4">恢复现场</text>
  </svg>
</figure>

上下文切换（Context Switch）的基本过程就是保存旧进程现场，恢复新进程现场。

如果没有保存执行现场，进程重新获得 CPU 时，就无法知道自己之前执行到了什么位置。

## 课件中的实际任务控制块代码

对应课件第 79 页。

课件展示了一段嵌入式实时操作系统风格的 `OS_TCB`（Task Control Block，任务控制块）结构体代码。

以下提取其中有代表性的字段，不需要背诵完整源代码。

| 结构体字段 | 作用 |
|---|---|
| `OSTCBStkPtr` | 当前栈顶指针 |
| `OSTCBStkBottom` | 栈底指针 |
| `OSTCBStkSize` | 栈大小 |
| `OSTCBId` | 任务标识符 |
| `OSTCBNext` | 指向下一个 TCB |
| `OSTCBPrev` | 指向上一个 TCB |
| `OSTCBDly` | 延时或等待超时计数 |
| `OSTCBStat` | 任务状态 |
| `OSTCBPrio` | 任务优先级 |

课件还展示了事件控制块指针、消息指针、就绪表索引及位掩码、任务删除请求等字段。

这一页的目的不是考查具体 C 语言成员名称，而是说明：**教材中的 PCB 在实际操作系统中就是具体的数据结构。**

尤其是 `OSTCBNext` 和 `OSTCBPrev`，体现了操作系统可以通过链表组织大量任务控制块。

## PCB 的三种组织方式

当系统中存在大量进程时，操作系统需要组织和管理所有 PCB，以便快速创建进程、查找进程、进行调度和转换状态。

老师介绍了三种方案：线性方式、链接方式和索引方式。

### 线性方式（Linear）

课堂笔记中也称为数组式组织方案。

将所有 PCB 集中存放在一张线性表中，操作系统记录该表的首地址。

PCB 表首址指向 PCB[0]。该示例线性表中的状态按下标连续排列。

| 下标 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 状态 | 执行 | 就绪 | 空闲 | 阻塞 | 就绪 | 空闲 | 阻塞 | 空闲 |

不同状态的PCB混合存放，需要逐项检查才能找出所有就绪进程。

按照老师课堂介绍的固定数组方案，系统可以提前申请所有 PCB 的空间。

创建进程时寻找一个空白表项，删除进程时将相应表项重新标记为空闲。

| 优点 | 缺点 |
|---|---|
| 结构简单，容易实现 | 查找特定状态的进程需要遍历 |
| 预分配方案避免频繁动态申请空间 | 固定数组可能限制进程数量 |

假设 PCB 表中有 n 个表项，在没有额外索引的情况下，扫描整个 PCB 表的时间复杂度为：

$$
O(n)
$$

### 链接方式（Linking）

对应课件第 80 页。

链接方式在 PCB 中增加链接指针，将处于相同状态或等待同类事件的进程组织成不同队列，并设置相应的队列头指针。

<figure class="lesson-visual lesson-layout">
  <div class="lesson-layout-row">
    <div class="lesson-flow-node lesson-flow-focus">执行指针</div><div class="lesson-flow-node">→ PCB5</div>
  </div>
  <div class="lesson-layout-row">
    <div class="lesson-flow-node lesson-flow-focus">就绪队列</div><div class="lesson-flow-node">→ PCB1 → PCB4 → PCB8 → 空</div>
  </div>
  <div class="lesson-layout-row">
    <div class="lesson-flow-node lesson-flow-focus">阻塞队列</div><div class="lesson-flow-node">→ PCB2 → PCB3 → 空</div>
  </div>
  <div class="lesson-layout-row">
    <div class="lesson-flow-node lesson-flow-focus">空闲队列</div><div class="lesson-flow-node">→ PCB6 → PCB7 → PCB9 → 空</div>
  </div>
  <figcaption>根据课件第 80 页的链接队列结构简化绘制。箭头表示队头指针和 PCB 的后继指针。</figcaption>
</figure>

这种方式下，操作系统不必遍历所有 PCB，就可以直接找到就绪队列、阻塞队列以及空闲队列。

例如创建进程时，直接从空闲队列头部取出一个空白 PCB。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 163" role="img" aria-label="直接修改空闲链队头指针，摘取首个 PCB 的时间不随队列长度增长。">
    <text x="5" y="14" font-size="11" fill="currentColor">操作前</text>
    <text x="8" y="47" font-size="11" fill="currentColor">head</text>
    <rect x="75" y="27" width="70" height="32" rx="4" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="110" y="47" text-anchor="middle" font-size="11" fill="currentColor">PCB1</text>
    <path d="M145 43 h20 m-5 -4 l5 4 l-5 4" stroke="currentColor" opacity=".6" fill="none"/>
    <rect x="166" y="27" width="70" height="32" rx="4" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="201" y="47" text-anchor="middle" font-size="11" fill="currentColor">PCB2</text>
    <path d="M236 43 h20 m-5 -4 l5 4 l-5 4" stroke="currentColor" opacity=".6" fill="none"/>
    <rect x="257" y="27" width="70" height="32" rx="4" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="292" y="47" text-anchor="middle" font-size="11" fill="currentColor">PCB3</text>
    <path d="M41 43 H75 m-5 -4 l5 4 l-5 4" stroke="#29966D" stroke-width="1.7" fill="none"/>
    <text x="5" y="94" font-size="11" fill="currentColor">操作后</text>
    <text x="8" y="127" font-size="11" fill="currentColor">head</text>
    <rect x="75" y="107" width="70" height="32" rx="4" fill="#888888" fill-opacity=".08" stroke="#888888" stroke-dasharray="4 3"/>
    <text x="110" y="127" text-anchor="middle" font-size="11" fill="currentColor">PCB1</text>
    <rect x="166" y="107" width="70" height="32" rx="4" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="201" y="127" text-anchor="middle" font-size="11" fill="currentColor">PCB2</text>
    <path d="M236 123 h20 m-5 -4 l5 4 l-5 4" stroke="currentColor" opacity=".6" fill="none"/>
    <rect x="257" y="107" width="70" height="32" rx="4" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="292" y="127" text-anchor="middle" font-size="11" fill="currentColor">PCB3</text>
    <path d="M41 123 V101 H201 V107 m-4 -5 l4 5 l4 -5" stroke="#29966D" stroke-width="1.7" fill="none"/>
    <text x="110" y="153" text-anchor="middle" font-size="10" fill="currentColor">已摘取</text>
  </svg>
  <figcaption>直接修改空闲链队头指针，摘取首个 PCB 的时间不随队列长度增长。</figcaption>
</figure>

当进程发生状态转换时，可以将对应 PCB 从原队列移出，再插入目标队列。

### 顺着一次 I/O 看 PCB 如何移动

进程从就绪队头被调度后进入运行状态。它发起需要等待的 I/O 时，系统记录阻塞状态，并把 PCB 挂到对应的等待队列。中断处理确认设备完成操作后，系统将对应 PCB 从阻塞队列摘下插入就绪队列。

### 索引方式（Indexing）

对应课件第 81 页。

系统建立若干索引表，分别记录不同状态下 PCB 的位置。

与链接方式不同，它不依赖每个 PCB 中的 next 指针将同状态进程串起来，而是通过独立索引表定位 PCB。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 270" role="img" aria-label="依据课件第81页的索引组织思想重绘，索引表项记录相应PCB的位置。">
    <defs>
      <marker id="process-pcb-0-idxArrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <text x="77" y="17" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">索引表</text>
    <text x="275" y="17" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">PCB 表</text>
    <rect x="222" y="29" width="108" height="26" rx="3" fill="#888888" fill-opacity=".09" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="46" font-size="11" text-anchor="middle" fill="currentColor">PCB 1</text>
    <rect x="222" y="57" width="108" height="26" rx="3" fill="#888888" fill-opacity=".09" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="74" font-size="11" text-anchor="middle" fill="currentColor">PCB 2</text>
    <rect x="222" y="85" width="108" height="26" rx="3" fill="#888888" fill-opacity=".09" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="102" font-size="11" text-anchor="middle" fill="currentColor">PCB 3</text>
    <rect x="222" y="113" width="108" height="26" rx="3" fill="#888888" fill-opacity=".09" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="130" font-size="11" text-anchor="middle" fill="currentColor">PCB 4</text>
    <rect x="222" y="141" width="108" height="26" rx="3" fill="#888888" fill-opacity=".09" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="158" font-size="11" text-anchor="middle" fill="currentColor">PCB 5</text>
    <rect x="222" y="169" width="108" height="26" rx="3" fill="#888888" fill-opacity=".09" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="186" font-size="11" text-anchor="middle" fill="currentColor">PCB 6</text>
    <rect x="222" y="197" width="108" height="26" rx="3" fill="#888888" fill-opacity=".09" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="214" font-size="11" text-anchor="middle" fill="currentColor">PCB 7</text>
    <rect x="222" y="225" width="108" height="26" rx="3" fill="#888888" fill-opacity=".09" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="242" font-size="11" text-anchor="middle" fill="currentColor">PCB 8</text>
    <text x="10" y="38" font-size="11" fill="currentColor">就绪索引表</text>
    <rect x="10" y="46" width="105" height="24" rx="3" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="62" y="62" text-anchor="middle" font-size="11" fill="currentColor">1</text>
    <line x1="115" y1="58" x2="220" y2="42" stroke="#4D85D4" stroke-width="1.3" marker-end="url(#process-pcb-0-idxArrow)" opacity=".7"/>
    <rect x="10" y="71" width="105" height="24" rx="3" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="62" y="87" text-anchor="middle" font-size="11" fill="currentColor">4</text>
    <line x1="115" y1="83" x2="220" y2="126" stroke="#4D85D4" stroke-width="1.3" marker-end="url(#process-pcb-0-idxArrow)" opacity=".7"/>
    <rect x="10" y="96" width="105" height="24" rx="3" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="62" y="112" text-anchor="middle" font-size="11" fill="currentColor">8</text>
    <line x1="115" y1="108" x2="220" y2="238" stroke="#4D85D4" stroke-width="1.3" marker-end="url(#process-pcb-0-idxArrow)" opacity=".7"/>
    <text x="10" y="146" font-size="11" fill="currentColor">阻塞索引表 1</text>
    <rect x="10" y="154" width="105" height="24" rx="3" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="62" y="170" text-anchor="middle" font-size="11" fill="currentColor">2</text>
    <line x1="115" y1="166" x2="220" y2="70" stroke="#C18845" stroke-width="1.3" marker-end="url(#process-pcb-0-idxArrow)" opacity=".7"/>
    <rect x="10" y="179" width="105" height="24" rx="3" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="62" y="195" text-anchor="middle" font-size="11" fill="currentColor">6</text>
    <line x1="115" y1="191" x2="220" y2="182" stroke="#C18845" stroke-width="1.3" marker-end="url(#process-pcb-0-idxArrow)" opacity=".7"/>
    <text x="10" y="225" font-size="11" fill="currentColor">阻塞索引表 2</text>
    <rect x="10" y="233" width="105" height="24" rx="3" fill="#9270C2" fill-opacity=".15" stroke="#9270C2"/>
    <text x="62" y="249" font-size="11" text-anchor="middle" fill="currentColor">7</text>
    <line x1="115" y1="245" x2="220" y2="210" stroke="#9270C2" stroke-width="1.3" marker-end="url(#process-pcb-0-idxArrow)" opacity=".7"/>
  </svg>
  <figcaption>依据课件第81页的索引组织思想重绘，索引表项记录相应PCB的位置。</figcaption>
</figure>

例如，就绪索引表中存放编号 1、4、8，操作系统便可以根据这些编号直接找到相应的 PCB。

进程状态发生变化时，需要同步修改相应的索引表。

### 三种 PCB 组织方式比较

| 比较项 | 线性方式 | 链接方式 | 索引方式 |
|---|---|---|---|
| 基本结构 | 线性表、数组 | 链表及队列 | PCB 表＋索引表 |
| 同状态进程查找 | 逐项扫描 | 沿对应链表查找 | 通过索引表定位 |
| 额外信息 | 较少 | 链接指针 | 独立索引表 |
| 状态转换 | 修改状态字段 | 调整队列链接 | 更新索引表 |
| 主要特点 | 实现简单 | 分类管理方便 | 定位方便 |

索引方式不一定在所有操作中都优于链接方式，具体效率取决于数据结构和操作类型。

## 老师原作业第9题

教材第84页 · 第二章第9题
**进程控制块的组织方式有哪几种？**

??? note "展开讲解或参考解"

    （1）线性方式：将所有PCB存放在一张线性表中，记录表的首地址。

    （2）链接方式：通过PCB中的链接指针，将同一状态或等待同类事件的进程组织成相应队列。

    （3）索引方式：按照进程状态等条件建立索引表，表项记录对应PCB的位置，通过索引表查找PCB。

    根据课程作业汇编第2页压缩整理。如果只问组织方式，写出名称及基本原理即可，无须额外比较时间复杂度。

## Windows 与 Linux 的 PCB 实现

对应拓展作业第 4 题。

现代多线程操作系统通常将传统 PCB 的职责分配到进程对象、线程对象及其他关联的数据结构中。

### Windows 的进程与线程管理结构

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-node lesson-flow-focus"><strong>EPROCESS</strong><small>进程标识、地址空间、句柄表、安全令牌</small></div>
  <svg viewBox="0 0 300 22" aria-hidden="true"><path d="M50 22 V12 H150 M150 22 V12 H150 M250 22 V12 H150 M150 0 V12" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/></svg>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>ETHREAD</strong><small>线程 1 · KTHREAD</small></div>
    <div class="lesson-flow-node"><strong>ETHREAD</strong><small>线程 2 · KTHREAD</small></div>
    <div class="lesson-flow-node"><strong>ETHREAD</strong><small>线程 3 · KTHREAD</small></div>
  </div>
  <figcaption>每个线程对应一个 ETHREAD，其中的 KTHREAD 维护调度与等待状态。</figcaption>
</figure>

| 数据结构 | 主要作用 |
|---|---|
| EPROCESS | 描述进程及进程级资源 |
| ETHREAD | 描述线程及其所属进程 |
| KTHREAD | 维护线程的调度、优先级、等待等信息 |

因为 Windows 按线程分配 CPU 时间，所以处理机执行现场及调度状态需要按线程保存，而地址空间等资源则主要由进程管理。

### Linux 的任务管理结构

Linux 使用 `task_struct` 描述可调度任务，每个线程也有自己的 `task_struct`。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-node lesson-flow-focus"><strong>task_struct</strong><small>任务标识、状态、优先级、父子关系和调度信息</small></div>
  <svg viewBox="0 0 300 22" aria-hidden="true"><path d="M50 22 V12 H150 M150 22 V12 H150 M250 22 V12 H150 M150 0 V12" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/></svg>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>mm_struct</strong><small>地址空间</small></div>
    <div class="lesson-flow-node"><strong>files_struct</strong><small>打开文件表</small></div>
    <div class="lesson-flow-node"><strong>cred</strong><small>身份与权限</small></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-node"><strong>thread_struct 等相关结构</strong><small>体系结构相关的处理机现场</small></div>
  <figcaption>Linux 的 task_struct 及关联结构示意。</figcaption>
</figure>

### Windows 与 Linux 对比

| 比较项 | Windows | Linux |
|---|---|---|
| 核心管理结构 | EPROCESS、ETHREAD | task_struct |
| 调度单位 | 线程 | 可调度任务 |
| 地址空间管理 | 进程及关联结构 | mm_struct |
| 调度信息 | KTHREAD 等 | task_struct 及相关调度实体 |
| 执行现场 | 按线程保存 | 按任务保存 |

本轮只需了解这些结构的名称和主要用途，不需要记忆具体内核源码。

## Windows 与 Linux 的 PCB 集合

对应拓展作业第 5 题。

真实操作系统并不是简单地从教材介绍的三种组织方式中选择一种，而是根据不同用途组合使用多种数据结构。

| 管理用途 | Windows | Linux |
|---|---|---|
| 遍历所有进程 | 内部活动进程链表等 | 进程链表 |
| 管理父子或线程关系 | 进程关联线程对象 | 父子链表、线程组关系 |
| 根据 PID 查找 | 内核进程对象查找机制 | PID 索引结构 |
| 处理机调度 | 线程就绪集合 | 各 CPU 的运行队列 |
| 等待事件 | 同步对象、事件 | 等待队列等机制 |

课程拓展作业以 Linux v6.12 为例，介绍了 PID 命名空间中的 IDR 索引结构，用于通过 PID 编号定位相应的管理对象。

实际系统需要同时满足快速查找、进程遍历、调度和资源回收等不同需求，因此使用多种组织方式是合理的。

### 老师拓展作业第4、5题

拓展作业第4题
**简述 Windows/Linux 的进程控制块包含的内容。**

??? note "展开讲解或参考解"

    Windows 使用 EPROCESS 描述进程，使用 ETHREAD、KTHREAD 等描述线程及调度信息，主要记录进程和线程标识、地址空间、资源、优先级、执行现场及运行状态等。Linux 使用 task_struct 描述任务，记录任务标识、状态、调度信息和进程关系，并关联地址空间、文件表、权限和处理机现场等相关结构。
    依据课程作业与拓展作业汇编第页压缩整理。

拓展作业第5题
**简述 Windows/Linux 内核的进程控制块集合的构造方案。**

??? note "展开讲解或参考解"

    Windows 通过内部进程链表等结构组织进程对象，通过标识查找机制定位进程，并按照线程状态管理调度与等待集合。Linux 使用进程链表、父子及线程组关系、PID索引、各CPU运行队列及等待机制组织任务。两者均综合使用链表、索引及调度数据结构，而非仅采用一种PCB组织方式。
    依据课程作业与拓展作业汇编第页压缩整理。

---

## 本节知识速记

| 知识点 | 核心结论 |
|---|---|
| PCB 的本质 | 操作系统管理进程的数据结构 |
| PCB 的位置 | 内核空间 |
| 进程存在的唯一标志 | PCB |
| PCB 四大内容 | 标志符、处理机状态、调度信息、控制信息 |
| 进程切换 | 保存旧现场、恢复新现场 |
| PCB 三种组织方式 | 线性、链接、索引 |
| 线性方式 | 集中存放、逐项检查 |
| 链接方式 | 指针链接、分类队列 |
| 索引方式 | 建立索引表、定位 PCB |
| Windows 进程对象 | EPROCESS |
| Linux 任务描述结构 | task_struct |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

下列哪一项是进程存在的唯一标志？

*来源：PPT第77页*

- A. 程序段
- B. 进程控制块PCB
- C. 数据段
- D. 可执行文件

??? note "展开答案"

    **参考答案：** B · 进程控制块PCB

    操作系统通过PCB描述和管理进程，PCB是进程存在的唯一标志。

### 自测 2 { #self-2 }

进程在运行中，可以自行修改自己的进程控制块。

*来源：2022—2023学年A卷 · 判断题第1题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    PCB存放于操作系统内核空间，普通用户程序不能直接修改PCB，只能通过受控的系统服务请求相关操作。

### 自测 3 { #self-3 }

PCB中的程序计数器PC、通用寄存器及程序状态字PSW属于哪类信息？

*来源：PPT第78页*

- A. 进程标志符
- B. 进程调度信息
- C. 进程控制信息
- D. 处理机状态信息

??? note "展开答案"

    **参考答案：** D · 处理机状态信息

    这些信息用于保存和恢复进程的CPU执行现场，属于处理机状态信息。

### 自测 4 { #self-4 }

PCB中记录的进程优先级及当前的就绪、阻塞等状态，主要属于（ ）。

*来源：PPT第78页*

- A. 进程调度信息
- B. 进程标志符
- C. 程序代码
- D. 处理机状态信息

??? note "展开答案"

    **参考答案：** A · 进程调度信息

    进程状态和优先级是调度程序选择进程的重要依据，属于进程调度信息。不要与CPU寄存器状态混淆。

### 自测 5 { #self-5 }

下列哪一项不属于教材介绍的PCB基本组织方式？

*来源：原作业第9题变式*

- A. 线性方式
- B. 链接方式
- C. 分页方式
- D. 索引方式

??? note "展开答案"

    **参考答案：** C · 分页方式

    PCB的三种基本组织方式是线性方式、链接方式、索引方式。分页属于存储器管理技术。

### 自测 6 { #self-6 }

操作系统利用PCB中的指针，将处于相同状态的进程串联成不同队列。这属于（ ）。

*来源：PPT第80页*

- A. 索引方式
- B. 链接方式
- C. 线性方式
- D. 顺序执行方式

??? note "展开答案"

    **参考答案：** B · 链接方式

    链接方式的核心是利用PCB中的链接字段组织就绪队列、阻塞队列和空闲队列等。

### 自测 7 { #self-7 }

在采用链式组织的固定PCB池中，若已经具有空闲队列头指针，单纯从空闲队列头部摘取一个PCB的时间复杂度为（ ）。

*来源：9月17日课堂知识点*

- A. O(n²)
- B. O(n)
- C. O(log n)
- D. O(1)

??? note "展开答案"

    **参考答案：** D · O(1)

    只需要访问队首并更新头指针即可完成摘取，不需要遍历所有PCB。这里不包含完整进程创建的其他开销。

### 自测 8 { #self-8 }

关于Windows和Linux的进程管理结构，下列说法正确的是（ ）。

*来源：拓展作业第4、5题*

- A. Windows使用EPROCESS描述进程，Linux使用task_struct描述可调度任务
- B. Linux只能使用线性表组织PCB
- C. Windows中同一进程的所有线程共用一个CPU执行现场
- D. 现代操作系统只能选择一种PCB组织方式

??? note "展开答案"

    **参考答案：** A · Windows使用EPROCESS描述进程，Linux使用task_struct描述可调度任务

    Windows区分进程对象和线程对象，Linux使用task_struct描述任务。实际操作系统通常组合使用多种数据结构。


下一节：[**进程控制与原语**](process-primitives.md)

*讲解整理自《开始操作系统复习》“第二章第四节：进程控制块 PCB 及其组织方式”。课件页码沿用阅读版合订本。*
