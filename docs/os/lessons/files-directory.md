---
title: 目录、FCB 与 inode
course: 操作系统
kind: knowledge
---

# 目录、FCB 与 inode

[返回本章速查](../files.md) · [资料与覆盖](../sources.md)

## 目录管理的基本要求（P450）

操作系统需要实现四个目标：

- 按名存取：用户通过文件名访问文件，不必知道实际磁盘块号。
- 提高目录检索速度：尽可能减少查找文件时的磁盘I/O。
- 实现文件共享：允许多个用户访问同一个文件。
- 允许文件重名：不同用户、不同目录中的文件可以具有相同名称。

后面介绍的FCB、索引结点和树形目录，实际上都是围绕这四个目标设计的。

## 文件控制块 FCB（P451～454）

### 为什么需要FCB？

第二章中，操作系统通过PCB管理进程，因为操作系统需要保存进程状态、程序计数器、资源分配等信息。

同样，为了管理文件，操作系统也需要一种专门的数据结构，记录文件的属性信息。

这就是文件控制块（File Control Block，FCB）。

| 信息类别 | 内容 |
|---|---|
| 基本信息 | 文件名、物理位置、逻辑结构、物理结构 |
| 存取控制信息 | 文件主、其他用户的访问权限 |
| 使用信息 | 创建时间、修改时间、访问时间等 |

文件内容和FCB是两种不同的信息。文件内容是用户实际存储的数据，FCB则是操作系统用于管理这些数据的信息。

### MS-DOS的FCB结构（P452～453）

老师在课堂上详细介绍了FAT12/16采用的32字节目录项。

32字节FCB的字段布局

<figure class="lesson-visual">
  <svg viewBox="0 0 340 152" role="img" aria-label="MS-DOS 的 32 字节目录项字段布局。">
    <rect x="10" y="26" width="160" height="36" stroke="#4D85D4" fill="#4D85D4" fill-opacity=".18"/>
    <text x="90" y="48" font-size="10" text-anchor="middle" fill="currentColor">文件名</text>
    <text x="10" y="19" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="170" y="26" width="60" height="36" stroke="#4D85D4" fill="#4D85D4" fill-opacity=".18"/>
    <text x="200" y="48" font-size="10" text-anchor="middle" fill="currentColor">扩展名</text>
    <text x="170" y="19" font-size="10" text-anchor="middle" fill="currentColor">8</text>
    <rect x="230" y="26" width="20" height="36" stroke="#29966D" fill="#29966D" fill-opacity=".18"/>
    <text x="240" y="48" font-size="10" text-anchor="middle" fill="currentColor"/>
    <text x="230" y="19" font-size="10" text-anchor="middle" fill="currentColor">11</text>
    <rect x="250" y="26" width="80" height="36" stroke="#888888" fill="#888888" fill-opacity=".18"/>
    <text x="290" y="48" font-size="10" text-anchor="middle" fill="currentColor">备用</text>
    <text x="250" y="19" font-size="10" text-anchor="middle" fill="currentColor">12</text>
    <rect x="10" y="104" width="120" height="36" stroke="#888888" fill="#888888" fill-opacity=".18"/>
    <text x="70" y="126" font-size="10" text-anchor="middle" fill="currentColor">备用</text>
    <text x="10" y="97" font-size="10" text-anchor="middle" fill="currentColor">16</text>
    <rect x="130" y="104" width="40" height="36" stroke="#9270C2" fill="#9270C2" fill-opacity=".18"/>
    <text x="150" y="126" font-size="10" text-anchor="middle" fill="currentColor">时间</text>
    <text x="130" y="97" font-size="10" text-anchor="middle" fill="currentColor">22</text>
    <rect x="170" y="104" width="40" height="36" stroke="#9270C2" fill="#9270C2" fill-opacity=".18"/>
    <text x="190" y="126" font-size="10" text-anchor="middle" fill="currentColor">日期</text>
    <text x="170" y="97" font-size="10" text-anchor="middle" fill="currentColor">24</text>
    <rect x="210" y="104" width="40" height="36" stroke="#C18845" fill="#C18845" fill-opacity=".18"/>
    <text x="230" y="126" font-size="10" text-anchor="middle" fill="currentColor">首块</text>
    <text x="210" y="97" font-size="10" text-anchor="middle" fill="currentColor">26</text>
    <rect x="250" y="104" width="80" height="36" stroke="#29966D" fill="#29966D" fill-opacity=".18"/>
    <text x="290" y="126" font-size="10" text-anchor="middle" fill="currentColor">文件尺寸</text>
    <text x="250" y="97" font-size="10" text-anchor="middle" fill="currentColor">28</text>
    <text x="330" y="19" font-size="10" text-anchor="end" fill="currentColor">15</text>
    <text x="330" y="97" font-size="10" text-anchor="end" fill="currentColor">31</text>
    <path d="M240 62 V77 H260" stroke="#29966D" fill="none"/>
    <text x="263" y="80" font-size="10" fill="currentColor">属性</text>
  </svg>
  <figcaption>MS-DOS 的 32 字节目录项字段布局。</figcaption>
