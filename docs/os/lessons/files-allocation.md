---
title: 外存分配、FAT 与 UNIX 混合索引
course: 操作系统
kind: knowledge
---

# 外存分配、FAT 与 UNIX 混合索引

[返回本章速查](../files.md) · [资料与覆盖](../sources.md)

## 磁盘块与连续分配（P433～435）

### 为什么要划分磁盘块？

磁盘虽然在物理上划分为扇区，但文件系统一般不会直接以单个字节为单位分配磁盘空间，而是将一定数量的扇区组织成磁盘块（在FAT中称为簇）。

例如扇区大小512B，磁盘块大小4KB，那么每个磁盘块就包含8个扇区。

磁盘格式化涉及设置磁盘块大小和建立相应的块编号。操作系统后续只需要管理这些编号，就能够管理磁盘空间。

这与第四章将物理内存划分为页框的思想非常相似。

### 连续分配

最直接的文件存储方法，就是为文件分配一组连续的磁盘块。

<figure class="lesson-visual lesson-flow">
<div class="lesson-flow-node lesson-flow-focus"><strong>文件 A 的目录项</strong><small>首块号：3，长度：4 块</small></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>用首块号和长度定位</div>
<div class="lesson-flow-row"><div class="lesson-flow-node">物理块 3</div><div class="lesson-flow-node">物理块 4</div><div class="lesson-flow-node">物理块 5</div><div class="lesson-flow-node">物理块 6</div></div>
<figcaption>连续分配。逻辑块 0、1、2、3 依次对应物理盘块 3、4、5、6。</figcaption>
</figure>

由于文件的所有盘块连续，目录项只需要记录首块号和文件长度，就可以确定文件占用的全部磁盘块。

设首块号为 S，要访问文件第 i 号逻辑块（编号从0开始），则物理块号为：

$$
\boxed{B_i=S+i}
$$

例如上图中，访问文件A的第2号逻辑块，直接计算3＋2＝5。

因此，连续分配既支持顺序存取，也支持随机存取，而且机械磁盘读取连续盘块时不需要频繁寻道。

但它存在两个问题：

- 文件创建时需要预先确定分配空间，后续增长比较困难。
- 即使磁盘总空闲空间足够，也可能找不到足够大的连续空闲区，即外部碎片问题。

这与第四章动态分区分配遇到的问题基本一致，因此也可以采用类似的解决思路：**离散分配。**

## 隐式链接分配（P436～438）

### 如何将离散的磁盘块组织成一个文件？

假设文件A需要三个磁盘块，但磁盘中只有4、6、11号块空闲。

虽然它们不连续，但完全可以采用数据结构中的单链表，把这些盘块连接起来。

<figure class="lesson-visual lesson-flow">
<div class="lesson-flow-node"><strong>文件目录</strong><small>首块号：4</small></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
<div class="lesson-flow-node">盘块 4 · 指针：6</div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
<div class="lesson-flow-node">盘块 6 · 指针：11</div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
<div class="lesson-flow-node">盘块 11 · 指针：EOF</div>
<figcaption>隐式链接。每到一个盘块才读出指向下一块的指针。</figcaption>
</figure>

每个盘块内部存储文件内容及下一个盘块的编号。

这就是隐式链接。之所以称为隐式，是因为链表指针分散存放在各个数据块内部。

当文件需要增长时，只要找到任意一个空闲磁盘块，将它连接到链尾即可，不要求物理连续。

### 为什么隐式链接不适合随机存取？

假设需要读取文件的第100号逻辑块。

系统只有首块号，不知道第100号逻辑块具体位于磁盘哪个位置。因此必须先读取第0号逻辑块，取得下一个盘块的地址，再读取第1号逻辑块，如此一直寻找。

每一次寻找都可能涉及真正的磁盘I/O操作，效率很低。

此外，如果中间某个盘块的指针损坏，后续整个链表都可能无法访问。

于是产生了一个改进思路：能否把所有分散在数据块中的指针集中存放？

这就是FAT。

---

## 显式链接分配与FAT（P439～442）

### FAT的基本原理（P439）

FAT（File Allocation Table，文件分配表）本质上是一个数组。

数组下标表示当前磁盘块号，数组元素的值表示下一个磁盘块号。

PPT第439页原例：

文件A占用4、6、11号磁盘块，文件B占用9、10、5号磁盘块。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>文件 A 目录项</strong><small>首块号 4</small></div>
    <div class="lesson-flow-node"><strong>文件 B 目录项</strong><small>首块号 9</small></div>
  </div>
  <figcaption>目录项给出首块号，接下来用文件分配表（FAT）查每一块的后继块号。</figcaption>
</figure>

| 数组下标（盘块号） | FAT表项（后继块号） | 所属文件 |
| --- | --- | --- |
| 4 | 6 | A |
| 5 | EOF | B |
| 6 | 11 | A |
| 9 | 10 | B |
| 10 | 5 | B |
| 11 | EOF | A |

<div class="lesson-lab" data-lesson-steps aria-label="沿 FAT 查找文件 A 的第 2 号逻辑块">
  <p><strong>沿 FAT 查找文件 A 的第 2 号逻辑块</strong>。在 FAT 表里沿后继块号走。</p>

  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p>目录项给出首块号 4，所以逻辑块 0 在物理块 4。</p><div class="lesson-pills"><span>目录</span> → <span>4</span></div></div>
  <div class="lesson-step" data-step><p>读 FAT[4] = 6，所以逻辑块 1 在物理块 6。</p><div class="lesson-pills"><span>目录</span> → <span>4</span> → <span>6</span></div></div>
  <div class="lesson-step" data-step><p>读 FAT[6] = 11，找到逻辑块 2。FAT[11] = EOF，说明这是最后一块。</p><div class="lesson-pills"><span>目录</span> → <span>4</span> → <span>6</span> → <span>11</span> → <span>EOF</span></div></div>
