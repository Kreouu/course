---
title: 处理机状态、特权指令与应用执行
course: 操作系统
kind: knowledge
---

# 处理机状态、特权指令与应用执行

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 操作系统如何实现对计算机的控制？

对应课件第 50 页。

首先回顾计算机硬件系统的基本组成。

<figure class="lesson-visual">
  <svg viewBox="0 0 350 200" role="img" aria-label="CPU、内存和显示、键盘、磁盘控制器都连接系统总线。每个控制器再连接对应外设。">
    <g fill="none" stroke="currentColor" stroke-width="1.5" opacity=".65">
      <path d="M125 45V72 M211 45V72 M297 45V72"/>
      <path d="M59 90H76V167 M32 150V167 M125 108V167 M211 108V167 M297 108V167"/>
    </g>
    <g fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-opacity=".5">
      <rect x="87" y="8" width="76" height="37" rx="4"/>
      <rect x="173" y="8" width="76" height="37" rx="4"/>
      <rect x="259" y="8" width="76" height="37" rx="4"/>
      <rect x="7" y="167" width="330" height="26" rx="4"/>
    </g>
    <g fill="#7296CC" fill-opacity=".2" stroke="#7296CC">
      <rect x="6" y="72" width="53" height="36" rx="4"/>
      <rect x="6" y="119" width="53" height="31" rx="4"/>
      <rect x="87" y="72" width="76" height="36" rx="4"/>
      <rect x="173" y="72" width="76" height="36" rx="4"/>
      <rect x="259" y="72" width="76" height="36" rx="4"/>
    </g>
    <g fill="currentColor" font-size="13" text-anchor="middle">
      <text x="125" y="31">显示器</text>
      <text x="211" y="31">键盘</text>
      <text x="297" y="31">磁盘</text>
      <text x="32" y="95">CPU</text>
      <text x="32" y="139">内存</text>
      <text x="125" y="87">显示<tspan x="125" dy="14">控制器</tspan></text>
      <text x="211" y="87">键盘<tspan x="211" dy="14">控制器</tspan></text>
      <text x="297" y="87">磁盘<tspan x="297" dy="14">控制器</tspan></text>
      <text x="172" y="185">系统总线（Bus）</text>
    </g>
  </svg>
  <figcaption>根据课件第 50 页的硬件架构图简化重绘。</figcaption>
</figure>

CPU、内存及各种设备控制器通过总线进行信息交换。CPU 执行机器指令，就能够控制这些硬件。

但是，如果所有应用程序都可以随意执行控制硬件的指令，操作系统就无法保证资源的安全性和正常分配。

因此，必须在硬件层面限制应用程序的权限。

**操作系统对计算机的控制不仅依靠软件，也需要处理器提供硬件保护机制。**

## 操作系统与应用程序如何运行？

对应课件第 51～52 页。

计算机启动时，操作系统首先完成初始化，然后组织应用程序运行。

应用程序运行过程中存在两种情况：

| 情况 | 处理方式 |
|---|---|
| 执行普通代码 | CPU 直接执行应用程序指令 |
| 请求操作系统服务 | 转入操作系统内核执行相应代码 |

例如执行 C 语言程序：

```c
int a = 10;
int b = a + 20;

int fd = open("test.txt", O_RDONLY);
```

前两行涉及普通的数据传送及算术运算，可以在用户态执行。