</figure>

其中三个字段需要重点理解。

文件名与扩展名分别占8字节和3字节，形成早期DOS的8.3文件名格式。

首块号占2字节。结合上一节的FAT机制，只要知道首块号，就能够通过FAT找到文件剩余的全部盘块。

文件尺寸占4字节。若采用无符号整数表示，最大值为：

$$
2^{32}-1\text{ B}=4\text{ GiB}-1\text{ B}
$$

这也解释了为什么FAT32文件系统不能存储达到4GiB的单个文件，即使磁盘还有大量空闲空间。

这里限制文件大小的是文件尺寸字段，而不是磁盘剩余容量。

### 直接使用FCB构造目录（P454）

目录本身可以看作一种特殊文件，其内容是一个FCB数组。

假设每个FCB占32B，磁盘块大小为4KB，那么一个目录盘块可以存储：

$$
\frac{4096}{32}=128\text{ 个FCB}
$$

如果目录中有256个文件，就需要两个盘块存储这些目录项。

但查找一个文件时，我们实际上只需要比较文件名和扩展名。FCB中的文件尺寸、时间、权限等信息在查找过程中暂时没有用处，却仍然占用了磁盘空间和I/O带宽。

如何解决这一问题？

将查找文件所需的信息和管理文件所需的信息分开存储。

这就是inode设计的出发点。

---

## 索引结点 inode（P455～456）

### 为什么引入inode？

UNIX将原来的FCB拆分为两部分：

- 文件目录项：文件名＋索引结点编号。
- 索引结点：除文件名之外的其他文件属性。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 212" role="img" aria-label="PPT第455页原例：目录项通过inode编号定位文件属性。">
    <text x="76" y="18" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">文件目录</text>
    <text x="259" y="18" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">索引结点区</text>
    <rect x="5" y="32" width="100" height="38" stroke="#8191A3" fill="#6489B6" fill-opacity=".12"/>
    <rect x="105" y="32" width="40" height="38" stroke="#8191A3" fill="#6489B6" fill-opacity=".2"/>
    <text x="55" y="55" font-size="11" text-anchor="middle" fill="currentColor">test</text>
    <text x="125" y="55" font-size="11" text-anchor="middle" fill="currentColor">289</text>
    <rect x="5" y="71" width="100" height="38" stroke="#8191A3" fill="#6489B6" fill-opacity=".12"/>
    <rect x="105" y="71" width="40" height="38" stroke="#8191A3" fill="#6489B6" fill-opacity=".2"/>
    <text x="55" y="94" font-size="11" text-anchor="middle" fill="currentColor">passwd.txt</text>
    <text x="125" y="94" font-size="11" text-anchor="middle" fill="currentColor">14</text>
    <rect x="5" y="110" width="100" height="38" stroke="#8191A3" fill="#6489B6" fill-opacity=".12"/>
    <rect x="105" y="110" width="40" height="38" stroke="#8191A3" fill="#6489B6" fill-opacity=".2"/>
    <text x="55" y="133" font-size="11" text-anchor="middle" fill="currentColor">a.zip</text>
    <text x="125" y="133" font-size="11" text-anchor="middle" fill="currentColor">34</text>
    <rect x="205" y="29" width="130" height="49" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".12"/>
    <text x="270" y="47" font-size="11" text-anchor="middle" fill="currentColor">inode 14</text>
    <text x="270" y="64" font-size="9" text-anchor="middle" fill="currentColor">权限、大小、块地址等</text>
    <rect x="205" y="88" width="130" height="49" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".12"/>
    <text x="270" y="106" font-size="11" text-anchor="middle" fill="currentColor">inode 34</text>
    <text x="270" y="123" font-size="9" text-anchor="middle" fill="currentColor">权限、大小、块地址等</text>
    <rect x="205" y="147" width="130" height="49" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".12"/>
    <text x="270" y="165" font-size="11" text-anchor="middle" fill="currentColor">inode 289</text>
    <text x="270" y="182" font-size="9" text-anchor="middle" fill="currentColor">权限、大小、块地址等</text>
    <path d="M145 51 C175 51 175 171 205 171 m-5 -4 l5 4 l-5 4" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <path d="M145 90 C175 90 175 53 205 53 m-5 -4 l5 4 l-5 4" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <path d="M145 129 C175 129 175 112 205 112 m-5 -4 l5 4 l-5 4" stroke="#8191A3" stroke-width="1.5" fill="none"/>
  </svg>
  <figcaption>PPT第455页原例：目录项通过inode编号定位文件属性。</figcaption>
