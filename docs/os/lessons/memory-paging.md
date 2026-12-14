---
title: 基本分页、地址转换与 TLB
course: 操作系统
kind: knowledge
---

# 基本分页、地址转换与 TLB

[返回本章速查](../memory.md) · [资料与覆盖](../sources.md)

## 分页存储管理的基本思想

将进程的逻辑地址空间划分为大小相等的**页面（Page）**，将物理内存划分为大小相等的**页框（Page Frame，也称物理块）**。

页面与页框大小相等，但页号和页框号不一定相等。

课件第 301 页给出的页表中，连续的逻辑页散布在不同页框中：

<figure class="lesson-visual">
  <svg viewBox="0 0 340 260" role="img" aria-label="依据PPT第301页的页表数据重绘。逻辑上连续的页面可以分散存放在不同页框中。">
    <text x="38" y="15" font-size="12" text-anchor="middle" fill="currentColor">逻辑空间</text>
    <text x="155" y="15" font-size="12" text-anchor="middle" fill="currentColor">页表</text>
    <text x="293" y="15" font-size="12" text-anchor="middle" fill="currentColor">物理内存</text>
    <rect x="8" y="30" width="62" height="29" fill="#4D85D4" fill-opacity=".75" stroke="#888888" stroke-width=".5"/>
    <text x="39" y="48" font-size="11" text-anchor="middle" fill="white">页 0</text>
    <rect x="117" y="30" width="75" height="29" fill="#888888" fill-opacity=".06" stroke="#888888" stroke-width=".5"/>
    <text x="154" y="48" font-size="11" text-anchor="middle" fill="currentColor">0 → 4</text>
    <path d="M70 44 H117 M192 44 C220 44 226 119 260 119" stroke="#4D85D4" stroke-width="1.4" fill="none"/>
    <rect x="8" y="60" width="62" height="29" fill="#29966D" fill-opacity=".75" stroke="#888888" stroke-width=".5"/>
    <text x="39" y="78" font-size="11" text-anchor="middle" fill="white">页 1</text>
    <rect x="117" y="60" width="75" height="29" fill="#888888" fill-opacity=".06" stroke="#888888" stroke-width=".5"/>
    <text x="154" y="78" font-size="11" text-anchor="middle" fill="currentColor">1 → 2</text>
    <path d="M70 74 H117 M192 74 C220 74 226 79 260 79" stroke="#29966D" stroke-width="1.4" fill="none"/>
    <rect x="8" y="90" width="62" height="29" fill="#9270C2" fill-opacity=".75" stroke="#888888" stroke-width=".5"/>
    <text x="39" y="108" font-size="11" text-anchor="middle" fill="white">页 2</text>
    <rect x="117" y="90" width="75" height="29" fill="#888888" fill-opacity=".06" stroke="#888888" stroke-width=".5"/>
    <text x="154" y="108" font-size="11" text-anchor="middle" fill="currentColor">2 → 10</text>
    <path d="M70 104 H117 M192 104 C220 104 226 239 260 239" stroke="#9270C2" stroke-width="1.4" fill="none"/>
    <rect x="8" y="120" width="62" height="29" fill="#C18845" fill-opacity=".75" stroke="#888888" stroke-width=".5"/>
    <text x="39" y="138" font-size="11" text-anchor="middle" fill="white">页 3</text>
    <rect x="117" y="120" width="75" height="29" fill="#888888" fill-opacity=".06" stroke="#888888" stroke-width=".5"/>
    <text x="154" y="138" font-size="11" text-anchor="middle" fill="currentColor">3 → 5</text>
    <path d="M70 134 H117 M192 134 C220 134 226 139 260 139" stroke="#C18845" stroke-width="1.4" fill="none"/>
    <rect x="8" y="150" width="62" height="29" fill="#5799A3" fill-opacity=".75" stroke="#888888" stroke-width=".5"/>
    <text x="39" y="168" font-size="11" text-anchor="middle" fill="white">页 4</text>
    <rect x="117" y="150" width="75" height="29" fill="#888888" fill-opacity=".06" stroke="#888888" stroke-width=".5"/>
    <text x="154" y="168" font-size="11" text-anchor="middle" fill="currentColor">4 → 8</text>
    <path d="M70 164 H117 M192 164 C220 164 226 199 260 199" stroke="#5799A3" stroke-width="1.4" fill="none"/>
    <rect x="8" y="180" width="62" height="29" fill="#B16E8B" fill-opacity=".75" stroke="#888888" stroke-width=".5"/>
    <text x="39" y="198" font-size="11" text-anchor="middle" fill="white">页 5</text>
    <rect x="117" y="180" width="75" height="29" fill="#888888" fill-opacity=".06" stroke="#888888" stroke-width=".5"/>
    <text x="154" y="198" font-size="11" text-anchor="middle" fill="currentColor">5 → 9</text>
    <path d="M70 194 H117 M192 194 C220 194 226 219 260 219" stroke="#B16E8B" stroke-width="1.4" fill="none"/>
    <rect x="8" y="210" width="62" height="29" fill="#8191A3" fill-opacity=".75" stroke="#888888" stroke-width=".5"/>
    <text x="39" y="228" font-size="11" text-anchor="middle" fill="white">页 6</text>
    <rect x="117" y="210" width="75" height="29" fill="#888888" fill-opacity=".06" stroke="#888888" stroke-width=".5"/>
    <text x="154" y="228" font-size="11" text-anchor="middle" fill="currentColor">6 → 3</text>
    <path d="M70 224 H117 M192 224 C220 224 226 99 260 99" stroke="#8191A3" stroke-width="1.4" fill="none"/>
    <rect x="260" y="29" width="66" height="19" fill="#888888" fill-opacity="0.08" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="42" text-anchor="middle" font-size="10" fill="currentColor">页框 0</text>
    <rect x="260" y="49" width="66" height="19" fill="#888888" fill-opacity="0.08" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="62" text-anchor="middle" font-size="10" fill="currentColor">页框 1</text>
    <rect x="260" y="69" width="66" height="19" fill="#29966D" fill-opacity="0.65" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="82" text-anchor="middle" font-size="10" fill="currentColor">页框 2</text>
    <rect x="260" y="89" width="66" height="19" fill="#8191A3" fill-opacity="0.65" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="102" text-anchor="middle" font-size="10" fill="currentColor">页框 3</text>
    <rect x="260" y="109" width="66" height="19" fill="#4D85D4" fill-opacity="0.65" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="122" text-anchor="middle" font-size="10" fill="currentColor">页框 4</text>
    <rect x="260" y="129" width="66" height="19" fill="#C18845" fill-opacity="0.65" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="142" text-anchor="middle" font-size="10" fill="currentColor">页框 5</text>
    <rect x="260" y="149" width="66" height="19" fill="#888888" fill-opacity="0.08" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="162" text-anchor="middle" font-size="10" fill="currentColor">页框 6</text>
    <rect x="260" y="169" width="66" height="19" fill="#888888" fill-opacity="0.08" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="182" text-anchor="middle" font-size="10" fill="currentColor">页框 7</text>
    <rect x="260" y="189" width="66" height="19" fill="#5799A3" fill-opacity="0.65" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="202" text-anchor="middle" font-size="10" fill="currentColor">页框 8</text>
    <rect x="260" y="209" width="66" height="19" fill="#B16E8B" fill-opacity="0.65" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="222" text-anchor="middle" font-size="10" fill="currentColor">页框 9</text>
    <rect x="260" y="229" width="66" height="19" fill="#9270C2" fill-opacity="0.65" stroke="#888888" stroke-width=".5"/>
    <text x="293" y="242" text-anchor="middle" font-size="10" fill="currentColor">页框 10</text>
  </svg>
  <figcaption>依据PPT第301页的页表数据重绘。逻辑上连续的页面可以分散存放在不同页框中。</figcaption>
