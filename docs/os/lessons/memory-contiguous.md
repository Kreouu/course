---
title: 连续分配：分区分配与回收
course: 操作系统
kind: knowledge
---

# 连续分配：分区分配与回收

[返回本章速查](../memory.md) · [资料与覆盖](../sources.md)

## 三种连续分配方式

连续分配是指为一个程序分配一段连续的内存空间；离散分配则允许程序分散存放在多个区域。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 240" role="img" aria-label="三种连续分配方式的典型内存布局。">
    <text x="60" y="14" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">单一连续分配</text>
    <rect x="20" y="28" width="80" height="28.5" fill="#777777" stroke="#888888" stroke-width=".6"/>
    <text x="60" y="46.25" font-size="10" text-anchor="middle" fill="white">OS</text>
    <rect x="20" y="56.5" width="80" height="123.5" fill="#4D85D4" stroke="#888888" stroke-width=".6"/>
    <text x="60" y="122.25" font-size="10" text-anchor="middle" fill="white">进程A</text>
    <rect x="20" y="180" width="80" height="38" fill="#99999922" stroke="#888888" stroke-width=".6"/>
    <text x="60" y="203" font-size="10" text-anchor="middle" fill="currentColor">空闲</text>
    <text x="170" y="14" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">固定分区</text>
    <rect x="130" y="28" width="80" height="28.5" fill="#777777" stroke="#888888" stroke-width=".6"/>
    <text x="170" y="46.25" font-size="10" text-anchor="middle" fill="white">OS</text>
    <rect x="130" y="56.5" width="80" height="38" fill="#4D85D4" stroke="#888888" stroke-width=".6"/>
    <text x="170" y="79.5" font-size="10" text-anchor="middle" fill="white">进程A</text>
    <rect x="130" y="94.5" width="80" height="19" fill="#C18845" stroke="#888888" stroke-width=".6"/>
    <text x="170" y="108" font-size="10" text-anchor="middle" fill="white">内零头</text>
    <rect x="130" y="113.5" width="80" height="28.5" fill="#29966D" stroke="#888888" stroke-width=".6"/>
    <text x="170" y="131.75" font-size="10" text-anchor="middle" fill="white">进程B</text>
    <rect x="130" y="142" width="80" height="19" fill="#C18845" stroke="#888888" stroke-width=".6"/>
    <text x="170" y="155.5" font-size="10" text-anchor="middle" fill="white">内零头</text>
    <rect x="130" y="161" width="80" height="57" fill="#99999922" stroke="#888888" stroke-width=".6"/>
    <text x="170" y="193.5" font-size="10" text-anchor="middle" fill="currentColor">空闲分区</text>
    <text x="280" y="14" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">动态分区</text>
    <rect x="240" y="28" width="80" height="28.5" fill="#777777" stroke="#888888" stroke-width=".6"/>
    <text x="280" y="46.25" font-size="10" text-anchor="middle" fill="white">OS</text>
    <rect x="240" y="56.5" width="80" height="41.8" fill="#4D85D4" stroke="#888888" stroke-width=".6"/>
    <text x="280" y="81.4" font-size="10" text-anchor="middle" fill="white">进程A</text>
    <rect x="240" y="98.3" width="80" height="22.799999999999997" fill="#99999922" stroke="#888888" stroke-width=".6"/>
    <text x="280" y="113.7" font-size="10" text-anchor="middle" fill="currentColor">外零头</text>
    <rect x="240" y="121.1" width="80" height="39.9" fill="#29966D" stroke="#888888" stroke-width=".6"/>
    <text x="280" y="145.05" font-size="10" text-anchor="middle" fill="white">进程B</text>
    <rect x="240" y="161" width="80" height="19" fill="#99999922" stroke="#888888" stroke-width=".6"/>
    <text x="280" y="174.5" font-size="10" text-anchor="middle" fill="currentColor">外零头</text>
    <rect x="240" y="180" width="80" height="38" fill="#9270C2" stroke="#888888" stroke-width=".6"/>
    <text x="280" y="203" font-size="10" text-anchor="middle" fill="white">进程C</text>
  </svg>
  <figcaption>三种连续分配方式的典型内存布局。</figcaption>
</figure>