</figure>

查找 `passwd.txt` 时，先搜索文件目录，得到inode编号14，然后读取14号inode，取得文件的权限、大小、磁盘块地址等信息。

这也将上一节的混合索引机制连接起来了：inode内部可以存储直接地址及各级间接地址。

### 为什么这样能够提高检索效率？

根据11月19日课堂笔记和PPT第455页的经典UNIX模型：

原来的FCB占32B，拆分后的目录项只包含14B文件名和2B索引结点编号，共16B。

以检索 256 个文件的目录为例。

| 目录组织 | 第 1 个盘块 | 第 2 个盘块 | 目录大小 |
| --- | --- | --- | --- |
| 完整 FCB 目录 | 128 个目录项 | 128 个目录项 | 256 × 32 B = 8 KB |
| inode 式目录 | 256 个目录项 | 无需第 2 块 | 256 × 16 B = 4 KB |

搜索目录时需要读取的数据量减少了，最坏情况下扫描目录所需的I/O次数也随之减少。

找到目标后仍需读取对应inode，因此不能说整个打开文件过程的I/O次数一定减半。优化的重点是目录检索本身。

### 磁盘索引结点与内存索引结点

这是老师在课堂上明确提醒的判断题陷阱。

磁盘inode长期保存在磁盘上。当文件被使用时，系统可以将inode读入内存，并增加一些运行期间需要的管理信息。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
<strong>磁盘索引结点</strong>
<small>
持久化文件属性
</small>
文件大小、访问权限、时间、物理块地址等
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<small>
读入内存并补充信息
</small>
</div>
<div class="lesson-flow-node">
<strong>内存索引结点</strong>
<div class="lesson-flow-node">
磁盘索引结点的内容
</div>
<div class="lesson-flow-node lesson-flow-focus">
索引结点编号、状态、访问计数、逻辑设备号、链接指针
</div>
</div>
</figure>

二者管理的是同一个文件，区别在于存放位置和所包含的信息。

不能认为磁盘inode用于管理磁盘，而内存inode用于管理内存。这是课堂笔记中老师专门指出的错误说法。

---

## 目录结构（P457～461）

### 单级目录

所有文件都放在同一张目录表中。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 96" role="img" aria-label="单级目录中，所有文件都挂在同一个根目录下。">
    <rect x="125" y="5" width="90" height="30" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".15"/>
    <text x="170" y="24" font-size="12" text-anchor="middle" fill="currentColor">根目录</text>
    <path d="M170 35 V49 H43 V61 M43 49 H297 M127 49 V61 M212 49 V61 M297 49 V61" stroke="#8191A3" fill="none"/>
    <rect x="5" y="61" width="75" height="29" rx="3" stroke="#8191A3" fill="#888888" fill-opacity=".08"/>
    <text x="42.5" y="79" font-size="11" text-anchor="middle" fill="currentColor">A.c</text>
    <rect x="90" y="61" width="75" height="29" rx="3" stroke="#8191A3" fill="#888888" fill-opacity=".08"/>
    <text x="127.5" y="79" font-size="11" text-anchor="middle" fill="currentColor">B.c</text>
    <rect x="175" y="61" width="75" height="29" rx="3" stroke="#8191A3" fill="#888888" fill-opacity=".08"/>
    <text x="212.5" y="79" font-size="11" text-anchor="middle" fill="currentColor">C.txt</text>
    <rect x="260" y="61" width="75" height="29" rx="3" stroke="#8191A3" fill="#888888" fill-opacity=".08"/>
    <text x="297.5" y="79" font-size="11" text-anchor="middle" fill="currentColor">D.exe</text>
  </svg>
  <figcaption>单级目录中，所有文件都挂在同一个根目录下。</figcaption>
