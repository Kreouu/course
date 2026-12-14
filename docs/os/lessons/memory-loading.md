---
title: 存储体系、装入与链接
course: 操作系统
kind: knowledge
---

# 存储体系、装入与链接

[返回本章速查](../memory.md) · [资料与覆盖](../sources.md)

## 存储体系概述

<figure class="lesson-visual">
  <svg viewBox="0 0 340 188" role="img" aria-label="PPT第262页：存储器层次结构。">
    <rect x="140.0" y="8" width="60" height="36" rx="3" fill="#3266A0"/>
    <text x="170" y="30" text-anchor="middle" font-size="13" fill="white">寄存器</text>
    <rect x="115.0" y="51" width="110" height="36" rx="3" fill="#4D85D4"/>
    <text x="170" y="73" text-anchor="middle" font-size="13" fill="white">Cache</text>
    <rect x="90.0" y="94" width="160" height="36" rx="3" fill="#699CC8"/>
    <text x="170" y="116" text-anchor="middle" font-size="13" fill="white">主存</text>
    <rect x="65.0" y="137" width="210" height="36" rx="3" fill="#8191A3"/>
    <text x="170" y="159" text-anchor="middle" font-size="13" fill="white">磁盘</text>
    <path d="M23 166 V15 m-5 8 l5 -8 l5 8" stroke="currentColor" stroke-width="1.4" fill="none"/>
    <text x="13" y="90" transform="rotate(-90 13 90)" font-size="11" text-anchor="middle" fill="currentColor">速度、单位容量价格</text>
    <path d="M316 15 V166 m-5 -8 l5 8 l5 -8" stroke="currentColor" stroke-width="1.4" fill="none"/>
    <text x="330" y="90" transform="rotate(90 330 90)" font-size="11" text-anchor="middle" fill="currentColor">存储容量</text>
  </svg>
  <figcaption>PPT第262页：存储器层次结构。</figcaption>
</figure>

存储管理主要关注主存空间的分配、回收、地址转换和存储保护。主存用于存放当前正在运行的程序的代码与数据，是计算机系统中的重要资源。

课件还提到存储器的帕金森定律：内存多大，程序多长。理解为软件的资源需求往往随着硬件容量增长而增长即可。

## 程序从编写到执行的过程

对应 PPT 第263页。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
<strong>源程序</strong>
<small>
.c / .cpp / .asm
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<span>
编译（Compile）
</span>
</div>
<div class="lesson-flow-node">
<strong>目标模块</strong>
<small>
.obj / .o
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<span>
链接（Link）
</span>
</div>
<div class="lesson-flow-node">
<strong>装入模块</strong>
<small>
.exe / ELF可执行文件
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<span>
装入（Load）
</span>
</div>
<div class="lesson-flow-node">
<strong>内存中的程序</strong>
<small>
由CPU执行
</small>
</div>
</figure>

结合你已经学习过的编译原理：

- 编译：将源程序转换为目标模块。
- 链接：将多个目标模块及所需库函数组合起来，解决符号引用等问题。
- 装入：将装入模块放入内存，为程序执行做好准备。

## 逻辑地址与物理地址

对应 PPT 第266～270页。

| 比较项 | 逻辑地址 | 物理地址 |
|---|---|---|
| 别称 | 相对地址、虚地址 | 绝对地址、实地址 |
| 含义 | 程序所使用的地址 | 实际内存单元的地址 |
| 地址空间 | 各进程可以独立拥有 | 实际物理存储空间 |

