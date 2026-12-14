---
title: 设备分配、独立性与 SPOOLing
course: 操作系统
kind: knowledge
---

# 设备分配、独立性与 SPOOLing

[返回本章速查](../io.md) · [资料与覆盖](../sources.md)

## 设备分配的基本概念（P390～391）

### 为什么要对设备分类？

不同设备的工作特性不同，因此操作系统不能采用完全相同的资源分配策略。

以打印机和磁盘为例。

假设进程A需要打印一篇论文，进程B需要打印一份报告。如果允许两个进程交替向打印机发送数据，就可能导致两份文档的内容混在一起。因此，打印机需要由一个任务独占，完成后才能交给下一个任务。

但磁盘不同。进程A可以读取100号盘块，进程B可以读取200号盘块。即使物理磁盘依次完成这些请求，也不影响两个进程各自使用磁盘。

<figure class="lesson-visual lesson-flow">
  <strong>独占设备：打印机</strong>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>进程 A</strong><small>独占</small></div>
    <div class="lesson-flow-node"><strong>进程 B</strong><small>独占</small></div>
  </div>
  <figcaption>从左往右看。A 完成并释放打印机后，B 才能使用。</figcaption>
</figure>

<figure class="lesson-visual lesson-flow">
  <strong>共享设备：磁盘</strong>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>A</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong></div>
    <div class="lesson-flow-node"><strong>A</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong></div>
    <div class="lesson-flow-node"><strong>A</strong></div>
  </div>
  <figcaption>每格表示磁盘服务了哪个进程的请求。A、B 都可以使用磁盘，设备依次处理请求。</figcaption>
</figure>

这里的共享并不意味着物理设备必须同时执行多个操作。只要多个进程能够在同一时间段内共同使用该设备，就属于共享设备。

课件还引入了第三类设备：虚拟设备。

虚拟设备是通过软件技术，将一台独占设备改造为逻辑上能够供多个用户共享的设备。例如利用SPOOLing技术实现共享打印机。

| 设备类型 | 分配方式 | 典型实例 |
|---|---|---|
| 独占设备 | 独占分配 | 物理打印机 |
| 共享设备 | 共享分配 | 磁盘 |
| 虚拟设备 | 共享分配 | SPOOLing打印机 |

### 设备分配算法与安全性（P391）

当多个进程同时申请一台设备时，操作系统需要决定先分配给谁，可以采用先来先服务、优先级优先等算法。

设备分配还可能引起死锁。

例如进程A已经占有打印机，等待扫描仪；进程B已经占有扫描仪，等待打印机。此时形成循环等待，两个进程都无法继续。

课件将设备分配方式分为：

| 方式 | 基本思想 |
|---|---|
| 安全分配方式 | 串行分配 |
| 不安全分配方式 | 并行分配 |

这里需要理解课件省略的条件：安全分配方式要求进程发出I/O请求后进入阻塞状态，直到本次I/O完成后才能继续提出新的I/O请求，从而避免因同时占有多个设备而形成循环等待。

并行分配方式允许进程在已有设备尚未释放时继续申请其他设备，因此需要额外的死锁处理机制。

仅仅让操作系统逐个执行分配操作，本身并不能保证没有死锁。

---

## 设备独立性（P392～394）

这是本节第一个核心知识点。

### 为什么要引入设备独立性？

假设实验室有三台功能相同的打印机，分别编号1、2、3。

如果应用程序在编写时直接指定使用1号打印机，那么即使2号和3号打印机处于空闲状态，只要1号打印机正在使用，程序仍然需要等待。

而实际上，应用程序并不关心具体使用哪台打印机，只关心能不能完成打印任务。

因此，操作系统引入了逻辑设备的概念。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-node"><strong>直接指定物理设备</strong></div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-node"><strong>打印机 1</strong><small>忙碌，应用程序只能等待</small></div>
  <figcaption>直接指定设备时，应用程序与具体打印机绑定。</figcaption>
