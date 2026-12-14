---
title: 请求分段存储管理
course: 操作系统
kind: knowledge
---

# 请求分段存储管理

[返回本章速查](../memory.md) · [资料与覆盖](../sources.md)

## 请求分段的基本思想与段表

请求分段是在基本分段系统的基础上，增加分段请求调入和自动置换功能，从而实现虚拟存储器。

与请求分页的区别在于，内外存之间交换的基本单位是**长度不固定的段**。

<figure class="lesson-visual lesson-layout">
<small>
课件第365页 · 请求段表结构
</small>
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
段号
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
段基址
</span>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
段长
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
存在位P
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
增补位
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
蓝色部分为请求分段新增的字段。
</small>
</figure>

| 新增字段 | 作用 |
|---|---|
| 存在位 P | 标识该段是否在内存 |
| 访问字段 A | 记录访问情况，供置换参考 |
| 修改位 M | 记录该段是否被修改 |
| 增补位 | 与段的动态增长有关 |
| 外存地址 | 定位外存中的段 |

增补位是请求分段特有的字段，课件只列出了该字段，没有进一步解释；其用途为辅助补充。

## 缺段中断与地址转换

对应 PPT 第366～367页。

缺段中断与缺页中断类似，均在指令执行期间产生，一条指令可能产生多次中断，处理完成后重新执行引起中断的指令。

但是，请求分段的内存分配更加复杂，因为每个段必须占用一块足够大的连续内存空间。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
访问合法段，发现该段不在内存
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
产生缺段中断，阻塞请求进程
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
连续空闲区足够
</span>
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<strong>直接分配</strong>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
总空闲量足够，但不连续
</span>
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<strong>紧凑合并</strong>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span>
总空闲量不足
</span>
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<strong>淘汰其他段</strong>
</div>
</div>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
从外存调入所需段
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
修改段表及空闲分区表
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
唤醒进程，重新执行原指令
</div>
<small>
依据PPT第367页缺段中断处理流程简化绘制。
</small>
</figure>

段调入内存后，仍需检查段内偏移是否越界以及访问权限是否合法。

通过检查后，更新访问字段并计算：

$$
\boxed{物理地址=段基址+段内偏移}
$$

注意区分三种中断：

| 中断 | 原因 |
|---|---|
| 缺段中断 | 合法段尚未装入内存 |
| 越界中断 | 地址超出允许范围 |
| 保护中断 | 不具有相应访问权限 |

## 共享段表与引用计数

对应 PPT 第368～369页。

系统设置一张全局共享段表，每个进程仍然拥有自己的私有段表。

多个进程可以使用不同段号、不同访问权限，共享同一个物理段。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>进程 P1</strong><small>段 2 · 只读</small></div>
    <div class="lesson-flow-node"><strong>进程 P2</strong><small>段 4 · 读写</small></div>
    <div class="lesson-flow-node"><strong>进程 P3</strong><small>段 1 · 只读</small></div>
  </div>
  <svg viewBox="0 0 300 22" aria-hidden="true"><path d="M50 0 V12 H150 M150 0 V12 H150 M250 0 V12 H150 M150 12 V22" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/></svg>
  <div class="lesson-flow-node lesson-flow-focus"><strong>系统共享段表</strong><small>引用计数 count = 3</small></div>
  <figcaption>不同进程可以使用不同的段号和权限来访问同一物理段。</figcaption>
</figure>

分配过程：检索共享段，若不存在则创建表项并调入；若已经存在则直接共享。记录进程信息，执行 `count++`，填写进程私有段表。

回收过程：进程撤销时执行 `count--`。只有当 `count == 0` 时，才回收共享段占用的内存。

## 原作业及往年题

第四章第二次原作业第24题
**说明请求分段系统中的缺页中断处理过程。**
原题写的是缺页中断，实际应按缺段中断作答。

??? note "展开讲解或参考解"

    ① 访问的段不在内存时，产生缺段中断，保存现场并阻塞请求进程。

    ② 查找足够大的连续空闲区，必要时采用紧凑或段置换技术。

    ③ 根据外存地址调入所需段，修改段表和空闲分区表。

    ④ 唤醒请求进程，重新执行引起中断的指令。

本校2021—2022学年B卷选择题第10题直接考查缺段中断后执行哪条指令，纳入下方测试。该卷10分虚拟存储器问答题已在第五节覆盖，不再重复。

