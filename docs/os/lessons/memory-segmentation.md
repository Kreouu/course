---
title: 分段及段页式管理
course: 操作系统
kind: knowledge
---

# 分段及段页式管理

[返回本章速查](../memory.md) · [资料与覆盖](../sources.md)

## 基本分段存储管理

分页是按照固定大小划分程序，而分段是按照程序的逻辑结构划分，例如主程序段、子程序段、数据段。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 218" role="img" aria-label="依据PPT第318、321页重绘，内存地址间距未按实际比例绘制。">
    <text x="59" y="15" font-size="12" text-anchor="middle" fill="currentColor">程序逻辑结构</text>
    <text x="277" y="15" font-size="12" text-anchor="middle" fill="currentColor">物理内存</text>
    <rect x="237" y="25" width="80" height="184" fill="#888888" fill-opacity=".05" stroke="#888888"/>
    <rect x="12" y="29" width="95" height="36.4" rx="2" fill="#4D85D4" fill-opacity=".8"/>
    <text x="59" y="51.2" text-anchor="middle" font-size="11" fill="white">Main：26K</text>
    <rect x="237" y="28" width="80" height="36" fill="#4D85D4" fill-opacity=".7"/>
    <text x="277" y="50.0" text-anchor="middle" font-size="11" fill="white">Main</text>
    <path d="M107 47.2 L237 46.0" stroke="#4D85D4" stroke-width="1.5" stroke-dasharray="4 2"/>
    <text x="232" y="31" font-size="9" text-anchor="end" fill="currentColor">10K</text>
    <rect x="12" y="75" width="95" height="18.2" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="59" y="88.1" text-anchor="middle" font-size="11" fill="white">D：13K</text>
    <rect x="237" y="80" width="80" height="24" fill="#29966D" fill-opacity=".7"/>
    <text x="277" y="96.0" text-anchor="middle" font-size="11" fill="white">D</text>
    <path d="M107 84.1 L237 92.0" stroke="#29966D" stroke-width="1.5" stroke-dasharray="4 2"/>
    <text x="232" y="83" font-size="9" text-anchor="end" fill="currentColor">40K</text>
    <rect x="12" y="121" width="95" height="23.799999999999997" rx="2" fill="#9270C2" fill-opacity=".8"/>
    <text x="59" y="136.9" text-anchor="middle" font-size="11" fill="white">Sub2：17K</text>
    <rect x="237" y="122" width="80" height="25" fill="#9270C2" fill-opacity=".7"/>
    <text x="277" y="138.5" text-anchor="middle" font-size="11" fill="white">Sub2</text>
    <path d="M107 132.9 L237 134.5" stroke="#9270C2" stroke-width="1.5" stroke-dasharray="4 2"/>
    <text x="232" y="125" font-size="9" text-anchor="end" fill="currentColor">120K</text>
    <rect x="12" y="167" width="95" height="30.799999999999997" rx="2" fill="#C18845" fill-opacity=".8"/>
    <text x="59" y="186.4" text-anchor="middle" font-size="11" fill="white">Sub1：22K</text>
    <rect x="237" y="167" width="80" height="35" fill="#C18845" fill-opacity=".7"/>
    <text x="277" y="188.5" text-anchor="middle" font-size="11" fill="white">Sub1</text>
    <path d="M107 182.4 L237 184.5" stroke="#C18845" stroke-width="1.5" stroke-dasharray="4 2"/>
    <text x="232" y="170" font-size="9" text-anchor="end" fill="currentColor">230K</text>
  </svg>
  <figcaption>依据PPT第318、321页重绘，内存地址间距未按实际比例绘制。</figcaption>
</figure>

分段的特点是段长不固定，每段占用连续的物理内存，但各段之间可以不连续。按课件模型，段由程序员按照逻辑意义划分，指令不存在跨段情况。

### 段表

PPT 第321页原表：

| 段号 | 段基址 | 段长 | 权限 |
|---:|---:|---:|---|
| 0 | 10K | 26K | X |
| 1 | 40K | 13K | RW |
| 2 | 120K | 17K | X |
| 3 | 230K | 22K | X |

段表存放在主存中，段表起始地址保存在PCB中。其作用与页表类似，包括地址重定位、记录存放位置、访问控制和存储保护。