而打开文件涉及文件系统及设备资源，需要通过系统调用请求操作系统提供服务。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 236" role="img" aria-label="根据课件第51页重绘。应用程序通过受控入口请求内核服务。">
    <text x="82" y="14" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">用户程序</text>
    <text x="259" y="14" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">OS 内核</text>
    <rect x="5" y="25" width="154" height="196" rx="5" fill="#4D85D4" fill-opacity=".07" stroke="#4D85D4"/>
    <rect x="189" y="25" width="146" height="196" rx="5" fill="#29966D" fill-opacity=".07" stroke="#29966D"/>
    <line x1="174" x2="174" y1="20" y2="225" stroke="currentColor" opacity=".4" stroke-dasharray="5 4"/>
    <rect x="16" y="44" width="132" height="26" rx="3" fill="#4D85D4" fill-opacity=".17"/>
    <text x="82" y="61" text-anchor="middle" font-size="11" fill="currentColor">MOV AX,BX</text>
    <rect x="16" y="79" width="132" height="26" rx="3" fill="#4D85D4" fill-opacity=".17"/>
    <text x="82" y="96" text-anchor="middle" font-size="11" fill="currentColor">普通运算</text>
    <rect x="16" y="117" width="132" height="26" rx="3" fill="#4D85D4" fill-opacity=".17"/>
    <text x="82" y="134" text-anchor="middle" font-size="11" fill="currentColor">open(file)</text>
    <rect x="16" y="193" width="132" height="26" rx="3" fill="#4D85D4" fill-opacity=".17"/>
    <text x="82" y="210" text-anchor="middle" font-size="11" fill="currentColor">继续执行</text>
    <path d="M82 70 v9 m-3 -4 l3 4 l3 -4" stroke="currentColor" fill="none" opacity=".5"/>
    <path d="M82 105 v9 m-3 -4 l3 4 l3 -4" stroke="currentColor" fill="none" opacity=".5"/>
    <rect x="200" y="113" width="124" height="61" rx="4" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="262" y="136" text-anchor="middle" font-size="11" fill="currentColor">内核服务程序</text>
    <text x="262" y="153" text-anchor="middle" font-size="11" fill="currentColor">处理 open 请求</text>
    <path d="M148 130 H200 m-6 -4 l6 4 l-6 4" stroke="#4D85D4" stroke-width="2" fill="none"/>
    <path d="M200 163 L148 205 m4 -8 l-4 8 l9 -1" stroke="#29966D" stroke-width="2" fill="none"/>
    <text x="82" y="157" text-anchor="middle" font-size="10" fill="currentColor">陷入内核</text>
    <text x="262" y="192" text-anchor="middle" font-size="10" fill="currentColor">返回结果</text>
  </svg>
  <figcaption>根据课件第51页重绘。应用程序通过受控入口请求内核服务。</figcaption>
</figure>

课件第 51 页使用 `call open(file)` 示意调用操作系统服务的过程，第 52 页进一步引出陷入（Trap）。

这里的 `call` 是概念性示意，**不能理解成使用普通 CALL 指令就能够直接进入内核并取得特权。** 这正是往年题考查的易错点。

## 指令系统的分类

对应课件第 53 页。

从指令功能的角度，可以将机器指令分为五类。

| 指令类型 | 功能 | 示例 |
|---|---|---|
| 访问存储器指令 | CPU 与存储器之间传送数据 | LOAD、STORE |
| I/O 指令 | CPU 与 I/O 模块交换数据、发送命令 | IN、OUT |
| 算术逻辑指令 | 算术及逻辑运算 | ADD、SUB、AND |
| 控制转移指令 | 改变指令执行位置 | JMP、CALL |
| 处理器控制指令 | 修改处理器状态和工作方式 | HLT、关中断等 |

这是按功能分类。

如果按照指令的执行权限分类，则分为特权指令和非特权指令。

## 特权指令与非特权指令

对应课件第 54 页。

### 特权指令

Privileged Instruction，指权限要求较高、只能在相应特权状态下执行的指令。

按照本课程的基本模型，典型特权操作包括直接控制 I/O 设备、开关中断、修改内存管理寄存器以及改变 CPU 工作状态。

### 非特权指令

Non-privileged Instruction，指普通应用程序也能够执行的指令。

