---
title: 文件系统与逻辑结构
course: 操作系统
kind: knowledge
---

# 文件系统与逻辑结构

[返回本章速查](../files.md) · [资料与覆盖](../sources.md)

## 文件、记录与数据项（P414～418）

### 文件的数据组成

假设我们需要保存一个班级的学生成绩，文件名为 `students.dat`。

**students.dat**

文件

| 学号 | 姓名 | 年龄 | 成绩 |
| --- | --- | --- | --- |
| 24001 | 张三 | 19 | 95 |
| 24002 | 李四 | 20 | 87 |
| 24003 | 王五 | 19 | 92 |

一行：记录
一个字段：数据项

整个学生成绩集合构成一个文件，每个学生的信息构成一条记录，记录中的姓名、年龄、成绩等分别构成数据项。

学号能够唯一标识一条记录，因此可以作为关键字（Key）。关键字也可以由多个数据项组合而成。

三者的层次关系为：

$$
文件\longrightarrow记录\longrightarrow数据项
$$

**数据项是有结构文件中可以命名的最小逻辑单位。** 这是2022—2023学年A卷填空题第5题的原考点。

### 有结构文件与无结构文件

上述学生成绩文件具有明确的记录结构，属于有结构文件，也称记录式文件。

而普通文本文件、二进制字节流文件等，可以看作连续的字节集合，属于无结构文件，也称流式文件。

例如，学生成绩表在应用看来是「记录 1 → 记录 2 → 记录 3」，普通文本可以按连续字节读取，例如 `HelloWorld`。

记录式文件以记录为逻辑组织单位，流式文件以字节或字符为单位。

例如Linux通常将普通文件视为字节流，由应用程序自己解释其中的内容。即使一个CSV文件内部具有表格结构，Linux文件系统也不必理解每行记录的具体含义。

### 文件类型（P418）

课件从三个不同角度对文件进行分类：

| 分类依据 | 类型 |
|---|---|
| 用途 | 系统文件、用户文件、库文件 |
| 数据形式 | 源文件、目标文件、可执行文件 |
| 存取控制属性 | 只执行文件、只读文件、读写文件 |

这三种分类并不冲突。例如一个用户编写的C语言源文件，可以同时属于用户文件、源文件和读写文件。

---

## 文件系统及文件操作（P419～422）

### 什么是文件系统？

磁盘硬件本身只负责存储数据，并不认识 `students.dat`、`main.c` 这些文件名。

因此操作系统需要设计一套机制来记录：

文件叫什么、文件在哪里、文件有多大、哪些用户可以访问，以及哪些盘块可以继续分配。

负责这些管理工作的软件机构就是文件系统（File System）。

课件第419页将文件系统分为三个层次。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
<strong>文件系统接口</strong>
<small>
open、read、write、close等操作
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
<strong>对象操纵和管理的软件</strong>
<small>
目录管理、存储空间分配、文件保护等
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
<strong>对象及其属性</strong>
<small>
文件、目录及对应的属性信息
</small>
</div>
</figure>

### Linux虚拟文件系统 VFS（P420）

这里的VFS与第四章的虚拟存储器不是同一个概念。

假设Linux系统同时连接了一个FAT格式的U盘和一个ext系列文件系统的硬盘。两种文件系统的内部组织方式不同，但是应用程序仍然可以通过相同的 `open()`、`read()` 接口访问它们。

如何实现？

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-node"><strong>用户进程</strong></div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>系统调用</div>
  <div class="lesson-flow-node"><strong>系统调用接口</strong></div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-node lesson-flow-focus"><strong>虚拟文件系统 VFS</strong><small>提供统一的文件操作接口</small></div>
  <svg viewBox="0 0 400 22" aria-hidden="true"><path d="M50 22 V12 H200 M150 22 V12 H200 M250 22 V12 H200 M350 22 V12 H200 M200 0 V12" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/></svg>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>IBM JFS</strong></div>
    <div class="lesson-flow-node"><strong>DOS FS</strong></div>
    <div class="lesson-flow-node"><strong>ext FS</strong></div>
    <div class="lesson-flow-node"><strong>ext2 FS</strong></div>
  </div>
  <svg viewBox="0 0 400 22" aria-hidden="true"><path d="M50 0 V12 H200 M150 0 V12 H200 M250 0 V12 H200 M350 0 V12 H200 M200 12 V22" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/></svg>
  <div class="lesson-flow-node"><strong>Page Cache（页缓存）</strong></div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-node"><strong>设备驱动程序</strong></div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-node"><strong>磁盘控制器</strong></div>
  <figcaption>根据课件第 420 页的 Linux 虚拟文件系统原图重绘。</figcaption>
