---
title: 命令接口、GUI 与系统调用
course: 操作系统
kind: knowledge
---

# 命令接口、GUI 与系统调用

[返回本章速查](../interfaces.md) · [资料与覆盖](../sources.md)

## 操作系统接口的分类（P482）

操作系统负责管理计算机资源，但用户如何向操作系统提出资源使用请求？

不同类型的用户具有不同需求，因此操作系统提供了不同的接口。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 207" role="img" aria-label="命令接口、图形用户接口和程序接口的分类。">
    <rect x="108" y="5" width="124" height="32" rx="4" fill="#6489B6" fill-opacity=".13" stroke="#8191A3"/>
    <text x="170" y="25" text-anchor="middle" font-size="12" fill="currentColor">操作系统接口</text>
    <rect x="40" y="60" width="150" height="32" rx="4" fill="#6489B6" fill-opacity=".13" stroke="#8191A3"/>
    <text x="115" y="80" text-anchor="middle" font-size="12" fill="currentColor">面向操作员</text>
    <rect x="220" y="60" width="115" height="32" rx="4" fill="#6489B6" fill-opacity=".13" stroke="#8191A3"/>
    <text x="277.5" y="80" text-anchor="middle" font-size="12" fill="currentColor">面向程序员</text>
    <rect x="5" y="116" width="120" height="32" rx="4" fill="#6489B6" fill-opacity=".13" stroke="#8191A3"/>
    <text x="65" y="136" text-anchor="middle" font-size="12" fill="currentColor">命令接口</text>
    <rect x="137" y="116" width="74" height="32" rx="4" fill="#6489B6" fill-opacity=".13" stroke="#8191A3"/>
    <text x="174" y="136" text-anchor="middle" font-size="12" fill="currentColor">GUI</text>
    <rect x="230" y="116" width="105" height="32" rx="4" fill="#6489B6" fill-opacity=".13" stroke="#8191A3"/>
    <text x="282.5" y="136" text-anchor="middle" font-size="12" fill="currentColor">程序接口</text>
    <rect x="5" y="173" width="59" height="28" rx="4" fill="#6489B6" fill-opacity=".13" stroke="#8191A3"/>
    <text x="34.5" y="191" text-anchor="middle" font-size="12" fill="currentColor">联机</text>
    <rect x="70" y="173" width="59" height="28" rx="4" fill="#6489B6" fill-opacity=".13" stroke="#8191A3"/>
    <text x="99.5" y="191" text-anchor="middle" font-size="12" fill="currentColor">脱机</text>
    <rect x="230" y="173" width="105" height="28" rx="4" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="282.5" y="191" text-anchor="middle" font-size="12" fill="currentColor">系统调用</text>
    <path d="M170 37 V48 H115 V60 M170 48 H277 V60 M115 92 V104 H65 V116 M115 104 H174 V116 M277 92 V116 M65 148 V160 H34 V173 M65 160 H99 V173 M282 148 V173" stroke="#8191A3" stroke-width="1.5" fill="none"/>
  </svg>
  <figcaption>命令接口、图形用户接口和程序接口的分类。</figcaption>
</figure>

这里要理解分类依据，而不是死记名称。

命令接口和图形用户接口主要面向直接操作计算机的用户；程序接口则面向程序员，让程序在运行过程中主动请求操作系统服务。

例如删除文件这一操作：

| 操作方式 | 接口类型 |
|---|---|
| 在终端输入 `rm test.txt` | 联机命令接口 |
| 运行包含删除命令的批处理作业 | 脱机命令方式 |
| 鼠标右键选择删除 | 图形用户接口 |
| 程序调用 `unlink()` | 程序接口 |

虽然用户使用的接口不同，但最终都需要通过操作系统完成实际资源管理。

## 联机命令接口（P483～485）

### 命令的基本形式

课件给出的命令形式为：

```text
Command Param1 Param2 ...
```

例如：

```bash
cp file1 file2
```

`cp` 表示需要执行复制操作，后面两个参数说明复制的源文件与目标文件。