</figure>

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-node"><strong>应用程序申请打印设备</strong></div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
  <div class="lesson-flow-node lesson-flow-focus"><strong>操作系统选择可用设备</strong><small>将逻辑设备映射到物理设备</small></div>
  <svg viewBox="0 0 300 22" aria-hidden="true"><path d="M50 22 V12 H250 V22 M150 0 V22" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/></svg>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>打印机 1</strong><small>忙碌</small></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>打印机 2</strong><small>已选中</small></div>
    <div class="lesson-flow-node"><strong>打印机 3</strong><small>空闲</small></div>
  </div>
  <figcaption>应用程序申请的是逻辑打印设备，可用的物理设备由系统选择。</figcaption>
</figure>

设备独立性就是指用户程序独立于具体使用的物理设备，也称设备无关性。

逻辑设备是对具有相同功能的一组物理设备的抽象；物理设备则是程序运行时实际使用的设备。

### 如何实现设备独立性？（P393）

核心机制是逻辑设备表 LUT（Logical Unit Table）。

它的作用类似于分页系统中的页表：建立一种逻辑对象与实际物理对象之间的映射关系。

PPT第393页原表：

| 逻辑设备名 | 物理设备名 | 驱动程序入口 |
|---|---:|---|
| /dev/tty | 3 | 0x00001024 |
| /dev/printer | 5 | 0x00002034 |

假设应用程序向 `/dev/printer` 输出数据。

操作系统查询LUT，发现对应的是5号物理设备，然后根据驱动程序入口调用相应的设备驱动程序，完成实际操作。

映射路径：应用程序申请 /dev/printer → 设备无关层查 LUT → 得到 5 号物理设备和驱动入口 0x00002034。

### 设备独立性的两个优点（P394）

第一个是提高设备分配的灵活性。应用程序只申请某类设备，操作系统就可以在符合要求的设备中选择空闲设备，而不必等待某台指定设备。

第二个是便于实现I/O重定向。

例如在Linux中执行：

```bash
ls
```

输出结果默认显示在终端。如果执行：

```bash
ls > result.txt
```

输出结果就会被写入文件。

`ls` 本身并不需要改变输出代码，而是由系统改变标准输出所对应的对象。

这就是I/O重定向的思想。实际Linux通过文件描述符等机制实现重定向，与课件LUT模型具有相似的抽象思想，但不是完全相同的数据结构。

---

## SPOOLing技术（P395～399）

这是本节第二个核心知识点。

### 为什么引入SPOOLing？（P395）

早期计算机的CPU运行速度很快，但输入输出设备速度很慢。

假设CPU需要读取大量数据，如果每次都直接等待低速输入设备，就会浪费大量计算时间。

早期系统采用脱机输入输出技术，引入一台专门的外围控制机，提前将低速设备上的数据读入磁盘。主机需要处理数据时，直接从速度较快的磁盘读取。

但是，额外使用一台外围控制机需要增加硬件成本。

引入多道程序设计后，操作系统可以安排专门的输入进程和输出进程，由它们模拟外围控制机的功能。

这就是SPOOLing（Simultaneous Peripheral Operations On-Line），也称假脱机技术。

| 技术 | 由谁负责低速设备的输入输出 |
|---|---|
| 脱机输入输出 | 专门的外围控制机 |
| 假脱机输入输出 | 主机中的输入、输出进程 |

之所以叫假脱机，是因为设备并没有真正脱离主机控制，只是在软件层面模拟了脱机输入输出的效果。

### SPOOLing的基本组成（P396～397）