</figure>

文件数量较少时，这种方法简单有效。

但如果两个用户都创建 `main.c`，系统就无法通过文件名区分它们。此外，文件越多，线性检索的效率越低。

### 二级目录

为了解决不同用户之间的重名问题，可以为每个用户建立一个独立目录。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 151" role="img" aria-label="二级目录为各用户保留独立的文件目录。">
    <rect x="125" y="5" width="90" height="30" rx="3" stroke="#6489B6" fill="#6489B6" fill-opacity=".13"/>
    <text x="170" y="24" font-size="11" text-anchor="middle" fill="currentColor">主文件目录</text>
    <rect x="40" y="58" width="90" height="30" rx="3" stroke="#6489B6" fill="#6489B6" fill-opacity=".13"/>
    <text x="85" y="77" font-size="11" text-anchor="middle" fill="currentColor">用户A目录</text>
    <rect x="210" y="58" width="90" height="30" rx="3" stroke="#6489B6" fill="#6489B6" fill-opacity=".13"/>
    <text x="255" y="77" font-size="11" text-anchor="middle" fill="currentColor">用户B目录</text>
    <rect x="5" y="112" width="75" height="30" rx="3" stroke="#8191A3" fill="#888888" fill-opacity=".13"/>
    <text x="42.5" y="131" font-size="11" text-anchor="middle" fill="currentColor">main.c</text>
    <rect x="90" y="112" width="75" height="30" rx="3" stroke="#8191A3" fill="#888888" fill-opacity=".13"/>
    <text x="127.5" y="131" font-size="11" text-anchor="middle" fill="currentColor">a.txt</text>
    <rect x="175" y="112" width="75" height="30" rx="3" stroke="#8191A3" fill="#888888" fill-opacity=".13"/>
    <text x="212.5" y="131" font-size="11" text-anchor="middle" fill="currentColor">main.c</text>
    <rect x="260" y="112" width="75" height="30" rx="3" stroke="#8191A3" fill="#888888" fill-opacity=".13"/>
    <text x="297.5" y="131" font-size="11" text-anchor="middle" fill="currentColor">b.txt</text>
    <path d="M170 35 V45 H85 V58 M170 45 H255 V58 M85 88 V100 H42 V112 M85 100 H127 V112 M255 88 V100 H212 V112 M255 100 H297 V112" stroke="#8191A3" fill="none"/>
  </svg>
  <figcaption>二级目录为各用户保留独立的文件目录。</figcaption>
</figure>

现在用户A和用户B都可以创建 `main.c`，因为它们位于不同的目录。

但对于同一个用户，如果文件数量很多，仍然缺少进一步分类的机制。

### 多级目录（树形目录）

允许任意目录继续包含子目录，从而形成树形结构。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 230" role="img" aria-label="树形目录允许用户目录下面再分出多级子目录。">
    <rect x="135" y="5" width="70" height="32" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".13"/>
    <text x="170" y="25" font-size="11" text-anchor="middle" fill="currentColor">/</text>
    <rect x="50" y="60" width="90" height="32" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".13"/>
    <text x="95" y="80" font-size="11" text-anchor="middle" fill="currentColor">课程</text>
    <rect x="225" y="60" width="90" height="32" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".13"/>
    <text x="270" y="80" font-size="11" text-anchor="middle" fill="currentColor">实验室</text>
    <rect x="5" y="118" width="75" height="32" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".13"/>
    <text x="42.5" y="138" font-size="11" text-anchor="middle" fill="currentColor">OS</text>
    <rect x="95" y="118" width="75" height="32" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".13"/>
    <text x="132.5" y="138" font-size="11" text-anchor="middle" fill="currentColor">计网</text>
    <rect x="225" y="118" width="90" height="32" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".13"/>
    <text x="270" y="138" font-size="11" text-anchor="middle" fill="currentColor">机器人</text>
    <rect x="5" y="180" width="75" height="32" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".13"/>
    <text x="42.5" y="200" font-size="11" text-anchor="middle" fill="currentColor">main.c</text>
    <rect x="95" y="180" width="75" height="32" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".13"/>
    <text x="132.5" y="200" font-size="11" text-anchor="middle" fill="currentColor">main.c</text>
    <rect x="225" y="180" width="90" height="32" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".13"/>
    <text x="270" y="200" font-size="11" text-anchor="middle" fill="currentColor">main.c</text>
    <path d="M170 37 V48 H95 V60 M170 48 H270 V60 M95 92 V105 H42 V118 M95 105 H132 V118 M270 92 V118 M42 150 V180 M132 150 V180 M270 150 V180" stroke="#8191A3" stroke-width="1.4" fill="none"/>
  </svg>
  <figcaption>树形目录允许用户目录下面再分出多级子目录。</figcaption>
