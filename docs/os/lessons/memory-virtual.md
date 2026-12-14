---
title: 虚拟存储器与请求分页
course: 操作系统
kind: knowledge
---

# 虚拟存储器与请求分页

[返回本章速查](../memory.md) · [资料与覆盖](../sources.md)

## 局部性原理（Locality）

虚拟存储器的理论基础是程序运行的局部性原理。

| 类型 | 含义 | 例子 |
|---|---|---|
| 时间局部性 | 最近访问的信息不久后可能再次被访问 | 循环变量、循环体 |
| 空间局部性 | 最近访问地址附近的信息可能被访问 | 顺序遍历数组 |

例如：

```c
for (int i = 0; i < 1000; i++) {
    sum += a[i];
}
```

`sum` 和循环体被反复访问，体现时间局部性；数组元素 `a[i]` 被连续访问，体现空间局部性。

正因为程序在一段时间内只需要频繁访问部分代码和数据，所以没有必要将整个程序同时装入内存。

## 虚拟存储器的概念与特征

虚拟存储器是具有请求调入和置换功能，能够从逻辑上扩充内存容量的存储器系统。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 208" role="img" aria-label="虚拟存储中，页面按请求从外存调入，并可按需从内存置换出去。">
    <text x="170" y="14" font-size="12" text-anchor="middle" fill="currentColor">主存：当前驻留页面</text>
    <rect x="42" y="25" width="60" height="36" rx="3" fill="#4D85D4" fill-opacity=".75"/>
    <text x="72" y="47" text-anchor="middle" font-size="12" fill="white">P0</text>
    <rect x="106" y="25" width="60" height="36" rx="3" fill="#4D85D4" fill-opacity=".75"/>
    <text x="136" y="47" text-anchor="middle" font-size="12" fill="white">P3</text>
    <rect x="170" y="25" width="60" height="36" rx="3" fill="#4D85D4" fill-opacity=".75"/>
    <text x="200" y="47" text-anchor="middle" font-size="12" fill="white">P5</text>
    <rect x="234" y="25" width="60" height="36" rx="3" fill="#4D85D4" fill-opacity=".75"/>
    <text x="264" y="47" text-anchor="middle" font-size="12" fill="white">P7</text>
    <path d="M90 70 V119 m-6 -8 l6 8 l6 -8" stroke="#C18845" stroke-width="2" fill="none"/>
    <path d="M250 119 V70 m-6 8 l6 -8 l6 8" stroke="#29966D" stroke-width="2" fill="none"/>
    <text x="101" y="100" font-size="11" fill="currentColor">自动置换</text>
    <text x="239" y="100" text-anchor="end" font-size="11" fill="currentColor">请求调入</text>
    <rect x="34" y="130" width="64" height="26" rx="2" fill="#888888" fill-opacity=".13" stroke="#888888"/>
    <text x="66" y="147" text-anchor="middle" font-size="11" fill="currentColor">P0</text>
    <rect x="102" y="130" width="64" height="26" rx="2" fill="#888888" fill-opacity=".13" stroke="#888888"/>
    <text x="134" y="147" text-anchor="middle" font-size="11" fill="currentColor">P1</text>
    <rect x="170" y="130" width="64" height="26" rx="2" fill="#888888" fill-opacity=".13" stroke="#888888"/>
    <text x="202" y="147" text-anchor="middle" font-size="11" fill="currentColor">P2</text>
    <rect x="238" y="130" width="64" height="26" rx="2" fill="#888888" fill-opacity=".13" stroke="#888888"/>
    <text x="270" y="147" text-anchor="middle" font-size="11" fill="currentColor">P3</text>
    <rect x="34" y="159" width="64" height="26" rx="2" fill="#888888" fill-opacity=".13" stroke="#888888"/>
    <text x="66" y="176" text-anchor="middle" font-size="11" fill="currentColor">P4</text>
    <rect x="102" y="159" width="64" height="26" rx="2" fill="#888888" fill-opacity=".13" stroke="#888888"/>
    <text x="134" y="176" text-anchor="middle" font-size="11" fill="currentColor">P5</text>
    <rect x="170" y="159" width="64" height="26" rx="2" fill="#888888" fill-opacity=".13" stroke="#888888"/>
    <text x="202" y="176" text-anchor="middle" font-size="11" fill="currentColor">P6</text>
    <rect x="238" y="159" width="64" height="26" rx="2" fill="#888888" fill-opacity=".13" stroke="#888888"/>
    <text x="270" y="176" text-anchor="middle" font-size="11" fill="currentColor">P7</text>
    <text x="170" y="201" text-anchor="middle" font-size="12" fill="currentColor">外存：程序的后备存储</text>
  </svg>
  <figcaption>虚拟存储中，页面按请求从外存调入，并可按需从内存置换出去。</figcaption>
