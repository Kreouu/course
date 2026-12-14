---
title: 位示图、成组链接、共享与一致性
course: 操作系统
kind: knowledge
---

# 位示图、成组链接、共享与一致性

[返回本章速查](../files.md) · [资料与覆盖](../sources.md)

## 空闲表法与空闲链表法（P465～466）

前面学习的FAT、索引分配等方法，负责记录文件已经占用了哪些磁盘块。而这里的存储空间管理，负责记录还有哪些磁盘块可以分配。

### 空闲表法

将连续的空闲磁盘块视为一个空闲区，每个空闲区对应一个表项，记录起始块号和连续空闲块数。

11月23日课堂原例：

空闲块
已用块

| 起始块号 | 空闲块数 |
|---:|---:|
| 2 | 4 |
| 9 | 3 |
| 15 | 5 |

如果现在申请一个磁盘块，可以将5号块分配出去，第一个表项的空闲块数改为3。

回收磁盘块时，如果与已有空闲区相邻，就进行合并。

这与第四章动态分区分配中的空闲分区表基本相同。

空闲表法的缺点是，当空闲区数量较多时，需要频繁插入、删除表项。如果采用数组实现，还可能需要移动大量表项。

### 空闲链表法

既然数组的插入和删除不方便，就可以改用链表。

课件分为两种：

- 空闲盘块链：每个结点代表一个空闲盘块。
- 空闲盘区链：每个结点代表一组连续空闲盘块。

<figure class="lesson-visual lesson-layout">
<strong>空闲盘块链</strong>
<div class="lesson-layout-row">
<div class="lesson-flow-node">
head
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
2
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
3
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
4
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
5
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
9
</div>
</div>
<small>
申请一块：分配2号块，将head改为3。
</small>
<hr>
<strong>回收6号块后</strong>
<div class="lesson-layout-row">
<div class="lesson-flow-node">
head
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
6
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
3
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
4
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
5
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
9
</div>
</div>
<small>
将6号块插入链首即可。
</small>
</figure>

链表维护比较简单，但如果每个空闲盘块的后继指针都保存在磁盘中，分配和回收可能需要频繁访问磁盘。

因此，接下来需要考虑如何进一步减少管理开销。

## 位示图法（P467～468）

### 基本思想

判断一个磁盘块是否空闲，实际上只需要一个二进制位，并不需要保存完整的磁盘块号。

课件规定：

- 0：空闲。
- 1：已分配。

将所有盘块的状态依次排列，就构成了位示图（Bitmap）。

由于计算机通常按照字或字节处理数据，可以将每32位组织成一个字，形成二维数组。

### 盘块号与行列号的转换

假设字长为8位，盘块号、行号、列号均从0开始。

目标盘块号

为什么是整除和取余？