</div>

文件 B 可同样追踪：目录 → 9 → 10 → 5 → EOF。

例如读取文件A的第2号逻辑块：

```text
首块号 = 4
FAT[4] = 6
FAT[6] = 11
```

所以目标数据存放在11号磁盘块。

与隐式链接不同，FAT可以被加载或缓存在内存中。寻找后继盘块时，只需要查询FAT，而不必逐个读取中间的数据块。

因此，按照本课程的分类：

- 隐式链接不支持记录的直接存取。
- 显式链接支持记录的直接存取。

但FAT仍然具有链表性质，需要沿链查找，并不像连续分配那样可以通过一次加法直接得到目标块号。

### FAT12、FAT16、FAT32的含义（P440）

11月19日课堂上，老师重点解释了这些数字的含义。

FAT16中的16，不是指16MB磁盘，也不是指16KB磁盘块，而是表示每个FAT表项占16位。

由于16位二进制数可以表示 $2^{16}$ 种不同的编号，所以按照课件的理论模型，可以管理64K个磁盘块。

| 类型 | 每个表项大小 | 理论最大表项数 |
|---|---:|---:|
| FAT12 | 12bit＝1.5B | 4096 |
| FAT16 | 16bit＝2B | 65536 |
| FAT32 | 32bit＝4B | $2^{32}$ |

FAT12每项只有1.5字节，如何存储？

实际上可以使用连续3个字节存放两个12位表项，这样就不需要浪费额外的空间。

### FAT容量公式的推导（P441）

这里必须区分两个完全不同的量：

**FAT表本身有多大？FAT能够管理的磁盘空间有多大？**

假设磁盘有 N 个盘块，每个盘块大小为 B，每个FAT表项大小为 S。

因为每个盘块对应一个FAT表项，所以：

$$
\boxed{FAT表大小=N\times S}
$$

而磁盘由N个盘块组成，每块有B字节：

$$
\boxed{磁盘容量=N\times B}
$$

例如FAT16，盘块大小4KB：

按课件模型，65536 个表项 × 2 B = **128 KiB 的 FAT 表**。65536 个磁盘块 × 4 KiB = **256 MiB 的可管理空间**。

按照PPT第441页的理论计算口径：

| 类型 | FAT表大小 | 块大小 | 管理容量 |
|---|---:|---:|---:|
| FAT12 | 6KB | 512B | 2MB |
| FAT12 | 6KB | 1KB | 4MB |
| FAT16 | 128KB | 1KB | 64MB |
| FAT16 | 128KB | 4KB | 256MB |
| FAT16 | 128KB | 16KB | 1GB |
| FAT16 | 128KB | 32KB | 2GB |
| FAT16 | 128KB | 64KB | 4GB |
| FAT32 | 16GB | 1KB | 4TB |

实际FAT32表项虽然占32位，但有效簇号使用其中28位，并且存在保留编号等限制。上述表格是课件采用的简化理论模型，考试计算按照题设模型执行。

### 为什么不能单纯增大磁盘块？

观察上表会发现，如果使用FAT16，只要增大磁盘块，就可以在不增加FAT表大小的情况下扩大管理容量。

但这种做法会带来内部碎片。

11月19日课堂笔记记载，老师展示过一个164B的文本文件，在块大小为8KB的磁盘上实际占用了8KB的分配空间。

这个文件需要 1 个 8192 B 的块，其中 164 B 放数据，剩余 **8028 B** 是内部碎片。空间利用率约为 **2.00%**。

计算文件实际占用空间时：

$$
分配块数=\left\lceil\frac{文件大小}{块大小}\right\rceil
$$

向上取整是因为即使文件最后只剩一个字节，也必须为它分配一个完整磁盘块。

老师强调的设计原则是：操作系统必须兼顾管理开销和空间利用率。

增大磁盘块能够减少管理同样容量所需的FAT表项，但会增大小文件的内部碎片；减小磁盘块则可能增加管理开销。

FAT通常还保存备份表，以降低单份FAT损坏带来的风险。

---

## 索引分配（P443～445）

### 为什么还需要索引分配？

FAT虽然将链表集中存放，但读取文件第100号逻辑块时，仍然需要沿着链表依次寻找100次。

能否将文件占用的所有盘块号，直接按照逻辑块号排列在一个数组中？