例如数据传送、加减运算、逻辑运算、普通跳转和函数调用。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 145" role="img" aria-label="依据课件第54页的指令权限分类整理。">
    <rect x="5" y="8" width="320" height="126" rx="10" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="165" y="25" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">完整指令集</text>
    <rect x="15" y="36" width="121" height="87" rx="5" fill="#C07855" fill-opacity=".14" stroke="#C07855"/>
    <rect x="146" y="36" width="169" height="87" rx="5" fill="#7296CC" fill-opacity=".17" stroke="#7296CC"/>
    <text x="75" y="55" font-size="12" text-anchor="middle" fill="currentColor" font-weight="bold">特权指令</text>
    <text x="75" y="78" font-size="11" text-anchor="middle" fill="currentColor">开关中断</text>
    <text x="75" y="96" font-size="11" text-anchor="middle" fill="currentColor">控制设备</text>
    <text x="75" y="114" font-size="11" text-anchor="middle" fill="currentColor">修改页表基址</text>
    <text x="230" y="55" font-size="12" text-anchor="middle" fill="currentColor" font-weight="bold">非特权指令</text>
    <text x="230" y="78" font-size="11" text-anchor="middle" fill="currentColor">普通数据传送</text>
    <text x="230" y="96" font-size="11" text-anchor="middle" fill="currentColor">算术逻辑运算</text>
    <text x="230" y="114" font-size="11" text-anchor="middle" fill="currentColor">普通跳转与调用</text>
  </svg>
  <figcaption>依据课件第54页的指令权限分类整理。</figcaption>
</figure>

| 指令或操作 | 权限类别 |
|---|---|
| ADD AX, BX | 非特权 |
| MOV AX, BX | 非特权 |
| 普通 CALL、JMP | 非特权 |
| 关闭中断 | 特权 |
| 修改页表基址寄存器 | 特权 |
| 停止处理器运行（HLT） | 特权 |
| 直接控制 I/O 端口 | 通常为特权操作 |

实际处理器的 I/O 权限还可以由硬件权限机制进一步控制，考试按照课件的基本分类掌握即可。

**易错点：访问内存的指令不一定是特权指令。**

否则普通应用程序连读取变量都无法完成。普通程序可以使用访存指令访问经过授权的内存，但不能越权访问其他进程或者内核的内存。

## 系统态与用户态

对应课件第 55 页。

为了限制特权指令的执行，CPU 根据运行程序的权限设置不同的工作状态。

### 两种处理机状态

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>
系统态
</strong>
<small>
Kernel Mode
</small>
<span>
权限较高
</span>
<hr>
<div class="lesson-layout-row">
<span>
特权指令
</span>
</div>
<div class="lesson-layout-row">
<span>
非特权指令
</span>
</div>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>
用户态
</strong>
<small>
User Mode
</small>
<span>
权限较低
</span>
<hr>
<div class="lesson-layout-row">
<span>
特权指令
</span>
</div>
<div class="lesson-layout-row">
<span>
非特权指令
</span>
</div>
</div>
</div>
</figure>

课件中出现了多个不同名称，实际指的是同一类状态。

| 比较项 | 系统态 | 用户态 |
|---|---|---|
| 其他名称 | 管态、核心态、内核态、特权态 | 目态、普通态 |
| 运行代码 | 操作系统内核代码 | 普通应用程序代码 |
| 特权级别 | 高 | 低 |
| 特权指令 | 可以执行 | 不可以执行 |
| 非特权指令 | 可以执行 | 可以执行 |

特别注意，内核态不仅可以执行特权指令，也可以执行普通指令。

### 为什么需要区分两种状态？

如果 CPU 只有一种工作状态，那么应用程序便可能直接关闭中断、修改内存管理配置或非法控制设备，操作系统将失去对整个计算机系统的控制能力。

用户态与内核态的划分，是操作系统实现安全保护的重要硬件基础。

## 系统态与用户态之间的转换

对应课件第 56 页。