命令接口主要由两个部分组成：键盘终端处理程序、命令解释程序。

### 键盘终端处理程序（P484）

当你在终端中输入命令时，计算机不仅需要接收按键，还需要完成字符缓冲、回显、编辑和特殊字符处理。

例如按退格键删除一个字符，或者按回车键结束命令输入。

这些都属于终端输入处理工作。

### 命令解释程序（P485）

接收到完整命令后，系统需要判断这条命令是什么意思，以及应该调用哪个程序执行。

PPT第485页以MS-DOS的 `COMMAND.COM` 为例。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 271" role="img" aria-label="PPT第485页命令解释程序工作流程简化图。">
    <rect x="105" y="5" width="130" height="30" rx="4" stroke="#8191A3" fill="#6489B6" fill-opacity=".1"/>
    <text x="170.0" y="24.0" font-size="11" text-anchor="middle" fill="currentColor">输入命令行</text>
    <rect x="245" y="58" width="90" height="32" rx="4" stroke="#8191A3" fill="#6489B6" fill-opacity=".1"/>
    <text x="290.0" y="78.0" font-size="11" text-anchor="middle" fill="currentColor">提示非法</text>
    <rect x="5" y="181" width="155" height="40" rx="4" stroke="#8191A3" fill="#6489B6" fill-opacity=".1"/>
    <text x="82.5" y="205.0" font-size="11" text-anchor="middle" fill="currentColor">执行内部命令</text>
    <rect x="180" y="181" width="155" height="40" rx="4" stroke="#8191A3" fill="#6489B6" fill-opacity=".1"/>
    <text x="257.5" y="205.0" font-size="11" text-anchor="middle" fill="currentColor">装入外部命令执行</text>
    <rect x="105" y="239" width="130" height="28" rx="4" stroke="#8191A3" fill="#6489B6" fill-opacity=".1"/>
    <text x="170.0" y="257.0" font-size="11" text-anchor="middle" fill="currentColor">显示提示符</text>
    <path d="M170 35 V43 M170 43 L235 74 L170 105 L105 74 Z M170 105 V116 M170 116 L238 146 L170 176 L102 146 Z" stroke="#8191A3" fill="none"/>
    <text x="170" y="78" font-size="11" text-anchor="middle" fill="currentColor">命令合法？</text>
    <text x="170" y="150" font-size="11" text-anchor="middle" fill="currentColor">内部命令？</text>
    <path d="M235 74 H245 M102 146 H82 V181 M238 146 H257 V181 M82 221 V230 H170 V239 M257 221 V230 H170 M105 253 H2 V20 H105" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <text x="242" y="51" font-size="10" fill="currentColor">否</text>
    <text x="178" y="115" font-size="10" fill="currentColor">是</text>
    <text x="77" y="138" font-size="10" fill="currentColor">是</text>
    <text x="255" y="138" font-size="10" fill="currentColor">否</text>
  </svg>
  <figcaption>PPT第485页命令解释程序工作流程简化图。</figcaption>
</figure>

内部命令的处理程序已经包含在命令解释程序中，可以直接执行；外部命令则需要找到相应的可执行程序并装入运行。

例如你平时使用的zsh就是一种Shell，`cd` 通常属于Shell内建命令，而 `gcc` 通常需要启动外部程序。

## Shell程序接口（P486）

如果需要连续执行几十条命令，每次都手动输入显然效率很低。

于是可以将这些命令按照执行顺序写入文件，形成Shell程序。

```bash
#!/bin/sh

mkdir -p build
cd build
cmake ..
make
```

执行这个脚本，就能够自动完成一系列命令。

因此Shell脚本不仅可以用于交互操作，还可以用于批量执行任务、实现自动化。

需要注意：Shell程序仍然属于命令解释层面的编程方式，并不等同于直接执行系统调用指令。

## 图形用户接口 GUI（P487～488）

命令接口要求用户记住命令及其参数，而图形用户接口将计算机资源和可执行操作通过窗口、图标、菜单等形式展示出来。