这就是索引分配。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 238" role="img" aria-label="目录项指向19号索引块，通过逻辑块号直接查到数据所在盘块。">
    <rect x="5" y="8" width="95" height="49" rx="4" stroke="#8191A3" fill="#888888" fill-opacity=".08"/>
    <text x="52" y="27" font-size="12" text-anchor="middle" fill="currentColor">文件目录项</text>
    <text x="52" y="44" font-size="11" text-anchor="middle" fill="currentColor">索引块：19</text>
    <path d="M100 32 H125 m-5 -4 l5 4 l-5 4" stroke="#8191A3" fill="none" stroke-width="1.5"/>
    <text x="171" y="16" font-size="11" text-anchor="middle" fill="currentColor">19号索引块</text>
    <rect x="125" y="22" width="92" height="45" stroke="#8191A3" fill="#6489B6" fill-opacity="0.1"/>
    <text x="171" y="49" font-size="12" text-anchor="middle" fill="currentColor">[0] = 4</text>
    <path d="M217 44 H255 m-5 -4 l5 4 l-5 4" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="255" y="25" width="79" height="39" rx="3" stroke="#8191A3" fill="#29966D" fill-opacity="0.07"/>
    <text x="294" y="41" font-size="11" text-anchor="middle" fill="currentColor">盘块4</text>
    <text x="294" y="55" font-size="10" text-anchor="middle" fill="currentColor">文件数据</text>
    <rect x="125" y="67" width="92" height="45" stroke="#8191A3" fill="#6489B6" fill-opacity="0.1"/>
    <text x="171" y="94" font-size="12" text-anchor="middle" fill="currentColor">[1] = 6</text>
    <path d="M217 89 H255 m-5 -4 l5 4 l-5 4" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="255" y="70" width="79" height="39" rx="3" stroke="#8191A3" fill="#29966D" fill-opacity="0.07"/>
    <text x="294" y="86" font-size="11" text-anchor="middle" fill="currentColor">盘块6</text>
    <text x="294" y="100" font-size="10" text-anchor="middle" fill="currentColor">文件数据</text>
    <rect x="125" y="112" width="92" height="45" stroke="#8191A3" fill="#6489B6" fill-opacity="0.28"/>
    <text x="171" y="139" font-size="12" text-anchor="middle" fill="currentColor">[2] = 11</text>
    <path d="M217 134 H255 m-5 -4 l5 4 l-5 4" stroke="#29966D" stroke-width="1.5" fill="none"/>
    <rect x="255" y="115" width="79" height="39" rx="3" stroke="#29966D" fill="#29966D" fill-opacity="0.22"/>
    <text x="294" y="131" font-size="11" text-anchor="middle" fill="currentColor">盘块11</text>
    <text x="294" y="145" font-size="10" text-anchor="middle" fill="currentColor">文件数据</text>
    <rect x="125" y="157" width="92" height="45" stroke="#8191A3" fill="#6489B6" fill-opacity="0.1"/>
    <text x="171" y="184" font-size="12" text-anchor="middle" fill="currentColor">[3] = 23</text>
    <path d="M217 179 H255 m-5 -4 l5 4 l-5 4" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="255" y="160" width="79" height="39" rx="3" stroke="#8191A3" fill="#29966D" fill-opacity="0.07"/>
    <text x="294" y="176" font-size="11" text-anchor="middle" fill="currentColor">盘块23</text>
    <text x="294" y="190" font-size="10" text-anchor="middle" fill="currentColor">文件数据</text>
    <text x="170" y="222" font-size="11" text-anchor="middle" fill="currentColor">索引下标就是文件的逻辑块号</text>
  </svg>
  <figcaption>目录项指向19号索引块，通过逻辑块号直接查到数据所在盘块。</figcaption>
</figure>

读取第2号逻辑块时，只需查 `index[2]`，立即得到物理块号11。

不需要沿链表寻找前面的磁盘块。

**FAT是一张管理整个文件系统盘块的链接表；索引分配则是为每个文件建立自己的盘块索引表。**

### 单级索引的容量（P444）

假设：

- 磁盘块大小 B＝4KB；
- 每个磁盘块号占用 S＝4B。

一个索引块能够存放多少个盘块号？

$$
N=\frac{B}{S}=\frac{4096}{4}=1024
$$

每个盘块号指向一个4KB数据块，因此一个索引块能够定位1024个数据块：

$$
文件最大容量=1024\times4KB=4MB
$$

通用公式为：

$$
\boxed{单级索引容量=\left\lfloor\frac BS\right\rfloor B}
$$

这里出现两次B，并不是重复计算。

第一次B/S计算一个索引块能装多少个地址；第二次乘B计算这些地址能够指向多少字节的文件数据。

### 二级和多级索引（P445）

如果文件超过4MB，一个索引块已经无法记录全部数据块的地址。