<figure class="lesson-visual">
  <svg viewBox="0 0 340 192" role="img" aria-label="每格上方为盘块号，下方为占用位。高亮位置给出了盘块号 20 的行和列。">
    <text x="50" y="17" font-size="11" text-anchor="middle" fill="currentColor">0</text>
    <text x="85" y="17" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <text x="120" y="17" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <text x="155" y="17" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <text x="190" y="17" font-size="11" text-anchor="middle" fill="currentColor">4</text>
    <text x="225" y="17" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <text x="260" y="17" font-size="11" text-anchor="middle" fill="currentColor">6</text>
    <text x="295" y="17" font-size="11" text-anchor="middle" fill="currentColor">7</text>
    <text x="15" y="46" font-size="11" text-anchor="middle" fill="currentColor">0</text>
    <rect x="33" y="25" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="50" y="39" font-size="9" text-anchor="middle" fill="currentColor">0</text>
    <text x="50" y="53" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="68" y="25" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="85" y="39" font-size="9" text-anchor="middle" fill="currentColor">1</text>
    <text x="85" y="53" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="103" y="25" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="120" y="39" font-size="9" text-anchor="middle" fill="currentColor">2</text>
    <text x="120" y="53" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="138" y="25" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="155" y="39" font-size="9" text-anchor="middle" fill="currentColor">3</text>
    <text x="155" y="53" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="173" y="25" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="190" y="39" font-size="9" text-anchor="middle" fill="currentColor">4</text>
    <text x="190" y="53" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="208" y="25" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="225" y="39" font-size="9" text-anchor="middle" fill="currentColor">5</text>
    <text x="225" y="53" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="243" y="25" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="260" y="39" font-size="9" text-anchor="middle" fill="currentColor">6</text>
    <text x="260" y="53" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="278" y="25" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="295" y="39" font-size="9" text-anchor="middle" fill="currentColor">7</text>
    <text x="295" y="53" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <text x="15" y="82" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <rect x="33" y="61" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="50" y="75" font-size="9" text-anchor="middle" fill="currentColor">8</text>
    <text x="50" y="89" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="68" y="61" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="85" y="75" font-size="9" text-anchor="middle" fill="currentColor">9</text>
    <text x="85" y="89" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="103" y="61" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="120" y="75" font-size="9" text-anchor="middle" fill="currentColor">10</text>
    <text x="120" y="89" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="138" y="61" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="155" y="75" font-size="9" text-anchor="middle" fill="currentColor">11</text>
    <text x="155" y="89" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="173" y="61" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="190" y="75" font-size="9" text-anchor="middle" fill="currentColor">12</text>
    <text x="190" y="89" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="208" y="61" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="225" y="75" font-size="9" text-anchor="middle" fill="currentColor">13</text>
    <text x="225" y="89" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="243" y="61" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="260" y="75" font-size="9" text-anchor="middle" fill="currentColor">14</text>
    <text x="260" y="89" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="278" y="61" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="295" y="75" font-size="9" text-anchor="middle" fill="currentColor">15</text>
    <text x="295" y="89" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <text x="15" y="118" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="33" y="97" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="50" y="111" font-size="9" text-anchor="middle" fill="currentColor">16</text>
    <text x="50" y="125" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="68" y="97" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="85" y="111" font-size="9" text-anchor="middle" fill="currentColor">17</text>
    <text x="85" y="125" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="103" y="97" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="120" y="111" font-size="9" text-anchor="middle" fill="currentColor">18</text>
    <text x="120" y="125" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="138" y="97" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="155" y="111" font-size="9" text-anchor="middle" fill="currentColor">19</text>
    <text x="155" y="125" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="173" y="97" width="34" height="35" rx="2" fill="#4D85D4" fill-opacity="0.85" stroke="#8191A3" stroke-width=".6"/>
    <text x="190" y="111" font-size="9" text-anchor="middle" fill="white">20</text>
    <text x="190" y="125" font-size="11" font-weight="bold" text-anchor="middle" fill="white">0</text>
    <rect x="208" y="97" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="225" y="111" font-size="9" text-anchor="middle" fill="currentColor">21</text>
    <text x="225" y="125" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="243" y="97" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="260" y="111" font-size="9" text-anchor="middle" fill="currentColor">22</text>
    <text x="260" y="125" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="278" y="97" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="295" y="111" font-size="9" text-anchor="middle" fill="currentColor">23</text>
    <text x="295" y="125" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <text x="15" y="154" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <rect x="33" y="133" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="50" y="147" font-size="9" text-anchor="middle" fill="currentColor">24</text>
    <text x="50" y="161" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="68" y="133" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="85" y="147" font-size="9" text-anchor="middle" fill="currentColor">25</text>
    <text x="85" y="161" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="103" y="133" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="120" y="147" font-size="9" text-anchor="middle" fill="currentColor">26</text>
    <text x="120" y="161" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="138" y="133" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="155" y="147" font-size="9" text-anchor="middle" fill="currentColor">27</text>
    <text x="155" y="161" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="173" y="133" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="190" y="147" font-size="9" text-anchor="middle" fill="currentColor">28</text>
    <text x="190" y="161" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="208" y="133" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="225" y="147" font-size="9" text-anchor="middle" fill="currentColor">29</text>
    <text x="225" y="161" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <rect x="243" y="133" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="260" y="147" font-size="9" text-anchor="middle" fill="currentColor">30</text>
    <text x="260" y="161" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">1</text>
    <rect x="278" y="133" width="34" height="35" rx="2" fill="#888888" fill-opacity="0.07" stroke="#8191A3" stroke-width=".6"/>
    <text x="295" y="147" font-size="9" text-anchor="middle" fill="currentColor">31</text>
    <text x="295" y="161" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">0</text>
    <text x="170" y="185" font-size="10" text-anchor="middle" fill="currentColor">每格上方为盘块号，下方为占用状态</text>
  </svg>
  <figcaption>每格上方为盘块号，下方为占用位。高亮位置给出了盘块号 20 的行和列。</figcaption>
</figure>

因为每一行有n个位，前面完整的i行一共有 i×n 个盘块，再加上当前行的j个位，就得到目标盘块号。

因此，PPT第468页给出的公式为：

$$
\boxed{b=i\times n+j}
$$

反向转换：

$$
i=\lfloor b/n\rfloor,\qquad j=b\bmod n
$$

这与分页系统计算页号和页内偏移的思想完全相同。

**特别注意：课件从0编号，教材原作业采用从1编号的公式。**