</figure>

课件第340页给出三个基本特征：

| 特征 | 含义 |
|---|---|
| 多次性 | 程序可以分多次装入内存 |
| 对换性 | 程序的部分内容可以在内外存之间换入换出 |
| 虚拟性 | 从逻辑上扩充内存容量 |

虚拟性是其最本质的特征。

虚拟存储器的三种实现方式：请求分页、请求分段、段页式虚拟存储器。

关于容量，课件采用内存容量与外存容量之和的简化模型；往年简答题还要求指出两个主要限制：**逻辑地址的字长、可用外存容量**。虚拟存储器并没有真正增加物理内存。

## 请求分页的硬件支持

在基本分页系统的基础上，增加请求调页和页面置换功能。

### 页表结构（原作业第6题）

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
页号
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
页框号
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
存取控制
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node lesson-flow-focus">
<span>
状态位P
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node lesson-flow-focus">
<span>
访问字段A
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node lesson-flow-focus">
<span>
修改位M
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node lesson-flow-focus">
<span>
外存地址
</span>
</div>
</div>
</div>
<small>
蓝色部分为请求分页相对于基本分页增加的主要信息。
</small>
</figure>

| 字段 | 作用 |
|---|---|
| 页号 | 标识逻辑页面 |
| 页框号 | 记录页面在主存中的位置 |
| 存取控制 | 记录读、写、执行权限 |
| 状态位 P | 表示页面是否已经在内存 |
| 访问字段 A | 记录访问情况，供置换算法参考 |
| 修改位 M | 表示页面是否被修改 |
| 外存地址 | 记录页面的外存位置 |

重点区分 P、A、M 三个字段。

修改位为0时，如果外存中已有有效副本，淘汰页面通常无需写回；修改位为1时，需要保存被修改的数据。

PPT 第345页还展示了 x86 页表结构，其有效位、访问位、修改位与上述机制相对应，不必背诵全部位的位置。

### 缺页中断（Page Fault）

访问合法页面时，如果发现该页面尚未装入内存，就会产生缺页中断。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
CPU访问某个页面
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
检查页面状态位 P
</div>
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<strong>P = 1</strong>
<div class="lesson-flow-node">
正常地址转换
</div>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<strong>P = 0</strong>
<div class="lesson-flow-node">
产生缺页中断
</div>
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<div class="lesson-flow-node">
申请页框，必要时置换
</div>
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<div class="lesson-flow-node">
调入页面，更新页表
</div>
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<div class="lesson-flow-node">
重新执行原指令
</div>
</div>
</div>
</div>
</figure>

缺页中断有两个重要特点：

- 在指令执行期间产生并处理。
- 一条指令可能产生多次缺页中断，例如指令本身跨越两个页面，操作数又位于其他页面。

缺页处理完成后，应重新执行**引起缺页的指令**，不是下一条指令。

课件第346页关于 x86 普通 MOV 指令不支持两个显式内存操作数的思考题，涉及指令编码限制；不能简单认为内存到内存操作在技术上无法处理缺页。

### 三种情况的区别

| 情况 | 处理方式 |
|---|---|
| TLB未命中 | 查询主存页表 |
| 合法页面不在主存 | 缺页中断，调入页面 |
| 地址越界 | 地址异常，不能正常访问 |

这三个概念非常容易混淆。

## 请求分页地址转换——本校往年题

2022—2023学年A卷 · 简答题第3题

逻辑地址第31～14位为页号，第13～0位为页内偏移。进程A共有5个页面。

| 页号 | 页框号 |
|---:|---:|
| 0 | 6 |
| 1 | 1 |
| 2 | — |
| 3 | — |
| 4 | 2 |

将下列逻辑地址转换为物理地址，若不成功则说明原因。

① `0x00010A2E`

② `0x0000F250`

③ `0x0003AF60`

??? note "展开讲解或参考解"

    页面大小为：

    $$
    2^{14}B=16KB=\text{0x4000}
    $$

    | 逻辑地址 | 页号 | 偏移 |
    |---|---:|---|
    | 0x00010A2E | 4 | 0x0A2E |
    | 0x0000F250 | 3 | 0x3250 |
    | 0x0003AF60 | 14 | 0x2F60 |

    第一问：第4页对应第2号页框。

    $$
    PA=2\times\text{0x4000}+\text{0x0A2E}
    $$

    $$
    \boxed{PA=\text{0x00008A2E}}
    $$

    第二问：第3页合法，但尚未装入内存，产生缺页中断。

    第三问：页号14超出页表范围0～4，发生地址越界。