这是本节最重要的考试内容。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 203" role="img" aria-label="课件第56页强调访管指令与异常，外部中断属于相关机制补充。">
    <rect x="5" y="10" width="330" height="43" rx="6" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="170" y="36" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">用户态（目态）</text>
    <rect x="5" y="151" width="330" height="43" rx="6" fill="#29966D" fill-opacity=".14" stroke="#29966D"/>
    <text x="170" y="177" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">内核态（管态）</text>
    <path d="M37 53 V151 m-5 -8 l5 8 l5 -8" stroke="#4D85D4" stroke-width="2" fill="none"/>
    <text x="48" y="76" font-size="11" fill="currentColor">系统调用（主动陷入）</text>
    <text x="48" y="95" font-size="11" fill="currentColor">异常（如非法指令）</text>
    <text x="48" y="114" font-size="11" fill="currentColor">外部硬件中断</text>
    <path d="M303 151 V53 m-5 8 l5 -8 l5 8" stroke="#29966D" stroke-width="2" fill="none"/>
    <text x="292" y="129" text-anchor="end" font-size="11" fill="currentColor">执行返回指令</text>
  </svg>
  <figcaption>课件第56页强调访管指令与异常，外部中断属于相关机制补充。</figcaption>
</figure>

### 用户态 → 内核态

通常有三类情况：

| 转换原因 | 例子 | 特点 |
|---|---|---|
| 系统调用 | 打开文件、请求系统服务 | 应用程序主动请求 |
| 异常 | 除零、缺页、非法指令 | 当前指令执行引起 |
| 外部中断 | 时钟中断、I/O 完成中断 | 外部硬件事件引起 |

老师课件重点介绍的是第一类：通过特殊的访管指令（陷入指令），使 CPU 从用户态进入系统态。

注意，系统调用指令本身必须允许用户态程序执行，否则普通程序就无法主动请求操作系统服务。

### 内核态 → 用户态

操作系统完成相应处理后，通过特殊的返回指令恢复用户程序的执行现场及处理机状态，返回用户态。

例如 x86 中的 `IRET`、`SYSRET` 等返回机制。

### 用户态执行特权指令会发生什么？

不会直接执行成功，也不是简单忽略该指令。

CPU 检测到权限不满足后，会产生异常并进入内核态，由操作系统的异常处理程序接管。

操作系统根据异常类型决定如何处理，例如向进程报告错误或者终止非法运行的程序。

## Intel x86 环保护机制

对应课件第 57 页。

Intel x86 处理器提供四个特权级别，分别称为 Ring 0、Ring 1、Ring 2 和 Ring 3。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 254" role="img" aria-label="根据课件第57页的环保护机制图重绘。环号越小，特权级越高。">
    <circle cx="127" cy="127" r="120" fill="#DEE5ED" stroke="#6584A8"/>
    <text x="127" y="22" font-size="12" font-weight="medium" text-anchor="middle" fill="#253957">Ring 3</text>
    <circle cx="127" cy="127" r="92" fill="#B7C9E2" stroke="#6584A8"/>
    <text x="127" y="49" font-size="12" font-weight="medium" text-anchor="middle" fill="#253957">Ring 2</text>
    <circle cx="127" cy="127" r="64" fill="#8DAAD1" stroke="#6584A8"/>
    <text x="127" y="77" font-size="12" font-weight="medium" text-anchor="middle" fill="#253957">Ring 1</text>
    <circle cx="127" cy="127" r="35" fill="#557EBA" stroke="#6584A8"/>
    <text x="127" y="127" font-size="12" font-weight="medium" text-anchor="middle" fill="white">Ring 0</text>
    <text x="127" y="143" font-size="10" text-anchor="middle" fill="white">内核态</text>
    <text x="127" y="239" font-size="11" text-anchor="middle" fill="#253957">用户态</text>
    <path d="M162 127 H260 V55" stroke="currentColor" stroke-width="1.4" opacity=".5" fill="none"/>
    <path d="M247 160 H310 V55" stroke="currentColor" stroke-width="1.4" opacity=".5" fill="none"/>
    <text x="275" y="39" text-anchor="middle" font-size="11" fill="currentColor">最高权限</text>
    <text x="295" y="181" text-anchor="middle" font-size="11" fill="currentColor">最低权限</text>
    <path d="M310 174 V162" stroke="currentColor" opacity=".5"/>
  </svg>
  <figcaption>根据课件第57页的环保护机制图重绘。环号越小，特权级越高。</figcaption>
