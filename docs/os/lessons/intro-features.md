---
title: 基本特征、功能与体系结构
course: 操作系统
kind: knowledge
---

# 基本特征、功能与体系结构

[返回本章速查](../intro.md) · [资料与覆盖](../sources.md)

## 操作系统的四大基本特征

对应课件第 32 页。

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>
并发
</strong>
<small>
Concurrency
</small>
<span>
多个任务在同一时间段内运行
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>
共享
</strong>
<small>
Sharing
</small>
<span>
多个任务共同使用系统资源
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>
虚拟
</strong>
<small>
Virtual
</small>
<span>
物理资源转换为逻辑资源
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<strong>
异步
</strong>
<small>
Asynchronism
</small>
<span>
进程以不可预知的速度推进
</span>
</div>
</div>
</figure>

其中，**并发和共享是操作系统两个最基本的特征，二者互为存在条件。**

虚拟和异步则与多道程序并发执行及资源共享密切相关。

## 并发性（Concurrency）

对应课件第 33 页。

### 并发与并行的区别

<figure class="lesson-visual">
  <svg viewBox="0 0 340 218" role="img" aria-label="横轴为时间。不同颜色代表不同任务。">
    <text x="7" y="18" font-size="13" font-weight="bold" fill="currentColor">并发（Concurrency）</text>
    <text x="7" y="48" font-size="11" fill="currentColor">CPU</text>
    <rect x="48" y="29" width="29" height="28" rx="3" fill="#4D85D4"/>
    <text x="62.5" y="47" text-anchor="middle" font-size="11" fill="white">A</text>
    <rect x="79" y="29" width="29" height="28" rx="3" fill="#29966D"/>
    <text x="93.5" y="47" text-anchor="middle" font-size="11" fill="white">B</text>
    <rect x="110" y="29" width="29" height="28" rx="3" fill="#9270C2"/>
    <text x="124.5" y="47" text-anchor="middle" font-size="11" fill="white">C</text>
    <rect x="141" y="29" width="29" height="28" rx="3" fill="#4D85D4"/>
    <text x="155.5" y="47" text-anchor="middle" font-size="11" fill="white">A</text>
    <rect x="172" y="29" width="29" height="28" rx="3" fill="#29966D"/>
    <text x="186.5" y="47" text-anchor="middle" font-size="11" fill="white">B</text>
    <rect x="203" y="29" width="29" height="28" rx="3" fill="#9270C2"/>
    <text x="217.5" y="47" text-anchor="middle" font-size="11" fill="white">C</text>
    <rect x="234" y="29" width="29" height="28" rx="3" fill="#4D85D4"/>
    <text x="248.5" y="47" text-anchor="middle" font-size="11" fill="white">A</text>
    <rect x="265" y="29" width="29" height="28" rx="3" fill="#29966D"/>
    <text x="279.5" y="47" text-anchor="middle" font-size="11" fill="white">B</text>
    <rect x="296" y="29" width="29" height="28" rx="3" fill="#9270C2"/>
    <text x="310.5" y="47" text-anchor="middle" font-size="11" fill="white">C</text>
    <text x="48" y="75" font-size="11" fill="currentColor">微观交替执行，宏观同时推进</text>
    <line x1="7" y1="87" x2="330" y2="87" stroke="currentColor" opacity=".15"/>
    <text x="7" y="109" font-size="13" font-weight="bold" fill="currentColor">并行（Parallelism）</text>
    <text x="7" y="139" font-size="10" fill="currentColor">CPU 1</text>
    <rect x="48" y="124" width="277" height="20" rx="3" fill="#4D85D4"/>
    <text x="186" y="138" text-anchor="middle" font-size="11" fill="white">A</text>
    <text x="7" y="164" font-size="10" fill="currentColor">CPU 2</text>
    <rect x="48" y="149" width="277" height="20" rx="3" fill="#29966D"/>
    <text x="186" y="163" text-anchor="middle" font-size="11" fill="white">B</text>
    <text x="7" y="189" font-size="10" fill="currentColor">CPU 3</text>
    <rect x="48" y="174" width="277" height="20" rx="3" fill="#9270C2"/>
    <text x="186" y="188" text-anchor="middle" font-size="11" fill="white">C</text>
    <text x="48" y="209" font-size="11" fill="currentColor">多个CPU核心在同一时刻执行任务</text>
  </svg>
  <figcaption>横轴为时间。不同颜色代表不同任务。</figcaption>
</figure>

| 比较项 | 并发 | 并行 |
|---|---|---|
| 时间条件 | 同一时间段 | 同一时刻 |
| 单核 CPU 能否实现 | 能 | 不能实现多个进程的 CPU 并行执行 |
| 多核 CPU 能否实现 | 能 | 能 |
| 典型实现方式 | 交替执行 | 多个处理核心同时执行 |

并发与并行并不互斥。多核系统可以同时存在并发和并行。

### 操作系统如何实现并发？

假设单核 CPU 上存在两个进程 A 和 B。

当 A 的时间片用完时，操作系统保存 A 当前的 CPU 执行现场，将 CPU 分配给 B；当再次调度 A 时，恢复 A 的执行现场，从之前的位置继续执行。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>执行进程 A</strong></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>保存 A 的执行现场</strong></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>恢复 B 的执行现场</strong></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>执行进程 B</strong></div>
  </div>
</figure>

这称为进程上下文切换（Context Switch），其实现细节会在第二章讲解。

注意：单核 CPU 不能同时执行两个进程的指令，但 CPU 与 I/O 设备可以同时为不同进程工作，这也是上一节多道程序设计技术提高资源利用率的原理。

## 共享性（Sharing）

对应课件第 34 页。

共享是指多个计算任务共同使用系统中的硬件或软件资源。

资源共享分为两种方式。

互斥共享方式

一段时间内只允许一个进程占用资源，其他进程必须等待。