<figure class="lesson-visual">
  <svg viewBox="0 0 340 217" role="img" aria-label="依据PPT第267页的基址示例重绘：相同逻辑地址可以映射到不同的物理地址。">
    <text x="49" y="15" font-size="11" text-anchor="middle" fill="currentColor">程序A逻辑空间</text>
    <rect x="10" y="27" width="78" height="120" rx="3" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="49" y="43" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="17" y="65" width="64" height="23" rx="2" fill="#4D85D4" fill-opacity=".65"/>
    <text x="49" y="80" font-size="11" text-anchor="middle" fill="white">地址200</text>
    <text x="291" y="15" font-size="11" text-anchor="middle" fill="currentColor">程序B逻辑空间</text>
    <rect x="252" y="27" width="78" height="120" rx="3" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="291" y="43" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="259" y="65" width="64" height="23" rx="2" fill="#29966D" fill-opacity=".65"/>
    <text x="291" y="80" font-size="11" text-anchor="middle" fill="white">地址200</text>
    <text x="170" y="15" text-anchor="middle" font-size="11" fill="currentColor">物理内存</text>
    <rect x="121" y="27" width="98" height="172" rx="3" fill="#888888" fill-opacity=".05" stroke="#888888"/>
    <rect x="121" y="50" width="98" height="55" fill="#29966D" fill-opacity=".22" stroke="#29966D"/>
    <rect x="121" y="130" width="98" height="55" fill="#4D85D4" fill-opacity=".22" stroke="#4D85D4"/>
    <text x="170" y="64" font-size="10" text-anchor="middle" fill="currentColor">B：基址1000</text>
    <text x="170" y="86" font-size="11" text-anchor="middle" fill="currentColor">1200</text>
    <text x="170" y="144" font-size="10" text-anchor="middle" fill="currentColor">A：基址9000</text>
    <text x="170" y="166" font-size="11" text-anchor="middle" fill="currentColor">9200</text>
    <path d="M88 77 H101 V162 H121 m-6 -4 l6 4 l-6 4" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
    <path d="M252 77 H230 V82 H219 m6 -4 l-6 4 l6 4" stroke="#29966D" stroke-width="1.5" fill="none"/>
  </svg>
  <figcaption>依据PPT第267页的基址示例重绘：相同逻辑地址可以映射到不同的物理地址。</figcaption>
</figure>

地址重定位（地址映射）：将程序中的逻辑地址转换为机器能够直接寻址的物理地址。

课堂笔记中也介绍了独立的虚拟地址空间。若逻辑地址宽度为32位，且按字节编址，则理论地址空间大小为：

$$
2^{32}\text{ B}=4\text{ GiB}
$$

逻辑地址空间的大小并不直接由实际内存或硬盘容量决定。

## 三种装入方式

对应 PPT 第264～275页。

| 比较项 | 绝对装入 | 可重定位装入 | 动态运行时装入 |
|---|---|---|---|
| 确定物理地址 | 编程时 | 装入时 | 运行时 |
| 地址转换方式 | 直接确定 | 静态重定位 | 动态重定位 |
| 灵活性 | 差 | 较好 | 高 |
| 支持多道程序设计（课件模型） | 否 | 是 | 是 |
| 支持运行期间移动程序 | 否 | 否 | 是 |

### 静态重定位与动态重定位

这是本节最重要的知识点。

假设程序中有一条指令 `LOAD A, 200`，程序装入内存的起始地址为1000。

<figure class="lesson-visual lesson-layout">
<strong>静态重定位：装入时修改地址</strong>
<div class="lesson-layout-row">
<div class="lesson-flow-node">
<span>
装入前
</span>
<code>LOAD A, 200</code>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<span>
装入后
</span>
<code>LOAD A, 1200</code>
</div>
</div>
<small>
一次性完成地址转换，以后执行指令时不再转换。
</small>
<hr>
<strong>动态重定位：执行时转换地址</strong>
<div class="lesson-layout-row">
<div class="lesson-flow-node">
<code>LOAD A, 200</code>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<span>
地址转换硬件
</span>
200 + 1000
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
1200
</div>
</div>
<small>
程序中的逻辑地址保持不变，每次访问时由硬件完成地址转换。
</small>
</figure>

动态重定位的基本公式：

$$
\boxed{物理地址=基址+逻辑地址}
$$

例如程序从物理地址1000移动到5000，只需修改重定位寄存器，原指令仍然是 `LOAD A, 200`，实际访问地址变为5200。

静态重定位则通常需要重新修改程序中的地址才能实现移动。

## 程序的三种链接方式

对应 PPT 第276页。

| 链接方式 | 链接时机 |
|---|---|
| 静态链接 | 程序装入前，将所需模块链接起来 |
| 装入时动态链接 | 装入内存时进行链接 |
| 运行时动态链接 | 运行过程中按需要链接模块 |

补充理解：Windows 的 DLL、Linux 的共享库 `.so` 是动态链接相关的典型实例。

**动态链接与动态重定位不是同一概念。** 前者解决模块之间的引用关系，后者解决逻辑地址到物理地址的转换。

---

## 原作业及往年题

第四章第一次原作业第7题
**1. 为什么要引入动态重定位？如何实现？**

??? note "展开讲解或参考解"

    引入动态重定位是为了支持程序在内存中移动，便于通过紧凑技术将分散的空闲区合并，提高内存利用率。

    实现方法：设置重定位寄存器和限界寄存器，程序保留逻辑地址。运行时由硬件进行越界检查，并将逻辑地址与基址相加，得到物理地址。程序移动后，只需更新基址即可。

    紧凑技术将在下一节连续分配中展开。