| 比较项 | 单一连续分配 | 固定分区 | 动态分区 |
|---|---|---|---|
| 分区时机 | 系统初始化 | 系统初始化 | 程序装入时 |
| 用户进程数量 | 一个 | 多个 | 多个 |
| 分区大小 | 固定用户区 | 固定 | 可变 |
| 分区数量 | 一个用户区 | 固定 | 可变 |
| 主要碎片问题 | 内部空间浪费 | 内部碎片 | 外部碎片 |

单一连续分配：内存分为系统区和用户区，通过基址寄存器、限界寄存器实现存储保护。

固定分区：每个分区只能容纳一个进程，分区大小可以相等，也可以不等。通过分区说明表记录各分区的大小、地址和使用状态，可以设置单个或多个作业等待队列。

动态分区：初始化时只有一个大的用户空闲区，根据进程实际需求划分分区，进程结束后回收。通过空闲分区表或双向空闲分区链管理空闲空间。

### 内部碎片与外部碎片（必记）

| 类型 | 含义 | 典型方案 |
|---|---|---|
| 内部碎片（内零头） | 已经分配，但进程没有使用的空间 | 固定分区 |
| 外部碎片（外零头） | 尚未分配，但过于零散而难以利用的空间 | 动态分区 |

判断依据不是空间大小，而是**这部分空间是否已经分配给进程**。

## 动态分区的四种分配算法

对应 PPT 第289～292页。

| 算法 | 空闲分区排列方式 | 选择规则 |
|---|---|---|
| 首次适应 FF | 地址递增 | 从头查找第一个足够大的分区 |
| 循环首次适应 NF | 地址递增 | 从上次查找位置继续循环查找 |
| 最佳适应 BF | 大小递增 | 选择能够满足需求的最小分区 |
| 最坏适应 WF | 大小递减 | 选择最大的空闲分区 |

特点：

- FF：低地址端容易产生碎片，高地址端容易保留大空闲区。
- NF：碎片分布比较均匀，但不易保留大空闲区。
- BF：容易产生大量难以利用的小碎片。
- WF：单次分割后剩余空间较大，但可能消耗大空闲区。

课件将循环首次适应的循环扫描思想称为 CLOCK 算法，这里不要与后面的 CLOCK 页面置换算法混淆。

### 分配算法计算示例

使用 PPT 第287页的空闲分区表，补充一道分配计算题。

| 空闲区 | 起始地址 | 长度 |
|---|---:|---:|
| F1 | 15K | 23K |
| F2 | 48K | 20K |
| F3 | 80K | 30K |

现有进程请求18K内存。假设循环首次适应从 F2 开始查找。

| 算法 | 选中分区 | 分配起始地址 | 分区剩余容量 |
| --- | --- | --- | --- |
| 首次适应（FF） | F1 | 15K | 5K |
| 循环首次适应（NF） | F2 | 48K | 2K |
| 最佳适应（BF） | F2 | 48K | 2K |
| 最坏适应（WF） | F3 | 80K | 12K |

请求18K时，FF 选择23K，NF 选择20K，BF 选择20K，WF 选择30K。

注意：每分配一次资源，都需要更新空闲分区表。如果分区恰好用完，删除对应表项。

## 内存回收的四种情况

对应 PPT 第293页。检查刚回收的分区是否紧贴前、后空闲区，再更新空闲分区表。

| 相邻情况 | 回收后处理 |
| --- | --- |
| 前后均相邻 | 合并前区、回收区和后区 |
| 仅与前区相邻 | 扩大前区长度 |
| 仅与后区相邻 | 把后区起始地址前移，并扩大长度 |
| 前后均不相邻 | 新增一个空闲表项 |

判断两个分区是否相邻的公式：

$$
前区起始地址+前区长度=后区起始地址
$$

第四章第一次原作业第9题
**在采用首次适应算法回收内存时，可能出现哪几种情况？应怎样处理这些情况？**

??? note "展开讲解或参考解"

    | 相邻情况 | 处理方法 |
    |---|---|
    | 仅与前区相邻 | 并入前区，首址不变，增加长度 |
    | 仅与后区相邻 | 并入后区，修改首址和长度 |
    | 与前后均相邻 | 三块合并，保留前区表项，删除后区表项 |
    | 前后均不相邻 | 新建空闲分区表项，按地址插入 |

    合并后应保证空闲分区表仍按地址递增排列。

## 紧凑技术（Compaction）

对应 PPT 第294～296页。

假设系统有三个空闲区，大小分别为15K、10K、25K。虽然空闲空间总量为50K，但无法直接满足一个40K的连续分配请求。