</figure>

| 逻辑页 | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 物理页框 | 4 | 2 | 10 | 5 | 8 | 9 | 3 |

分页的主要特点：

- 每个页面在物理内存中连续存放，但整个进程不必连续。
- 消除普通页框分配中的外部碎片，但存在页内碎片。
- 基本分页要求程序所需页面全部装入内存，后面学习的请求分页则允许按需调入。

### 页面大小如何选择？

| 页面大小 | 优点 | 缺点 |
|---|---|---|
| 较小 | 内部碎片少 | 页数多，页表开销大 |
| 较大 | 页数少，页表开销小 | 内部碎片较多 |

页面大小通常取2的整数次幂。课件给出的典型范围是512B～8KB，计算题常用4KB。

## 页表与逻辑地址结构

页表记录逻辑页号与物理页框号的对应关系。

页表存放在主存中，页表起始地址保存在 PCB 中，进程运行时通过相应寄存器定位页表。

页表具有四个作用：记录页面位置、地址重定位、访问权限控制、存储保护。

假设32位逻辑地址，页面大小为4KB：

$$
4KB=2^{12}B
$$

| 地址位 | 31–12 | 11–0 |
|---|---|---|
| 含义 | 页号 P，20 位，最多 2²⁰ 页 | 页内偏移 W，12 位，范围 0–4095 |