</figure>

树形目录解决了文件分类与重名问题，还可以将检索范围缩小到某个子目录。

但它也有代价：如果目录层次很深，查找文件时需要逐级读取目录，可能产生多次磁盘I/O。

因此，操作系统引入当前目录、目录缓存等机制来减少重复查找。

| 特点 | 单级目录 | 二级目录 | 树形目录 |
|---|---|---|---|
| 允许文件重名 | 否 | 不同用户间 | 不同目录间 |
| 文件分类能力 | 弱 | 按用户分类 | 多级分类 |
| 检索范围 | 整个目录 | 用户目录 | 指定子目录 |

---

## 绝对路径与相对路径（P462）

同一个文件名可以在不同目录下重复出现，因此仅凭文件名可能无法唯一确定文件。

解决方法是使用路径名。

以PPT第462页的目录结构为例，当前目录为 `/B`，目标文件M位于子目录E中。

当前目录

绝对路径`/B/E/M`
相对路径

<figure class="lesson-visual">
  <strong>当前目录为 /B，相对路径为 E/M</strong>
  <svg viewBox="0 0 340 222" role="img" aria-label="当前目录为 /B，相对路径为 E/M">
    <rect x="130" y="5" width="80" height="35" rx="4" stroke="#8191A3" stroke-width="1" fill="#888888" fill-opacity="0.1"/>
    <text x="170" y="27" font-size="13" text-anchor="middle" fill="currentColor">/</text>
    <path d="M170 40 V62" stroke="#8191A3" stroke-width="1.5"/>
    <rect x="130" y="62" width="80" height="35" rx="4" stroke="#4D85D4" stroke-width="2" fill="#4D85D4" fill-opacity="0.22"/>
    <text x="170" y="84" font-size="13" text-anchor="middle" fill="currentColor">B</text>
    <text x="118" y="84" font-size="11" text-anchor="end" fill="currentColor">当前目录</text>
    <path d="M170 97 V119" stroke="#8191A3" stroke-width="1.5"/>
    <rect x="130" y="119" width="80" height="35" rx="4" stroke="#8191A3" stroke-width="1" fill="#888888" fill-opacity="0.1"/>
    <text x="170" y="141" font-size="13" text-anchor="middle" fill="currentColor">E</text>
    <path d="M170 154 V176" stroke="#8191A3" stroke-width="1.5"/>
    <rect x="130" y="176" width="80" height="35" rx="4" stroke="#29966D" stroke-width="1" fill="#29966D" fill-opacity="0.1"/>
    <text x="170" y="198" font-size="13" text-anchor="middle" fill="currentColor">M</text>
  </svg>
</figure>

绝对路径从根目录开始，不受当前目录变化影响。

相对路径从当前目录开始，因此当前目录变化后，相对路径也可能变化。

设置当前目录的主要原因是减少不必要的目录检索，提高文件查找效率。这是2014—2015学年A卷选择题第14题的考点。

补充一个细节：课堂强调单独的文件名不能在整个目录树中唯一标识文件，但如果目标恰好位于当前目录中，单独的文件名本身也可以构成有效的相对路径。

---

## 目录线性检索（P463～464）

### 线性检索的基本原理

假设要访问 `/usr/ast/mbox`。

操作系统不能直接在整个磁盘中搜索完整字符串，而是将路径拆分为多个组成部分，再逐级查找。

首先从根目录中找到usr，再进入usr目录找到ast，最后进入ast目录找到mbox。

每找到一个中间目录，就利用对应的inode找到该目录的数据块，再继续查找下一部分。

### PPT第464页原例

| 所在目录 | 当前分量 | 找到以后 |
| --- | --- | --- |
| 根目录 / | usr | 进入 /usr |
| /usr | ast | 进入 /usr/ast |
| /usr/ast | mbox | 取得目标目录项或 inode |

有两个细节需要注意：

第一，线性检索不是必须从根目录开始。绝对路径从根目录开始，相对路径从当前目录开始。