通过移动已有进程，将分散的空闲区合并为一整个大空闲区，这就是紧凑，也称拼接、紧缩。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 206" role="img" aria-label="移动程序可以合并外部碎片，但不会增加实际内存容量。">
    <text x="83" y="14" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">紧凑前</text>
    <rect x="43" y="23" width="80" height="34" fill="#4D85D4" stroke="#888888" stroke-width=".6"/>
    <text x="83" y="44" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="43" y="57" width="80" height="25.5" fill="#99999922" stroke="#888888" stroke-width=".6"/>
    <text x="83" y="73.75" font-size="11" text-anchor="middle" fill="currentColor">15K</text>
    <rect x="43" y="82.5" width="80" height="25.5" fill="#29966D" stroke="#888888" stroke-width=".6"/>
    <text x="83" y="99.25" font-size="11" text-anchor="middle" fill="white">B</text>
    <rect x="43" y="108" width="80" height="17" fill="#99999922" stroke="#888888" stroke-width=".6"/>
    <text x="83" y="120.5" font-size="11" text-anchor="middle" fill="currentColor">10K</text>
    <rect x="43" y="125" width="80" height="25.5" fill="#9270C2" stroke="#888888" stroke-width=".6"/>
    <text x="83" y="141.75" font-size="11" text-anchor="middle" fill="white">C</text>
    <rect x="43" y="150.5" width="80" height="42.5" fill="#99999922" stroke="#888888" stroke-width=".6"/>
    <text x="83" y="175.75" font-size="11" text-anchor="middle" fill="currentColor">25K</text>
    <text x="256" y="14" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">紧凑后</text>
    <rect x="216" y="23" width="80" height="34" fill="#4D85D4" stroke="#888888" stroke-width=".6"/>
    <text x="256" y="44" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="216" y="57" width="80" height="25.5" fill="#29966D" stroke="#888888" stroke-width=".6"/>
    <text x="256" y="73.75" font-size="11" text-anchor="middle" fill="white">B</text>
    <rect x="216" y="82.5" width="80" height="25.5" fill="#9270C2" stroke="#888888" stroke-width=".6"/>
    <text x="256" y="99.25" font-size="11" text-anchor="middle" fill="white">C</text>
    <rect x="216" y="108" width="80" height="85" fill="#99999922" stroke="#888888" stroke-width=".6"/>
    <text x="256" y="154.5" font-size="11" text-anchor="middle" fill="currentColor">50K</text>
    <path d="M138 105 H201 m-7 -5 l7 5 l-7 5" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <text x="169" y="95" font-size="11" text-anchor="middle" fill="currentColor">紧凑</text>
  </svg>
  <figcaption>移动程序可以合并外部碎片，但不会增加实际内存容量。</figcaption>
</figure>

可重定位分区分配 = 动态分区分配 + 紧凑技术 + 动态地址重定位。

这也解释了上节原作业第7题为什么要求引入动态重定位：程序移动后，物理地址发生变化，但逻辑地址应保持不变。

紧凑的缺点是需要复制、移动内存中的程序和数据，存在一定时间开销。

---

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

固定分区分配方式中，各分区的大小（ ）。

*来源：PPT第281页*

- A. 必须全部相等
- B. 可以相等，也可以不相等
- C. 随进程运行不断变化
- D. 必须等于进程的实际大小

??? note "展开答案"

    **参考答案：** B · 可以相等，也可以不相等

    固定分区的大小在初始化时确定，但不同分区的大小可以不同。

### 自测 2 { #self-2 }

某固定分区大小为32K，装入一个大小为25K的进程，剩余7K属于（ ）。

*来源：PPT第284页*

- A. 外部碎片
- B. 虚拟空间
- C. 空闲分区
- D. 内部碎片

??? note "展开答案"

    **参考答案：** D · 内部碎片

    7K已经分配给进程，却没有被进程使用，因此属于内部碎片。

### 自测 3 { #self-3 }

首次适应算法要求空闲分区链按照什么顺序排列？

*来源：PPT第289页*

- A. 起始地址递增
- B. 分区大小递增
- C. 起始地址递减
- D. 分区大小递减

??? note "展开答案"

    **参考答案：** A · 起始地址递增

    FF从低地址端开始查找第一个能够满足请求的分区。

### 自测 4 { #self-4 }