**页内偏移的位数由页面大小决定，剩余位数用于表示页号。**

## 分页地址转换

设逻辑地址为 A，页面大小为 L。

$$
\boxed{P=\left\lfloor\frac{A}{L}\right\rfloor}
$$

$$
\boxed{W=A\bmod L}
$$

根据页号 P 查询页表，得到页框号 F，则：

$$
\boxed{物理地址=F\times L+W}
$$

转换过程中，页内偏移保持不变。

### PPT 第307页原例

假设页面大小为4KB，逻辑地址为 `0x00005064`。

| 页号 | 页框号 | 权限 |
|---:|---:|---|
| 0 | 4 | X |
| 1 | 2 | X |
| 2 | 10 | X |
| 3 | 5 | X |
| 4 | 8 | RW |
| 5 | 9 | X |
| 6 | 3 | RW |

<div class="lesson-lab" data-address-map="4 2 10 5 8 9 3">
  <label hidden>逻辑地址（十六进制）
    <input type="text" class="lesson-address" value="0x00005064" maxlength="10" spellcheck="false" autocomplete="off" autocapitalize="characters">
  </label>
  <p><output aria-live="polite">页号 5 → 页框号 9。页内偏移 0x064 保持不变，物理地址为 0x00009064。</output></p>
</div>

本演示按上表转换地址。实际访问还要按访问类型检查权限。

对于4KB页面，十六进制地址的最后3位正好是页内偏移，因此可以直接拆分：

$$
\underbrace{\text{00005}}_{页号}
\underbrace{\text{064}}_{页内偏移}
\rightarrow
\underbrace{\text{00009}}_{页框号}
\underbrace{\text{064}}_{页内偏移}
$$

### 地址转换的硬件支持

需要页表基址寄存器、页表长度寄存器和地址变换机构。

若页号 P ≥ 页表长度，则产生地址越界异常；否则查找页表项：

$$
页表项地址=页表基址+P\times 页表项大小
$$

注意，页表长度和页面大小是两个完全不同的概念。

## 快表 TLB

普通分页系统访问一个内存数据需要两次访存：第一次查询页表，第二次读取目标数据。

快表（Translation Lookaside Buffer）是 CPU 内部具有高速查找能力的联想存储器，用于缓存近期使用的页表项。

<figure class="lesson-visual lesson-flow">
<div class="lesson-flow-node">CPU 产生逻辑地址</div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
<div class="lesson-flow-node lesson-flow-focus"><strong>查询 TLB</strong></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
<div class="lesson-flow-row"><div class="lesson-flow-node"><strong>命中</strong><small>直接取得页框号</small></div><div class="lesson-flow-node"><strong>未命中</strong><small>查主存页表并更新 TLB</small></div></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
<div class="lesson-flow-row"><div class="lesson-flow-node">访问目标单元，主存访问共 1 次</div><div class="lesson-flow-node">访问目标单元，主存访问共 2 次</div></div>
<figcaption>图中按串行查询、单级页表、目标页已在主存的课件模型计数。</figcaption>
</figure>