用户通过鼠标、键盘等设备进行选择，系统根据输入位置和内容执行相应操作，再以图形形式展示结果。

PPT第488页展示了桌面系统和移动系统的图形界面。

11月26日课堂中，老师特别强调GUI的主要意义：**降低操作系统的使用门槛**，使用户不需要记忆大量命令就能够操作计算机。

---

## 系统调用的基本概念（P489～490）

这是本章真正的核心内容。

### 为什么不能直接调用内核函数？

假设用户程序想读取磁盘文件。

如果它能够任意访问磁盘控制器，或者任意执行操作系统内部的代码，那么一个存在错误的程序就可能覆盖其他文件，甚至破坏整个系统。

因此，操作系统不能允许应用程序随意访问硬件和内核资源。

但应用程序又确实需要这些功能。

解决办法是：由操作系统开放一组受控制的服务入口，用户程序只能按照规定的方式请求服务。

这就是系统调用（System Call）。

例如创建进程、申请内存、打开文件、读写文件等，都可以通过相应的系统调用请求内核服务。

### 系统调用与库函数的关系

PPT第489页给出了汇编语言直接调用和C语言间接调用两种例子。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
<strong>应用程序</strong>
<small>
printf(&quot;Hello&quot;)
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
<strong>C语言标准库</strong>
<small>
格式化、缓冲及输出处理
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node lesson-flow-focus">
<strong>系统调用接口</strong>
<small>
必要时通过write请求内核服务
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
<strong>操作系统内核</strong>
<small>
检查请求并执行I/O操作
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
<strong>硬件或其他输出对象</strong>
<small>
完成数据输出
</small>
</div>
</figure>

`printf()` 本身是库函数，不是系统调用。它可能先将数据保存到用户态缓冲区，在需要实际输出时再调用内核提供的服务。

同样，`strlen()`、`strcmp()` 等库函数完全可以在用户态完成，不需要系统调用。

所以不能认为所有库函数都会引起CPU状态变化。

## 特权指令、用户态与核心态（P491及课堂补充）

11月23日课堂后半部分专门解释了这个机制。

### 特权指令与非特权指令

CPU能够执行大量机器指令，但并不是所有指令都应该允许普通程序执行。

| 指令类型 | 典型操作 |
|---|---|
| 特权指令 | 修改关键控制寄存器、关闭中断、设置地址转换机制等 |
| 非特权指令 | 加减乘除、普通访存、普通跳转等 |

为什么关闭中断需要限制？

因为如果普通用户程序可以随意关闭中断，就可能阻止时钟中断，使操作系统无法及时重新获得CPU控制权。

同理，如果普通程序可以修改页表基址寄存器，就可能破坏操作系统对进程地址空间的保护。

### CPU的两种运行状态

为了在硬件层面限制指令权限，CPU设置不同的特权级。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 196" role="img" aria-label="用户态执行普通指令，核心态可以执行特权指令。">
    <rect x="7" y="7" width="326" height="180" rx="8" fill="#6489B6" fill-opacity=".07" stroke="#6489B6"/>
    <text x="170" y="28" font-size="13" font-weight="bold" text-anchor="middle" fill="currentColor">用户态（目态）</text>
    <text x="170" y="46" font-size="11" text-anchor="middle" fill="currentColor">普通应用程序 · 只能执行非特权指令</text>
    <rect x="64" y="66" width="212" height="105" rx="7" fill="#C18845" fill-opacity=".13" stroke="#C18845"/>
    <text x="170" y="90" font-size="13" font-weight="bold" text-anchor="middle" fill="currentColor">核心态（管态）</text>
    <text x="170" y="108" font-size="11" text-anchor="middle" fill="currentColor">操作系统内核 · 可执行特权指令</text>
    <rect x="91" y="123" width="158" height="30" rx="3" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="170" y="142" font-size="12" text-anchor="middle" fill="currentColor">硬件资源管理</text>
  </svg>
  <figcaption>用户态执行普通指令，核心态可以执行特权指令。</figcaption>