四个空闲分区按地址递增排列，大小分别为30K、16K、40K、24K。进程请求20K，FF、BF、WF分别选择多大的分区？

*来源：分区分配计算变式*

- A. 24K、30K、40K
- B. 30K、16K、40K
- C. 30K、24K、40K
- D. 40K、24K、30K

??? note "展开答案"

    **参考答案：** C · 30K、24K、40K

    FF选择第一个足够大的30K；BF选择最小的合适分区24K；WF选择最大分区40K。

### 自测 5 { #self-5 }

下列哪种算法从上次查找的位置继续寻找合适的空闲分区？

*来源：PPT第290页*

- A. 最佳适应
- B. 循环首次适应
- C. 最坏适应
- D. 固定分区

??? note "展开答案"

    **参考答案：** B · 循环首次适应

    NF通过当前指针记录查找位置，采用循环扫描。

### 自测 6 { #self-6 }

现有空闲区起始地址为100K、长度20K；另一空闲区起始地址为140K、长度30K。回收起始地址120K、长度20K的分区后，应形成（ ）。

*来源：原作业第9题计算变式*

- A. 起始地址120K，长度50K
- B. 起始地址100K，长度40K
- C. 三个独立空闲区
- D. 起始地址100K，长度70K

??? note "展开答案"

    **参考答案：** D · 起始地址100K，长度70K

    三个区域100～120、120～140、140～170连续相邻，应合并为100～170，长度70K。

### 自测 7 { #self-7 }

动态分区分配中采用的紧凑技术可以（ ）。

*来源：2021—2022学年B卷 · 选择题9原题*

- A. 合并空白区
- B. 增加主存容量
- C. 缩短访问主存的时间
- D. 加速地址重定位

??? note "展开答案"

    **参考答案：** A · 合并空白区

    紧凑通过移动进程合并分散的空闲空间。

### 自测 8 { #self-8 }

对于采用紧凑技术的动态分区分配存储管理方案，说法错误的是（ ）。

*来源：2021—2022学年B卷 · 选择题11原题*

- A. 作业的大小与其所存放的分区大小相同
- B. 分区的大小和位置可变，而数目固定
- C. 系统初始化后，仅存在一个大的空闲分区
- D. 需要使用动态重定位技术

??? note "展开答案"

    **参考答案：** B · 分区的大小和位置可变，而数目固定

    动态分区的数量也随进程装入、结束和回收而变化。

### 自测 9 { #self-9 }

下列哪种存储管理方式允许一个进程在内存中占据不连续的存储空间？

*来源：2014—2015学年A卷选择题10、2021—2022学年B卷选择题8*

- A. 固定分区
- B. 动态分区
- C. 分页系统
- D. 单一连续分配系统

??? note "展开答案"

    **参考答案：** C · 分页系统

    前三种连续分配模型中的单一连续、固定分区、动态分区均要求进程整体连续存放；分页允许离散分配。

### 自测 10 { #self-10 }

动态重定位分区分配使用什么技术来解决外部碎片问题？

*来源：2022—2023学年A卷 · 填空题3改为选择*

- A. 时间片轮转
- B. 静态链接
- C. 银行家算法
- D. 紧凑技术

??? note "展开答案"

    **参考答案：** D · 紧凑技术

    紧凑技术移动已装入的进程，将分散的空闲分区合并。

### 自测 11 { #self-11 }

【错题复测】静态重定位在装入阶段完成地址转换，在课件模型中，程序运行期间不必再次进行该转换。

*来源：上一节第4题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    静态重定位在装入时完成；动态重定位才在运行时转换地址。

### 自测 12 { #self-12 }

【RR错题复测】A、B、C分别在0、1、3时刻到达，服务时间分别为5、3、2，时间片为2。C的完成时间为（ ）。请先写出时刻4的就绪队列。

*来源：第三章RR计算强化复测*

- A. 6
- B. 8
- C. 9
- D. 10

??? note "展开答案"

    **参考答案：** B · 8

    时刻4的就绪队列为A、C、B。完整甘特图：A(0～2)、B(2～4)、A(4～6)、C(6～8)、B(8～9)、A(9～10)，因此C在时刻8完成。


下一节：[**基本分页、地址转换与 TLB**](memory-paging.md)

*讲解整理自《开始操作系统复习》“第四章第二节：连续分配方式”。课件页码沿用阅读版合订本。*