| 编号方式 | 盘块号计算 |
|---|---|
| 从0开始 | $b=in+j$ |
| 从1开始 | $b=(i-1)n+j$ |

不要混用。

### 位示图自身占用多少空间？

11月23日课堂原例：磁盘容量256GB，盘块大小4KB。

首先计算磁盘块数量：

$$
N=\frac{2^{38}}{2^{12}}=2^{26}
$$

每个磁盘块只需要一个二进制位，因此位示图大小为：

$$
\frac{2^{26}}8=2^{23}B=8MB
$$

通用公式：

$$
\boxed{位示图字节数=\left\lceil\frac{盘块数}{8}\right\rceil}
$$

如果题目要求计算机器字数，则除以机器字长后向上取整，而不是除以8。

---

## UNIX成组链接法（P469～470）

这是老师在11月23日课堂上花费较多时间讲解的难点。

### 为什么引入成组链接？

假设系统使用一个栈保存所有空闲盘块号。

分配磁盘块时直接出栈，回收磁盘块时直接入栈，非常方便。

但如果磁盘中有1000万个空闲块，每个块号占4B，那么整个栈需要约40MB空间。磁盘越大，管理开销越大。

UNIX的解决方案是：**将一个大栈拆成多个小组，只把栈顶的一组放在内存中，其他组存放在空闲磁盘块中。**

传统UNIX每组通常保存100个块号。

### 各组之间如何连接？

以下简化例子设每组最多存放4个块号。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 231" role="img" aria-label="35 号空闲块记录下一组块号，直到上一组耗尽时才被弹出。">
    <text x="60" y="15" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">内存栈</text>
    <rect x="15" y="31" width="90" height="36" stroke="#6489B6" fill="#6489B6" fill-opacity=".15"/>
    <text x="60" y="53" text-anchor="middle" font-size="13" fill="currentColor">17</text>
    <rect x="15" y="67" width="90" height="36" stroke="#6489B6" fill="#6489B6" fill-opacity=".15"/>
    <text x="60" y="89" text-anchor="middle" font-size="13" fill="currentColor">35</text>
    <text x="60" y="120" text-anchor="middle" font-size="10" fill="currentColor">35最后出栈</text>
    <text x="185" y="15" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">35号盘块</text>
    <rect x="140" y="31" width="90" height="36" stroke="#29966D" fill="#29966D" fill-opacity=".13"/>
    <text x="185" y="53" text-anchor="middle" font-size="13" fill="currentColor">23</text>
    <rect x="140" y="67" width="90" height="36" stroke="#29966D" fill="#29966D" fill-opacity=".13"/>
    <text x="185" y="89" text-anchor="middle" font-size="13" fill="currentColor">21</text>
    <rect x="140" y="103" width="90" height="36" stroke="#29966D" fill="#29966D" fill-opacity=".13"/>
    <text x="185" y="125" text-anchor="middle" font-size="13" fill="currentColor">20</text>
    <rect x="140" y="139" width="90" height="36" stroke="#29966D" fill="#29966D" fill-opacity=".13"/>
    <text x="185" y="161" text-anchor="middle" font-size="13" fill="currentColor">18</text>
    <text x="290" y="110" text-anchor="middle" font-size="11" fill="currentColor">18号盘块</text>
    <rect x="248" y="121" width="84" height="60" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".12"/>
    <text x="290" y="145" text-anchor="middle" font-size="11" fill="currentColor">下一组</text>
    <text x="290" y="163" text-anchor="middle" font-size="11" fill="currentColor">空闲块号</text>
    <path d="M105 85 H122 V49 H140 m-5 -4 l5 4 l-5 4 M230 157 H248 m-5 -4 l5 4 l-5 4" stroke="#C18845" stroke-width="2" fill="none"/>
    <text x="170" y="213" text-anchor="middle" font-size="11" fill="currentColor">每组最后出栈的盘块保存下一组信息</text>
  </svg>
  <figcaption>35 号空闲块记录下一组块号，直到上一组耗尽时才被弹出。</figcaption>
</figure>

这里最巧妙的设计是：35号块既是一个可以分配给文件的空闲盘块，同时暂时保存了下一组的空闲块号。

所以不需要为管理数据永久占用大量额外磁盘空间。

### 分配与回收的四种情况

考试最容易考两个特殊情况：

**分配最后一个盘块：先读下一组，再分配该盘块。**

**回收时栈满：先将原栈写入回收盘块，再将回收盘块号入栈。**

两种操作恰好互为逆过程。

正常情况下，分配和回收只需要进行内存栈操作；只有跨组时才需要访问磁盘，因此I/O开销较小。这也是成组链接法相较于普通空闲盘块链的主要优势。