可以将索引表拆分为多个磁盘块，再为这些索引块建立一个上层索引。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 240" role="img" aria-label="二级索引结构示意，省略大量重复分支。">
    <rect x="100" y="5" width="140" height="42" rx="4" fill="#9270C2" fill-opacity=".16" stroke="#9270C2"/>
    <text x="170" y="22" text-anchor="middle" font-size="12" fill="currentColor">一级（主）索引块</text>
    <text x="170" y="37" text-anchor="middle" font-size="10" fill="currentColor">1024个地址</text>
    <path d="M170 47 V62 H58 V77 M170 62 V77 M170 62 H282 V77" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="9" y="77" width="98" height="48" rx="4" fill="#6489B6" fill-opacity=".17" stroke="#6489B6"/>
    <text x="58" y="96" text-anchor="middle" font-size="11" fill="currentColor">下级索引块</text>
    <text x="58" y="113" text-anchor="middle" font-size="10" fill="currentColor">1024个地址</text>
    <path d="M58 125 V144 H30 V158 M58 144 H86 V158" stroke="#8191A3" fill="none"/>
    <rect x="9" y="158" width="42" height="37" rx="3" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="30" y="173" font-size="9" text-anchor="middle" fill="currentColor">数据块</text>
    <text x="30" y="186" font-size="9" text-anchor="middle" fill="currentColor">4KB</text>
    <rect x="65" y="158" width="42" height="37" rx="3" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="86" y="173" font-size="9" text-anchor="middle" fill="currentColor">数据块</text>
    <text x="86" y="186" font-size="9" text-anchor="middle" fill="currentColor">4KB</text>
    <rect x="121" y="77" width="98" height="48" rx="4" fill="#6489B6" fill-opacity=".17" stroke="#6489B6"/>
    <text x="170" y="96" text-anchor="middle" font-size="11" fill="currentColor">下级索引块</text>
    <text x="170" y="113" text-anchor="middle" font-size="10" fill="currentColor">1024个地址</text>
    <path d="M170 125 V144 H142 V158 M170 144 H198 V158" stroke="#8191A3" fill="none"/>
    <rect x="121" y="158" width="42" height="37" rx="3" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="142" y="173" font-size="9" text-anchor="middle" fill="currentColor">数据块</text>
    <text x="142" y="186" font-size="9" text-anchor="middle" fill="currentColor">4KB</text>
    <rect x="177" y="158" width="42" height="37" rx="3" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="198" y="173" font-size="9" text-anchor="middle" fill="currentColor">数据块</text>
    <text x="198" y="186" font-size="9" text-anchor="middle" fill="currentColor">4KB</text>
    <rect x="233" y="77" width="98" height="48" rx="4" fill="#6489B6" fill-opacity=".17" stroke="#6489B6"/>
    <text x="282" y="96" text-anchor="middle" font-size="11" fill="currentColor">下级索引块</text>
    <text x="282" y="113" text-anchor="middle" font-size="10" fill="currentColor">1024个地址</text>
    <path d="M282 125 V144 H254 V158 M282 144 H310 V158" stroke="#8191A3" fill="none"/>
    <rect x="233" y="158" width="42" height="37" rx="3" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="254" y="173" font-size="9" text-anchor="middle" fill="currentColor">数据块</text>
    <text x="254" y="186" font-size="9" text-anchor="middle" fill="currentColor">4KB</text>
    <rect x="289" y="158" width="42" height="37" rx="3" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="310" y="173" font-size="9" text-anchor="middle" fill="currentColor">数据块</text>
    <text x="310" y="186" font-size="9" text-anchor="middle" fill="currentColor">4KB</text>
    <text x="170" y="228" font-size="12" text-anchor="middle" fill="currentColor">1024 × 1024 个数据块</text>
  </svg>
  <figcaption>二级索引结构示意，省略大量重复分支。</figcaption>
</figure>

每个索引块可以指向1024个下一级块，因此每增加一级索引，可寻址的数据块数量就增加1024倍。

| 索引级数 | 数据块数量 | 最大文件容量 |
|---|---:|---:|
| 单级 | 1024 | 4MB |
| 二级 | $1024^2$ | 4GB |
| 三级 | $1024^3$ | 4TB |

设每个索引块可以存放 N 个块号，k为索引级数：

$$
\boxed{文件最大容量=N^kB}
$$

除此之外，PPT第445页还计算了完整二级索引表自身的存储空间。

二级索引需要一个主索引块和最多1024个下级索引块，因此：

$$
索引空间=(1+1024)\times4KB
$$

$$
=4KB+4MB
$$

注意：这里计算的是索引块的开销，不是文件数据容量。

### 多级索引为什么不适合小文件？

11月19日课堂上老师举了一个重要例子。

假设一个文件恰好只需要一个4KB数据块，却统一采用三级索引。

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-row">
<div class="lesson-flow-node lesson-flow-focus">
<span>
三级索引
</span>
<strong>4KB</strong>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
<span>
二级索引
</span>
<strong>4KB</strong>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
<span>
一级索引
</span>
<strong>4KB</strong>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
<span>
数据块
</span>
<strong>4KB</strong>
</div>
</div>
<small>
为了定位一个数据块，额外使用三个索引块。
</small>
<div class="lesson-layout-row">
<small>
总占用空间
</small>
<strong>16KB</strong>
</div>
<div class="lesson-layout-row">
<small>
有效文件数据
</small>
<strong>4KB</strong>
</div>
<div class="lesson-layout-row">
<small>
空间利用率
</small>
<strong>25%</strong>
</div>
</figure>

因此，三级索引虽然能够支持大文件，却不应当强制所有小文件使用三级索引。

如果能根据文件大小选择合适的索引级数，就能解决这个问题。

---

## UNIX混合索引分配（P446～449）

这是本节最重要的综合计算考点。

### 混合索引的设计思想

在课件介绍的UNIX System V模型中，每个文件的索引结点 inode 包含13个地址项。