第二，只要某个路径分量找不到，就应停止检索并返回失败，不能跳过这个分量继续搜索。

## 打开文件相关数据结构（往年题补充）

PPT第450～464页没有详细展开打开文件表，但2022年B卷考查了这一机制，因此需要补充理解。

假设两个进程分别执行 `open()`，打开同一个文件。

它们读取文件的速度和位置可能不同，因此不能把读写指针直接放在共享的inode中，否则一个进程读取数据会影响另一个进程的读取位置。

操作系统将每次打开操作的信息与文件本身的属性分开管理。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 266" role="img" aria-label="两个进程分别独立打开同一文件的经典UNIX模型。">
    <rect x="7" y="7" width="152" height="45" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".1"/>
    <text x="83" y="24" font-size="12" text-anchor="middle" fill="currentColor">进程A</text>
    <text x="83" y="40" font-size="10" text-anchor="middle" fill="currentColor">用户打开文件表：fd=3</text>
    <path d="M83 52 V82 m-4 -6 l4 6 l4 -6" stroke="#8191A3" fill="none"/>
    <rect x="7" y="82" width="152" height="66" rx="4" stroke="#C18845" fill="#C18845" fill-opacity=".13"/>
    <text x="83" y="100" font-size="11" text-anchor="middle" fill="currentColor">系统打开文件表项</text>
    <text x="83" y="119" font-size="11" text-anchor="middle" fill="currentColor">读写偏移：100B</text>
    <text x="83" y="136" font-size="10" text-anchor="middle" fill="currentColor">打开方式等信息</text>
    <rect x="181" y="7" width="152" height="45" rx="4" stroke="#6489B6" fill="#6489B6" fill-opacity=".1"/>
    <text x="257" y="24" font-size="12" text-anchor="middle" fill="currentColor">进程B</text>
    <text x="257" y="40" font-size="10" text-anchor="middle" fill="currentColor">用户打开文件表：fd=3</text>
    <path d="M257 52 V82 m-4 -6 l4 6 l4 -6" stroke="#8191A3" fill="none"/>
    <rect x="181" y="82" width="152" height="66" rx="4" stroke="#C18845" fill="#C18845" fill-opacity=".13"/>
    <text x="257" y="100" font-size="11" text-anchor="middle" fill="currentColor">系统打开文件表项</text>
    <text x="257" y="119" font-size="11" text-anchor="middle" fill="currentColor">读写偏移：400B</text>
    <text x="257" y="136" font-size="10" text-anchor="middle" fill="currentColor">打开方式等信息</text>
    <path d="M83 148 V172 H170 V194 M257 148 V172 H170" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="85" y="194" width="170" height="63" rx="4" stroke="#29966D" fill="#29966D" fill-opacity=".14"/>
    <text x="170" y="215" font-size="12" text-anchor="middle" fill="currentColor">共享的内存 inode</text>
    <text x="170" y="235" font-size="11" text-anchor="middle" fill="currentColor">文件大小、权限、块地址</text>
    <text x="170" y="249" font-size="10" text-anchor="middle" fill="currentColor">同一个文件</text>
  </svg>
  <figcaption>两个进程分别独立打开同一文件的经典UNIX模型。</figcaption>
</figure>

| 数据结构 | 管理的信息 |
|---|---|
| 用户打开文件表 | 文件描述符fd |
| 系统打开文件表 | 本次打开的读写偏移、打开方式等 |
| 内存inode | 文件本身的属性及存储信息 |

因此，两个进程独立打开同一文件时，可以共享同一个内存inode，但各自拥有独立的读写位置。

如果通过 `dup()` 或 `fork()` 等机制共享同一个打开文件表项，则可能共享读写偏移。这属于额外情况，不要与题目中的独立打开混淆。

---

## 原作业与本校往年题

教材第7章 · 原作业第20题
**1. 试说明在树形目录结构中线性检索法的检索过程，并给出相应的流程图。**