</figure>

核心态也称系统态、管态、内核态、特权态；用户态也称目态、普通态。

老师强调，这里讨论的是CPU的**运行权限**，而不是进程调度中的运行态、就绪态和阻塞态。

例如某进程正在执行系统调用，它仍然可以处于进程的运行态，只是CPU此时处于核心态。

在经典x86保护模型中，Windows和Linux通常使用Ring 0运行内核，Ring 3运行普通应用程序。

### 用户态执行特权指令会怎样？

CPU硬件会检查当前特权级是否允许执行该指令。

如果权限不足，就产生相应的保护异常，由操作系统处理，而不是直接完成该特权操作。

这就是操作系统能够控制应用程序的硬件基础。

但问题来了：既然应用程序不能自行提升权限，它应该怎样进入核心态请求服务？

答案就是陷入机制。

---

## 陷入机制与系统调用过程（P492～494）

### 什么是陷入（Trap）？

普通的 `CALL` 指令只能实现程序控制流转移，并不会自动将CPU从用户态切换到核心态。

因此CPU提供专门的访管指令，使用户程序能够通过硬件规定的入口进入内核。

课件采用经典x86模型：

- `INT`：通过软件中断机制进入内核。
- `IRET`：从中断处理过程返回，恢复原来的运行状态。

现代处理器也有专用的系统调用指令，例如x86的 `SYSCALL`。不同体系结构的具体指令有所区别，但受控进入内核的思想相同。

### 内核怎样知道程序需要什么功能？

操作系统提供许多不同的服务，例如读取文件、创建进程、申请资源。

为了区分这些服务，需要为每种系统调用分配一个功能号，也称系统调用号。

操作系统内部建立入口地址表，用于根据功能号找到对应的服务例程。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 223" role="img" aria-label="依据PPT第494页系统调用处理过程重绘。">
    <rect x="5" y="8" width="100" height="49" rx="4" fill="#6489B6" fill-opacity=".14" stroke="#6489B6"/>
    <text x="55" y="27" font-size="11" text-anchor="middle" fill="currentColor">用户程序</text>
    <text x="55" y="44" font-size="10" text-anchor="middle" fill="currentColor">功能号 = 2</text>
    <path d="M55 57 V96 m-5 -7 l5 7 l5 -7" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <text x="65" y="79" font-size="10" fill="currentColor">陷入指令</text>
    <path d="M0 86 H340" stroke="#888888" stroke-dasharray="4 3"/>
    <rect x="5" y="96" width="100" height="75" rx="4" fill="#C18845" fill-opacity=".12" stroke="#C18845"/>
    <text x="55" y="115" font-size="11" text-anchor="middle" fill="currentColor">陷入处理机构</text>
    <text x="55" y="134" font-size="10" text-anchor="middle" fill="currentColor">保护现场</text>
    <text x="55" y="151" font-size="10" text-anchor="middle" fill="currentColor">获取功能号</text>
    <text x="173" y="105" font-size="11" text-anchor="middle" fill="currentColor">入口地址表</text>
    <rect x="130" y="113" width="85" height="25" stroke="#8191A3" fill="#6489B6" fill-opacity="0.07"/>
    <text x="172" y="129" font-size="11" text-anchor="middle" fill="currentColor">[0] → A0</text>
    <rect x="250" y="114" width="85" height="23" rx="3" stroke="#8191A3" fill="#29966D" fill-opacity="0.06"/>
    <text x="292" y="129" font-size="11" text-anchor="middle" fill="currentColor">Sub0</text>
    <path d="M215 125 H250" stroke="#8191A3" stroke-width="1"/>
    <rect x="130" y="138" width="85" height="25" stroke="#8191A3" fill="#6489B6" fill-opacity="0.07"/>
    <text x="172" y="154" font-size="11" text-anchor="middle" fill="currentColor">[1] → A1</text>
    <rect x="250" y="139" width="85" height="23" rx="3" stroke="#8191A3" fill="#29966D" fill-opacity="0.06"/>
    <text x="292" y="154" font-size="11" text-anchor="middle" fill="currentColor">Sub1</text>
    <path d="M215 150 H250" stroke="#8191A3" stroke-width="1"/>
    <rect x="130" y="163" width="85" height="25" stroke="#8191A3" fill="#6489B6" fill-opacity="0.28"/>
    <text x="172" y="179" font-size="11" text-anchor="middle" fill="currentColor">[2] → A2</text>
    <rect x="250" y="164" width="85" height="23" rx="3" stroke="#29966D" fill="#29966D" fill-opacity="0.25"/>
    <text x="292" y="179" font-size="11" text-anchor="middle" fill="currentColor">Sub2</text>
    <path d="M215 175 H250" stroke="#29966D" stroke-width="2"/>
    <rect x="130" y="188" width="85" height="25" stroke="#8191A3" fill="#6489B6" fill-opacity="0.07"/>
    <text x="172" y="204" font-size="11" text-anchor="middle" fill="currentColor">[3] → A3</text>
    <rect x="250" y="189" width="85" height="23" rx="3" stroke="#8191A3" fill="#29966D" fill-opacity="0.06"/>
    <text x="292" y="204" font-size="11" text-anchor="middle" fill="currentColor">Sub3</text>
    <path d="M215 200 H250" stroke="#8191A3" stroke-width="1"/>
    <path d="M105 151 H118 V175 H130" stroke="#29966D" stroke-width="2" fill="none"/>
    <text x="290" y="25" font-size="11" text-anchor="middle" fill="currentColor">用户态</text>
    <text x="290" y="101" font-size="10" text-anchor="middle" fill="currentColor">核心态</text>
  </svg>
  <figcaption>依据PPT第494页系统调用处理过程重绘。</figcaption>