前10项直接指向数据块，后3项分别指向一次、二次、三次间接索引结构。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 351" role="img" aria-label="PPT第447页结构简化：间接索引的多条分支已省略。">
    <text x="57" y="15" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">inode</text>
    <rect x="5" y="23" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="39" font-size="10" fill="currentColor">[0]</text>
    <text x="75" y="39" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="47" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="63" font-size="10" fill="currentColor">[1]</text>
    <text x="75" y="63" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="71" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="87" font-size="10" fill="currentColor">[2]</text>
    <text x="75" y="87" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="95" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="111" font-size="10" fill="currentColor">[3]</text>
    <text x="75" y="111" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="119" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="135" font-size="10" fill="currentColor">[4]</text>
    <text x="75" y="135" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="143" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="159" font-size="10" fill="currentColor">[5]</text>
    <text x="75" y="159" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="167" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="183" font-size="10" fill="currentColor">[6]</text>
    <text x="75" y="183" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="191" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="207" font-size="10" fill="currentColor">[7]</text>
    <text x="75" y="207" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="215" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="231" font-size="10" fill="currentColor">[8]</text>
    <text x="75" y="231" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="239" width="104" height="24" stroke="#8191A3" fill="#29966D" fill-opacity=".17"/>
    <text x="15" y="255" font-size="10" fill="currentColor">[9]</text>
    <text x="75" y="255" font-size="10" text-anchor="middle" fill="currentColor">直接地址</text>
    <rect x="5" y="263" width="104" height="24" stroke="#8191A3" fill="#4D85D4" fill-opacity=".17"/>
    <text x="15" y="279" font-size="10" fill="currentColor">[10]</text>
    <text x="75" y="279" font-size="10" text-anchor="middle" fill="currentColor">一次间接</text>
    <rect x="5" y="287" width="104" height="24" stroke="#8191A3" fill="#C18845" fill-opacity=".17"/>
    <text x="15" y="303" font-size="10" fill="currentColor">[11]</text>
    <text x="75" y="303" font-size="10" text-anchor="middle" fill="currentColor">二次间接</text>
    <rect x="5" y="311" width="104" height="24" stroke="#8191A3" fill="#9270C2" fill-opacity=".17"/>
    <text x="15" y="327" font-size="10" fill="currentColor">[12]</text>
    <text x="75" y="327" font-size="10" text-anchor="middle" fill="currentColor">三次间接</text>
    <path d="M109 35 H263" stroke="#29966D" stroke-width="1.4" fill="none"/>
    <rect x="263" y="24" width="72" height="22" rx="2" stroke="#29966D" fill="#29966D" fill-opacity=".15"/>
    <text x="299" y="39" font-size="10" text-anchor="middle" fill="currentColor">数据块0</text>
    <path d="M109 59 H263" stroke="#29966D" stroke-width="1.4" fill="none"/>
    <rect x="263" y="48" width="72" height="22" rx="2" stroke="#29966D" fill="#29966D" fill-opacity=".15"/>
    <text x="299" y="63" font-size="10" text-anchor="middle" fill="currentColor">数据块1</text>
    <path d="M109 83 H263" stroke="#29966D" stroke-width="1.4" fill="none"/>
    <rect x="263" y="72" width="72" height="22" rx="2" stroke="#29966D" fill="#29966D" fill-opacity=".15"/>
    <text x="299" y="87" font-size="10" text-anchor="middle" fill="currentColor">数据块2</text>
    <path d="M109 251 H263" stroke="#29966D" stroke-width="1.4" fill="none"/>
    <rect x="263" y="240" width="72" height="22" rx="2" stroke="#29966D" fill="#29966D" fill-opacity=".15"/>
    <text x="299" y="255" font-size="10" text-anchor="middle" fill="currentColor">数据块9</text>
    <text x="299" y="150" font-size="18" text-anchor="middle" fill="currentColor">⋮</text>
    <rect x="124" y="265" width="39" height="20" rx="2" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="143.5" y="279" font-size="9" text-anchor="middle" fill="currentColor">索引</text>
    <path d="M109 275 H124" stroke="#8191A3"/>
    <path d="M163 275 H263" stroke="#8191A3"/>
    <rect x="263" y="264" width="72" height="22" rx="2" stroke="#29966D" fill="#29966D" fill-opacity=".15"/>
    <text x="299" y="279" font-size="10" text-anchor="middle" fill="currentColor">数据块…</text>
    <rect x="124" y="289" width="39" height="20" rx="2" fill="#C18845" fill-opacity=".18" stroke="#C18845"/>
    <text x="143.5" y="303" font-size="9" text-anchor="middle" fill="currentColor">索引</text>
    <rect x="170" y="289" width="39" height="20" rx="2" fill="#C18845" fill-opacity=".18" stroke="#C18845"/>
    <text x="189.5" y="303" font-size="9" text-anchor="middle" fill="currentColor">索引</text>
    <path d="M109 299 H124" stroke="#8191A3"/>
    <path d="M163 299 h7" stroke="#8191A3"/>
    <path d="M209 299 H263" stroke="#8191A3"/>
    <rect x="263" y="288" width="72" height="22" rx="2" stroke="#29966D" fill="#29966D" fill-opacity=".15"/>
    <text x="299" y="303" font-size="10" text-anchor="middle" fill="currentColor">数据块…</text>
    <rect x="124" y="313" width="39" height="20" rx="2" fill="#9270C2" fill-opacity=".18" stroke="#9270C2"/>
    <text x="143.5" y="327" font-size="9" text-anchor="middle" fill="currentColor">索引</text>
    <rect x="170" y="313" width="39" height="20" rx="2" fill="#9270C2" fill-opacity=".18" stroke="#9270C2"/>
    <text x="189.5" y="327" font-size="9" text-anchor="middle" fill="currentColor">索引</text>
    <rect x="216" y="313" width="39" height="20" rx="2" fill="#9270C2" fill-opacity=".18" stroke="#9270C2"/>
    <text x="235.5" y="327" font-size="9" text-anchor="middle" fill="currentColor">索引</text>
    <path d="M109 323 H124" stroke="#8191A3"/>
    <path d="M163 323 h7" stroke="#8191A3"/>
    <path d="M209 323 h7" stroke="#8191A3"/>
    <path d="M255 323 H263" stroke="#8191A3"/>
    <rect x="263" y="312" width="72" height="22" rx="2" stroke="#29966D" fill="#29966D" fill-opacity=".15"/>
    <text x="299" y="327" font-size="10" text-anchor="middle" fill="currentColor">数据块…</text>
  </svg>
  <figcaption>PPT第447页结构简化：间接索引的多条分支已省略。</figcaption>
</figure>

核心思想是按需使用索引：

小文件直接利用inode中的10个块号，不需要额外的索引块；当文件越来越大时，才依次启用一次间接、二次间接和三次间接索引。

这样既能够存储大文件，又能避免小文件承担过多的索引开销。

### 最大文件容量的计算（P448）