??? note "展开讲解或参考解"

    将路径名分解为若干组成部分。绝对路径从根目录开始，相对路径从当前目录开始。逐级线性检索各目录项，找到对应子目录后继续查找下一分量，直到取得目标文件的目录项或索引结点。若任一分量不存在，则检索失败。

    <figure class="lesson-visual">
      <svg viewBox="0 0 340 399" role="img" aria-label="考试可以按照此简化流程图绘制。若中间分量不是目录，同样应返回失败。">
        <rect x="100" y="5" width="140" height="30" rx="3" fill="#6489B6" fill-opacity=".1" stroke="#8191A3"/>
        <text x="170" y="24" font-size="11" text-anchor="middle" fill="currentColor">输入路径名</text>
        <rect x="85" y="52" width="170" height="35" rx="3" fill="#6489B6" fill-opacity=".1" stroke="#8191A3"/>
        <text x="170" y="73.5" font-size="11" text-anchor="middle" fill="currentColor">分解路径，确定起点</text>
        <rect x="85" y="105" width="170" height="35" rx="3" fill="#6489B6" fill-opacity=".1" stroke="#8191A3"/>
        <text x="170" y="126.5" font-size="11" text-anchor="middle" fill="currentColor">检索当前路径分量</text>
        <rect x="5" y="216" width="77" height="32" rx="3" fill="#6489B6" fill-opacity=".1" stroke="#8191A3"/>
        <text x="43.5" y="236" font-size="11" text-anchor="middle" fill="currentColor">返回失败</text>
        <rect x="100" y="325" width="140" height="32" rx="3" fill="#6489B6" fill-opacity=".1" stroke="#8191A3"/>
        <text x="170" y="345" font-size="11" text-anchor="middle" fill="currentColor">进入下一级目录</text>
        <rect x="230" y="325" width="105" height="32" rx="3" fill="#6489B6" fill-opacity=".1" stroke="#8191A3"/>
        <text x="282.5" y="345" font-size="11" text-anchor="middle" fill="currentColor">返回目录项</text>
        <path d="M170 35 V52 M170 87 V105 M170 140 V158" stroke="#8191A3" fill="none"/>
        <path d="M170 158 L235 190 L170 222 L105 190 Z" stroke="#8191A3" fill="#6489B6" fill-opacity=".1"/>
        <text x="170" y="194" font-size="11" text-anchor="middle" fill="currentColor">找到分量？</text>
        <path d="M105 190 H43 V216 M170 222 V245" stroke="#8191A3" fill="none"/>
        <text x="73" y="183" font-size="10" fill="currentColor">否</text>
        <text x="178" y="237" font-size="10" fill="currentColor">是</text>
        <path d="M170 245 L241 279 L170 313 L99 279 Z" stroke="#8191A3" fill="#6489B6" fill-opacity=".1"/>
        <text x="170" y="283" font-size="11" text-anchor="middle" fill="currentColor">最后分量？</text>
        <path d="M170 313 V325 M241 279 H283 V325 M100 341 H88 V379 H17 V122 H85" stroke="#8191A3" stroke-width="1.4" fill="none"/>
        <text x="178" y="321" font-size="10" fill="currentColor">否</text>
        <text x="254" y="272" font-size="10" fill="currentColor">是</text>
        <text x="50" y="394" font-size="10" text-anchor="middle" fill="currentColor">继续查找</text>
      </svg>
      <figcaption>考试可以按照此简化流程图绘制。若中间分量不是目录，同样应返回失败。</figcaption>
    </figure>

PPT第454～456页、11月19日课堂笔记
**2. 为什么引入索引结点？磁盘索引结点与内存索引结点有什么区别？**

??? note "展开讲解或参考解"

    引入索引结点，将文件名与其他文件属性分开存储，缩小目录项尺寸，减少目录检索的磁盘I/O，提高检索效率。

    磁盘索引结点存放于磁盘，记录除文件名外的文件属性；内存索引结点是在磁盘索引结点的基础上增加状态、访问计数、逻辑设备号、链接指针等运行管理信息。

---

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

文件控制块中存放的信息不应该包括（ ）。

*来源：2014—2015学年A卷选择题15*

- A. 文件名
- B. 文件修改时间
- C. 文件长度
- D. 文件的完整路径名

??? note "展开答案"

    **参考答案：** D · 文件的完整路径名

    经典FCB保存文件名及属性，而完整路径由目录层次关系确定，不需要保存在每个FCB中。

### 自测 2 { #self-2 }

MS-DOS的FCB中，首块号字段的主要作用是什么？

*来源：P452～453*

- A. 记录文件的字节长度
- B. 记录文件第一个盘块的编号
- C. 记录文件创建者
- D. 记录文件所有盘块的数量

??? note "展开答案"

    **参考答案：** B · 记录文件第一个盘块的编号

    知道首块号后，可以沿着FAT表中的后继关系找到剩余盘块。

### 自测 3 { #self-3 }