| 比较项 | 慢表（页表） | 快表（TLB） |
|---|---|---|
| 存放位置 | 主存 | CPU内部 |
| 存放内容 | 页表项 | 部分常用页表项 |
| 容量 | 较大 | 较小 |
| 作用 | 建立地址映射 | 加速地址转换 |

**快表存放的是页表项，不是页面本身。快表未命中也不等于缺页。**

补充计算：设快表命中率为 h，快表查询时间为 t，主存访问时间为 m，采用串行查询的单级页表模型：

$$
EAT=h(t+m)+(1-h)(t+2m)
$$

例如命中率90%，TLB查询10ns，内存访问100ns，则平均有效访问时间为120ns。

## 两级与多级页表

对应 PPT 第311～316页。

为什么需要两级页表？

32位逻辑地址、4KB页面、4B页表项，若建立覆盖全部逻辑空间的单级页表，则需要：

$$
2^{20}\times4B=4MB
$$

这张页表本身就很大，而且传统单级页表需要连续存储空间。

解决方法：将页表也进行分页，再建立一张外层页表，记录各个下级页表的位置。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>外层页号</strong><small>10 位</small></div>
    <div class="lesson-flow-node"><strong>内层页号</strong><small>10 位</small></div>
    <div class="lesson-flow-node"><strong>页内偏移</strong><small>12 位</small></div>
  </div>
  <figcaption>该例中，32 位逻辑地址从高位到低位分为三段。</figcaption>
</figure>

<figure class="lesson-visual">
  <svg viewBox="0 0 340 166" role="img" aria-label="先用 P1 定位二级页表，再用 P2 查页框号，最后按 W 找到页内数据。">
    <text x="46" y="15" font-size="11" text-anchor="middle" fill="currentColor">外层页表</text>
    <rect x="12" y="27" width="68" height="24" fill="#4D85D4" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <rect x="12" y="51" width="68" height="24" fill="#4D85D4" fill-opacity="0.5" stroke="#888888" stroke-width=".6"/>
    <rect x="12" y="75" width="68" height="24" fill="#4D85D4" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <rect x="12" y="99" width="68" height="24" fill="#4D85D4" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <rect x="12" y="123" width="68" height="24" fill="#4D85D4" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <text x="170" y="15" font-size="11" text-anchor="middle" fill="currentColor">二级页表</text>
    <rect x="136" y="27" width="68" height="24" fill="#9270C2" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <rect x="136" y="51" width="68" height="24" fill="#9270C2" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <rect x="136" y="75" width="68" height="24" fill="#9270C2" fill-opacity="0.5" stroke="#888888" stroke-width=".6"/>
    <rect x="136" y="99" width="68" height="24" fill="#9270C2" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <rect x="136" y="123" width="68" height="24" fill="#9270C2" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <text x="294" y="15" font-size="11" text-anchor="middle" fill="currentColor">目标页框</text>
    <rect x="260" y="27" width="68" height="24" fill="#29966D" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <rect x="260" y="51" width="68" height="24" fill="#29966D" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <rect x="260" y="75" width="68" height="24" fill="#29966D" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <rect x="260" y="99" width="68" height="24" fill="#29966D" fill-opacity="0.5" stroke="#888888" stroke-width=".6"/>
    <rect x="260" y="123" width="68" height="24" fill="#29966D" fill-opacity="0.08" stroke="#888888" stroke-width=".6"/>
    <path d="M80 63 H108 V27 H136 m-6 -4 l6 4 l-6 4" fill="none" stroke="#4D85D4" stroke-width="1.5"/>
    <path d="M204 87 H232 V27 H260 m-6 -4 l6 4 l-6 4" fill="none" stroke="#9270C2" stroke-width="1.5"/>
    <text x="170" y="160" font-size="10" text-anchor="middle" fill="currentColor">P1定位二级页表，P2查找页框，W定位数据</text>
  </svg>
  <figcaption>先用 P1 定位二级页表，再用 P2 查页框号，最后按 W 找到页内数据。</figcaption>