<figure class="lesson-visual">
  <strong>互斥共享方式</strong>
  <svg viewBox="0 0 320 107" role="img" aria-label="互斥共享方式">
    <rect x="5" y="5" width="82" height="27" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".5"/>
    <text x="46" y="22" text-anchor="middle" font-size="11" fill="currentColor">进程 A</text>
    <path d="M87 18 L221 52" stroke="#29966D" stroke-width="2" stroke-dasharray="" fill="none"/>
    <rect x="5" y="39" width="82" height="27" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".5"/>
    <text x="46" y="56" text-anchor="middle" font-size="11" fill="currentColor">进程 B</text>
    <path d="M87 52 L221 52" stroke="#888888" stroke-width="1.3" stroke-dasharray="4 4" fill="none"/>
    <rect x="5" y="73" width="82" height="27" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".5"/>
    <text x="46" y="90" text-anchor="middle" font-size="11" fill="currentColor">进程 C</text>
    <path d="M87 86 L221 52" stroke="#888888" stroke-width="1.3" stroke-dasharray="4 4" fill="none"/>
    <rect x="222" y="30" width="92" height="45" rx="5" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="268" y="48" text-anchor="middle" font-size="12" fill="currentColor">打印机</text>
    <text x="268" y="64" text-anchor="middle" font-size="10" fill="#29966D">A 正在使用</text>
    <text x="139" y="89" font-size="10" fill="currentColor" opacity=".65">B、C 等待</text>
  </svg>
  <figcaption>互斥共享：A 使用打印机时，B 和 C 等待。</figcaption>
</figure>

同时访问方式

多个进程可以在同一时间段内访问资源，微观上也可能是交替访问。

<figure class="lesson-visual">
  <strong>同时访问方式</strong>
  <svg viewBox="0 0 320 107" role="img" aria-label="同时访问方式">
    <rect x="5" y="5" width="82" height="27" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".5"/>
    <text x="46" y="22" text-anchor="middle" font-size="11" fill="currentColor">进程 A</text>
    <path d="M87 18 L221 52" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
    <rect x="5" y="39" width="82" height="27" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".5"/>
    <text x="46" y="56" text-anchor="middle" font-size="11" fill="currentColor">进程 B</text>
    <path d="M87 52 L221 52" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
    <rect x="5" y="73" width="82" height="27" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".5"/>
    <text x="46" y="90" text-anchor="middle" font-size="11" fill="currentColor">进程 C</text>
    <path d="M87 86 L221 52" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
    <rect x="222" y="30" width="92" height="45" rx="5" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <text x="268" y="48" text-anchor="middle" font-size="12" fill="currentColor">共享资源</text>
    <text x="268" y="64" text-anchor="middle" font-size="10" fill="currentColor">DLL 代码等</text>
  </svg>
  <figcaption>同时访问：A、B、C 都能在同一时间段使用共享资源。</figcaption>
</figure>

| 共享方式 | 典型资源 |
|---|---|
| 互斥共享 | 打印机、需要独占访问的临界资源 |
| 同时访问 | 磁盘、内存、共享代码、动态链接库 DLL |

不能因为某个设备在物理上同一时刻只能处理一个请求，就认为它只能采用互斥共享方式。例如磁盘可以交替处理多个进程的请求，在宏观上实现同时访问。

### 并发与共享为什么互为存在条件？

并发执行的多个进程需要共享有限的系统资源；而资源共享又为多个进程并发执行提供了条件。

如果资源分配不合理，就可能出现竞争、阻塞甚至死锁。

这一部分是第二章进程同步与互斥的基础。

## 虚拟性（Virtual）

对应课件第 35 页，教材第 14～15 页。

虚拟是指通过某种技术，将一个物理实体转换为若干个逻辑上的对应物。

注意区分两个概念：

| 概念 | 含义 |
|---|---|
| 物理实体 | 真实存在的硬件资源 |
| 逻辑实体 | 通过操作系统抽象后提供给程序使用的资源 |

### 虚拟处理机——时分复用

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>进程 A</strong><small>逻辑 CPU</small></div>
    <div class="lesson-flow-node"><strong>进程 B</strong><small>逻辑 CPU</small></div>
    <div class="lesson-flow-node"><strong>进程 C</strong><small>逻辑 CPU</small></div>
  </div>
  <svg viewBox="0 0 300 22" aria-hidden="true"><path d="M50 0 V12 H250 V0 M150 0 V22" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/></svg>
  <div class="lesson-flow-node lesson-flow-focus"><strong>操作系统调度</strong><small>时分复用</small></div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-node"><strong>一个物理 CPU</strong></div>
  <figcaption>多个进程通过时分复用轮流使用同一个物理 CPU。</figcaption>
</figure>

不同进程轮流占用物理CPU，形成多个逻辑处理机的效果。

这就是时分复用技术：利用一个资源的不同时间段为多个用户服务。

### 虚拟存储器——地址映射