引入inode，将文件名与其他文件属性分开存储的主要目的是什么？

*来源：P454～455*

- A. 扩大磁盘物理容量
- B. 取消文件访问权限
- C. 减少目录检索的I/O开销
- D. 使所有文件连续存储

??? note "展开答案"

    **参考答案：** C · 减少目录检索的I/O开销

    检索时主要比较文件名，缩小目录项可以减少目录占用的盘块数。

### 自测 4 { #self-4 }

磁盘块大小为4KB，某UNIX文件系统的目录项占16B，则一个目录盘块最多可以存放多少个目录项？

*来源：11月19日课堂例题变式*

- A. 256
- B. 128
- C. 512
- D. 1024

??? note "展开答案"

    **参考答案：** A · 256

    4096÷16=256。

### 自测 5 { #self-5 }

磁盘索引结点用于管理磁盘文件，内存索引结点是为了管理内存空间而建立的索引结构。

*来源：老师课堂特别提醒的判断题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    二者均用于管理文件，内存inode是在磁盘inode基础上增加运行管理信息形成的结构。

### 自测 6 { #self-6 }

采用inode组织目录时，文件名通常存放在（ ）。

*来源：P455*

- A. 数据块中
- B. FAT表中
- C. 内存页表中
- D. 目录项中

??? note "展开答案"

    **参考答案：** D · 目录项中

    目录项记录文件名和inode编号，inode主要保存除文件名之外的文件属性。

### 自测 7 { #self-7 }

设置当前目录的主要原因是（ ）。

*来源：2014—2015学年A卷选择题14*

- A. 节省主存空间
- B. 加快文件查找速度
- C. 节省辅助空间
- D. 便于打开文件

??? note "展开答案"

    **参考答案：** B · 加快文件查找速度

    从当前目录开始检索，可以省去从根目录开始的部分重复路径查找。

### 自测 8 { #self-8 }

当前目录为/home/student，目标文件的绝对路径为/home/student/os/main.c，则其相对路径为（ ）。

*来源：P462*

- A. os/main.c
- B. /os/main.c
- C. /main.c
- D. student/os/main.c

??? note "展开答案"

    **参考答案：** A · os/main.c

    相对路径从当前目录开始，不需要包含当前目录之前的路径分量。

### 自测 9 { #self-9 }

下面关于目录检索的论述中，正确的是（ ）。

*来源：2022年B卷选择题1，选项文字整理*

- A. 现代操作系统全部使用散列法替代顺序检索
- B. 树形目录检索一定从根目录开始
- C. 顺序检索时，只要路径名的一个分量未找到，便应停止查找
- D. 完成目录检索后一定直接得到文件的最终物理字节地址

??? note "展开答案"

    **参考答案：** C · 顺序检索时，只要路径名的一个分量未找到，便应停止查找

    任一级路径分量不存在，都意味着完整路径无法定位。找到目录项后还可能需要进一步读取inode及索引块。

### 自测 10 { #self-10 }

在树形目录中，不同目录下可以存在名称相同的文件。

*来源：P460～461*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    目录层次及路径名能够区分位于不同目录中的同名文件。

### 自测 11 { #self-11 }

两个进程分别独立打开同一个普通文件，下列说法正确的是（ ）。

*来源：2022年B卷选择题2相关变式*

- A. 必须具有相同的读写偏移
- B. 分别建立两个不同的磁盘inode
- C. 一定获得不同数值的文件描述符
- D. 可以共享内存inode，但具有各自的打开文件表项

??? note "展开答案"

    **参考答案：** D · 可以共享内存inode，但具有各自的打开文件表项

    文件描述符属于各进程自己的描述符表，其数值可以相同；独立打开的读写偏移相互独立。

### 自测 12 { #self-12 }

查找绝对路径/usr/ast/mbox时，在根目录中找到usr的inode后，下一步应该（ ）。

*来源：P464、原作业第20题*

- A. 直接读取mbox的文件内容
- B. 根据usr的inode定位其目录数据，查找ast
- C. 回到根目录直接查找ast
- D. 将usr作为最终目标文件返回

??? note "展开答案"

    **参考答案：** B · 根据usr的inode定位其目录数据，查找ast

    中间路径分量对应子目录，必须进入该目录继续检索。


下一节：[**位示图、成组链接、共享与一致性**](files-space.md)

*讲解整理自《开始操作系统复习》“第六章第三节：目录管理”。课件页码沿用阅读版合订本。*