</figure>

从数据结构角度理解，入口地址表可以简化看成一个函数指针数组：

```c
sys_call_table[syscall_number]
```

功能号用于选择服务例程，参数用于说明具体需要处理的数据。

例如读取文件时，除了告诉内核需要执行读取服务，还需要提供文件描述符、缓冲区地址、读取长度等参数。

### 系统调用完整执行过程

<div class="lesson-lab" data-lesson-steps aria-label="系统调用执行演示">
  <p><strong>系统调用执行演示</strong>。查看每一步由哪一层处理、CPU 处于什么状态。</p>

  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p><strong>用户态</strong>。用户程序准备系统调用号和参数，通常用寄存器传递简单参数。</p></div>
  <div class="lesson-step" data-step><p><strong>用户态 → 核心态</strong>。执行访管指令后，硬件按受控入口进入内核，保存断点和程序状态字。</p></div>
  <div class="lesson-step" data-step><p><strong>核心态</strong>。内核保存需要保护的通用寄存器和其余现场。</p></div>
  <div class="lesson-step" data-step><p><strong>核心态</strong>。根据功能号查询入口地址表，核对参数并执行对应的内核服务例程。</p></div>
  <div class="lesson-step" data-step><p><strong>核心态</strong>。服务结束后把结果放到规定位置，恢复保存的现场。</p></div>
  <div class="lesson-step" data-step><p><strong>核心态 → 用户态</strong>。通过专门的返回指令恢复到调用后的用户程序位置。</p></div>
</div>

这里特别区分硬件和操作系统各自完成的工作，因为往年期末考试直接考过。

| 操作 | 完成者（课件考试模型） |
|---|---|
| 保存断点和程序状态字PSW | 硬件 |
| 将CPU切换为核心态 | 硬件 |
| 保存通用寄存器 | 操作系统 |
| 执行系统调用服务例程 | 操作系统 |

硬件负责建立安全的内核入口，操作系统负责实际服务处理。

不同处理器的具体保存机制可能有所不同，考试按照上述经典模型判断。

### 参数如何传递？

11月26日课堂对此进行了补充。