程序使用的地址通常并不是实际物理内存地址，而是逻辑地址（虚拟地址）。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 190" role="img" aria-label="不同进程可以使用相同的逻辑地址，但映射到不同的物理内存区域。">
    <text x="61" y="13" font-size="11" text-anchor="middle" fill="currentColor">进程 A 逻辑空间</text>
    <text x="61" y="109" font-size="11" text-anchor="middle" fill="currentColor">进程 B 逻辑空间</text>
    <rect x="10" y="22" width="102" height="18" rx="2" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="61" y="35" font-size="9" text-anchor="middle" fill="currentColor">0x0000</text>
    <rect x="10" y="41" width="102" height="18" rx="2" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="61" y="54" font-size="9" text-anchor="middle" fill="currentColor">0x1000</text>
    <rect x="10" y="60" width="102" height="18" rx="2" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="61" y="73" font-size="9" text-anchor="middle" fill="currentColor">0x2000</text>
    <rect x="10" y="118" width="102" height="18" rx="2" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="61" y="131" font-size="9" text-anchor="middle" fill="currentColor">0x0000</text>
    <rect x="10" y="137" width="102" height="18" rx="2" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="61" y="150" font-size="9" text-anchor="middle" fill="currentColor">0x1000</text>
    <rect x="10" y="156" width="102" height="18" rx="2" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="61" y="169" font-size="9" text-anchor="middle" fill="currentColor">0x2000</text>
    <rect x="139" y="67" width="55" height="51" rx="5" fill="#888888" fill-opacity=".15"/>
    <text x="166" y="87" text-anchor="middle" font-size="10" fill="currentColor">地址</text>
    <text x="166" y="102" text-anchor="middle" font-size="10" fill="currentColor">映射</text>
    <path d="M112 30 L139 79 M112 126 L139 106 M194 79 L230 54 M194 106 L230 123" stroke="currentColor" stroke-width="1.3" opacity=".5" fill="none"/>
    <text x="276" y="13" text-anchor="middle" font-size="11" fill="currentColor">物理内存</text>
    <rect x="230" y="22" width="92" height="22" rx="2" fill="#888888" fill-opacity=".2" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="37" font-size="10" text-anchor="middle" fill="currentColor">OS</text>
    <rect x="230" y="45" width="92" height="22" rx="2" fill="#4D85D4" fill-opacity=".2" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="60" font-size="10" text-anchor="middle" fill="currentColor">A</text>
    <rect x="230" y="68" width="92" height="22" rx="2" fill="#888888" fill-opacity=".2" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="83" font-size="10" text-anchor="middle" fill="currentColor">空闲</text>
    <rect x="230" y="91" width="92" height="22" rx="2" fill="#29966D" fill-opacity=".2" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="106" font-size="10" text-anchor="middle" fill="currentColor">B</text>
    <rect x="230" y="114" width="92" height="22" rx="2" fill="#4D85D4" fill-opacity=".2" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="129" font-size="10" text-anchor="middle" fill="currentColor">A</text>
    <rect x="230" y="137" width="92" height="22" rx="2" fill="#29966D" fill-opacity=".2" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="152" font-size="10" text-anchor="middle" fill="currentColor">B</text>
    <rect x="230" y="160" width="92" height="22" rx="2" fill="#888888" fill-opacity=".2" stroke="#888888" stroke-opacity=".5"/>
    <text x="276" y="175" font-size="10" text-anchor="middle" fill="currentColor">空闲</text>
  </svg>
  <figcaption>不同进程可以使用相同的逻辑地址，但映射到不同的物理内存区域。</figcaption>
</figure>

程序员不必关心变量实际存放在哪个物理内存单元，操作系统与硬件负责完成地址映射及访问保护。

在按字节编址、地址宽度为 32 位的模型中：

$$
2^{32}\ \mathrm{B}=4\ \mathrm{GiB}
$$

这表示理论逻辑地址空间大小，并不意味着每个进程必须占用 4 GiB 物理内存。

### 虚拟技术的其他应用

| 应用 | 实现思想 |
|---|---|
| 虚拟处理机 | CPU 时间片调度 |
| 虚拟内存 | 地址映射及内存扩充 |
| 虚拟文件 | 将物理存储抽象为逻辑文件 |
| 虚拟设备 | 将物理设备抽象为逻辑设备 |
| 虚拟信道 | 对通信资源进行复用和抽象 |

教材将虚拟技术的基本实现思想分为时分复用和空分复用。

- 时分复用：利用资源在不同时间的使用机会。
- 空分复用：利用资源的不同空间区域。

2014—2015 学年 A 卷曾以 10 分问答题考查虚拟技术在处理机、内存、文件和设备管理中的实际应用。这道跨章节题在学完文件管理与设备管理后再完整分析。

## 异步性（Asynchronism）

对应课件第 36 页。

在多道程序环境下，进程只有获得所需要的资源后才能继续执行。

由于资源有限，进程通常以“执行—暂停—继续执行”的方式向前推进，具体的执行速度和执行时机不可预知，这就是异步性。

两次运行的有效执行时间相同，但资源等待时间和调度时机不同，导致完成时间不同。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 114" role="img" aria-label="蓝色表示执行，灰色表示等待。同一程序的两次运行可以有不同的执行和等待时序。">
    <text x="5" y="16" font-size="11" font-weight="bold" fill="currentColor">同一个程序的两次运行</text>
    <text x="50" y="45" font-size="10" text-anchor="end" fill="currentColor">运行1</text>
    <rect x="58" y="29" width="270" height="24" rx="3" fill="#888888" fill-opacity=".13"/>
    <rect x="58" y="29" width="59" height="24" rx="3" fill="#4D85D4"/>
    <text x="88" y="45" font-size="10" text-anchor="middle" fill="white">执行</text>
    <rect x="178" y="29" width="59" height="24" rx="3" fill="#4D85D4"/>
    <text x="208" y="45" font-size="10" text-anchor="middle" fill="white">执行</text>
    <rect x="298" y="29" width="29" height="24" rx="3" fill="#4D85D4"/>
    <text x="313" y="45" font-size="10" text-anchor="middle" fill="white">执行</text>
    <text x="50" y="80" font-size="10" text-anchor="end" fill="currentColor">运行2</text>
    <rect x="58" y="64" width="210" height="24" rx="3" fill="#888888" fill-opacity=".13"/>
    <rect x="58" y="64" width="29" height="24" rx="3" fill="#4D85D4"/>
    <text x="73" y="80" font-size="10" text-anchor="middle" fill="white">执行</text>
    <rect x="118" y="64" width="89" height="24" rx="3" fill="#4D85D4"/>
    <text x="163" y="80" font-size="10" text-anchor="middle" fill="white">执行</text>
    <rect x="238" y="64" width="29" height="24" rx="3" fill="#4D85D4"/>
    <text x="253" y="80" font-size="10" text-anchor="middle" fill="white">执行</text>
    <line x1="58" y1="96" x2="328" y2="96" stroke="currentColor" opacity=".4"/>
    <text x="328" y="110" text-anchor="end" font-size="10" fill="currentColor">时间 t</text>
  </svg>
  <figcaption>蓝色表示执行，灰色表示等待。同一程序的两次运行可以有不同的执行和等待时序。</figcaption>