仍然假设磁盘块大小4KB，每个块号占4B，所以每个索引块有1024个地址。

| 地址类型 | 单独支持的容量 | 累计容量 |
|---|---:|---:|
| 10个直接地址 | 40KB | 40KB |
| 一次间接 | 4MB | 40KB＋4MB |
| 二次间接 | 4GB | 40KB＋4MB＋4GB |
| 三次间接 | 4TB | 40KB＋4MB＋4GB＋4TB |

为什么需要把容量相加？

因为启用二次间接索引时，并不会废弃前面已经使用的直接地址和一次间接地址，而是在它们的基础上继续存储文件数据。

所以通用公式为：

$$
\boxed{C=(d+N+N^2+N^3)B}
$$

其中d为直接地址数量，N=B/S。

必须根据题目给出的直接地址数量计算，不能认为所有UNIX/Linux文件系统的inode都是10个直接地址。这里采用的是本课程指定模型。

### 混合索引如何进行地址转换？

首先将文件内字节偏移 A 转换成逻辑块号 q 和块内偏移 r。

$$
q=\left\lfloor\frac AB\right\rfloor,\qquad r=A\bmod B
$$

这一步与第四章分页地址转换完全一致。

然后根据q判断使用哪个地址区域。

使用课件模型，inode 有 10 个直接地址和一级、二级、三级间接地址，每个块号占 4 B。索引从 0 编号。

<div class="lesson-lab" data-calculator="mixed">
  <div class="lesson-inputs" hidden>
    <label>块大小（B）<input type="number" value="1024" min="4" step="4" max="65536" required></label>
    <label>文件内字节偏移（B）<input type="number" value="420000" min="0" step="1" max="9007199254740991" required></label>
  </div>
  <p><output aria-live="polite">逻辑块号 410，块内偏移 160 B。路径：inode[11] → 索引[0] → 索引[144] → 数据块。</output></p>
</div>

为什么二次间接索引需要先减去10＋N？

因为二次间接区域前面已经有10个直接数据块和N个一次间接数据块。只有减去这些块数，才能得到目标块在二次间接区域内部的相对编号。

再使用整除和取余，将这个相对编号拆分成两级索引下标。

这与两级页表的地址拆分具有相同的思想。

---

## 原作业与本校往年计算题

本节涉及原作业第7、9、11题，均为教材第8章第276～277页的题目。

原作业第7题
**1. 画出文件链接及FAT表**

文件A占用11、12、16、14号盘块，文件B占用13、18、20号盘块。

??? note "展开讲解或参考解"

    文件A：11 → 12 → 16 → 14 → EOF

    文件B：13 → 18 → 20 → EOF

    | FAT下标 | FAT表项 |
    |---:|---:|
    | 11 | 12 |
    | 12 | 16 |
    | 13 | 18 |
    | 14 | EOF |
    | 16 | 14 |
    | 18 | 20 |
    | 20 | EOF |

    文件目录中分别记录首块号11、13。FAT表中存放的是后继块号，而不是文件编号。

原作业第9题
**2. FAT容量计算**

FAT中有64K个指针，磁盘盘块大小512B，该系统能否管理一个512MB的磁盘？

??? note "展开讲解或参考解"

    一个FAT表项对应一个磁盘块，所以最多管理64K个磁盘块。

    $$
    C=64K\times512B=32MB
    $$

    32MB小于512MB，因此不能。

    若要管理512MB磁盘，则需要：

    $$
    \frac{512MB}{512B}=2^{20}
    $$

    即1048576个FAT表项。

2014—2015学年A卷 · 选择题13
**3. FAT表大小计算**

磁盘容量64MB，盘块大小1KB，采用显式链接方式，FAT表至少需要多少存储空间？

??? note "展开讲解或参考解"

    磁盘块数：

    $$
    N=\frac{64MB}{1KB}=2^{16}
    $$

    表示这些块号至少需要16位，即2B。

    FAT表大小：

    $$
    2^{16}\times2B=\boxed{128KB}
    $$

    按原题的简化编号模型计算，不额外考虑保留编号及FAT备份。

### 原作业第11题：混合索引地址转换

UNIX系统盘块大小1KB，每个盘块号占4B。求字节偏移9999、18000、420000的物理地址转换过程。

??? note "展开讲解或参考解"

    每个索引块可以存放1024÷4＝256个地址。

    直接地址对应逻辑块0～9；一次间接对应10～265；二次间接从266开始。

    | 字节偏移 | 逻辑块号 | 块内偏移 |
    |---:|---:|---:|
    | 9999 | 9 | 783 |
    | 18000 | 17 | 592 |
    | 420000 | 410 | 160 |

    （1）逻辑块9处于直接地址区。

    查 `inode[9]` 即可得到物理块号。

    （2）逻辑块17处于一次间接地址区。

    $$
    17-10=7
    $$

    查 `inode[10]` 指向的索引块中的第7号表项。

    （3）逻辑块410处于二次间接地址区。

    $$
    410-10-256=144
    $$

    $$
    144\div256=0\text{ 余 }144
    $$

    inode[11]

    外层索引[0]

    内层索引[144]

    目标物理块，偏移160B

    题目没有提供实际inode和索引表内容，因此只能给出查找路径。若查得物理块号b，则最终物理字节地址为：

    $$
    PA=b\times1024+r
    $$

### 本校往年混合索引综合题

2014—2015学年A卷 · 简答题5
某文件系统采用混合索引分配，盘块大小512B，每个块号占32位。文件A由760个等长记录组成，每个记录128B。

（1）将索引块计入，文件共占用多少磁盘块？