简单参数可以通过寄存器传递。如果参数是字符串或较大的数据结构，寄存器无法直接容纳全部内容，就可以将数据存放在内存中，再传递其地址。

例如：

```c
write(fd, buffer, length);
```

只需要传递文件描述符、缓冲区地址和长度，不需要将整个缓冲区的数据塞进寄存器。

内核取得地址后，还需要检查用户地址是否合法，避免用户程序借系统调用访问受保护的内存。

## 系统调用与普通过程调用的区别（P491）

这是原作业第16题，也是本章最重要的简答题。

| 比较项目 | 普通过程调用 | 系统调用 |
|---|---|---|
| 调用目的 | 执行一般子程序 | 请求操作系统服务 |
| 进入指令 | CALL | INT等访管指令 |
| 返回指令 | RET | IRET等返回指令 |
| CPU状态 | 不发生特权级切换 | 用户态→核心态→用户态 |
| 执行开销 | 通常较小 | 通常较大 |
| 参数传递 | 遵循普通调用约定 | 遵循系统调用约定 |

<figure class="lesson-visual">
  <svg viewBox="0 0 340 183" role="img" aria-label="普通函数调用留在原特权级，图中系统调用从用户态进入内核态后返回。">
    <text x="85" y="15" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">普通函数调用</text>
    <text x="255" y="15" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">系统调用</text>
    <rect x="5" y="24" width="330" height="71" fill="#6489B6" fill-opacity=".08" rx="4"/>
    <rect x="5" y="95" width="330" height="80" fill="#C18845" fill-opacity=".08" rx="4"/>
    <path d="M5 95 H335 M170 25 V175" stroke="#8191A3" stroke-dasharray="4 3"/>
    <text x="10" y="38" font-size="9" fill="currentColor">用户态</text>
    <text x="10" y="108" font-size="9" fill="currentColor">核心态</text>
    <rect x="25" y="49" width="49" height="30" rx="3" stroke="#6489B6" fill="#6489B6" fill-opacity=".14"/>
    <text x="49" y="68" font-size="11" text-anchor="middle" fill="currentColor">主程序</text>
    <rect x="108" y="49" width="50" height="30" rx="3" stroke="#6489B6" fill="#6489B6" fill-opacity=".14"/>
    <text x="133" y="68" font-size="11" text-anchor="middle" fill="currentColor">函数</text>
    <path d="M74 56 H108 m-4 -3 l4 3 l-4 3 M108 73 H74 m4 -3 l-4 3 l4 3" stroke="#4D85D4" fill="none"/>
    <text x="91" y="48" font-size="9" text-anchor="middle" fill="currentColor">CALL</text>
    <text x="91" y="89" font-size="9" text-anchor="middle" fill="currentColor">RET</text>
    <rect x="203" y="49" width="105" height="30" rx="3" stroke="#6489B6" fill="#6489B6" fill-opacity=".14"/>
    <text x="255" y="68" font-size="11" text-anchor="middle" fill="currentColor">用户程序</text>
    <rect x="203" y="130" width="105" height="30" rx="3" stroke="#C18845" fill="#C18845" fill-opacity=".14"/>
    <text x="255" y="149" font-size="11" text-anchor="middle" fill="currentColor">内核服务</text>
    <path d="M223 79 V130 m-4 -6 l4 6 l4 -6 M288 130 V79 m-4 6 l4 -6 l4 6" stroke="#C18845" stroke-width="1.5" fill="none"/>
    <text x="214" y="116" font-size="10" text-anchor="end" fill="currentColor">INT</text>
    <text x="297" y="116" font-size="10" fill="currentColor">IRET</text>
  </svg>
  <figcaption>普通函数调用留在原特权级，图中系统调用从用户态进入内核态后返回。</figcaption>
</figure>

**最本质的区别是CPU运行权限是否发生变化。**

PPT第490页还展示了系统功能内部继续调用其他系统子功能的情况。课堂认为系统调用可以嵌套，但具体内核对重入及嵌套的限制取决于实现，不能理解为任何系统调用都可以无限制递归。