这道题同时考查地址拆分、缺页与越界辨析。注意14位偏移不能直接截取整数个十六进制字符。

## 内存分配策略

### 最小物理块数量

对应 PPT 第348页。

| 指令类型（课件简化模型） | 最少物理块 |
|---|---:|
| 单字节指令，直接寻址 | 2 |
| 单字节指令，间接寻址 | 3 |
| 多字节指令，直接寻址 | 3 |
| 多字节指令，间接寻址 | 4 |

本质是保证一条指令及其操作数能够正常访问。具体数量取决于机器指令结构，表中数字不是所有体系结构的通用规定。

### 工作集与驻留集

课件第349页对工作集的表述较宽泛，考试时需要进一步区分：

- 工作集（Working Set）：进程最近一段时间内访问过的页面集合。
- 驻留集（Resident Set）：当前实际驻留在主存中的页面集合。

例如最近5次页面访问序列为 `1, 2, 3, 2, 1`，则工作集为 {1, 2, 3}，大小为3。

### 三种物理块分配策略（重点）

| 策略 | 页框数量 | 置换范围 |
|---|---|---|
| 固定分配局部置换 | 固定 | 本进程 |
| 可变分配全局置换 | 可变 | 整个系统 |
| 可变分配局部置换 | 可变 | 本进程 |

**固定分配局部置换**

A只能淘汰自己的页面，页框数保持不变。

**可变分配全局置换**

A可以获得其他进程释放或被置换的页框。

**可变分配局部置换**

A只置换自己的页面，但系统可以另行调整其页框数量。

全局置换会使不同进程之间的运行相互影响，更容易传播页面抖动。

可变分配局部置换可以根据缺页率调整页框数：缺页率过高则增加页框，过低则适当减少。

初始物理块分配算法：平均分配、按比例分配、加权分配。

### 页面抖动（Thrashing）

进程可使用的页框数量不足以容纳当前频繁访问的页面，导致刚换出的页面马上又需要调入，系统频繁进行页面换入换出。

结果：分页 I/O 大幅增加，CPU 有效利用率下降。

解决思路是增加进程可用页框、降低多道程序度等。

## 页面调入策略

对应 PPT 第354页。

| 调入方式 | 特点 |
|---|---|
| 预先调页 | 提前调入预计会使用的多个页面 |
| 请求式调页 | 实际访问时才调入页面 |

调入来源可以是文件区或外存对换区。课件介绍的传统 UNIX 方式是第一次从文件区调入，后续可从对换区调入；具体实现还取决于页面类型。

---

## 原作业与往年简答题

原作业第2题、2021—2022学年B卷简答题3
**什么是时间局部性和空间局部性？**

??? note "展开讲解或参考解"

    时间局部性是指刚访问过的信息在不久后可能再次被访问；空间局部性是指访问某个存储单元后，不久可能访问其相邻单元。

原作业第6题
**请求分页系统的页表应包括哪些数据项？各有什么作用？**

??? note "展开讲解或参考解"

    页号、物理块号、存取控制、状态位P、访问字段A、修改位M及外存地址。其中P表示页面是否在内存，A记录访问情况，M记录是否修改，外存地址用于定位待调入页面。

原作业第9题
**何谓固定分配局部置换和可变分配全局置换？**

??? note "展开讲解或参考解"

    固定分配局部置换：进程运行期间页框数固定，只能在本进程的页面中进行置换。可变分配全局置换：进程页框数可以变化，允许在全局范围内选择被置换页面。

原作业第18题
**在请求分页系统中，产生抖动的原因是什么？**

??? note "展开讲解或参考解"

    进程获得的页框数量不足以容纳其当前工作所需的页面，使刚换出的页面很快又被访问，导致频繁缺页和换入换出。

2022年宣城校区A卷简答题39
**虚拟存储器的基本特征是什么？容量主要受到哪两方面限制？**

??? note "展开讲解或参考解"

    基本特征为多次性、对换性、虚拟性。容量主要受逻辑地址字长和可用外存容量限制。

2021—2022学年B卷问答题1（10分）
**什么是虚拟存储器？给出两种典型设计方案。**

??? note "展开讲解或参考解"

    虚拟存储器是具有请求调入和置换功能，能够从逻辑上扩充内存容量的存储器系统。两种典型方案：在基本分页系统中增加页面请求调入及置换功能，形成请求分页系统；在基本分段系统中增加分段请求调入及置换功能，形成请求分段系统。

2022—2023学年A卷问答题1补充
**如何在基本分页基础上实现请求分页、存储保护及跨页指令执行？**