特别注意：页表一般不需要记录每页的长度，因为页面等长；段表则必须记录段长。

## 分段地址转换

假设32位逻辑地址，高16位为段号，低16位为段内偏移。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>段号 S</strong><small>第 31～16 位</small></div>
    <div class="lesson-flow-node"><strong>段内偏移 W</strong><small>第 15～0 位</small></div>
  </div>
  <figcaption>该例的分段逻辑地址格式。</figcaption>
</figure>

分段地址转换有两次越界检查：

1. 段号 S 必须小于段表长度。
2. 段内偏移 W 必须小于对应段长。

两项检查均通过后：

$$
\boxed{物理地址=段基址+段内偏移}
$$

### PPT 第326页原例

逻辑地址为 `0x00030564`。

- 段号：3。
- 段内偏移：0x0564。
- 查段表：段基址230KB，段长22KB。
- 偏移量1380B，小于22KB，合法。

$$
PA=230\times1024+\text{0x0564}
$$

$$
\boxed{PA=\text{0x00039D64}}
$$

分页与分段地址转换的公式不要混淆：

| 分页 | 分段 |
|---|---|
| 页框号×页面大小＋偏移 | 段基址＋偏移 |
| 检查页号越界 | 检查段号及段内偏移越界 |

## 分页与分段的区别

对应 PPT 第328页。

| 比较项 | 分页 | 分段 |
|---|---|---|
| 划分依据 | 物理存储单位 | 逻辑信息单位 |
| 大小 | 固定 | 不固定 |
| 划分者 | 系统 | 程序员（课件模型） |
| 对程序员是否可见 | 不可见 | 可见 |
| 逻辑地址空间 | 一维 | 二维 |
| 主要碎片 | 内部碎片 | 外部碎片 |
| 信息共享与保护 | 相对困难 | 容易 |

分页虽然也将地址拆成页号和页内偏移，但本质上仍然是一维线性地址空间。分段则需要根据逻辑上的段号和段内地址定位信息。

### 为什么分段更容易实现共享？

<figure class="lesson-visual">
  <svg viewBox="0 0 340 133" role="img" aria-label="两个进程的段表项可以指向同一个物理段。">
    <text x="57" y="15" font-size="11" text-anchor="middle" fill="currentColor">进程A段表</text>
    <rect x="7" y="25" width="100" height="27" rx="2" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="57" y="42" font-size="10" text-anchor="middle" fill="currentColor">私有代码</text>
    <rect x="7" y="54" width="100" height="27" rx="2" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="57" y="71" font-size="10" text-anchor="middle" fill="currentColor">私有数据</text>
    <rect x="7" y="83" width="100" height="27" rx="2" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="57" y="100" font-size="10" text-anchor="middle" fill="currentColor">共享代码</text>
    <text x="283" y="15" font-size="11" text-anchor="middle" fill="currentColor">进程B段表</text>
    <rect x="233" y="25" width="100" height="27" rx="2" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="283" y="42" font-size="10" text-anchor="middle" fill="currentColor">私有代码</text>
    <rect x="233" y="54" width="100" height="27" rx="2" fill="#888888" fill-opacity=".15" stroke="#888888"/>
    <text x="283" y="71" font-size="10" text-anchor="middle" fill="currentColor">私有数据</text>
    <rect x="233" y="83" width="100" height="27" rx="2" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="283" y="100" font-size="10" text-anchor="middle" fill="currentColor">共享代码</text>
    <rect x="123" y="65" width="94" height="45" rx="4" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="170" y="84" font-size="11" text-anchor="middle" fill="currentColor">物理内存</text>
    <text x="170" y="99" font-size="11" text-anchor="middle" fill="currentColor">同一代码段</text>
    <path d="M107 97 H123 M233 97 H217" stroke="#29966D" stroke-width="2"/>
  </svg>
  <figcaption>两个进程的段表项可以指向同一个物理段。</figcaption>
</figure>

分页也可以实现共享，但一个逻辑模块可能跨越多个页面，或者一个页面包含多个逻辑模块，因此不如分段方便。

## 段页式存储管理

对应 PPT 第331～335页。

段页式结合两者的优点：先按照逻辑结构分段，再将每个段划分为大小相等的页面。