另外，系统调用不一定引起进程切换。例如一个简单的系统调用可以在当前进程上下文中完成。但如果请求磁盘I/O等操作导致进程阻塞，就可能触发进程调度。

---

## 剩余两道原作业

教材第9章第306页 · 原作业第1题
**1. 操作系统用户接口中包括哪几种接口？它们分别适用于哪种情况？**

??? note "展开讲解或参考解"

    | 接口 | 适用情况 |
    |---|---|
    | 联机命令接口 | 用户在终端逐条输入命令，与系统交互 |
    | 脱机命令接口 | 用户事先提交作业控制命令，由系统批量执行 |
    | 图形用户接口 | 用户通过窗口、菜单、图标等操作计算机 |
    | 程序接口 | 程序员通过系统调用请求操作系统服务 |
    | 网络用户接口 | 用户远程访问计算机及网络服务 |

    网络用户接口见教材作业参考答案，PPT第482页主要采用前三大类分类，即命令接口、GUI、程序接口。

教材第9章第306页 · 原作业第16题
**2. 试比较一般的过程调用与系统调用。**

??? note "展开讲解或参考解"

    ① 一般过程调用使用CALL、RET等普通指令；系统调用使用访管指令进入内核，并通过相应返回指令退出。

    ② 一般过程调用不改变CPU运行状态；系统调用使CPU由用户态转为核心态，完成服务后恢复用户态。

    ③ 一般过程调用执行普通子程序；系统调用执行操作系统提供的核心服务，必要时可能引起阻塞和进程调度。

PPT第493～494页 · 综合简答变式
**3. 简述系统调用的实现过程。**

??? note "展开讲解或参考解"

    ① 用户程序准备系统调用功能号及参数，执行访管指令。

    ② CPU由用户态切换为核心态，进入陷入处理机构并保护现场。

    ③ 根据功能号查询系统调用入口地址表，调用相应服务例程。

    ④ 服务完成后返回结果，恢复现场，通过相应返回指令返回用户态。

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

Windows用户通过鼠标选择菜单控制计算机运行，使用的是（ ）。

*来源：2022—2023学年A卷填空题1改编*

- A. 联机命令接口
- B. 程序接口
- C. 图形用户接口
- D. 脱机命令接口

??? note "展开答案"

    **参考答案：** C · 图形用户接口

    菜单、窗口、图标属于GUI。

### 自测 2 { #self-2 }

用户在终端输入dir c:\来列出文件，使用的是（ ）。

*来源：2014—2015学年A卷填空题2改编*

- A. 联机命令接口
- B. 图形用户接口
- C. 程序接口
- D. 系统调用指令

??? note "展开答案"

    **参考答案：** A · 联机命令接口

    用户逐条输入命令，与系统直接交互，属于联机命令接口。

### 自测 3 { #self-3 }

联机命令接口中，负责解释用户输入的命令并转入相应处理程序的是（ ）。

*来源：P485*

- A. 设备控制器
- B. 键盘硬件
- C. 磁盘高速缓存
- D. 命令解释程序

??? note "展开答案"

    **参考答案：** D · 命令解释程序

    命令解释程序负责解析命令并安排相应操作的执行。

### 自测 4 { #self-4 }

操作系统提供Shell程序文件的主要目的是（ ）。

*来源：P486*

- A. 取消命令接口
- B. 实现一批命令的自动执行
- C. 将CPU永久设置为核心态
- D. 增加主存容量

??? note "展开答案"

    **参考答案：** B · 实现一批命令的自动执行

    将一系列命令写入文件，由Shell按照程序逻辑自动执行。

### 自测 5 { #self-5 }

下列操作通常需要使用特权指令的是（ ）。

*来源：11月23日课堂笔记*

- A. 两个整数相加
- B. 普通函数调用
- C. 修改页表基址寄存器
- D. 计算字符串长度

??? note "展开答案"

    **参考答案：** C · 修改页表基址寄存器

    页表基址控制地址转换机制，属于需要保护的硬件资源。