<figure class="lesson-visual">
  <svg viewBox="0 0 340 300" role="img" aria-label="根据PPT第397页SPOOLing工作原理图简化绘制。用户进程与井之间的I/O缓冲过程有所省略。">
    <rect x="5" y="5" width="82" height="35" rx="4" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="46.0" y="27" text-anchor="middle" font-size="12" fill="currentColor">输入设备</text>
    <rect x="129" y="5" width="82" height="35" rx="4" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="170.0" y="27" text-anchor="middle" font-size="12" fill="currentColor">用户进程</text>
    <rect x="253" y="5" width="82" height="35" rx="4" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="294.0" y="27" text-anchor="middle" font-size="12" fill="currentColor">输出设备</text>
    <rect x="5" y="75" width="330" height="88" rx="4" fill="#6489B6" fill-opacity=".06" stroke="#8191A3" stroke-dasharray="4 3"/>
    <text x="170" y="90" text-anchor="middle" font-size="10" fill="currentColor">主存</text>
    <rect x="15" y="100" width="110" height="27" rx="3" fill="#4D85D4" fill-opacity=".25" stroke="#4D85D4"/>
    <text x="70" y="118" font-size="11" text-anchor="middle" fill="currentColor">输入缓冲区</text>
    <text x="70" y="145" font-size="11" text-anchor="middle" fill="currentColor">输入进程</text>
    <rect x="215" y="100" width="110" height="27" rx="3" fill="#29966D" fill-opacity=".25" stroke="#29966D"/>
    <text x="270" y="118" font-size="11" text-anchor="middle" fill="currentColor">输出缓冲区</text>
    <text x="270" y="145" font-size="11" text-anchor="middle" fill="currentColor">输出进程</text>
    <rect x="5" y="199" width="330" height="88" rx="4" stroke="#8191A3" fill="#888888" fill-opacity=".05"/>
    <text x="170" y="215" font-size="11" text-anchor="middle" fill="currentColor">磁盘</text>
    <rect x="17" y="228" width="110" height="43" rx="3" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="72" y="254" text-anchor="middle" font-size="13" fill="currentColor">输入井</text>
    <rect x="213" y="228" width="110" height="43" rx="3" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="268" y="254" text-anchor="middle" font-size="13" fill="currentColor">输出井</text>
    <g stroke="#4D85D4" stroke-width="1.8" fill="none">
      <path d="M46 40 V100 m-4 -7 l4 7 l4 -7 M70 127 V228 m-4 -7 l4 7 l4 -7"/>
      <path d="M127 250 H151 V40 m-4 7 l4 -7 l4 7"/>
    </g>
    <g stroke="#29966D" stroke-width="1.8" fill="none">
      <path d="M189 40 V250 H213 m-7 -4 l7 4 l-7 4 M270 228 V127 m-4 7 l4 -7 l4 7 M294 100 V40 m-4 7 l4 -7 l4 7"/>
    </g>
  </svg>
  <figcaption>根据PPT第397页SPOOLing工作原理图简化绘制。用户进程与井之间的I/O缓冲过程有所省略。</figcaption>
</figure>

理解这张图，关键在于区分井、缓冲区和进程。

| 组成 | 所在位置 | 作用 |
|---|---|---|
| 输入井、输出井 | 磁盘 | 暂存大量等待处理的输入输出数据 |
| 输入、输出缓冲区 | 主存 | 暂存数据，协调磁盘与外设之间的传输 |
| 输入、输出进程 | 系统进程 | 控制数据的搬运与输入输出操作 |

为什么已经有缓冲区，还需要输入井和输出井？

因为缓冲区位于主存，容量相对有限。如果许多用户同时提交大量打印任务，仅靠内存缓冲区可能无法容纳。

将数据暂存在磁盘输出井中，可以保存更多等待处理的任务，并让应用程序尽早结束对物理输出设备的等待。

**井在磁盘，缓冲区在内存。** 这是容易考填空和选择的知识点。

### 共享打印机的实现（P397～398）

假设Word、Excel和PDF阅读器同时提交打印请求。

如果没有SPOOLing，它们可能需要等待打印机空闲才能继续执行打印操作。

引入SPOOLing后，应用程序先将打印数据保存到输出井，再提交打印请求。打印管理程序负责维护请求队列，输出进程负责实际打印。

<div class="lesson-lab" data-lesson-steps aria-label="共享打印机工作过程">
  <p><strong>共享打印机工作过程</strong></p>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p><strong>排队</strong>。三份任务写入磁盘输出井，等待打印。</p></div>
  <div class="lesson-step" data-step><p><strong>第一项</strong>。输出进程取论文.docx，经输出缓冲区交给物理打印机。剩余成绩表.xlsx、实验报告.pdf。</p></div>
  <div class="lesson-step" data-step><p><strong>第二项</strong>。论文打印完成后，再从输出井取成绩表.xlsx。队列剩余实验报告.pdf。</p></div>
  <div class="lesson-step" data-step><p><strong>第三项</strong>。输出进程把实验报告.pdf 交给打印机，等待队列清空。</p></div>