---

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

请求分段系统与基本分段系统相比，主要增加了（ ）。

*来源：PPT第363页*

- A. 进程调度和作业调度
- B. 分段请求调入和自动置换
- C. 时间片轮转机制
- D. 固定大小的页面

??? note "展开答案"

    **参考答案：** B · 分段请求调入和自动置换

    请求分段通过分段调入与置换实现虚拟存储器。

### 自测 2 { #self-2 }

请求段表中，用来判断某段是否已经装入主存的字段是（ ）。

*来源：PPT第365页*

- A. 访问字段A
- B. 修改位M
- C. 增补位
- D. 存在位P

??? note "展开答案"

    **参考答案：** D · 存在位P

    存在位P用于标识该段是否驻留内存。

### 自测 3 { #self-3 }

程序在执行中发生了缺段中断，经操作系统处理后，应让其执行（ ）指令。

*来源：2021—2022学年B卷 · 选择题10原题*

- A. 被中断指令的前一条指令
- B. 被中断指令的后一条指令
- C. 被中断的指令
- D. 其他作业或进程的某条指令

??? note "展开答案"

    **参考答案：** C · 被中断的指令

    调入所需段后重新执行引起中断的原指令。

### 自测 4 { #self-4 }

系统有两个互不相邻的空闲区，大小为12KB和8KB。现需要调入一个15KB的段，不淘汰已有段的情况下，可以采用（ ）。

*来源：PPT第367页*

- A. 紧凑技术
- B. 直接离散分配
- C. 静态链接
- D. 时间片轮转

??? note "展开答案"

    **参考答案：** A · 紧凑技术

    总空闲容量足够，但没有足够大的连续空闲区，可通过紧凑解决。

### 自测 5 { #self-5 }

某段已经在内存中，段基址为4000，段长为800，具有合法访问权限，段内偏移为600，则物理地址为（ ）。

*来源：请求分段地址转换*

- A. 800
- B. 4800
- C. 4600
- D. 4400

??? note "展开答案"

    **参考答案：** C · 4600

    偏移600未越界，物理地址为4000+600=4600。

### 自测 6 { #self-6 }

多个进程共享同一个物理段时，其私有段表中的段号和访问权限必须完全相同。

*来源：PPT第368页*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    不同进程可以采用不同段号和访问权限共享同一个段。

### 自测 7 { #self-7 }

某共享段的count初值为3，随后两个共享进程被撤销，应当（ ）。

*来源：PPT第369页*

- A. 立即回收该共享段
- B. 将count置0
- C. 将count置2
- D. 将count置1，保留共享段

??? note "展开答案"

    **参考答案：** D · 将count置1，保留共享段

    仍有一个进程共享该段，只有count降为0才回收。

### 自测 8 { #self-8 }

【错题复测】LRU算法在命中某页面时应当（ ）。

*来源：上一节第2题*

- A. 更新该页面的最近访问顺序
- B. 保持所有访问顺序不变
- C. 立即淘汰该页面
- D. 将该页面标记为最久未使用

??? note "展开答案"

    **参考答案：** A · 更新该页面的最近访问顺序

    LRU依据最近访问时间，命中时也必须更新；FIFO才不更新装入顺序。

### 自测 9 { #self-9 }

【错题复测】3个初始为空的页框，访问序列为1、2、3、1、4、2、1、3。采用LRU算法，实际页面置换次数为（ ）。

*来源：上一节第8题变式*

- A. 2次
- B. 4次
- C. 3次
- D. 6次

??? note "展开答案"

    **参考答案：** C · 3次

    按最久未用到最近使用排列，前三次为初始装入。后续队列依次为[2,3,1]、[3,1,4]、[1,4,2]、[4,2,1]、[2,1,3]。实际置换3次。

### 自测 10 { #self-10 }

【错题复测】某进程分配4个初始为空的页框，30次页面访问中发生15次缺页，最终页框全部使用。实际置换次数与标准缺页率分别为（ ）。

*来源：上一节第9题变式*

- A. 15次，50%
- B. 11次，50%
- C. 11次，36.67%
- D. 15次，36.67%

??? note "展开答案"

    **参考答案：** B · 11次，50%

    置换次数=15−4=11，标准缺页率=15÷30=50%。


*讲解整理自《开始操作系统复习》“第四章第七节：请求分段存储管理”。课件页码沿用阅读版合订本。*