老师还联系了正常关机的重要性：如果内存中更新后的空闲盘块管理信息尚未写回磁盘，突然断电可能导致文件系统的管理信息不一致。

---

## 文件共享（P471～474）

### 基于索引结点的共享：硬链接

前面学习inode时，文件名和文件属性是分开存储的。

既然目录项只是通过inode编号指向文件，那么完全可以让多个目录项指向同一个inode，从而实现文件共享。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 159" role="img" aria-label="PPT第471页原例：两个文件名指向同一个inode。">
    <rect x="5" y="17" width="110" height="47" rx="4" fill="#6489B6" fill-opacity=".14" stroke="#6489B6"/>
    <text x="60" y="36" font-size="12" text-anchor="middle" fill="currentColor">passwd.txt</text>
    <text x="60" y="53" font-size="10" text-anchor="middle" fill="currentColor">inode 14</text>
    <rect x="5" y="87" width="110" height="47" rx="4" fill="#6489B6" fill-opacity=".14" stroke="#6489B6"/>
    <text x="60" y="106" font-size="12" text-anchor="middle" fill="currentColor">pwd.txt</text>
    <text x="60" y="123" font-size="10" text-anchor="middle" fill="currentColor">inode 14</text>
    <rect x="152" y="52" width="82" height="56" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".14"/>
    <text x="193" y="74" text-anchor="middle" font-size="12" fill="currentColor">inode 14</text>
    <text x="193" y="94" text-anchor="middle" font-size="11" fill="currentColor">count=2</text>
    <path d="M115 40 H132 V80 H152 M115 110 H132 V80 M234 80 H254" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="254" y="52" width="81" height="56" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".14"/>
    <text x="294" y="84" text-anchor="middle" font-size="11" fill="currentColor">文件数据</text>
  </svg>
  <figcaption>PPT第471页原例：两个文件名指向同一个inode。</figcaption>
</figure>

这两个名字不是两个独立的文件，而是同一个文件的两个目录入口。

因此，通过其中任意一个名字修改文件内容，通过另一个名字也能读取修改后的内容。

### 为什么UNIX不直接删除文件？（P473）

假设有两个硬链接指向同一个文件。如果删除其中一个名字时直接回收文件的磁盘块，那么另一个名字就无法正常访问文件了。

所以inode需要维护硬链接计数。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>passwd.txt</strong></div>
    <div class="lesson-flow-node"><strong>pwd.txt</strong></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>两个文件名指向同一个 inode</div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>inode</strong><small>硬链接计数 = 2</small></div>
  </div>
  <figcaption>删除其中一个名字后，硬链接计数减为 1，另一个名字仍能访问内容。</figcaption>
</figure>

Linux中的 `rm` 删除的是目录入口，其底层涉及 `unlink` 等操作。只有硬链接计数为0，并且没有其他打开引用时，文件占用的空间才能真正被回收。

后一个条件是对课件简化模型的补充。

### 基于符号链的共享：软链接（P474）

硬链接直接指向目标inode，而软链接是一个单独的特殊文件，其内容是目标文件的路径名。

例如：

```bash
ln A.txt B.txt
ln -s A.txt C.txt
```

第一条创建硬链接，第二条创建软链接。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 226" role="img" aria-label="B是A的硬链接，C是指向A的软链接。">
    <rect x="5" y="8" width="85" height="37" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".14"/>
    <text x="47" y="31" font-size="12" text-anchor="middle" fill="currentColor">A.txt</text>
    <rect x="5" y="68" width="85" height="37" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".14"/>
    <text x="47" y="91" font-size="12" text-anchor="middle" fill="currentColor">B.txt</text>
    <rect x="5" y="155" width="85" height="37" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".14"/>
    <text x="47" y="178" font-size="12" text-anchor="middle" fill="currentColor">C.txt</text>
    <rect x="132" y="35" width="85" height="44" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".15"/>
    <text x="174" y="54" font-size="11" text-anchor="middle" fill="currentColor">inode 100</text>
    <text x="174" y="70" font-size="10" text-anchor="middle" fill="currentColor">count=2</text>
    <path d="M90 26 H110 V57 H132 M90 86 H110 V57 M217 57 H253" stroke="#8191A3" fill="none" stroke-width="1.5"/>
    <rect x="253" y="35" width="82" height="44" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".15"/>
    <text x="294" y="61" font-size="11" text-anchor="middle" fill="currentColor">文件内容</text>
    <rect x="132" y="147" width="85" height="52" rx="4" stroke="#C18845" fill="#C18845" fill-opacity=".12"/>
    <text x="174" y="165" font-size="11" text-anchor="middle" fill="currentColor">独立inode</text>
    <text x="174" y="185" font-size="10" text-anchor="middle" fill="currentColor">路径：A.txt</text>
    <path d="M90 173 H132 M174 147 V120 H47 V45 m-4 6 l4 -6 l4 6" stroke="#C18845" stroke-dasharray="4 3" fill="none" stroke-width="1.5"/>
  </svg>
  <figcaption>B是A的硬链接，C是指向A的软链接。</figcaption>