</figure>

VFS在具体文件系统之上增加一个抽象层，使上层程序不必了解不同文件系统的内部实现。

这与上一章的设备独立性采用了类似的设计思想：通过统一接口屏蔽底层差异。

### 为什么操作文件需要先打开？（P421～422）

平时编写C程序时，通常会采用以下形式：

```c
FILE *fp = fopen("students.dat", "rb");
fread(buf, 1, 100, fp);
fclose(fp);
```

为什么不能直接读取文件，而要先执行打开操作？

因为操作系统首先需要根据文件名查找文件，取得文件属性、存储位置、访问权限等信息。如果每次读取几个字节都重新执行一遍查找过程，效率会非常低。

打开文件时，系统将必要的文件信息复制到内存，建立相应的管理数据结构。后续读写便可以利用这些信息完成。

关闭文件时，系统释放不再需要的打开文件相关数据结构，并按照文件系统的策略处理必要的修改信息。

课件将这一过程称为文件操作三部曲：

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
<strong>打开</strong>
<small>
建立数据结构
</small>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<strong>读写</strong>
<small>
访问文件内容
</small>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<strong>关闭</strong>
<small>
释放相关资源
</small>
</div>
</figure>

补充理解：现代系统中关闭文件不一定意味着全部数据立即持久化到磁盘，这与第五章的延迟写机制有关。

其他文件操作还包括创建、删除、截断和设置读写位置。目录操作包括创建目录、删除目录和检索目录。

---

## 文件的逻辑结构与物理结构（P423）

这是本章最重要的基础概念，也是原作业第6题。

假设一个文件包含四条记录，用户看到的顺序是A、B、C、D。

但是磁盘空间可能比较零散，操作系统实际上将这些记录存放到了不同位置。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 176" role="img" aria-label="逻辑记录 A、B、C、D 依次存放在物理盘块 1、6、2、8。">
    <text x="8" y="17" fill="currentColor" font-size="12">用户视角：逻辑记录的顺序</text>
    <g fill="none" stroke-width="2">
      <path d="M45 54 C45 86 57 90 57 124" stroke="#4D85D4"/>
      <path d="M128 54 C128 86 222 90 222 124" stroke="#29966D"/>
      <path d="M211 54 C211 86 90 90 90 124" stroke="#C18845"/>
      <path d="M294 54 C294 86 288 90 288 124" stroke="#9270C2"/>
    </g>
    <g font-size="13" fill="currentColor" text-anchor="middle">
      <text x="45" y="45">A</text>
      <text x="128" y="45">B</text>
      <text x="211" y="45">C</text>
      <text x="294" y="45">D</text>
      <text x="57" y="143">A</text>
      <text x="90" y="143">C</text>
      <text x="222" y="143">B</text>
      <text x="288" y="143">D</text>
    </g>
    <path d="M8 124 H338 V151 H8 Z M41 124V151 M74 124V151 M107 124V151 M140 124V151 M173 124V151 M206 124V151 M239 124V151 M272 124V151 M305 124V151" fill="none" stroke="currentColor" opacity=".4"/>
    <g fill="currentColor" font-size="11" text-anchor="middle">
      <text x="24" y="166">0</text>
      <text x="57" y="166">1</text>
      <text x="90" y="166">2</text>
      <text x="123" y="166">3</text>
      <text x="156" y="166">4</text>
      <text x="189" y="166">5</text>
      <text x="222" y="166">6</text>
      <text x="255" y="166">7</text>
      <text x="288" y="166">8</text>
      <text x="321" y="166">9</text>
    </g>
  </svg>
  <figcaption>物理盘块中的映射为 A → 1，B → 6，C → 2，D → 8。</figcaption>
</figure>

逻辑上相邻的记录，其物理存储位置不一定相邻。

| 比较 | 逻辑结构 | 物理结构 |
|---|---|---|
| 观察角度 | 用户 | 操作系统 |
| 关心的问题 | 数据如何组织 | 数据如何存放 |
| 典型方式 | 顺序、索引、索引顺序、直接文件 | 连续、链接、索引分配 |