- 分段负责逻辑地址空间管理。
- 分页负责物理内存分配。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>段号 S</strong></div>
    <div class="lesson-flow-node"><strong>页号 P</strong></div>
    <div class="lesson-flow-node"><strong>页内偏移 W</strong></div>
  </div>
  <figcaption>段页式逻辑地址从高位到低位有三个字段。</figcaption>
</figure>

<figure class="lesson-visual">
  <svg viewBox="0 0 340 168" role="img" aria-label="段页式地址转换依次经过段表、段内页表和物理页框。">
    <text x="43" y="15" font-size="11" text-anchor="middle" fill="currentColor">段表</text>
    <rect x="6" y="26" width="74" height="27" fill="#4D85D4" fill-opacity="0.07" stroke="#888888" stroke-width=".6"/>
    <text x="43" y="43" text-anchor="middle" font-size="10" fill="currentColor">…</text>
    <rect x="6" y="54" width="74" height="27" fill="#4D85D4" fill-opacity="0.07" stroke="#888888" stroke-width=".6"/>
    <text x="43" y="71" text-anchor="middle" font-size="10" fill="currentColor">…</text>
    <rect x="6" y="82" width="74" height="27" fill="#4D85D4" fill-opacity="0.5" stroke="#888888" stroke-width=".6"/>
    <text x="43" y="99" text-anchor="middle" font-size="10" fill="currentColor">页表始址</text>
    <rect x="6" y="110" width="74" height="27" fill="#4D85D4" fill-opacity="0.07" stroke="#888888" stroke-width=".6"/>
    <text x="43" y="127" text-anchor="middle" font-size="10" fill="currentColor">…</text>
    <text x="168" y="15" font-size="11" text-anchor="middle" fill="currentColor">该段的页表</text>
    <rect x="131" y="26" width="74" height="27" fill="#9270C2" fill-opacity="0.07" stroke="#888888" stroke-width=".6"/>
    <text x="168" y="43" text-anchor="middle" font-size="10" fill="currentColor">…</text>
    <rect x="131" y="54" width="74" height="27" fill="#9270C2" fill-opacity="0.07" stroke="#888888" stroke-width=".6"/>
    <text x="168" y="71" text-anchor="middle" font-size="10" fill="currentColor">…</text>
    <rect x="131" y="82" width="74" height="27" fill="#9270C2" fill-opacity="0.07" stroke="#888888" stroke-width=".6"/>
    <text x="168" y="99" text-anchor="middle" font-size="10" fill="currentColor">…</text>
    <rect x="131" y="110" width="74" height="27" fill="#9270C2" fill-opacity="0.5" stroke="#888888" stroke-width=".6"/>
    <text x="168" y="127" text-anchor="middle" font-size="10" fill="currentColor">页框号</text>
    <text x="293" y="15" font-size="11" text-anchor="middle" fill="currentColor">物理页框</text>
    <rect x="256" y="26" width="74" height="27" fill="#29966D" fill-opacity="0.07" stroke="#888888" stroke-width=".6"/>
    <text x="293" y="43" text-anchor="middle" font-size="10" fill="currentColor">…</text>
    <rect x="256" y="54" width="74" height="27" fill="#29966D" fill-opacity="0.5" stroke="#888888" stroke-width=".6"/>
    <text x="293" y="71" text-anchor="middle" font-size="10" fill="currentColor">目标数据</text>
    <rect x="256" y="82" width="74" height="27" fill="#29966D" fill-opacity="0.07" stroke="#888888" stroke-width=".6"/>
    <text x="293" y="99" text-anchor="middle" font-size="10" fill="currentColor">…</text>
    <rect x="256" y="110" width="74" height="27" fill="#29966D" fill-opacity="0.07" stroke="#888888" stroke-width=".6"/>
    <text x="293" y="127" text-anchor="middle" font-size="10" fill="currentColor">…</text>
    <path d="M80 95 H105 V26 H131 m-6 -4 l6 4 l-6 4" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
    <path d="M205 123 H231 V67 H256 m-6 -4 l6 4 l-6 4" stroke="#9270C2" stroke-width="1.5" fill="none"/>
    <text x="170" y="159" font-size="10" text-anchor="middle" fill="currentColor">先查段表，再查页表，最后访问数据</text>
  </svg>
  <figcaption>段页式地址转换依次经过段表、段内页表和物理页框。</figcaption>