</figure>

如果删除A.txt：

- B.txt仍然可以访问原文件，因为它直接指向inode。
- C.txt无法通过原路径找到A.txt，成为失效的符号链接。

虽然B.txt仍然存在，但软链接C中保存的是A.txt这个路径，而不是目标inode编号。

| 比较 | 硬链接 | 软链接 |
|---|---|---|
| 指向对象 | 目标inode | 目标路径 |
| 是否有独立inode | 否，共用目标inode | 有 |
| 是否增加目标硬链接计数 | 是 | 否 |
| 删除原文件名后 | 仍可访问数据 | 原路径不存在时失效 |
| 跨文件系统 | 通常不支持 | 支持 |

课堂中老师用Windows快捷方式帮助理解软链接，但也指出两者的具体实现并不相同。

---

## 数据一致性控制：事务机制（P475～477）

### 为什么需要事务？

PPT第475页举了一个成绩处理程序的例子。

程序需要同时修改两个文件：一个记录学生成绩，另一个记录是否及格。

假设原成绩为50分，现在修改为70分。

| 执行阶段 | grades.txt | details.txt |
| --- | --- | --- |
| 修改前 | 50分 | 不及格 |
| 修改第一个文件 | 70分 | 不及格 |
| 修改第二个文件 | 70分 | 及格 |

如果执行到第二行时突然断电，两个文件的数据就不一致了。

解决方法是将多个相关操作组织成一个事务（Transaction）。

事务是一系列相关数据项的读写操作。它要求相关修改在逻辑上具备原子性，即要么全部完成，要么全部撤销。

### 如何利用日志实现事务？

操作系统设置事务日志LOG，按照时间顺序记录事务执行过程，并将日志存放在稳定存储器中。

日志包含四类记录：

| 日志类型 | 含义 |
|---|---|
| 开始 | 事务开始执行 |
| 读写 | 记录数据访问与修改 |
| 托付（Commit） | 事务正常完成 |
| 夭折（Abort） | 事务异常终止 |

其中修改记录需要保存四项信息：

`事务名、数据项名、旧值、新值`

例如：

```text
<T1, 开始>
<T1, grade, 50, 70>
<T1, passed, 0, 1>
<T1, 托付>
```

为什么必须保存旧值和新值？

因为发生故障后，系统可能需要将已经修改的数据恢复成旧值，也可能需要将尚未持久化的数据重新写成新值。

所以必须遵循课件强调的原则：**先写事务日志，再修改数据。**

否则如果数据已经修改，但用于恢复的日志尚未写入，突然断电时系统就不知道原来的数据是什么。

## Undo与Redo（P478）

崩溃恢复时，系统首先检查事务是否具有托付记录。

| 崩溃前的日志 | 恢复后的成绩和状态 |
| --- | --- |
| T1 开始，grade：50 → 70，passed：0 → 1，尚未提交 | Undo。grade = 50，passed = 0。 |
| 同样两项修改，随后记录 T1 提交 | Redo。grade = 70，passed = 1。 |

理解起来并不复杂：

- 没有托付记录：说明事务未正常完成，Undo恢复旧值。
- 有托付记录：说明事务逻辑上已经完成，Redo确保新值真正写入。

不能认为只要执行了文件修改操作，就一定保证修改结果最终被保留。未提交的事务完全可能被Undo撤销。

---

## 检查点机制（P479）

如果系统已经连续运行了一个月，产生了数百万条事务日志，崩溃后难道还要从第一条事务开始执行Redo吗？

实际上，早期已经提交的事务，其数据可能早就写入磁盘，再进行Redo没有必要。