</figure>

导致进程暂停的典型原因包括时间片用完、等待 I/O、等待其他进程释放资源等。

**易错点：异步性不意味着程序的运行结果一定不确定。** 合理的同步与互斥机制能够保证程序在不同执行时序下得到正确结果。

### 老师原作业第14题

教材第31页 · 第一章第14题
**是什么原因使操作系统具有异步性特征？**

??? note "展开讲解或参考解"

    多道程序环境下，多个进程并发执行，共享有限的系统资源。由于资源竞争、进程同步和处理机调度等因素，进程以走走停停、速度不可预知的方式向前推进，因此操作系统具有异步性特征。
    根据课程作业汇编压缩整理。

## 操作系统的主要功能

对应课件第 37 页。

从资源管理的角度来看，操作系统主要负责四类资源，同时为用户提供使用接口。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node lesson-flow-focus">
<strong>操作系统</strong>
</div>
<div class="lesson-flow-node">
<strong>用户接口</strong>
<small>
命令接口 · 图形接口 · 程序接口
</small>
</div>
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<div class="lesson-layout-row">
<strong>处理机管理</strong>
</div>
<span>
进程控制
</span>
<span>
进程同步
</span>
<span>
进程通信
</span>
<span>
调度
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<div class="lesson-layout-row">
<strong>存储器管理</strong>
</div>
<span>
内存分配
</span>
<span>
内存保护
</span>
<span>
地址映射
</span>
<span>
内存扩充
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<div class="lesson-layout-row">
<strong>文件管理</strong>
</div>
<span>
文件存储空间管理
</span>
<span>
目录管理
</span>
<span>
文件读写管理和保护
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<div class="lesson-layout-row">
<strong>设备管理</strong>
</div>
<span>
缓冲管理
</span>
<span>
设备分配
</span>
<span>
设备处理
</span>
</div>
</div>
</div>
<small>
根据课件第37页的功能划分重新整理，也是后续各章的知识框架。
</small>
</figure>

### 处理机管理

以进程为基本管理对象。

| 功能 | 作用 |
|---|---|
| 进程控制 | 创建、撤销、阻塞、唤醒进程 |
| 进程同步 | 协调多个进程之间的执行关系 |
| 进程通信 | 实现进程之间的信息交换 |
| 调度 | 决定将 CPU 分配给哪个进程 |

### 存储器管理

| 功能 | 作用 |
|---|---|
| 内存分配 | 分配与回收内存空间 |
| 内存保护 | 防止非法访问其他进程或操作系统的内存 |
| 地址映射 | 将逻辑地址转换为物理地址 |
| 内存扩充 | 借助虚拟存储技术扩充逻辑上的可用内存 |

### 文件管理

负责文件存储空间管理、目录管理、文件读写管理与保护。

例如文件的创建、删除、查找、读写及权限控制。

### 设备管理

负责缓冲管理、设备分配和设备处理。

其中，缓冲管理可以缓解 CPU 与 I/O 设备之间的速度不匹配问题。

### 用户接口

| 接口 | 使用对象 | 例子 |
|---|---|---|
| 命令接口 | 用户 | Shell、CMD |
| 图形接口 | 用户 | 桌面、窗口、菜单 |
| 程序接口 | 应用程序 | 系统调用 |

2014—2015 学年 A 卷填空题第 2 题：