</figure>

段表主要记录各段的页表始址和页表长度；每个段拥有自己的页表。

补充例题：页面大小4KB，逻辑地址由三部分组成：

$$
(S,P,W)=(2,3,\text{0x064})
$$

假设查第2段的页表，得到第3页对应第9号页框，且地址及权限检查合法，则：

$$
PA=9\times4096+\text{0x064}
=\boxed{\text{0x9064}}
$$

段页式具有便于信息共享与保护、离散分配内存的优点，仍然存在页内碎片。不考虑快表时，一次数据访问需要3次访存：段表、页表、数据。

---

## 原作业及本校往年计算题

第四章第一次原作业第25题
**1. 为什么说分段系统比分页系统更易于实现信息的共享和保护？**

??? note "展开讲解或参考解"

    分段以程序的逻辑单位为划分依据，每段具有完整的逻辑意义，可以按段实现共享并设置访问权限。

    分页按照固定大小划分程序，一个逻辑模块可能跨越多个页面，一个页面也可能包含多个逻辑模块，因此不如分段便于实现信息共享和保护。

2014—2015学年A卷 · 简答题第3题
**2. 分段地址转换计算**

某分段系统的32位逻辑地址，第31～22位为段号，第21～0位为段内偏移。

| 段号 | 段长 | 段基址 |
|---:|---:|---|
| 0 | 1024K | 0x01000000 |
| 1 | 1280K | 0x05000000 |
| 2 | 2800K | 0x03000000 |
| 3 | 3000K | 0x08000000 |
| 4 | 3400K | 0x09000000 |
| 5 | 1000K | 0x02000000 |

求逻辑地址 `0x0049F38D` 和 `0x0030140E` 对应的物理地址。

??? note "展开讲解或参考解"

    本题偏移量为22位，因此不能简单按照十六进制字符直接截取。

    $$
    2^{22}=\text{0x400000}
    $$

    **（1）0x0049F38D**

    $$
    S=\text{0x0049F38D}\gg22=1
    $$

    $$
    W=\text{0x0009F38D}
    $$

    第1段段长为1280K，即0x140000，偏移合法。

    $$
    PA=\text{0x05000000}+\text{0x9F38D}
    $$

    $$
    \boxed{PA=\text{0x0509F38D}}
    $$

    **（2）0x0030140E**

    段号为0，段内偏移为0x30140E。

    第0段段长为1024K，即0x100000。

    由于 0x30140E ≥ 0x100000，因此段内地址越界，无法完成地址转换。

    计算题必须写出越界判断，不能直接将段基址与偏移相加。

## 考前速记

| 管理方式 | 地址转换 | 访存次数（无快表） |
|---|---|---:|
| 基本分页 | 页框号×页大小＋偏移 | 2 |
| 基本分段 | 段基址＋偏移 | 2 |
| 段页式 | 查段表→查页表→组合地址 | 3 |

本节已核对PPT第317～335页（包括段页式原图）、原作业汇编第5页及往年题汇编第2、4、16、22～23页。课堂笔记没有独立的分段授课记录。段页式数值例题为补充题，具体地址位数以考试题目为准。

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

在分段存储管理方案中，下列说法正确的是（ ）。

*来源：2022—2023学年A卷 · 选择题9原题*

- A. 每段占用一块连续的存储区
- B. 段与段之间逻辑地址必定不连续
- C. 段与段之间逻辑地址必定连续
- D. 每段是等长的

??? note "展开答案"

    **参考答案：** A · 每段占用一块连续的存储区

    基本分段要求段内连续，但段与段之间不要求连续，各段长度可以不同。

### 自测 2 { #self-2 }

基本分段系统主要产生哪种碎片？

*来源：PPT第331页*

- A. 内部碎片
- B. 页内碎片
- C. 外部碎片
- D. 不会产生碎片

??? note "展开答案"

    **参考答案：** C · 外部碎片

    分段长度不固定，采用连续的段内分配，容易形成外部碎片。

### 自测 3 { #self-3 }

与页表相比，基本分段系统的段表必须额外记录（ ）。

*来源：PPT第321页*

- A. 进程编号
- B. 段长
- C. CPU时间片
- D. 页面大小