因此，操作系统设置检查点（Checkpoint），定期将日志和被修改的数据刷新到稳定存储器。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 190" role="img" aria-label="按检查点与提交时刻判断崩溃后哪些事务要撤销或重做。">
    <path d="M40 156 H326 m-7 -5 l7 5 l-7 5" stroke="#8191A3" fill="none" stroke-width="1.5"/>
    <path d="M151 24 V156" stroke="#29966D" stroke-dasharray="5 3" stroke-width="1.8"/>
    <text x="151" y="16" font-size="11" text-anchor="middle" fill="#29966D">检查点</text>
    <path d="M298 24 V156" stroke="#C84646" stroke-dasharray="5 3" stroke-width="1.8"/>
    <text x="298" y="16" font-size="11" text-anchor="middle" fill="#C84646">崩溃</text>
    <text x="9" y="48" font-size="12" fill="currentColor">T1</text>
    <path d="M48 44 H115" stroke="#8191A3" stroke-width="5" stroke-linecap="round"/>
    <circle cx="48" cy="44" r="4" fill="#8191A3"/>
    <circle cx="115" cy="44" r="5" fill="#8191A3"/>
    <text x="81.5" y="34" font-size="11" text-anchor="middle" fill="currentColor">跳过</text>
    <text x="9" y="88" font-size="12" fill="currentColor">T2</text>
    <path d="M99 84 H251" stroke="#4D85D4" stroke-width="5" stroke-linecap="round"/>
    <circle cx="99" cy="84" r="4" fill="#4D85D4"/>
    <circle cx="251" cy="84" r="5" fill="#4D85D4"/>
    <text x="175" y="74" font-size="11" text-anchor="middle" fill="currentColor">Redo</text>
    <text x="9" y="128" font-size="12" fill="currentColor">T3</text>
    <path d="M185 124 H298" stroke="#C18845" stroke-width="5" stroke-linecap="round"/>
    <circle cx="185" cy="124" r="4" fill="#C18845"/>
    <text x="241.5" y="114" font-size="11" text-anchor="middle" fill="currentColor">Undo</text>
    <text x="170" y="177" font-size="11" text-anchor="middle" fill="currentColor">时间</text>
  </svg>
  <figcaption>按检查点与提交时刻判断崩溃后哪些事务要撤销或重做。</figcaption>
</figure>

按照课堂采用的简化检查点模型：

| 事务情况 | 恢复操作 |
|---|---|
| 检查点之前已经托付 | 无需Redo |
| 检查点之后托付 | Redo |
| 崩溃时尚未托付 | Undo |

<figure class="lesson-visual">
  <svg viewBox="0 0 340 205" role="img" aria-label="根据检查点、托付与崩溃的相对时刻，判断各事务是否需要恢复。">
    <path d="M40 176 H330 m-6 -4 l6 4 l-6 4" stroke="#8191A3" fill="none"/>
    <path d="M155 28 V176" stroke="#29966D" stroke-dasharray="4 3" stroke-width="1.6"/>
    <text x="155" y="17" text-anchor="middle" font-size="11" fill="currentColor">检查点</text>
    <path d="M302 28 V176" stroke="#C84646" stroke-dasharray="4 3" stroke-width="1.6"/>
    <text x="302" y="17" text-anchor="middle" font-size="11" fill="currentColor">崩溃</text>
    <text x="8" y="51" font-size="12" fill="currentColor">T1</text>
    <path d="M43 47 H109" stroke="#6489B6" stroke-width="4" stroke-linecap="round"/>
    <circle cx="43" cy="47" r="4" fill="#6489B6"/>
    <circle cx="109" cy="47" r="5" fill="#6489B6"/>
    <text x="109" y="38" font-size="10" text-anchor="middle" fill="currentColor">托付</text>
    <text x="8" y="87" font-size="12" fill="currentColor">T2</text>
    <path d="M80 83 H225" stroke="#6489B6" stroke-width="4" stroke-linecap="round"/>
    <circle cx="80" cy="83" r="4" fill="#6489B6"/>
    <circle cx="225" cy="83" r="5" fill="#6489B6"/>
    <text x="225" y="74" font-size="10" text-anchor="middle" fill="currentColor">托付</text>
    <text x="8" y="123" font-size="12" fill="currentColor">T3</text>
    <path d="M108 119 H302" stroke="#6489B6" stroke-width="4" stroke-linecap="round"/>
    <circle cx="108" cy="119" r="4" fill="#6489B6"/>
    <text x="8" y="159" font-size="12" fill="currentColor">T4</text>
    <path d="M184 155 H302" stroke="#6489B6" stroke-width="4" stroke-linecap="round"/>
    <circle cx="184" cy="155" r="4" fill="#6489B6"/>
    <text x="170" y="196" font-size="11" text-anchor="middle" fill="currentColor">时间</text>
  </svg>
  <figcaption>根据检查点、托付与崩溃的相对时刻，判断各事务是否需要恢复。</figcaption>
</figure>

检查点的价值是缩小恢复范围，提高系统故障后的恢复速度。

这里有一个需要辨析的细节：如果未提交的事务跨越检查点，Undo仍可能需要使用检查点之前的相关日志。因此PPT中“仅对最后一个检查点后的记录进行处理”属于简化表述，不能理解为检查点之前的日志在任何情况下都可以直接丢弃。