</figure>

每个下级页表占一个4KB页框，因此每张页表可以存放：

$$
4096/4=1024=2^{10}\text{ 个页表项}
$$

所以地址结构为10位外层页号＋10位内层页号＋12位页内偏移。

两级页表允许下级页表离散存放，并且可以按需要建立下级页表，减少稀疏地址空间的页表开销。缺点是无快表时访问数据需要查询两级页表，共进行3次访存。

多级页表就是将这一索引机制进一步推广。

---

## 原作业及本校往年简答题

原作业第18题
**什么是页面？什么是物理块？页面的大小应如何确定？**

??? note "展开讲解或参考解"

    页面是进程逻辑地址空间的等长划分单位，物理块是主存空间的等长划分单位，两者大小相等。页面大小通常取2的整数次幂。页面过小，页内碎片少但页表开销大；页面过大，页表开销小但页内碎片多，因此应综合考虑。

原作业第20题
**为实现分页存储管理，需要哪些硬件支持？**

??? note "展开讲解或参考解"

    需要页表机制、页表基址寄存器、页表长度寄存器和地址变换机构。还可以设置快表以提高地址转换速度。

原作业第21题
**在分页系统中是如何实现地址变换的？**

??? note "展开讲解或参考解"

    将逻辑地址分为页号和页内偏移，检查页号是否越界。根据页号查页表得到物理块号，将物理块号与页内偏移组合，得到物理地址。物理地址=物理块号×页面大小+页内偏移。

2022年宣城校区A卷 · 简答题40
**什么是快表？它在地址转换中起什么作用？**

??? note "展开讲解或参考解"

    快表是具有高速并行查询能力的联想存储器，用来保存常用页表项。地址转换时首先查询快表，命中则直接进行地址转换；未命中则查询主存页表并更新快表，从而减少访存次数，提高地址转换速度。

### 2 KB 页面如何拆分十六进制地址

把 0x1DAB 写成二进制。2 KB = 2¹¹ B，所以末 11 位是页内偏移。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 105" role="img" aria-label="2 KB 页使用 11 位页内偏移。0x1DAB 对应页号 3、偏移 0x5AB。">
    <rect x="10" y="29" width="19" height="32" rx="2" fill="#4D85D4" fill-opacity=".8"/>
    <text x="19.5" y="49" text-anchor="middle" font-size="13" fill="white">0</text>
    <text x="19.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">15</text>
    <rect x="30" y="29" width="19" height="32" rx="2" fill="#4D85D4" fill-opacity=".8"/>
    <text x="39.5" y="49" text-anchor="middle" font-size="13" fill="white">0</text>
    <text x="39.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">14</text>
    <rect x="50" y="29" width="19" height="32" rx="2" fill="#4D85D4" fill-opacity=".8"/>
    <text x="59.5" y="49" text-anchor="middle" font-size="13" fill="white">0</text>
    <text x="59.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">13</text>
    <rect x="70" y="29" width="19" height="32" rx="2" fill="#4D85D4" fill-opacity=".8"/>
    <text x="79.5" y="49" text-anchor="middle" font-size="13" fill="white">1</text>
    <text x="79.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">12</text>
    <rect x="90" y="29" width="19" height="32" rx="2" fill="#4D85D4" fill-opacity=".8"/>
    <text x="99.5" y="49" text-anchor="middle" font-size="13" fill="white">1</text>
    <text x="99.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">11</text>
    <rect x="110" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="119.5" y="49" text-anchor="middle" font-size="13" fill="white">1</text>
    <text x="119.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">10</text>
    <rect x="130" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="139.5" y="49" text-anchor="middle" font-size="13" fill="white">0</text>
    <text x="139.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">9</text>
    <rect x="150" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="159.5" y="49" text-anchor="middle" font-size="13" fill="white">1</text>
    <text x="159.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">8</text>
    <rect x="170" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="179.5" y="49" text-anchor="middle" font-size="13" fill="white">1</text>
    <text x="179.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">7</text>
    <rect x="190" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="199.5" y="49" text-anchor="middle" font-size="13" fill="white">0</text>
    <text x="199.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">6</text>
    <rect x="210" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="219.5" y="49" text-anchor="middle" font-size="13" fill="white">1</text>
    <text x="219.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">5</text>
    <rect x="230" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="239.5" y="49" text-anchor="middle" font-size="13" fill="white">0</text>
    <text x="239.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">4</text>
    <rect x="250" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="259.5" y="49" text-anchor="middle" font-size="13" fill="white">1</text>
    <text x="259.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">3</text>
    <rect x="270" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="279.5" y="49" text-anchor="middle" font-size="13" fill="white">0</text>
    <text x="279.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">2</text>
    <rect x="290" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="299.5" y="49" text-anchor="middle" font-size="13" fill="white">1</text>
    <text x="299.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">1</text>
    <rect x="310" y="29" width="19" height="32" rx="2" fill="#29966D" fill-opacity=".8"/>
    <text x="319.5" y="49" text-anchor="middle" font-size="13" fill="white">1</text>
    <text x="319.5" y="23" text-anchor="middle" font-size="9" fill="currentColor">0</text>
    <path d="M10 67 V74 H109 V67 M110 67 V74 H329 V67" stroke="currentColor" fill="none"/>
    <text x="59" y="90" text-anchor="middle" font-size="11" fill="currentColor">页号 = 3</text>
    <text x="219" y="90" text-anchor="middle" font-size="11" fill="currentColor">偏移 = 0x5AB</text>
  </svg>
  <figcaption>2 KB 页使用 11 位页内偏移。0x1DAB 对应页号 3、偏移 0x5AB。</figcaption>