### 自测 6 { #self-6 }

为提高应用程序访问内核的速度，系统调用通过普通程序转移指令如CALL来进行。

*来源：2014—2015学年A卷判断题10*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    系统调用需要受控地切换CPU特权级，普通CALL指令不能完成这种切换。

### 自测 7 { #self-7 }

正在运行的应用程序执行软中断指令，操作系统响应该中断并执行相应系统调用程序。在进入内核过程中，CPU状态变化为（ ）。

*来源：2021—2022学年B卷选择题2*

- A. 系统态转换为用户态
- B. 用户态转换为系统态
- C. 保持系统态
- D. 保持用户态

??? note "展开答案"

    **参考答案：** B · 用户态转换为系统态

    系统调用使应用程序进入核心态，由内核完成相应服务。

### 自测 8 { #self-8 }

C语言的printf函数与系统调用的关系是（ ）。

*来源：P489*

- A. printf是用户态库函数，必要时通过系统调用请求内核服务
- B. printf本身就是一条特权指令
- C. 所有库函数都必须执行系统调用
- D. 执行printf一定引起进程切换

??? note "展开答案"

    **参考答案：** A · printf是用户态库函数，必要时通过系统调用请求内核服务

    库函数可以封装系统调用，但库函数本身不等于系统调用。

### 自测 9 { #self-9 }

系统调用功能号的主要作用是（ ）。

*来源：P493～494*

- A. 决定磁盘转速
- B. 确定当前进程的优先级
- C. 表示参数数量
- D. 选择相应的内核服务例程

??? note "展开答案"

    **参考答案：** D · 选择相应的内核服务例程

    陷入处理机构根据功能号查询系统调用入口地址表。

### 自测 10 { #self-10 }

系统调用与普通函数调用最本质的区别是（ ）。

*来源：原作业第16题*

- A. 是否具有返回值
- B. 是否可以传递参数
- C. 是否发生CPU特权级切换
- D. 是否使用堆栈

??? note "展开答案"

    **参考答案：** C · 是否发生CPU特权级切换

    普通函数调用不改变特权级，系统调用需要进入核心态。

### 自测 11 { #self-11 }

执行系统调用涉及：①保存断点和程序状态字；②保存通用寄存器；③执行系统调用服务例程；④将CPU模式改为内核态。其中按照课程经典模型由操作系统完成的是（ ）。

*来源：2022—2023学年A卷选择题15原题*

- A. 仅①③
- B. 仅②③
- C. 仅②④
- D. 仅②③④

??? note "展开答案"

    **参考答案：** B · 仅②③

    ①④属于硬件进入陷入过程的工作，②③由操作系统完成。

### 自测 12 { #self-12 }

执行系统调用一定会导致当前进程被阻塞，并切换到另一个进程。

*来源：系统调用与进程调度辨析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    系统调用必然涉及相应的特权级转换，但不一定发生进程切换或阻塞。

### 自测 13 { #self-13 }

【错题复测】按照课件理论模型，FAT16采用16KB磁盘块，最多能够管理（ ）磁盘空间。

*来源：第六章综合测试第6题*

- A. 64MB
- B. 128MB
- C. 1GB
- D. 4GB

??? note "展开答案"

    **参考答案：** C · 1GB

    FAT16可管理2^16个理论盘块，每块2^14字节，容量为2^30字节，即1GB。

### 自测 14 { #self-14 }

【错题复测】混合索引系统具有10个直接地址，磁盘块大小1KB，块号占4B。一个文件需要270个数据块，不计inode自身，共需分配多少磁盘块？

*来源：第六章综合测试第9题*

- A. 270
- B. 271
- C. 272
- D. 273

??? note "展开答案"

    **参考答案：** D · 273

    每个索引块容纳256个块号。前10块直接寻址，256块一次间接，剩余4块二次间接，分别需要0、1、2个索引块，因此270+3=273。


*讲解整理自《开始操作系统复习》“第七章：操作系统接口”。课件页码沿用阅读版合订本。*