---

## 原作业与本校往年题

教材第8章 · 原作业第15题
**1. 某操作系统的磁盘文件空间共有500块，用字长32位的位示图管理盘空间。**

（1）位示图需要多少个字？

（2）第i字第j位对应的块号是多少？

（3）说明申请、归还一个盘块的工作流程。

??? note "展开讲解或参考解"

    （1）每个字能够管理32个磁盘块。

    $$
    \lceil500/32\rceil=\boxed{16\text{ 个字}}
    $$

    共512位，最后12位不对应实际磁盘块，不能分配。

    （2）按照教材从1开始编号的约定：

    $$
    b=(i-1)\times32+j
    $$

    （3）申请时扫描位示图，找到值为0的有效位，计算盘块号并将该位置1。

    回收时根据盘块号计算相应字号和位号，将该位清0。

2022—2023学年A卷 · 选择题13
**2. 一个磁盘有2个磁盘片，每个磁盘片正反面共有120个磁道，每个磁道有64个扇区，每个磁盘块为1个扇区。求位示图尺寸。**

??? note "展开讲解或参考解"

    每片磁盘的正反面合计120个磁道，题意已经计入两个盘面，不需要再乘2。

    $$
    N=2\times120\times64=15360
    $$

    15360个盘块需要15360位，换算成字节：

    $$
    15360/8=\boxed{1920B}
    $$

    注意位示图的基本单位是bit，而不是Byte。

2022—2023学年A卷 · 简答题4
**3. 简述磁盘空闲空间管理中成组链接法的设计思想。**

??? note "展开讲解或参考解"

    将空闲盘块号分组存放，采用链栈连接各组，并将栈顶组读入内存。

    分配时从内存栈出栈，若为最后一个块号，则先将该盘块中的下一组信息读入内存，再分配该块。

    回收时将块号入栈，若栈满，则先将原栈内容写入被回收盘块，再清空栈并将该块号入栈。

    该方法减少了内存占用及磁盘I/O，提高了分配和回收效率。

教材第8章 · 原作业第20题（第五章P411已讲解）
**4. 何谓提前读和延迟写？**

??? note "展开讲解或参考解"

    提前读：在读取当前磁盘块时，预先将预计即将访问的后续磁盘块读入缓冲区，以减少后续磁盘I/O等待。

    延迟写：先将修改后的数据保存在缓冲区中，之后再择机写回磁盘，从而合并多次写操作，减少磁盘I/O。

---

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

空闲表法中，每个空闲表项通常对应（ ）。

*来源：P465*

- A. 一个文件
- B. 一组连续空闲磁盘块
- C. 一个已分配的磁盘块
- D. 一个进程

??? note "展开答案"

    **参考答案：** B · 一组连续空闲磁盘块

    空闲表记录空闲区的首块号及连续空闲块数。

### 自测 2 { #self-2 }

课件位示图中某位为0，表示对应磁盘块（ ）。

*来源：P467*

- A. 空闲
- B. 已分配
- C. 损坏
- D. 正在读写

??? note "展开答案"

    **参考答案：** A · 空闲

    本课程采用0表示空闲、1表示已分配。

### 自测 3 { #self-3 }

某磁盘共有1000个磁盘块，用32位机器字构造位示图，至少需要多少个机器字？

*来源：原作业第15题变式*

- A. 31
- B. 125
- C. 30
- D. 32

??? note "展开答案"

    **参考答案：** D · 32

    1000÷32=31.25，向上取整为32个字。

### 自测 4 { #self-4 }

字长32位，盘块号、行号和列号均从0开始。75号盘块对应的行列号为（ ）。

*来源：P468*

- A. 第3行第11列
- B. 第2行第10列
- C. 第2行第11列
- D. 第3行第12列

??? note "展开答案"

    **参考答案：** C · 第2行第11列

    75=2×32+11，因此行号2，列号11。

### 自测 5 { #self-5 }

某磁盘容量128GB，盘块大小4KB，采用位示图记录空闲状态，位示图大小为（ ）。

*来源：11月23日课堂例题变式*

- A. 4MB
- B. 32MB
- C. 16MB
- D. 8MB

??? note "展开答案"

    **参考答案：** A · 4MB

    盘块数为2^37÷2^12=2^25，需要2^25位，即2^22字节=4MB。

### 自测 6 { #self-6 }

有关成组链接法的说法错误的是（ ）。

*来源：2021—2022学年B卷选择题14*

- A. 采用栈的思想分配和回收空闲盘块
- B. 需要若干磁盘块保存空闲块信息，因此存储空间浪费严重
- C. 多数分配和回收操作在内存中完成，I/O量小
- D. 每组中的空闲块信息在分配回收过程中可能改变