??? note "展开讲解或参考解"

    硬件：扩充页表项、增加缺页中断机制及相应地址转换机构。软件：增加物理块分配、页面调入及置换算法。存储保护：页号越界检查及页表访问权限检查。跨页指令：分别转换各部分的逻辑地址，从相应页框取出指令内容；若某页缺失，则处理缺页后重新执行指令。

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

虚拟存储器的理论基础是（ ）。

*来源：PPT第338页*

- A. 程序的顺序性
- B. 程序运行的局部性原理
- C. 进程互斥原理
- D. 银行家算法

??? note "展开答案"

    **参考答案：** B · 程序运行的局部性原理

    时间局部性和空间局部性使程序可以只装入部分页面运行。

### 自测 2 { #self-2 }

循环变量被反复访问，主要体现了（ ）。

*来源：原作业第2题*

- A. 空间局部性
- B. 程序并行性
- C. 时间局部性
- D. 程序独立性

??? note "展开答案"

    **参考答案：** C · 时间局部性

    同一信息在较短时间内被重复访问，属于时间局部性。

### 自测 3 { #self-3 }

虚拟存储器最本质的特征是（ ）。

*来源：PPT第340页*

- A. 虚拟性
- B. 互斥性
- C. 同步性
- D. 连续性

??? note "展开答案"

    **参考答案：** A · 虚拟性

    虚拟存储器从逻辑上扩充内存容量。

### 自测 4 { #self-4 }

请求分页页表中，用于判断页面是否需要调入主存的是（ ）。

*来源：原作业第6题*

- A. 修改位M
- B. 访问字段A
- C. 页框号
- D. 状态位P

??? note "展开答案"

    **参考答案：** D · 状态位P

    合法页面的状态位表示其是否已经驻留主存。

### 自测 5 { #self-5 }

请求分页页表中的修改位M主要用于判断（ ）。

*来源：PPT第344页*

- A. 页号是否越界
- B. 换出页面时是否需要保存修改后的内容
- C. 页面访问频率
- D. 页表长度

??? note "展开答案"

    **参考答案：** B · 换出页面时是否需要保存修改后的内容

    修改位用于标记页面调入后是否被写过。

### 自测 6 { #self-6 }

程序在执行中发生了缺页中断，经操作系统处理后，应让其执行（ ）指令。

*来源：2014—2015学年A卷 · 选择题9原题*

- A. 被中断指令的前一条指令
- B. 被中断指令的后一条指令
- C. 被中断的指令
- D. 其他作业或进程的某条指令

??? note "展开答案"

    **参考答案：** C · 被中断的指令

    缺页处理后重新执行引起缺页的指令。

### 自测 7 { #self-7 }

一条机器指令在执行过程中最多只会产生一次缺页中断。

*来源：PPT第346页*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    指令及其操作数可能涉及多个尚未装入的页面，因此可能产生多次缺页中断。

### 自测 8 { #self-8 }

进程的工作集就是操作系统为进程分配的内存页框的集合。

*来源：2021—2022学年B卷 · 判断题4原题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    工作集是近期访问的页面集合，不是已分配的物理页框集合。

### 自测 9 { #self-9 }

最易出现页面“抖动”的内存物理块分配策略是（ ）。

*来源：2022—2023学年A卷 · 选择题10原题*

- A. 固定分配，局部置换
- B. 固定分配，全局置换
- C. 可变分配，局部置换
- D. 可变分配，全局置换

??? note "展开答案"

    **参考答案：** D · 可变分配，全局置换

    全局置换会使进程之间相互争夺页框，可能使抖动在多个进程之间传播。

### 自测 10 { #self-10 }

可变分配局部置换策略中，进程的页框数量可以改变，但页面置换只能在本进程中进行。

*来源：PPT第352页*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    分配数量与置换范围是两个不同的概念。

### 自测 11 { #self-11 }

某请求分页系统页面大小为4KB，进程有4个页面。访问逻辑地址0x00002500时，第2页的状态位P=0，应当（ ）。

*来源：往年地址转换计算题变式*

- A. 产生地址越界异常
- B. 直接访问物理地址0x2500
- C. 产生缺页中断
- D. 撤销进程

??? note "展开答案"

    **参考答案：** C · 产生缺页中断

    页号为2，属于合法范围0～3，但页面未驻留主存，因此产生缺页中断。

### 自测 12 { #self-12 }

在请求分页系统中，TLB未命中一定意味着发生缺页中断。

*来源：请求分页概念辨析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    TLB未命中只说明快表没有对应的映射，查询主存页表后仍可能发现页面已经在内存。


下一节：[**页面置换算法与缺页次数**](memory-replacement.md)

*讲解整理自《开始操作系统复习》“第四章第五节：虚拟存储器与请求分页”。课件页码沿用阅读版合订本。*