（2）如何找到第600号记录所在的磁盘块？记录编号从0开始。

原卷扫描件的索引配置部分缺失，以下明确采用课件的10个直接地址、三级间接索引模型。

??? note "展开讲解或参考解"

    **第一问：数据块数与索引块数。**

    每个盘块能够存储4条记录，因此文件需要：

    $$
    760\div4=190\text{ 个数据块}
    $$

    每个索引块能够存放：

    $$
    512\div4=128\text{ 个块号}
    $$

    10个直接地址支持10块数据；一次间接索引支持128块；剩余190−10−128＝52块，需要二次间接索引。

    | 区域 | 数据块数 | 额外索引块 |
    |---|---:|---:|
    | 直接地址 | 10 | 0 |
    | 一次间接 | 128 | 1 |
    | 二次间接 | 52 | 2 |
    | 合计 | 190 | 3 |

    二次间接为什么只需要两个索引块？因为52个数据块号可以存放在一个下级索引块中，再加上一个主索引块即可。

    所以总占用空间为：

    $$
    \boxed{190+3=193\text{ 块}}
    $$

    不计inode自身的存储开销。

    **第二问：定位第600号记录。**

    前面恰好有600条记录，因此文件内偏移为：

    $$
    A=600\times128=76800B
    $$

    $$
    q=76800\div512=150,\quad r=0
    $$

    第150号逻辑块属于二次间接区。

    相对编号：

    $$
    150-10-128=12
    $$

    查找路径为：

    `inode[11] → 外层索引[0] → 内层索引[12]`

    得到目标物理块号后，从该块的第0字节开始读取记录。

    注意这里是第600号记录，而不是第600条记录，不能再减1。

### 往年简答题

2021—2022学年B卷 · 简答题5
**请简要解释UNIX混合索引分配的设计思想。**

??? note "展开讲解或参考解"

    UNIX混合索引分配将直接地址和一级、二级、三级间接地址结合起来。

    小文件采用直接地址，不需要额外索引块；随着文件增大，逐级使用间接索引，从而扩大可寻址的文件容量。

    这种方式既支持大文件，又减少小文件的索引开销，同时支持顺序存取和随机存取。

## 外存分配方式总结

| 特点 | 连续分配 | 隐式链接 | 显式链接 | 索引分配 |
|---|---|---|---|---|
| 物理连续 | 要求 | 不要求 | 不要求 | 不要求 |
| 外部碎片 | 有 | 无 | 无 | 无 |
| 随机存取 | 支持 | 不支持 | 支持 | 支持 |
| 文件动态增长 | 困难 | 容易 | 容易 | 容易 |
| 管理开销 | 较小 | 块内指针 | 全局FAT表 | 每文件索引表 |

这里的随机存取采用本校PPT分类口径。

整个技术演进过程可以归纳为：连续分配解决快速定位问题，链接分配解决空间不连续问题，FAT解决隐式链接需要频繁读盘的问题，索引分配进一步改善随机访问，而混合索引则解决大文件支持能力与小文件管理开销之间的矛盾。

---

### 混合索引计算图例

沿用直接地址 10 项、每个索引块存放 128 个块号的题设。140 个数据块之外还需要 3 个索引块，共占用 143 块。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 98" role="img" aria-label="140 个数据块用完 10 个直接地址与 128 个一次间接地址后，剩余 2 块需要二次间接索引。">
    <rect x="5" y="33" width="85" height="32" rx="4" stroke="#8191A3" fill="#C18845" fill-opacity=".12"/>
    <text x="47.5" y="53" font-size="12" text-anchor="middle" fill="currentColor">inode</text>
    <rect x="115" y="33" width="85" height="32" rx="4" stroke="#8191A3" fill="#C18845" fill-opacity=".12"/>
    <text x="157.5" y="53" font-size="12" text-anchor="middle" fill="currentColor">外层索引</text>
    <rect x="225" y="33" width="105" height="32" rx="4" stroke="#8191A3" fill="#C18845" fill-opacity=".12"/>
    <text x="277.5" y="53" font-size="12" text-anchor="middle" fill="currentColor">内层索引</text>
    <path d="M90 49 H115 m-5 -4 l5 4 l-5 4 M200 49 H225 m-5 -4 l5 4 l-5 4" stroke="#8191A3" fill="none"/>
    <path d="M115 72 V79 H330 V72" stroke="#C18845" fill="none"/>
    <text x="222" y="93" font-size="11" text-anchor="middle" fill="currentColor">额外需要两个索引块</text>
  </svg>
  <figcaption>140 个数据块用完 10 个直接地址与 128 个一次间接地址后，剩余 2 块需要二次间接索引。</figcaption>
</figure>

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

下面文件的外存分配方式中，分配到的物理块必须连续的是（ ）。

*来源：2021—2022学年B卷选择题12*

- A. 连续分配
- B. 隐式链接分配
- C. 索引分配
- D. 显式链接分配

??? note "展开答案"

    **参考答案：** A · 连续分配

    连续分配要求文件占用一组相邻盘块，其余三种都采用离散分配。

### 自测 2 { #self-2 }

下面文件的物理结构中，不支持记录直接存取的是（ ）。

*来源：2022—2023学年A卷选择题14*

- A. 连续分配
- B. 隐式链接分配
- C. 显式链接FAT分配
- D. 混合索引分配

??? note "展开答案"

    **参考答案：** B · 隐式链接分配

    隐式链接的后继指针分散在数据块中，必须从前面的盘块开始依次查找。

### 自测 3 { #self-3 }

FAT[12]=16表示什么？