</figure>

课件给出的典型功能划分如下。

| 特权级别 | 典型用途 |
|---|---|
| Ring 0 | 操作系统核心代码 |
| Ring 1 | 关键设备驱动程序及 I/O 处理例程 |
| Ring 2 | 其他受保护的共享代码 |
| Ring 3 | 普通用户程序 |

各特权级别具有相应的保护性检查，例如地址校验和 I/O 权限限制。

虽然 x86 提供四个级别，但课件指出，多数基于 x86 的 UNIX、Linux 和 Windows 操作系统主要使用：

- Ring 0：内核态。
- Ring 3：用户态。

Ring 1 和 Ring 2 是硬件提供的中间特权级别，并非操作系统必须使用的级别。

## 本校往年简答与分析题

PPT第54～56页 · 自编理解题
**为什么现代操作系统需要区分特权指令与非特权指令，并设置用户态和内核态？**

??? note "展开讲解或参考解"

    为了防止用户程序非法访问系统资源和执行危险操作，保障系统安全。CPU通过用户态和内核态限制指令执行权限，用户态只能执行非特权指令，需要执行特权操作时必须通过受控机制请求操作系统内核服务。

本校往年系统调用判断题 · 扩展分析
**为什么系统调用不能简单地通过普通CALL指令实现？**

??? note "展开讲解或参考解"

    普通CALL指令只能完成一般的程序控制转移，不能自行提升CPU的特权级。系统调用需要通过陷入指令等受控机制进入内核态，执行内核服务程序，处理完成后再返回用户态。

PPT第57页 · 自编理解题
**Intel x86处理器的环保护机制有几个级别？Linux和Windows主要使用哪些级别？**

??? note "展开讲解或参考解"

    x86提供Ring 0至Ring 3共四个特权级别，Ring 0权限最高，Ring 3权限最低。Linux和Windows通常主要使用Ring 0运行内核代码，Ring 3运行用户程序。

本节没有直接对应的老师课后作业。以上主观题用于补充理解，完整的系统调用过程留到第七章学习。

## 本节易错知识汇总

| 问题 | 正确结论 |
|---|---|
| 内核态能否执行普通指令？ | 能 |
| 用户态能否直接执行特权指令？ | 不能 |
| 用户态执行非法特权指令会怎样？ | 产生异常，由内核接管 |
| 普通 CALL 能否自行提升权限？ | 不能 |
| 用户态能否主动请求进入内核？ | 能，通过系统调用 |
| 状态切换是否一定导致进程切换？ | 不一定 |
| x86 有几个特权级别？ | 4 个 |
| Ring 0 和 Ring 3 哪个权限更高？ | Ring 0 |

---

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

下列指令或操作中，属于特权操作的是（ ）。

*来源：PPT第53～54页*

- A. 整数加法
- B. 普通函数调用
- C. 关闭硬件中断
- D. 访问已授权的用户内存

??? note "展开答案"

    **参考答案：** C · 关闭硬件中断

    关闭中断会影响整个系统的运行，必须受到特权级别控制。普通运算、函数调用及合法访存均可在用户态执行。

### 自测 2 { #self-2 }

操作系统处于内核态时，只能执行特权指令，不能执行普通指令。

*来源：PPT第55页*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    内核态拥有更高权限，既能执行特权指令，也能执行非特权指令。