</div>

整个过程中，三个应用程序可以同时提交打印请求，但物理打印机仍然按顺序完成任务。

因此，SPOOLing并没有改变物理打印机的独占性，而是在逻辑层面实现了共享。

### SPOOLing的三个特点（P399）

理解了上述过程，课件中的三个特点就不需要死记：

- 提高I/O速度：应用程序可以先与高速磁盘交换数据，而不是一直等待低速设备。
- 改造独占设备为共享设备：多个进程可以同时提交设备使用请求。
- 实现虚拟设备：每个进程感觉自己都拥有可使用的打印设备，而实际上可能只有一台物理打印机。

注意，第一个特点并不是提高打印机本身的机械打印速度，而是减少应用程序等待实际设备完成操作的时间。

## 三种相关技术的区别

| 技术 | 主要解决的问题 | 核心机制 |
|---|---|---|
| 缓冲管理 | CPU与设备速度不匹配 | 临时存储数据 |
| 设备独立性 | 程序依赖具体设备 | 逻辑设备到物理设备的映射 |
| SPOOLing | 独占设备难以共享 | 磁盘暂存＋请求队列＋后台进程 |

三种技术可以同时使用，并不互相排斥。

---

## 原作业及本校往年题

原作业第4题
**与设备无关性的基本含义是什么？为什么要设置该层？**

??? note "展开讲解或参考解"

    设备无关性是指应用程序独立于具体使用的物理设备。

    设置设备无关层是为了集中处理设备命名、分配与回收、保护、缓冲等公共操作，并为设备驱动程序提供统一接口，从而提高程序的可移植性和系统的适应性。

原作业第18题、2022—2023学年A卷简答题5
**为何要引入设备无关性？如何实现设备独立性？**

??? note "展开讲解或参考解"

    引入设备独立性能够提高设备分配的灵活性，便于实现I/O重定向。

    实现方法：引入逻辑设备和物理设备。应用程序使用逻辑设备名提出请求，操作系统通过逻辑设备表LUT建立逻辑设备名、物理设备名和驱动程序入口之间的映射，完成实际I/O操作。

原作业第23题
**假脱机系统向用户提供共享打印机的基本思想是什么？**

??? note "展开讲解或参考解"

    采用SPOOLing技术，将用户需要打印的数据暂存到磁盘输出井，并将打印请求加入请求队列。打印机空闲时，由输出进程取出请求，经输出缓冲区将数据交给打印机。

    这样多个用户可以同时提交打印请求，实现对独占打印机的逻辑共享。

2022年B卷简答题38
**按照设备共享特性，设备可以分为哪几类？分别举例说明。**

??? note "展开讲解或参考解"

    独占设备：一段时间内只允许一个进程使用，例如打印机。

    共享设备：一段时间内允许多个进程共同使用，例如磁盘。

    按课件的完整分类，还包括虚拟设备，即通过虚拟技术将独占设备改造为可共享设备，例如SPOOLing打印机。

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

磁盘可以作为共享设备，主要是因为（ ）。

*来源：P390*

- A. 磁盘完全不需要互斥控制
- B. 磁盘可以寻址，不同进程的访问请求可以交替执行
- C. 磁盘能够同时执行无限多个读写请求
- D. 磁盘不需要设备控制器

??? note "展开答案"

    **参考答案：** B · 磁盘可以寻址，不同进程的访问请求可以交替执行

    共享允许多个进程在同一时间段使用设备，不要求硬件真正同时完成多个操作。

### 自测 2 { #self-2 }

独占设备采用分配后不立即释放、继续申请其他设备的方式，可能导致（ ）。

*来源：P390～391*

- A. 死锁
- B. 缺页中断
- C. 内部碎片
- D. 动态链接

??? note "展开答案"

    **参考答案：** A · 死锁

    多个进程占有设备并相互等待其他设备时，可能满足死锁的四个必要条件。

### 自测 3 { #self-3 }

设备独立性就是指系统具有使用不同设备的能力。

*来源：2014—2015学年A卷判断题8*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    设备独立性强调用户程序独立于具体使用的物理设备，而不只是系统能够支持多种设备。