</figure>

## 考前速记

| 考点 | 核心结论 |
|---|---|
| 页面与页框 | 大小相同 |
| 分页碎片 | 内部碎片，无外部碎片 |
| 页号 | 逻辑地址整除页面大小 |
| 页内偏移 | 逻辑地址对页面大小取余 |
| 物理地址 | 页框号×页面大小＋偏移 |
| 页表 | 存在主存 |
| 快表 | CPU内部，缓存页表项 |
| 两级页表 | 对页表再分页、建立外层索引 |

本节依据PPT第297～316页、原作业汇编第5页及往年题汇编第3、9、11、13、23页整理。课堂笔记未检索到独立的分页管理授课记录；TLB有效访问时间公式为补充考点，两级页表示意图为简化重绘。

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

基本分页存储管理中，页面与页框的关系是（ ）。

*来源：原作业第18题*

- A. 页框必须比页面大
- B. 页面和页框大小相等
- C. 页号必须等于页框号
- D. 每个页面必须占用多个页框

??? note "展开答案"

    **参考答案：** B · 页面和页框大小相等

    页面是逻辑空间划分单位，页框是物理空间划分单位，两者大小相等。

### 自测 2 { #self-2 }

在基本分页系统中，增大页面大小通常会导致（ ）。

*来源：PPT第302页*

- A. 页表增大，内部碎片减少
- B. 页表增大，内部碎片增加
- C. 产生外部碎片
- D. 页表减小，内部碎片增加

??? note "展开答案"

    **参考答案：** D · 页表减小，内部碎片增加

    页越大，页数越少，页表开销越小，但页内碎片通常越多。

### 自测 3 { #self-3 }

有关分页系统中页表的说法错误的是（ ）。

*来源：2014—2015学年A卷 · 选择题7*

- A. 可以通过页表限制程序访问的主存空间
- B. 页表一般存储在CPU中的特定寄存器里
- C. 可以通过页表实现地址重定位
- D. 可以通过页表实现对页的存取权限控制

??? note "展开答案"

    **参考答案：** B · 页表一般存储在CPU中的特定寄存器里

    页表一般存放于主存，CPU中的寄存器保存页表定位信息。