用户在 Windows 中通过键盘输入 `dir c:\` 列出文件，此时使用的是操作系统的什么接口？

答案是命令接口，而不是程序接口。

系统调用是最后一章的重点内容，本节暂时只需知道其归属于程序接口。

## 操作系统结构的演变

对应课件第 38～43 页。

老师通过不同年代操作系统代码规模的增长，引出了操作系统的体系结构问题。

当系统代码规模达到数百万甚至数千万行时，如果代码之间可以任意跳转、调用，就很难进行开发、调试和维护。

因此，操作系统结构演化的重要动力就是**降低模块之间的耦合度，提高系统的可维护性和可靠性。**

### 无结构操作系统

对应课件第 39 页。

没有明确的程序结构划分，设计者主要关注功能实现与执行效率。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 145" role="img" aria-label="代码之间存在复杂的依赖和跳转关系。">
    <rect x="15" y="5" width="300" height="132" rx="6" fill="#888888" fill-opacity=".08" stroke="#888888" stroke-opacity=".5"/>
    <line x1="46" y1="31" x2="163" y2="25" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="46" y1="31" x2="279" y2="40" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="46" y1="31" x2="65" y2="104" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="46" y1="31" x2="178" y2="94" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="46" y1="31" x2="270" y2="116" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="163" y1="25" x2="279" y2="40" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="163" y1="25" x2="65" y2="104" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="163" y1="25" x2="178" y2="94" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="163" y1="25" x2="270" y2="116" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="279" y1="40" x2="65" y2="104" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="279" y1="40" x2="178" y2="94" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="279" y1="40" x2="270" y2="116" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="65" y1="104" x2="178" y2="94" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="65" y1="104" x2="270" y2="116" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <line x1="178" y1="94" x2="270" y2="116" stroke="#B76A57" stroke-width="1.4" opacity=".55"/>
    <circle cx="46" cy="31" r="17" fill="#D1D5DB" stroke="#888888"/>
    <text x="46" y="35" text-anchor="middle" font-size="11" fill="#28303B">S1</text>
    <circle cx="163" cy="25" r="17" fill="#D1D5DB" stroke="#888888"/>
    <text x="163" y="29" text-anchor="middle" font-size="11" fill="#28303B">S2</text>
    <circle cx="279" cy="40" r="17" fill="#D1D5DB" stroke="#888888"/>
    <text x="279" y="44" text-anchor="middle" font-size="11" fill="#28303B">S3</text>
    <circle cx="65" cy="104" r="17" fill="#D1D5DB" stroke="#888888"/>
    <text x="65" y="108" text-anchor="middle" font-size="11" fill="#28303B">S4</text>
    <circle cx="178" cy="94" r="17" fill="#D1D5DB" stroke="#888888"/>
    <text x="178" y="98" text-anchor="middle" font-size="11" fill="#28303B">S5</text>
    <circle cx="270" cy="116" r="17" fill="#D1D5DB" stroke="#888888"/>
    <text x="270" y="120" text-anchor="middle" font-size="11" fill="#28303B">S6</text>
  </svg>
  <figcaption>代码之间存在复杂的依赖和跳转关系。</figcaption>
</figure>

这种结构的问题是修改一处代码可能影响其他大量代码，系统庞大杂乱，难以保证正确性。

### 模块化操作系统

对应课件第 40 页。

使用结构化程序设计思想，根据功能将操作系统划分为若干模块，模块之间通过规定的接口直接调用。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 160" role="img" aria-label="模块之间可以根据功能需求直接相互调用。">
    <g stroke="currentColor" opacity=".45" stroke-width="1.4" fill="none">
      <path d="M120 37 H210 M68 59 V101 M262 59 V101 M120 123 H210 M108 59 L222 101 M222 59 L108 101"/>
    </g>
    <rect x="16" y="15" width="104" height="44" rx="5" fill="#7296CC" fill-opacity=".18" stroke="#7296CC"/>
    <text x="68" y="41" text-anchor="middle" font-size="12" fill="currentColor">进程管理</text>
    <rect x="210" y="15" width="104" height="44" rx="5" fill="#7296CC" fill-opacity=".18" stroke="#7296CC"/>
    <text x="262" y="41" text-anchor="middle" font-size="12" fill="currentColor">内存管理</text>
    <rect x="16" y="101" width="104" height="44" rx="5" fill="#7296CC" fill-opacity=".18" stroke="#7296CC"/>
    <text x="68" y="127" text-anchor="middle" font-size="12" fill="currentColor">文件管理</text>
    <rect x="210" y="101" width="104" height="44" rx="5" fill="#7296CC" fill-opacity=".18" stroke="#7296CC"/>
    <text x="262" y="127" text-anchor="middle" font-size="12" fill="currentColor">设备管理</text>
  </svg>
  <figcaption>模块之间可以根据功能需求直接相互调用。</figcaption>
</figure>

优点是提高系统设计的正确性、可理解性、可维护性和可移植性，加快系统开发过程。

缺点是模块划分和接口设计困难，模块间仍然可能存在复杂的调用关系。

### 分层式操作系统（重点）

对应课件第 41～43 页。

分层式结构是在模块化结构的基础上，进一步将模块划分为不同的层次。

核心规则：

- 同一层内的模块可以相互调用。
- 不同层之间遵循单向调用原则，高层可以调用低层，低层不能反向调用高层。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 226" role="img" aria-label="分层结构限制层间调用方向，降低模块耦合度。">
    <rect x="6" y="8" width="244" height="35" rx="4" fill="#7296CC" fill-opacity="0.08" stroke="#7296CC" stroke-opacity=".7"/>
    <text x="21" y="30" font-size="11" fill="currentColor">第 3 层</text>
    <rect x="80" y="16" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="101" y="29" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <rect x="133" y="16" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="154" y="29" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <rect x="186" y="16" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="207" y="29" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <path d="M127 43 v12 m-4 -6 l4 6 l4 -6" fill="none" stroke="#29966D" stroke-width="1.5"/>
    <rect x="6" y="55" width="244" height="35" rx="4" fill="#7296CC" fill-opacity="0.15000000000000002" stroke="#7296CC" stroke-opacity=".7"/>
    <text x="21" y="77" font-size="11" fill="currentColor">第 2 层</text>
    <rect x="80" y="63" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="101" y="76" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <rect x="133" y="63" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="154" y="76" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <rect x="186" y="63" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="207" y="76" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <path d="M127 90 v12 m-4 -6 l4 6 l4 -6" fill="none" stroke="#29966D" stroke-width="1.5"/>
    <rect x="6" y="102" width="244" height="35" rx="4" fill="#7296CC" fill-opacity="0.22000000000000003" stroke="#7296CC" stroke-opacity=".7"/>
    <text x="21" y="124" font-size="11" fill="currentColor">第 1 层</text>
    <rect x="80" y="110" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="101" y="123" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <rect x="133" y="110" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="154" y="123" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <rect x="186" y="110" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="207" y="123" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <path d="M127 137 v12 m-4 -6 l4 6 l4 -6" fill="none" stroke="#29966D" stroke-width="1.5"/>
    <rect x="6" y="149" width="244" height="35" rx="4" fill="#7296CC" fill-opacity="0.29000000000000004" stroke="#7296CC" stroke-opacity=".7"/>
    <text x="21" y="171" font-size="11" fill="currentColor">第 0 层</text>
    <rect x="80" y="157" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="101" y="170" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <rect x="133" y="157" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="154" y="170" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <rect x="186" y="157" width="42" height="19" rx="3" fill="#7296CC" fill-opacity=".25" stroke="#7296CC"/>
    <text x="207" y="170" font-size="9" text-anchor="middle" fill="currentColor">模块</text>
    <rect x="6" y="196" width="244" height="25" rx="4" fill="#888888" fill-opacity=".2" stroke="#888888"/>
    <text x="128" y="213" text-anchor="middle" font-size="12" fill="currentColor">硬件</text>
    <path d="M269 12 V185 m-5 -8 l5 8 l5 -8" stroke="#29966D" fill="none" stroke-width="1.6"/>
    <text x="281" y="95" font-size="10" fill="#29966D">允许</text>
    <path d="M310 185 V12 m-5 8 l5 -8 l5 8" stroke="#C84646" fill="none" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="283" y="113" font-size="10" fill="#C84646">禁止</text>
  </svg>
  <figcaption>分层结构限制层间调用方向，降低模块耦合度。</figcaption>
</figure>

课件第 42 页给出了四个层次划分原则：

| 划分原则 | 理解 |
|---|---|
| 程序嵌套 | 根据程序之间的调用关系确定层次 |
| 运行频率 | 经常运行的基础模块适合放在较低层 |
| 公用模块 | 被多个模块共同使用的功能适合放在较低层 |
| 用户接口 | 与用户交互相关的功能通常放在较高层 |

分层结构最大的优势在于可以从底层开始，逐层开发、逐层调试。在已经验证正确的低层模块基础上开发高层模块，提高系统正确性，降低维护难度。

课堂上还通过假设不同数量的代码、模块和层次，比较了可能的耦合关系数量。理解其降低复杂度的思想即可，这些数量并不是通用的软件复杂度公式。

### 什么是操作系统内核？

Kernel（内核）是操作系统中最接近硬件的核心部分，通常常驻主存，负责实现基本的系统功能。

注意：

**操作系统不等于操作系统内核。**

操作系统还可以包含内核之外的系统服务、命令解释程序等组件。

## 微内核操作系统

对应课件第 44～47 页，也是本章体系结构部分最重要的知识点。

### 为什么需要微内核？

传统的内核结构虽然已经进行了模块化和分层，但老师指出仍然存在两个问题：

| 问题 | 原因 |
|---|---|
| 错误隔离不足 | 大量内核模块共享同一个内核地址空间，局部错误可能影响整个系统 |
| 功能剪裁不够灵活 | 模块之间可能存在紧密依赖，增加或删除功能较困难 |

微内核就是为了进一步解决这些问题而设计的。

### 微内核的基本结构

微内核（Microkernel）是一种经过精心设计、仅实现基本核心功能的小型内核。

操作系统被划分为两个部分：微内核和一组提供各类服务的服务器进程。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 248" role="img" aria-label="依据课件第45页的微内核结构图重新绘制。">
    <rect x="1" y="3" width="338" height="152" rx="5" fill="#888888" fill-opacity=".055"/>
    <text x="10" y="17" font-size="10" fill="currentColor">用户态（独立地址空间）</text>
    <rect x="6" y="27" width="105" height="32" rx="4" fill="#7296CC" fill-opacity=".19" stroke="#7296CC"/>
    <text x="58.5" y="47" text-anchor="middle" font-size="11" fill="currentColor">用户进程 A</text>
    <rect x="117" y="27" width="105" height="32" rx="4" fill="#7296CC" fill-opacity=".19" stroke="#7296CC"/>
    <text x="169.5" y="47" text-anchor="middle" font-size="11" fill="currentColor">用户进程 B</text>
    <rect x="228" y="27" width="105" height="32" rx="4" fill="#7296CC" fill-opacity=".19" stroke="#7296CC"/>
    <text x="280.5" y="47" text-anchor="middle" font-size="11" fill="currentColor">用户进程 C</text>
    <rect x="6" y="83" width="105" height="32" rx="4" fill="#29966D" fill-opacity=".12" stroke="#29966D"/>
    <text x="58.5" y="103" text-anchor="middle" font-size="11" fill="currentColor">文件服务进程</text>
    <rect x="117" y="83" width="105" height="32" rx="4" fill="#29966D" fill-opacity=".12" stroke="#29966D"/>
    <text x="169.5" y="103" text-anchor="middle" font-size="11" fill="currentColor">打印服务进程</text>
    <rect x="228" y="83" width="105" height="32" rx="4" fill="#29966D" fill-opacity=".12" stroke="#29966D"/>
    <text x="280.5" y="103" text-anchor="middle" font-size="11" fill="currentColor">时钟服务进程</text>
    <path d="M59 59 V70 H3 V194 H63" stroke="#4D85D4" stroke-width="1.6" fill="none"/>
    <path d="M58 190 L64 194 L58 198" stroke="#4D85D4" fill="none"/>
    <path d="M58.5 115 V176 m-4 -7 l4 7 l4 -7" stroke="#29966D" stroke-width="1.3" fill="none"/>
    <path d="M68.5 176 V115 m-4 7 l4 -7 l4 7" stroke="#29966D" stroke-width="1.3" fill="none"/>
    <path d="M169.5 115 V176 m-4 -7 l4 7 l4 -7" stroke="#29966D" stroke-width="1.3" fill="none"/>
    <path d="M179.5 176 V115 m-4 7 l4 -7 l4 7" stroke="#29966D" stroke-width="1.3" fill="none"/>
    <path d="M280.5 115 V176 m-4 -7 l4 7 l4 -7" stroke="#29966D" stroke-width="1.3" fill="none"/>
    <path d="M290.5 176 V115 m-4 7 l4 -7 l4 7" stroke="#29966D" stroke-width="1.3" fill="none"/>
    <text x="170" y="140" text-anchor="middle" font-size="10" fill="currentColor">进程间通信 IPC</text>
    <line x1="0" y1="155" x2="340" y2="155" stroke="currentColor" stroke-dasharray="5 4" opacity=".5"/>
    <text x="10" y="168" font-size="10" fill="currentColor">内核态</text>
    <rect x="6" y="177" width="328" height="36" rx="4" fill="#7296CC" fill-opacity=".28" stroke="#7296CC"/>
    <text x="170" y="191" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">OS 微内核</text>
    <text x="170" y="204" text-anchor="middle" font-size="10" fill="currentColor">通信机制 · 基本调度 · 基础硬件管理</text>
    <rect x="6" y="222" width="328" height="24" rx="3" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="170" y="238" text-anchor="middle" font-size="11" fill="currentColor">硬件</text>
  </svg>
  <figcaption>依据课件第45页的微内核结构图重新绘制。</figcaption>
</figure>

微内核运行在核心态，开机后常驻内存，不会因为内存紧张而被换出。

文件服务、打印服务等较高层的功能则可以由独立的服务进程实现。

微内核通常提供的基本功能包括：

- 与硬件密切相关的基础功能。
- 进程间通信机制（IPC）。
- 基本的进程或线程调度、低级存储管理。

### 客户机—服务器模式（C/S）

假设用户进程需要读取文件。

<div class="lesson-lab" data-lesson-steps aria-label="微内核中的文件服务请求">
  <p><strong>微内核中的文件服务请求</strong></p>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p>用户进程准备读文件的请求，并通过系统接口发出消息。</p></div>
  <div class="lesson-step" data-step><p>微内核验证并转交消息，调度文件服务进程处理请求。</p></div>
  <div class="lesson-step" data-step><p>文件服务进程在用户态执行文件操作，必要时通过微内核访问其他服务。</p></div>
  <div class="lesson-step" data-step><p>文件服务进程把数据或结果以消息交回微内核。</p></div>
  <div class="lesson-step" data-step><p>微内核把结果交给请求进程，进程继续执行。</p></div>
</div>

<figure class="lesson-visual">
  <strong>文件请求和结果通过微内核转发</strong>
  <svg viewBox="0 0 330 220" role="img" aria-label="文件请求和结果通过微内核转发">
    <rect x="3" y="3" width="324" height="126" rx="5" fill="#888888" fill-opacity=".06"/>
    <text x="12" y="18" font-size="10" fill="currentColor">用户态</text>
    <rect x="10" y="35" width="130" height="55" rx="5" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4" stroke-width="1"/>
    <text x="75" y="58" text-anchor="middle" font-size="12" fill="currentColor">用户进程</text>
    <text x="75" y="76" text-anchor="middle" font-size="10" fill="currentColor">Client</text>
    <rect x="190" y="35" width="130" height="55" rx="5" fill="#29966D" fill-opacity=".3" stroke="#29966D" stroke-width="2"/>
    <text x="255" y="58" text-anchor="middle" font-size="12" fill="currentColor">文件服务进程</text>
    <text x="255" y="76" text-anchor="middle" font-size="10" fill="currentColor">Server</text>
    <line x1="0" y1="129" x2="330" y2="129" stroke="currentColor" stroke-dasharray="4 4" opacity=".45"/>
    <text x="10" y="142" font-size="10" fill="currentColor">内核态</text>
    <rect x="10" y="160" width="310" height="45" rx="5" fill="#7296CC" fill-opacity=".12" stroke="#7296CC" stroke-width="1"/>
    <text x="165" y="187" text-anchor="middle" font-size="12" fill="currentColor">Microkernel</text>
    <path d="M65 90 V160 m-4 -6 l4 6 l4 -6" fill="none" stroke="#888888" stroke-width="1.2" opacity="0.35"/>
    <circle cx="57" cy="115" r="8" fill="#888888" fill-opacity="0.5"/>
    <text x="57" y="118.5" text-anchor="middle" font-size="10" fill="white">1</text>
    <path d="M245 160 V90 m-4 6 l4 -6 l4 6" fill="none" stroke="#4D85D4" stroke-width="2.6" opacity="1"/>
    <circle cx="234" cy="115" r="8" fill="#4D85D4" fill-opacity="1"/>
    <text x="234" y="118.5" text-anchor="middle" font-size="10" fill="white">2</text>
    <path d="M265 90 V160 m-4 -6 l4 6 l4 -6" fill="none" stroke="#888888" stroke-width="1.2" opacity="0.35"/>
    <circle cx="277" cy="115" r="8" fill="#888888" fill-opacity="0.5"/>
    <text x="277" y="118.5" text-anchor="middle" font-size="10" fill="white">3</text>
    <path d="M85 160 V90 m-4 6 l4 -6 l4 6" fill="none" stroke="#888888" stroke-width="1.2" opacity="0.35"/>
    <circle cx="97" cy="115" r="8" fill="#888888" fill-opacity="0.5"/>
    <text x="97" y="118.5" text-anchor="middle" font-size="10" fill="white">4</text>
  </svg>
</figure>

在传统内核结构中，内核中的不同功能模块通常可以直接通过函数调用协作。

但在微内核结构中，独立的服务进程之间需要通过 IPC 通信，这可能带来额外的消息传递、处理机状态切换及上下文切换开销。

### 微内核的优缺点

对应课件第 47 页。

| 优缺点 | 原因 |
|---|---|
| 可靠性高 | 服务进程相互隔离，局部错误不易扩散 |
| 灵活性高 | 可以根据需求组织不同服务进程 |
| 可扩充性好 | 便于增加或修改服务 |
| 可移植性好 | 与硬件密切相关的功能集中在较小的内核中 |
| 支持分布式系统 | 客户机与服务器之间可以通过通信机制协作 |
| 运行效率可能较低 | IPC、状态切换等操作带来额外开销 |

这里要重点掌握可靠性与运行效率之间的权衡。

### 老师原作业第 20 题与拓展题

教材第31页 · 第一章第20题
**什么是微内核 OS？**

??? note "展开讲解或参考解"

    微内核OS是一种只在内核中保留基本核心功能的操作系统。其他系统功能由相对独立的服务器进程实现，各进程通过微内核提供的通信机制进行交互，采用客户机—服务器模式提供操作系统服务。

课堂重点 · 对比分析题
**为什么微内核的可靠性较高，但运行效率可能较低？**

??? note "展开讲解或参考解"

    微内核较小，各服务进程具有相对独立的地址空间，局部故障不易扩散，因此可靠性较高。但服务请求需要通过进程间通信完成，并可能发生多次处理机状态切换和上下文切换，增加系统开销，因而运行效率可能较低。

拓展作业第1题
**综述鸿蒙操作系统的内核结构。**

??? note "展开讲解或参考解"

    以2024年OSDI论文公开的HongMeng Kernel为例，其架构由精简的核心内核和按最小权限运行的系统服务组成。核心内核提供线程调度、基础地址空间管理、IPC及访问控制等机制，系统服务实现文件系统等较高层功能。该设计兼顾故障隔离、功能扩充和系统性能。需注意OpenHarmony也支持其他内核方案，不能笼统认为所有鸿蒙相关系统均采用相同的微内核。

鸿蒙是课件第 46 页介绍的微内核相关实例，拓展题依据课程作业汇编中的 HM 内核分析整理。本次复习不额外展开具体工程实现。

## 四种操作系统结构总结

| 比较项 | 无结构 | 模块化 | 分层式 | 微内核 |
|---|---|---|---|---|
| 设计思想 | 直接实现 | 功能划分 | 模块分层 | 核心机制与服务分离 |
| 调用方式 | 缺乏约束 | 模块直接调用 | 层间单向调用 | IPC 通信 |
| 耦合程度 | 很高 | 较高 | 较低 | 较低 |
| 可维护性 | 差 | 较好 | 好 | 好 |
| 主要优势 | 直接实现功能 | 便于模块开发 | 逐层开发调试 | 错误隔离、灵活扩充 |
| 主要不足 | 结构混乱 | 调用关系复杂 | 层次及依赖约束 | 通信开销 |

按照老师课件的分类方式掌握这四种结构即可。实际操作系统的内核架构还可能同时采用模块化、分层等不同设计思想，并不一定严格属于单一类别。

---

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

操作系统的四大基本特征中，哪两个是最基本的特征？

*来源：教材1.3节*

- A. 并发和共享
- B. 虚拟和异步
- C. 并发和虚拟
- D. 共享和异步

??? note "展开答案"

    **参考答案：** A · 并发和共享

    并发与共享是操作系统两个最基本的特征，二者互为存在条件。

### 自测 2 { #self-2 }

关于并发与并行，下列说法正确的是（ ）。

*来源：课件第33页*

- A. 并发要求多个事件在同一时刻发生
- B. 单核CPU不能实现程序并发
- C. 并行与并发完全相同
- D. 并发强调同一时间段，并行强调同一时刻

??? note "展开答案"

    **参考答案：** D · 并发强调同一时间段，并行强调同一时刻

    单核CPU通过交替执行实现并发，多核CPU可以实现多个进程真正的CPU并行。

### 自测 3 { #self-3 }

按照课件对资源共享的分类，下列资源通常采用互斥共享方式的是（ ）。

*来源：课件第34页*

- A. 共享程序代码
- B. 打印机
- C. 动态链接库DLL
- D. 磁盘

??? note "展开答案"

    **参考答案：** B · 打印机

    打印机是典型的互斥共享资源，磁盘和共享代码可以在宏观上实现同时访问。

### 自测 4 { #self-4 }

同时访问方式要求多个进程必须在物理上的同一时刻访问资源。

*来源：课件第34页变式*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    同时访问也可以表现为宏观上的同时、微观上的交替访问。

### 自测 5 { #self-5 }

在多进程并发环境中，通过分时的方法在单个物理CPU上运行多个进程，好像每个进程都拥有一个CPU一样，这属于（ ）技术。

*来源：2021—2022学年B卷 · 选择题第7题*

- A. SPOOLing
- B. 虚拟
- C. 虚拟存储器
- D. 对换

??? note "展开答案"

    **参考答案：** B · 虚拟

    这是通过时分复用实现虚拟处理机的技术。

### 自测 6 { #self-6 }

在按字节编址、逻辑地址长度为32位的模型中，理论逻辑地址空间大小为多少？

*来源：9月10日课堂补充*

- A. 2 GiB
- B. 8 GiB
- C. 4 GiB
- D. 32 GiB

??? note "展开答案"

    **参考答案：** C · 4 GiB

    32位可以表示2³²个地址，按字节编址时总空间为2³² B，即4 GiB。

### 自测 7 { #self-7 }

操作系统具有异步性，主要是因为（ ）。

*来源：原作业第14题变式*

- A. 进程并发执行时受到资源竞争与调度等因素的影响
- B. CPU无法执行顺序程序
- C. 所有进程使用不同的指令集
- D. 程序必须在多核CPU上执行

??? note "展开答案"

    **参考答案：** A · 进程并发执行时受到资源竞争与调度等因素的影响

    多个进程共享有限资源，执行过程中可能暂停和恢复，因此推进速度不可预知。

### 自测 8 { #self-8 }

下列哪一项不属于存储器管理的主要功能？

*来源：课件第37页*

- A. 内存保护
- B. 内存扩充
- C. 地址映射
- D. 进程同步

??? note "展开答案"

    **参考答案：** D · 进程同步

    进程同步属于处理机管理，内存保护、扩充和地址映射均属于存储器管理。

### 自测 9 { #self-9 }

Windows用户通过键盘输入dir c:\列出文件，使用的是操作系统的什么接口？

*来源：2014—2015学年A卷 · 填空题第2题改编*

- A. 程序接口
- B. 命令接口
- C. 设备接口
- D. 图形接口

??? note "展开答案"

    **参考答案：** B · 命令接口

    通过输入命令直接请求操作系统服务，属于命令接口。

### 自测 10 { #self-10 }

关于分层式操作系统结构，下列说法错误的是（ ）。

*来源：课件第41～43页*

- A. 高层模块可以调用低层模块
- B. 同一层中的模块可以相互调用
- C. 低层模块可以任意调用高层模块
- D. 可以采用逐层开发和调试的方法

??? note "展开答案"

    **参考答案：** C · 低层模块可以任意调用高层模块

    分层结构的核心要求是层间单向调用，低层不能反向调用高层。

### 自测 11 { #self-11 }

微内核操作系统的主要性能开销来自（ ）。

*来源：课件第44～47页、原作业第20题变式*

- A. 进程间通信及处理机状态切换
- B. 使用高级语言编写内核
- C. 内核无法常驻内存
- D. 不支持多道程序设计

??? note "展开答案"

    **参考答案：** A · 进程间通信及处理机状态切换

    微内核将许多功能移到独立的服务进程中，通过IPC提供服务，产生额外的通信与切换成本。

### 自测 12 { #self-12 }

分时操作系统的交互能力通常强于批处理操作系统。

*来源：上一节错题复测 · 2021—2022学年B卷*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    分时系统通过时间片技术，使多个用户能够及时得到系统响应，主要目的之一就是满足人机交互。


*讲解整理自《开始操作系统复习》“第一章第二节：操作系统的基本特征、主要功能及体系结构”。课件页码沿用阅读版合订本。*