2022年宣城校区A卷 · 选择题第7题
**2. 要保证一个程序在主存中被改变了存放位置后仍能正确地执行，则对主存空间应采用什么技术？**

??? note "展开讲解或参考解"

    答案：B，动态重定位。

    动态重定位不需要改变程序中的逻辑地址，只需更新重定位寄存器即可。

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

按照存储器层次结构，下列存储器中访问速度通常最快的是（ ）。

*来源：PPT第262页*

- A. 磁盘
- B. 主存
- C. 寄存器
- D. Cache

??? note "展开答案"

    **参考答案：** C · 寄存器

    通常寄存器最快，其次为Cache、主存和磁盘。

### 自测 2 { #self-2 }

程序从源程序转换为可执行程序并进入内存的基本过程为（ ）。

*来源：PPT第263页*

- A. 编译→链接→装入
- B. 链接→编译→装入
- C. 装入→编译→链接
- D. 编译→装入→链接

??? note "展开答案"

    **参考答案：** A · 编译→链接→装入

    先产生目标模块，再链接为装入模块，最后装入内存。

### 自测 3 { #self-3 }

编程时就确定程序的实际物理内存位置，属于（ ）。

*来源：PPT第264页*

- A. 动态运行时装入
- B. 可重定位装入
- C. 运行时动态链接
- D. 绝对装入

??? note "展开答案"

    **参考答案：** D · 绝对装入

    绝对装入在编程时直接确定内存位置，灵活性较差。

### 自测 4 { #self-4 }

采用静态重定位，程序在运行时不需要进行逻辑地址到物理地址的转换。

*来源：2022—2023学年A卷 · 判断题2原题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    静态重定位在装入阶段一次性完成地址转换。

### 自测 5 { #self-5 }

要保证一个程序在主存中被改变了存放位置后仍能正确地执行，则对主存空间应采用（ ）技术。

*来源：2022年宣城校区A卷 · 选择题7原题*

- A. 静态重定位
- B. 动态重定位
- C. 动态分配
- D. 静态分配

??? note "展开答案"

    **参考答案：** B · 动态重定位

    动态重定位允许程序移动后通过更新基址继续正确执行。

### 自测 6 { #self-6 }

下列关于进程逻辑地址（虚拟地址）空间的叙述中，错误的是（ ）。

*来源：2022—2023学年A卷 · 选择题7原题*

- A. 每个进程都有自己独立的逻辑地址空间
- B. C++语言中new操作符返回的是逻辑地址
- C. 逻辑地址空间的大小由主存和硬盘的大小决定
- D. 进程对数据段和代码段可以有不同的访问权限

??? note "展开答案"

    **参考答案：** C · 逻辑地址空间的大小由主存和硬盘的大小决定

    逻辑地址空间大小取决于地址结构及体系结构等，而不直接由实际主存和硬盘容量决定。

### 自测 7 { #self-7 }

采用动态重定位，重定位寄存器的值为4000，某合法逻辑地址为600，其物理地址为（ ）。

*来源：PPT第274页计算变式*

- A. 3400
- B. 4000
- C. 600
- D. 4600

??? note "展开答案"

    **参考答案：** D · 4600

    物理地址=4000+600=4600。

### 自测 8 { #self-8 }

程序执行过程中，仅在需要某个模块时才将该模块链接起来，属于（ ）。

*来源：PPT第276页*

- A. 静态链接
- B. 运行时动态链接
- C. 装入时动态链接
- D. 绝对装入

??? note "展开答案"

    **参考答案：** B · 运行时动态链接

    运行时动态链接是在程序执行过程中按需要链接模块。

### 自测 9 { #self-9 }

可重定位分区分配方案需要动态地址重定位机制的支持。

*来源：2014—2015学年A卷 · 判断题7原题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    采用紧凑技术移动进程时，需要动态重定位支持。这里的可重定位分区分配不同于可重定位装入方式。

### 自测 10 { #self-10 }

【RR错题复测】A、B、C分别在0、1、5时刻到达，服务时间分别为4、3、1。时间片为2，忽略切换开销，C的完成时间为（ ）。

*来源：第三章综合测试第10题变式*

- A. 6
- B. 7
- C. 8
- D. 9

??? note "展开答案"

    **参考答案：** C · 8

    执行过程为A(0～2)、B(2～4)、A(4～6)、B(6～7)、C(7～8)。C在时刻5到达时，B已经在就绪队列中，因此B先执行。


下一节：[**连续分配：分区分配与回收**](memory-contiguous.md)

*讲解整理自《开始操作系统复习》“第四章第一节：存储体系、程序的装入与链接”。课件页码沿用阅读版合订本。*