### 自测 4 { #self-4 }

32位逻辑地址，页面大小为8KB，则页号和页内偏移分别占多少位？

*来源：PPT第303页变式*

- A. 19位、13位
- B. 20位、12位
- C. 13位、19位
- D. 16位、16位

??? note "展开答案"

    **参考答案：** A · 19位、13位

    8KB=2^13 B，偏移13位，页号32−13=19位。

### 自测 5 { #self-5 }

某分页系统页面大小为1KB，逻辑地址为2500（十进制），其页号和页内偏移分别为（ ）。

*来源：地址转换计算*

- A. 1，1476
- B. 2，500
- C. 2，452
- D. 3，452

??? note "展开答案"

    **参考答案：** C · 2，452

    2500=2×1024+452。

### 自测 6 { #self-6 }

4KB页面，逻辑地址为0x00003ABC，页表中第3页对应第7号页框，其物理地址为（ ）。

*来源：PPT第307页变式*

- A. 0x00003ABC
- B. 0x00007000
- C. 0x00007ABC
- D. 0x0000A007

??? note "展开答案"

    **参考答案：** C · 0x00007ABC

    页号3替换为页框号7，页内偏移ABC保持不变。

### 自测 7 { #self-7 }

有关分页系统中快表机制的作用，说法错误的是（ ）。

*来源：2022—2023学年A卷 · 选择题8原题*

- A. 提高指令执行的速度
- B. 快表中存放当前常用的页面
- C. 对快表可以实现并行查找以提高速度
- D. 快表设置在CPU的内部

??? note "展开答案"

    **参考答案：** B · 快表中存放当前常用的页面

    快表缓存的是页表项，而不是页面数据。

### 自测 8 { #self-8 }

单级页表系统中，不考虑其他缓存，TLB命中和未命中时，访问目标数据分别需要多少次主存访问？

*来源：PPT第309～310页*

- A. 0次、1次
- B. 1次、1次
- C. 2次、3次
- D. 1次、2次

??? note "展开答案"

    **参考答案：** D · 1次、2次

    命中时直接访问数据，未命中时需先访问主存页表。

### 自测 9 { #self-9 }

32位逻辑地址、4KB页面、4B页表项，覆盖全部逻辑地址空间的单级页表需要多大空间？

*来源：PPT第311～314页*

- A. 4MB
- B. 4KB
- C. 1MB
- D. 16MB

??? note "展开答案"

    **参考答案：** A · 4MB

    页数为2^20，页表大小=2^20×4B=4MB。

### 自测 10 { #self-10 }

关于两级页表中的外层页表，下列说法错误的是（ ）。

*来源：2022年宣城校区A卷 · 选择题6改编*

- A. 它可以理解为页表的页表
- B. 它记录下级页表的位置
- C. 它记录页面在磁盘中的物理位置
- D. 它支持下级页表离散存放

??? note "展开答案"

    **参考答案：** C · 它记录页面在磁盘中的物理位置

    外层页表用于定位下级页表，而不是记录磁盘上页面的位置。

### 自测 11 { #self-11 }

【错题复测】动态分区分配中，分区大小、位置和数量都可以随程序的装入与回收发生变化。

*来源：上一节第8题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    动态分区不同于固定分区，其大小、位置、数量均可变化。

### 自测 12 { #self-12 }

【错题复测】某进程需要12KB内存，系统只剩三个互不相邻的4KB空闲区。在不进行紧凑的情况下，哪种方式可以装入该进程？

*来源：上一节第9题*

- A. 固定分区分配
- B. 动态分区分配
- C. 单一连续分配
- D. 采用4KB页面的基本分页

??? note "展开答案"

    **参考答案：** D · 采用4KB页面的基本分页

    分页允许将三个页面分别装入三个不相邻的页框，而连续分配要求整个进程占用连续区域。


下一节：[**分段及段页式管理**](memory-segmentation.md)

*讲解整理自《开始操作系统复习》“第四章第三节：基本分页存储管理”。课件页码沿用阅读版合订本。*