*来源：原作业第7题*

- A. 12号磁盘块存放了16字节数据
- B. 12号文件有16个磁盘块
- C. 12号磁盘块的后继块为16号
- D. 16号磁盘块的前驱块一定为空

??? note "展开答案"

    **参考答案：** C · 12号磁盘块的后继块为16号

    FAT下标是当前块号，表项内容是后继块号。

### 自测 4 { #self-4 }

按照课件理论模型，FAT16采用2KB磁盘块，最大可管理的磁盘容量为（ ）。

*来源：P441*

- A. 32MB
- B. 64MB
- C. 256MB
- D. 128MB

??? note "展开答案"

    **参考答案：** D · 128MB

    FAT16共有2^16个表项，每个表项管理2KB，容量为64K×2KB=128MB。

### 自测 5 { #self-5 }

按照课件理论模型，完整FAT16表本身占用多少空间？不计备份。

*来源：11月19日课堂笔记*

- A. 128KB
- B. 64KB
- C. 256KB
- D. 2MB

??? note "展开答案"

    **参考答案：** A · 128KB

    FAT16有65536个表项，每个表项占2B，故总大小为128KB。

### 自测 6 { #self-6 }

某文件大小为1026B，文件系统簇大小为1KB，磁盘扇区大小为512B，则实际分配的磁盘空间为（ ）。

*来源：2022年宣城A卷选择题1，选项顺序调整*

- A. 1026B
- B. 2048B
- C. 1536B
- D. 1538B

??? note "展开答案"

    **参考答案：** B · 2048B

    以簇为单位分配，需要ceil(1026/1024)=2个簇，总计2048B。

### 自测 7 { #self-7 }

如果文件采用直接存取方法，且文件大小不固定，则采用哪种物理结构较为合适？

*来源：2022年宣城A卷选择题2变式*

- A. 顺序
- B. 隐式链接
- C. 索引
- D. 固定连续

??? note "展开答案"

    **参考答案：** C · 索引

    索引分配既支持随机存取，又允许文件动态增长。

### 自测 8 { #self-8 }

一个文件系统采用单级索引分配，每个磁盘块4KB，每个索引项4B，则最大文件容量为（ ）。

*来源：2022—2023学年A卷填空题4改编*

- A. 1024KB
- B. 16MB
- C. 4GB
- D. 4096KB

??? note "展开答案"

    **参考答案：** D · 4096KB

    每块可放1024个块号，一个索引块能够管理1024×4KB=4096KB。

### 自测 9 { #self-9 }

磁盘块大小1KB，每个块号4B，采用二级索引分配时，最大文件容量为（ ）。

*来源：P445计算变式*

- A. 64MB
- B. 256KB
- C. 4MB
- D. 1GB

??? note "展开答案"

    **参考答案：** A · 64MB

    每个索引块可存256个块号，因此数据块数为256²，容量为256²×1KB=64MB。

### 自测 10 { #self-10 }

某混合索引系统有10个直接地址，盘块大小1KB，块号占4B。文件大小20KB，共需分配多少个数据块和额外索引块？不计inode。

*来源：11月19日课堂笔记与混合索引计算*

- A. 20个数据块，0个索引块
- B. 20个数据块，1个索引块
- C. 20个数据块，2个索引块
- D. 21个数据块，1个索引块

??? note "展开答案"

    **参考答案：** B · 20个数据块，1个索引块

    前10块用直接地址，后10块由一个一次间接索引块管理，因此总共21块。

### 自测 11 { #self-11 }

某系统采用10个直接地址的混合索引，盘块大小1KB、块号占4B。逻辑块号270应当通过什么路径定位？

*来源：原作业第11题变式*

- A. inode[10]→索引[260]
- B. inode[11]→外层[1]→内层[4]
- C. inode[11]→外层[0]→内层[4]
- D. inode[12]→外层[0]→内层[270]

??? note "展开答案"

    **参考答案：** C · inode[11]→外层[0]→内层[4]

    一次间接结束于265号块，二次间接区相对编号270−10−256=4，因此两级下标为0和4。

### 自测 12 { #self-12 }

【错题复测】Linux的VFS主要用于（ ）。

*来源：上一节第3题*

- A. 统一各磁盘的物理格式
- B. 将所有文件转化为结构化文件
- C. 增加文件系统容量
- D. 向上层提供统一接口，屏蔽底层文件系统差异

??? note "展开答案"

    **参考答案：** D · 向上层提供统一接口，屏蔽底层文件系统差异

    VFS统一访问方式，而不是转换具体文件系统的磁盘格式。

### 自测 13 { #self-13 }

【错题复测】定长记录文件每条记录256B，编号从0开始，第12号记录的起始偏移为（ ）。

*来源：上一节第6题*

- A. 3072B
- B. 2816B
- C. 3328B
- D. 256B

??? note "展开答案"

    **参考答案：** A · 3072B

    第12号记录之前有12条记录，所以12×256=3072B，不需要减1。

### 自测 14 { #self-14 }

【错题复测】变长记录文件的0、1、2号记录分别占50B、70B、90B（包含全部开销），第3号记录的起始偏移为（ ）。

*来源：上一节第7题*

- A. 120B
- B. 210B
- C. 160B
- D. 90B

??? note "展开答案"

    **参考答案：** B · 210B

    第3号记录之前有0、1、2共三条记录，因此50+70+90=210B。


下一节：[**目录、FCB 与 inode**](files-directory.md)

*讲解整理自《开始操作系统复习》“第六章第二节：文件的物理结构与外存分配方式”。课件页码沿用阅读版合订本。*