### 自测 4 { #self-4 }

在实现设备独立性时，应用程序应当使用（ ）提出I/O请求。

*来源：原作业第18题*

- A. 物理设备编号
- B. 驱动程序入口地址
- C. 设备控制器地址
- D. 逻辑设备名

??? note "展开答案"

    **参考答案：** D · 逻辑设备名

    程序只指定逻辑设备，具体物理设备由系统确定。

### 自测 5 { #self-5 }

逻辑设备表LUT主要记录（ ）。

*来源：P393*

- A. 进程号、页框号、页号
- B. 设备状态、文件长度、文件名
- C. 逻辑设备名、物理设备名、驱动程序入口
- D. 设备容量、传输时间、磁盘转速

??? note "展开答案"

    **参考答案：** C · 逻辑设备名、物理设备名、驱动程序入口

    LUT用于将逻辑设备请求映射到实际物理设备及对应的驱动程序。

### 自测 6 { #self-6 }

同一应用程序不经修改，既可以将输出发送到屏幕，也可以发送到打印机。这体现了（ ）。

*来源：P394*

- A. I/O重定向
- B. 动态重定位
- C. 页面置换
- D. 缓冲对换

??? note "展开答案"

    **参考答案：** A · I/O重定向

    改变I/O对象而不修改应用程序，就是I/O重定向。

### 自测 7 { #self-7 }

在SPOOLing技术中，模拟早期外围控制机功能的是（ ）。

*来源：P395*

- A. 页表和段表
- B. 输入进程和输出进程
- C. 用户程序中的普通变量
- D. 磁盘调度算法

??? note "展开答案"

    **参考答案：** B · 输入进程和输出进程

    多道程序技术使系统可以利用专门的进程来处理低速设备的输入输出。

### 自测 8 { #self-8 }

SPOOLing系统的输入井、输出井位于（ ）。

*来源：2022年宣城A卷填空题16改编*

- A. CPU寄存器
- B. 主存
- C. TLB
- D. 磁盘

??? note "展开答案"

    **参考答案：** D · 磁盘

    井用于在磁盘上暂存输入和输出数据，缓冲区则位于主存。

### 自测 9 { #self-9 }

虚拟设备是通过（ ）技术实现的。

*来源：2022年宣城A卷选择题10*

- A. 并行
- B. 通道
- C. SPOOLing
- D. 虚拟存储

??? note "展开答案"

    **参考答案：** C · SPOOLing

    SPOOLing可以将物理独占设备改造为逻辑上可以共享的虚拟设备。

### 自测 10 { #self-10 }

在SPOOLing打印系统中，用户程序提交打印数据后通常可以继续执行，其主要原因是（ ）。

*来源：原作业第23题*

- A. 打印机速度与CPU速度完全相同
- B. 打印机同时物理打印多个文档
- C. 用户获得了打印机的永久独占权
- D. 打印数据先存入输出井，实际打印由后台进程负责

??? note "展开答案"

    **参考答案：** D · 打印数据先存入输出井，实际打印由后台进程负责

    将提交打印任务与实际打印操作分离，减少用户程序的等待时间。

### 自测 11 { #self-11 }

采用SPOOLing技术后，一台物理打印机仍然需要依次完成各打印任务。

*来源：P398～399*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    SPOOLing实现的是逻辑共享，并没有改变物理打印机本身的独占工作特性。

### 自测 12 { #self-12 }

【错题复测】某分页系统页面大小为2KB，逻辑地址为0x2D56，则页号和页内偏移分别为（ ）。

*来源：第四章分页地址计算强化*

- A. 5，0xD56
- B. 5，0x556
- C. 4，0x556
- D. 2，0xD56

??? note "展开答案"

    **参考答案：** B · 5，0x556

    2KB=0x800，5×0x800=0x2800，0x2D56−0x2800=0x556。最后验算0x556小于0x800。


下一节：[**磁盘结构、访问时间与调度**](io-disk.md)

*讲解整理自《开始操作系统复习》“第五章第二节：设备分配、设备独立性与 SPOOLing 技术”。课件页码沿用阅读版合订本。*