例如用户读取文件的第100个字节，并不需要知道这个字节位于磁盘的哪个盘块。

文件目录及相应的外存分配结构负责将逻辑文件映射到物理文件。

这与第四章逻辑地址和物理地址的分离也具有相似的思想。

---

## 顺序文件（P424～426）

顺序文件将记录按照一定顺序组织起来，例如按照学号、时间或者其他关键字排列。

读取顺序文件时，系统需要知道下一次应该从哪里开始读，于是引入读指针 `Rptr` 和写指针 `Wptr`。

### 定长记录文件

假设每条学生记录占用100B，第一条记录从文件的第0字节开始。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>R0</strong><small>偏移 0</small></div>
    <div class="lesson-flow-node"><strong>R1</strong><small>偏移 100</small></div>
    <div class="lesson-flow-node"><strong>R2</strong><small>偏移 200</small></div>
    <div class="lesson-flow-node"><strong>R3</strong><small>偏移 300</small></div>
  </div>
  <figcaption>每条记录占 100 B，偏移以字节为单位。</figcaption>
</figure>

记录编号从0开始，所有记录等长。

读取完第0号记录后，指针从0移动到100；读取完第1号记录后，指针移动到200。

因此，课件给出的指针更新公式为：

$$
Rptr:=Rptr+L
$$

$$
Wptr:=Wptr+L
$$

其中L表示固定记录长度。

如果想直接读取第i号记录，也不需要从第一条记录开始逐条查找，因为它前面恰好有i条记录，每条占用L字节。

所以其文件内起始偏移为：

$$
\boxed{A_i=iL}
$$

例如第25号记录位于文件偏移2500B处。

如果题目说的是“第25条记录”，且第一条编号为0，则其编号实际上是24，偏移为2400B。注意编号口径。

### 变长记录文件

假设每条记录中包含一段个人简介，那么每条记录的长度就可能不同。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>R0</strong><small>60 B</small></div>
    <div class="lesson-flow-node"><strong>R1</strong><small>100 B</small></div>
    <div class="lesson-flow-node"><strong>R2</strong><small>40 B</small></div>
    <div class="lesson-flow-node"><strong>R3</strong><small>120 B</small></div>
  </div>
  <figcaption>每条记录的长度可以不同。图中给出按文件顺序存放的四条记录。</figcaption>
</figure>

示例中的长度已包含必要的记录管理开销。

此时不能再使用 $iL$ 计算记录位置，因为不同记录的长度不同。

第i号记录的起始位置取决于前面所有记录的长度：

$$
A_i=\sum_{j=0}^{i-1}L_j
$$

读取完一条记录，系统根据该记录的实际长度更新指针：

$$
Rptr:=Rptr+L_i
$$

PPT第425页的变长记录示意图还在每条记录前设置了一个长度字段。如果每个长度字段占1B，且 $L_j$ 只表示记录内容的长度，那么需要将这个额外字节也计入偏移：

$$
A_i=\sum_{j=0}^{i-1}(L_j+1)
$$

两种公式本质相同，区别只是记录长度是否包含长度字段。

### 顺序文件的优缺点

顺序文件适合批量处理。例如计算全班平均成绩，可以从头到尾依次读取，效率较高。

但是对于变长记录，如果要寻找某个学生，可能必须逐条读取并比较关键字。若需要在文件中间插入记录，还可能需要移动后续数据以保持记录顺序。

因此，需要一种既保留记录组织方式，又能快速定位单条记录的机制。

---

## 索引文件（P427～429）

### 为什么引入索引？

假设有10万条学生记录，现在只需要查询学号240003的学生。

对于变长顺序文件，无法直接根据学号计算其偏移，只能不断查找。