### 自测 3 { #self-3 }

下列哪一组术语表示相同的处理机状态？

*来源：PPT第55页*

- A. 用户态、核心态、管态
- B. 目态、管态、普通态
- C. 特权态、目态、核心态
- D. 系统态、管态、内核态

??? note "展开答案"

    **参考答案：** D · 系统态、管态、内核态

    系统态、管态、核心态、内核态和特权态在本课程的基本模型中均表示高权限状态。

### 自测 4 { #self-4 }

正在运行的应用程序执行软中断指令，操作系统响应该中断并执行相应的系统调用程序，在这个过程中，CPU的状态变化为（ ）。

*来源：2021—2022学年B卷 · 选择题第2题*

- A. 系统态转换为用户态
- B. 用户态转换为系统态
- C. 保持在系统态
- D. 保持在用户态

??? note "展开答案"

    **参考答案：** B · 用户态转换为系统态

    应用程序原本在用户态运行，通过软中断或陷入机制请求操作系统服务，CPU进入系统态。

### 自测 5 { #self-5 }

为提高应用程序访问内核的速度，系统调用是通过普通程序转移指令，如CALL指令等来进行的。

*来源：2021—2022学年B卷 · 判断题第5题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    普通CALL不能自行提高特权级别，系统调用需要使用专门的受控入口。

### 自测 6 { #self-6 }

当用户程序试图执行无权执行的特权指令时，CPU通常会（ ）。

*来源：PPT第56页*

- A. 产生异常，由操作系统内核接管
- B. 直接执行该指令
- C. 自动忽略指令并继续执行
- D. 永久停机

??? note "展开答案"

    **参考答案：** A · 产生异常，由操作系统内核接管

    CPU进行权限检查，若不满足条件则触发异常，非法操作不会直接执行成功。

### 自测 7 { #self-7 }

进程执行系统调用，从用户态进入内核态时，一定发生了进程切换。

*来源：本节综合辨析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    系统调用可以由当前进程进入内核执行，处理完毕后返回原进程。状态切换不等于进程切换。

### 自测 8 { #self-8 }

下列事件中，哪些可能导致正在用户态运行的CPU进入内核态？

*来源：PPT第56页及中断机制补充*

- A. 仅①
- B. 仅①②
- C. 仅①②③
- D. ①②③④

??? note "展开答案"

    **参考答案：** C · 仅①②③

    系统调用、中断和异常均可触发受控的内核入口。正常的加法运算不会引起特权级转换。

### 自测 9 { #self-9 }

Intel x86的环保护机制中，权限最高的级别及普通用户程序通常运行的级别分别是（ ）。

*来源：PPT第57页*

- A. Ring 3、Ring 0
- B. Ring 0、Ring 3
- C. Ring 1、Ring 2
- D. Ring 0、Ring 1

??? note "展开答案"

    **参考答案：** B · Ring 0、Ring 3

    x86环号越小权限越高。现代Windows、Linux通常使用Ring 0运行内核代码，Ring 3运行用户程序。

### 自测 10 { #self-10 }

【第一章错题复测】两个作业各需要CPU计算4ms、I/O操作6ms、再次CPU计算2ms。采用单道批处理方式，忽略调度开销，完成两个作业的总时间和CPU利用率分别为（ ）。

*来源：第一章综合测试第12题变式*

- A. 12ms，100%
- B. 18ms，66.7%
- C. 24ms，75%
- D. 24ms，50%

??? note "展开答案"

    **参考答案：** D · 24ms，50%

    单道运行时两个作业完全串行，总时间为2×(4+6+2)=24ms，CPU工作时间为2×(4+2)=12ms，所以利用率为50%。


下一节：[**前趋图、顺序执行与并发**](process-concurrency.md)

*讲解整理自《开始操作系统复习》“第二章第一节：操作系统运行与应用程序运行”。课件页码沿用阅读版合订本。*