??? note "展开答案"

    **参考答案：** B · 段长

    各段长度不固定，因此需要记录段长以检查段内偏移是否越界。

### 自测 4 { #self-4 }

分页系统与分段系统的逻辑地址空间分别是（ ）。

*来源：PPT第328页*

- A. 二维、二维
- B. 二维、一维
- C. 一维、一维
- D. 一维、二维

??? note "展开答案"

    **参考答案：** D · 一维、二维

    分页本质上是一维线性地址空间，分段按照段号和段内地址进行二维定位。

### 自测 5 { #self-5 }

某段基址为2000，段长为500，访问段内偏移500时，结果为（ ）。

*来源：分段地址转换*

- A. 物理地址2500
- B. 物理地址2499
- C. 地址越界
- D. 物理地址2000

??? note "展开答案"

    **参考答案：** C · 地址越界

    有效偏移范围为0～499，偏移等于段长时已经越界。

### 自测 6 { #self-6 }

32位分段地址高16位为段号，低16位为偏移。逻辑地址0x00020300，第2段基址为0x8000、段长为4KB，则物理地址为（ ）。

*来源：PPT第326页变式*

- A. 0x8300
- B. 0x20300
- C. 0x8200
- D. 0x80300

??? note "展开答案"

    **参考答案：** A · 0x8300

    段号2，偏移0x300，偏移合法，物理地址=0x8000+0x300=0x8300。

### 自测 7 { #self-7 }

与分页系统相比，分段系统更便于实现代码和数据的共享和保护。

*来源：2014—2015学年A卷判断题5、2022—2023学年A卷判断题5*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    分段按照逻辑模块划分，能够针对完整的逻辑对象设置访问权限和共享关系。

### 自测 8 { #self-8 }

段页式存储管理在不考虑快表的情况下，访问一个内存数据通常需要几次访存？

*来源：PPT第335页*

- A. 1次
- B. 2次
- C. 4次
- D. 3次

??? note "展开答案"

    **参考答案：** D · 3次

    查询段表、查询对应段的页表、访问目标数据，共3次。

### 自测 9 { #self-9 }

下列存储管理方式中，会产生内部碎片的是哪些？Ⅰ.请求分段；Ⅱ.请求分页；Ⅲ.段页式；Ⅳ.固定分区。

*来源：2022年B卷 · 选择题6*

- A. Ⅰ、Ⅱ、Ⅲ
- B. Ⅲ、Ⅳ
- C. 只有Ⅱ
- D. Ⅱ、Ⅲ、Ⅳ

??? note "展开答案"

    **参考答案：** D · Ⅱ、Ⅲ、Ⅳ

    分页和段页式存在页内碎片，固定分区存在分区内部碎片，基本分段模型主要产生外部碎片。

### 自测 10 { #self-10 }

【错题复测】对于相同大小的逻辑地址空间，页面从4KB增加到8KB，页表项大小不变，单级页表大小如何变化？

*来源：上一节第2题*

- A. 增加一倍
- B. 减为原来的一半
- C. 不变
- D. 增加四倍

??? note "展开答案"

    **参考答案：** B · 减为原来的一半

    页面大小翻倍，所需页面数量减半，单级页表大小也减半。

### 自测 11 { #self-11 }

【错题复测】TLB中缓存的主要内容是（ ）。

*来源：上一节第7题*

- A. 完整的程序页面
- B. CPU指令执行结果
- C. 页号与页框号等地址映射信息
- D. 磁盘文件内容

??? note "展开答案"

    **参考答案：** C · 页号与页框号等地址映射信息

    TLB缓存地址转换所需的页表项信息，而不是页面本身。

### 自测 12 { #self-12 }

【错题复测】32位逻辑地址、8KB页面、4B页表项，覆盖整个逻辑地址空间的单级页表大小为（ ）。

*来源：上一节第9题*

- A. 2MB
- B. 4MB
- C. 8MB
- D. 16MB

??? note "展开答案"

    **参考答案：** A · 2MB

    页面数为2^32÷2^13=2^19，乘4B得到2^21 B，即2MB。


下一节：[**虚拟存储器与请求分页**](memory-virtual.md)

*讲解整理自《开始操作系统复习》“第四章第四节：基本分段与段页式存储管理”。课件页码沿用阅读版合订本。*