解决方法是额外建立一张索引表，记录每条记录的关键字与它在文件中位置的对应关系。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 205" role="img" aria-label="根据PPT第428页关键字索引表原理构造的学号查询示例。">
    <text x="73" y="17" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">索引表</text>
    <text x="260" y="17" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">变长记录文件</text>
    <rect x="5" y="29" width="82" height="38" fill="#6489B6" fill-opacity="0.08" stroke="#8191A3"/>
    <rect x="87" y="29" width="55" height="38" fill="#6489B6" fill-opacity="0.08" stroke="#8191A3"/>
    <text x="46" y="53" text-anchor="middle" font-size="12" fill="currentColor">240001</text>
    <text x="114" y="53" text-anchor="middle" font-size="12" fill="currentColor">0</text>
    <rect x="5" y="68" width="82" height="38" fill="#6489B6" fill-opacity="0.08" stroke="#8191A3"/>
    <rect x="87" y="68" width="55" height="38" fill="#6489B6" fill-opacity="0.08" stroke="#8191A3"/>
    <text x="46" y="92" text-anchor="middle" font-size="12" fill="currentColor">240002</text>
    <text x="114" y="92" text-anchor="middle" font-size="12" fill="currentColor">60</text>
    <rect x="5" y="107" width="82" height="38" fill="#6489B6" fill-opacity="0.26" stroke="#8191A3"/>
    <rect x="87" y="107" width="55" height="38" fill="#6489B6" fill-opacity="0.26" stroke="#8191A3"/>
    <text x="46" y="131" text-anchor="middle" font-size="12" fill="currentColor">240003</text>
    <text x="114" y="131" text-anchor="middle" font-size="12" fill="currentColor">160</text>
    <rect x="5" y="146" width="82" height="38" fill="#6489B6" fill-opacity="0.08" stroke="#8191A3"/>
    <rect x="87" y="146" width="55" height="38" fill="#6489B6" fill-opacity="0.08" stroke="#8191A3"/>
    <text x="46" y="170" text-anchor="middle" font-size="12" fill="currentColor">240004</text>
    <text x="114" y="170" text-anchor="middle" font-size="12" fill="currentColor">200</text>
    <rect x="216" y="29.0" width="116" height="28.799999999999997" fill="#6489B6" fill-opacity="0.1" stroke="#8191A3"/>
    <text x="274" y="47.4" font-size="11" text-anchor="middle" fill="currentColor">记录0 · 60B</text>
    <rect x="216" y="57.8" width="116" height="48.0" fill="#6489B6" fill-opacity="0.1" stroke="#8191A3"/>
    <text x="274" y="85.8" font-size="11" text-anchor="middle" fill="currentColor">记录1 · 100B</text>
    <rect x="216" y="105.8" width="116" height="19.2" fill="#29966D" fill-opacity="0.3" stroke="#29966D"/>
    <text x="274" y="119.39999999999999" font-size="11" text-anchor="middle" fill="currentColor">记录2 · 40B</text>
    <rect x="216" y="125.0" width="116" height="57.599999999999994" fill="#6489B6" fill-opacity="0.1" stroke="#8191A3"/>
    <text x="274" y="157.8" font-size="11" text-anchor="middle" fill="currentColor">记录3 · 120B</text>
    <path d="M142 126 C180 126 180 114 216 114" stroke="#29966D" stroke-width="2" fill="none"/>
    <path d="M209 110 L216 114 L209 118" stroke="#29966D" stroke-width="2" fill="none"/>
  </svg>
  <figcaption>根据PPT第428页关键字索引表原理构造的学号查询示例。</figcaption>
</figure>

查询学号240003时，先在索引表找到它，得到偏移160，再将读指针移动到160处读取记录。

### 为什么索引表可以折半查找？

虽然实际记录是变长的，但索引项只需要存放关键字和位置等固定格式的信息，因此索引表本身可以采用定长结构。

如果再按照关键字排序，就可以使用数据结构中学过的折半查找，将查找复杂度从线性查找的 $O(n)$ 降低到 $O(\log n)$。

索引文件的代价是额外空间开销：假设10万条记录，每个索引项占8B，那么索引表本身就需要约800KB。

于是又引出了下一种折中方案。

## 索引顺序文件（P430～431）

索引文件为每条记录建立一个索引项，查找方便，但索引表可能太大。

索引顺序文件的设计思想是：**不再为每条记录建立索引，而是为一组记录建立一个索引项。**

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>索引项 1</strong><small>关键字 1～4</small></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>索引项 2</strong><small>关键字 5～8</small></div>
    <div class="lesson-flow-node"><strong>索引项 3</strong><small>关键字 9～12</small></div>
  </div>
  <div class="lesson-flow-row" aria-hidden="true">
    <div class="lesson-flow-arrow">↓</div>
    <div class="lesson-flow-arrow">↓</div>
    <div class="lesson-flow-arrow">↓</div>
  </div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><span>记录 1</span><span>记录 2</span><span>记录 3</span><span>记录 4</span></div>
    <div class="lesson-flow-node"><span>记录 5</span><span>记录 6</span><strong>记录 7</strong><span>记录 8</span></div>
    <div class="lesson-flow-node"><span>记录 9</span><span>记录 10</span><span>记录 11</span><span>记录 12</span></div>
  </div>
  <figcaption>查找记录 7 时，先用索引项 2 找到第 2 组起点，再依次检查组内的记录 5、6、7。</figcaption>