??? note "展开答案"

    **参考答案：** B · 需要若干磁盘块保存空闲块信息，因此存储空间浪费严重

    组信息利用空闲磁盘块存储，这些块在读取组信息后仍可分配给文件，并不存在严重的永久空间浪费。

### 自测 7 { #self-7 }

成组链接法分配内存栈中的最后一个盘块号时，应当（ ）。

*来源：P470、课堂重点*

- A. 直接分配，宣布磁盘已满
- B. 将该盘块号重新入栈
- C. 清空磁盘全部空闲链
- D. 先读取该块中保存的下一组信息，再分配该盘块

??? note "展开答案"

    **参考答案：** D · 先读取该块中保存的下一组信息，再分配该盘块

    必须先保留下一组信息，否则分配后写入文件可能覆盖整个下一组。

### 自测 8 { #self-8 }

成组链接法中，内存空闲盘块号栈已满，此时回收77号盘块，正确操作是（ ）。

*来源：P470、课堂重点*

- A. 拒绝回收77号块
- B. 直接覆盖栈顶元素
- C. 将原栈整组信息写入77号块，清空原栈后将77入栈
- D. 将77追加到磁盘文件的数据块链

??? note "展开答案"

    **参考答案：** C · 将原栈整组信息写入77号块，清空原栈后将77入栈

    刚回收的77号块用于保存原来的一组块号，并成为新组的链接块。

### 自测 9 { #self-9 }

文件f1的硬链接为f2，两个进程分别独立打开f1和f2。以下哪些叙述正确？
Ⅰ. 两者读写指针位置始终相同。
Ⅱ. 两者共享同一个内存索引结点。
Ⅲ. 各自的文件描述符指向各自用户打开文件表中的一项。

*来源：2022年B卷选择题2，修正原卷选项笔误*

- A. 仅Ⅰ
- B. 仅Ⅱ、Ⅲ
- C. 仅Ⅰ、Ⅱ
- D. Ⅰ、Ⅱ、Ⅲ

??? note "展开答案"

    **参考答案：** B · 仅Ⅱ、Ⅲ

    硬链接共享inode，但独立的open操作通常具有各自的读写偏移和打开文件表项。

### 自测 10 { #self-10 }

A有硬链接B及指向路径A的软链接C。删除A且没有重新建立同名文件后，下列说法正确的是（ ）。

*来源：P471～474*

- A. B仍可访问原文件，C成为失效链接
- B. B和C都失效
- C. B失效，C仍可访问
- D. B和C都能正常访问原文件

??? note "展开答案"

    **参考答案：** A · B仍可访问原文件，C成为失效链接

    硬链接直接指向inode，软链接则需要通过原路径找到目标。

### 自测 11 { #self-11 }

有了事务机制的保护，只要修改了文件数据，就能保证该修改最终被保留。

*来源：2014—2015学年A卷判断题9*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    未托付事务的修改可能在崩溃恢复时被Undo撤销。

### 自测 12 { #self-12 }

事务机制要求在实际修改数据之前，首先（ ）。

*来源：P476*

- A. 删除旧值
- B. 关闭文件系统
- C. 将事务修改记录写入日志
- D. 执行Redo

??? note "展开答案"

    **参考答案：** C · 将事务修改记录写入日志

    先写日志，使系统在崩溃后能够取得必要的旧值和新值。

### 自测 13 { #self-13 }

事务T1已经修改部分数据，但没有托付记录，此时系统崩溃。恢复时应执行（ ）。

*来源：P478*

- A. Redo，将数据置为新值
- B. 忽略该事务
- C. 强制提交T1
- D. Undo，将数据恢复为旧值

??? note "展开答案"

    **参考答案：** D · Undo，将数据恢复为旧值

    无托付记录说明事务未正常完成，需要撤销修改。

### 自测 14 { #self-14 }

采用课件简化检查点模型。T1在最后一个检查点前已托付，T2在检查点后已托付，T3在系统崩溃时尚未托付。恢复时应当（ ）。

*来源：P479、11月23日课堂笔记*

- A. 跳过T1，Redo T2，Undo T3
- B. Redo T1、T2、T3
- C. Undo T1、T2，Redo T3
- D. 跳过全部事务

??? note "展开答案"

    **参考答案：** A · 跳过T1，Redo T2，Undo T3

    检查点前已提交的数据已经刷盘，后续已提交事务需要重做，未提交事务需要撤销。


*讲解整理自《开始操作系统复习》“第六章第四节：文件存储空间管理、文件共享与数据一致性”。课件页码沿用阅读版合订本。*