</figure>

例如原来12条记录需要12个索引项，现在每4条记录分为一组，只需要3个索引项。

代价是索引只能定位到某一组的开始位置，仍然需要在组内进行顺序查找。

因此，它在索引表空间开销和查找速度之间取得折中。

### 进一步理解：如何确定分组大小？

这是根据课件设计思想补充的推导，不是PPT给出的公式。

假设有N条记录，每组k条，索引表和组内均采用顺序查找，那么平均查找次数近似为：

$$
\frac{N}{2k}+\frac{k}{2}
$$

前一项是查找索引表的平均次数，后一项是组内查找的平均次数。

分组太小会导致索引表过大，分组太大则导致组内查找困难。

在这一简化模型下，取 $k\approx\sqrt N$ 时，平均查找次数最少。

例如10000条记录，每组100条，只需100个索引项，平均查找次数约100次，而直接线性查找平均约5000次。

如果索引表采用折半查找，则需要使用不同的代价模型，不能直接套用上述最优分组结论。

## 直接文件（HASH文件，P432）

索引文件需要先查索引表，那么有没有办法直接根据关键字算出记录位置？

这就是直接文件。

课件给出的公式是：

$$
A_i=HASH(i)
$$

或者：

$$
A_i=HASH(key)
$$

其中i是记录号，key是关键字，HASH函数负责计算记录在文件中的位置。

例如一个简化的散列函数：

$$
H(key)=key\bmod 10
$$

对于关键字123，计算得到位置3，可以直接访问3号位置。

但是关键字133也会得到位置3，这就出现了散列冲突，需要采用相应的冲突处理机制。课件没有展开这一点，可以联系数据结构中的散列表理解。

直接文件不需要为每条记录维护传统索引表，因此能够降低索引开销，适合按关键字进行随机访问。

## 四种逻辑结构的比较

| 文件组织 | 定位记录的方法 | 主要特点 |
|---|---|---|
| 顺序文件 | 顺序读取或定长偏移计算 | 批量处理效率高 |
| 索引文件 | 查找记录对应的索引项 | 查找方便，索引空间较大 |
| 索引顺序文件 | 查索引定位分组，再组内查找 | 时间与空间折中 |
| 直接文件 | 根据关键字计算位置 | 随机访问快，需处理冲突 |

特别注意：本节的索引文件是文件的**逻辑组织方式**，下一节的索引分配则是文件的物理存储方式。两者虽然都利用索引结构，但索引的对象不同。

---

## 原作业与往年题

教材第7章 · 原作业第6题
**1. 何谓文件的逻辑结构？何谓文件的物理结构？**

??? note "展开讲解或参考解"

    文件的逻辑结构是从用户角度看到的文件组织形式，独立于文件的物理存储特性。

    文件的物理结构是文件在外存上的具体存储组织形式，与存储介质及外存分配方式有关。

2022年B卷简答题39
**2. UNIX/Linux文件系统的主要特点是什么？**

??? note "展开讲解或参考解"

    ① 采用树形目录结构。

    ② 普通文件采用无结构的字节流形式。

    ③ 将外部设备作为特殊文件，与普通文件一起管理。

    目录结构和设备特殊文件将在后续课件继续学习。

PPT第427～431页 · 简答变式
**3. 索引文件和索引顺序文件有什么区别？**

??? note "展开讲解或参考解"

    索引文件为每条记录建立一个索引项，可以通过索引表直接定位记录，但索引表占用空间较大。

    索引顺序文件为一组记录建立一个索引项，先根据索引定位记录所在组，再进行组内顺序查找，从而减少索引表的存储开销。

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

下面有关文件的说法错误的是（ ）。

*来源：2014—2015学年A卷选择题12*

- A. 文件是一组相关信息的集合，必须有文件名
- B. 文件可分为有结构文件和无结构文件
- C. 对文件进行存取可以记录或字符为单位
- D. 有结构文件的数据组织中可以命名的最小数据单位是记录

??? note "展开答案"

    **参考答案：** D · 有结构文件的数据组织中可以命名的最小数据单位是记录

    最小可命名逻辑单位是数据项，也称字段，而不是记录。

### 自测 2 { #self-2 }

能够唯一标识某条记录的一个或一组数据项称为（ ）。

*来源：P416*

- A. 关键字
- B. 文件描述符
- C. 页框号
- D. 物理块号

??? note "展开答案"

    **参考答案：** A · 关键字

    例如学生学号可以作为学生成绩记录的关键字。

### 自测 3 { #self-3 }

Linux引入虚拟文件系统VFS的主要目的是什么？

*来源：P420*

- A. 增大磁盘容量
- B. 向应用程序提供统一的文件系统访问接口
- C. 消除磁盘寻道时间
- D. 将所有文件系统转换为同一种格式

??? note "展开答案"

    **参考答案：** B · 向应用程序提供统一的文件系统访问接口

    VFS屏蔽底层具体文件系统的实现差异，使上层使用统一接口。

### 自测 4 { #self-4 }

打开文件时，操作系统的主要工作是（ ）。

*来源：P421*

- A. 把整个文件全部复制到主存
- B. 删除文件的目录项
- C. 建立内存中的文件操作数据结构，取得必要的文件信息
- D. 将文件重新连续分配

??? note "展开答案"

    **参考答案：** C · 建立内存中的文件操作数据结构，取得必要的文件信息

    打开操作建立后续访问所需的数据结构，并不要求把全部文件内容读入内存。

### 自测 5 { #self-5 }

同一个逻辑文件可以采用不同的物理结构进行存储。

*来源：原作业第6题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    文件内容的逻辑组织方式与实际磁盘空间分配方式相互独立。

### 自测 6 { #self-6 }

某定长记录文件每条记录为128B，记录编号从0开始，则第25号记录的文件内起始偏移为（ ）。

*来源：P427公式计算*

- A. 3072B
- B. 3328B
- C. 128B
- D. 3200B

??? note "展开答案"

    **参考答案：** D · 3200B

    前面有25条记录，因此偏移为25×128=3200B。

### 自测 7 { #self-7 }

某变长记录文件前三条记录的总占用长度分别为80B、120B、60B，包含全部管理开销。则第3号记录（编号从0开始）的起始偏移为（ ）。

*来源：P424～425*

- A. 180B
- B. 260B
- C. 240B
- D. 200B

??? note "展开答案"

    **参考答案：** B · 260B

    第3号记录之前有三条记录，偏移为80+120+60=260B。

### 自测 8 { #self-8 }

索引文件的索引表能够采用折半查找，主要是因为（ ）。

*来源：P428*

- A. 原文件的记录一定等长
- B. 索引文件不需要占用磁盘空间
- C. 索引表可以采用按关键字排序的定长结构
- D. 所有记录必须连续存放于同一磁道

??? note "展开答案"

    **参考答案：** C · 索引表可以采用按关键字排序的定长结构

    即使实际记录变长，索引项仍可以采用定长结构并按关键字排序。

### 自测 9 { #self-9 }

将索引文件改为索引顺序文件的主要目的是（ ）。

*来源：P430～431*

- A. 减少索引表的空间开销
- B. 保证所有记录等长
- C. 消除所有查找操作
- D. 让磁盘不再需要文件目录

??? note "展开答案"

    **参考答案：** A · 减少索引表的空间开销

    每组记录只建立一个索引项，减少索引表大小，但组内仍需查找。

### 自测 10 { #self-10 }

直接文件定位记录的主要方式是（ ）。

*来源：P432*

- A. 查找多级页表
- B. 查找文件分配表FAT
- C. 从文件开头逐条扫描
- D. 利用HASH函数根据关键字计算位置

??? note "展开答案"

    **参考答案：** D · 利用HASH函数根据关键字计算位置

    直接文件根据关键字或记录号计算文件内位置。


下一节：[**外存分配、FAT 与 UNIX 混合索引**](files-allocation.md)

*讲解整理自《开始操作系统复习》“第六章第一节：文件系统与文件的逻辑结构”。课件页码沿用阅读版合订本。*
