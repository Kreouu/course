---
title: I/O 控制方式与缓冲管理
course: 操作系统
kind: knowledge
---

# I/O 控制方式与缓冲管理

[返回本章速查](../io.md) · [资料与覆盖](../sources.md)

## I/O系统的层次结构（P372）

操作系统为什么需要设备管理？

因为计算机中的外部设备种类繁多，工作速度、控制方式、通信协议都可能不同。如果让每个应用程序直接操作硬件，应用程序就必须了解各种设备的具体实现细节。

因此，操作系统采用分层设计，将不同层次的工作分离。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node lesson-flow-focus">
<strong>用户层软件</strong>
<small>
产生I/O请求、格式化I/O、SPOOLing
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<span class="lesson-layout-arrow" aria-hidden="true">↑</span>
</div>
<div class="lesson-flow-node lesson-flow-focus">
<strong>设备独立性软件</strong>
<small>
映射、保护、分块、缓冲、分配
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<span class="lesson-layout-arrow" aria-hidden="true">↑</span>
</div>
<div class="lesson-flow-node lesson-flow-focus">
<strong>设备驱动程序</strong>
<small>
设置设备寄存器、检查设备状态
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<span class="lesson-layout-arrow" aria-hidden="true">↑</span>
</div>
<div class="lesson-flow-node lesson-flow-focus">
<strong>中断处理程序</strong>
<small>
响应并处理设备中断
</small>
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<span class="lesson-layout-arrow" aria-hidden="true">↑</span>
</div>
<div class="lesson-flow-node">
<strong>硬件</strong>
<small>
执行实际I/O操作
</small>
</div>
<small>
PPT第372页层次结构重绘：I/O请求向下传递，处理结果向上传递。
</small>
</figure>

以一个应用程序读取磁盘文件为例：

1. 用户层软件发出读取请求，例如调用 `read()` 相关接口。
2. 设备独立性软件完成与具体设备无关的公共工作，例如缓冲管理。
3. 设备驱动程序按照磁盘控制器的要求设置寄存器，启动读取操作。
4. 硬件完成数据读取后，通过中断通知CPU。
5. 中断处理程序处理完成事件，系统最终将数据交给应用程序。

这种分层设计的核心思想是：**上层负责抽象和管理，下层负责具体实现。**

例如更换不同型号的磁盘，通常不需要修改应用程序，只需要系统具有相应的设备驱动程序。

这也是下一节设备独立性的基础。

## I/O系统的基本结构（P373～378）

### 硬件结构

<figure class="lesson-visual">
  <svg viewBox="0 0 340 220" role="img" aria-label="PPT第373页总线式硬件结构简化图。">
    <rect x="15" y="10" width="90" height="38" rx="4" fill="#6489B6" fill-opacity=".14" stroke="#6489B6"/>
    <text x="60" y="34" font-size="12" text-anchor="middle" fill="currentColor">CPU</text>
    <rect x="125" y="10" width="90" height="38" rx="4" fill="#6489B6" fill-opacity=".14" stroke="#6489B6"/>
    <text x="170" y="34" font-size="12" text-anchor="middle" fill="currentColor">主存</text>
    <rect x="235" y="10" width="90" height="38" rx="4" fill="#6489B6" fill-opacity=".14" stroke="#6489B6"/>
    <text x="280" y="34" font-size="12" text-anchor="middle" fill="currentColor">设备控制器</text>
    <path d="M10 76 H330" stroke="#4D85D4" stroke-width="2.5"/>
    <rect x="125" y="66" width="90" height="20" rx="3" fill="#4D85D4"/>
    <text x="170" y="80" font-size="11" text-anchor="middle" fill="white">数据总线</text>
    <path d="M10 105 H330" stroke="#29966D" stroke-width="2.5"/>
    <rect x="125" y="95" width="90" height="20" rx="3" fill="#29966D"/>
    <text x="170" y="109" font-size="11" text-anchor="middle" fill="white">地址总线</text>
    <path d="M10 134 H330" stroke="#C18845" stroke-width="2.5"/>
    <rect x="125" y="124" width="90" height="20" rx="3" fill="#C18845"/>
    <text x="170" y="138" font-size="11" text-anchor="middle" fill="white">控制总线</text>
    <path d="M60 48 V134" stroke="#8191A3" stroke-width="1.2" fill="none"/>
    <path d="M170 48 V134" stroke="#8191A3" stroke-width="1.2" fill="none"/>
    <path d="M280 48 V134" stroke="#8191A3" stroke-width="1.2" fill="none"/>
    <path d="M280 134 V163" stroke="#8191A3" stroke-width="1.5"/>
    <rect x="235" y="163" width="90" height="38" rx="4" fill="#29966D" fill-opacity=".14" stroke="#29966D"/>
    <text x="280" y="187" font-size="12" text-anchor="middle" fill="currentColor">I/O设备</text>
  </svg>
  <figcaption>PPT第373页总线式硬件结构简化图。</figcaption>
</figure>

CPU、内存、I/O设备之间通过总线交换信息。

地址总线用于确定访问哪个存储单元或设备端口，数据总线用于传输数据，控制总线则用于传输读写等控制信号。

但是CPU通常不会直接控制设备内部的每一个硬件部件，中间需要设备控制器。

### I/O设备（P374）

课件按照两种标准进行分类：

| 分类依据 | 设备类型 |
|---|---|
| 数据传输速率 | 低速、中速、高速设备 |
| 信息交换单位 | 字符设备、块设备 |

字符设备通常以字符或字节流形式进行数据交换，例如键盘。

块设备则以数据块为基本交换单位，例如磁盘。块设备一般支持对指定数据块进行寻址。

两者的区别不是能否存放字符，而是**设备进行数据交换时采用的基本组织单位**。

### 设备控制器（P375）

假设CPU需要向串口发送一个字符。

CPU不需要自己按照波特率逐位产生串行信号，只需把数据写入串口控制器的相关寄存器，由控制器完成后续发送。

这与STM32中USART外设的工作方式类似。

设备控制器通常具有以下几类寄存器：

<figure class="lesson-visual">
  <svg viewBox="0 0 340 160" role="img" aria-label="设备控制器寄存器的辅助理解示意。">
    <rect x="8" y="51" width="65" height="50" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="40" y="81" font-size="14" text-anchor="middle" fill="currentColor">CPU</text>
    <rect x="100" y="8" width="139" height="144" rx="4" stroke="#8191A3" fill="#888888" fill-opacity=".04"/>
    <text x="169" y="25" font-size="12" text-anchor="middle" fill="currentColor">设备控制器</text>
    <rect x="111" y="35" width="117" height="29" rx="3" fill="#6489B6" fill-opacity=".16" stroke="#6489B6"/>
    <text x="170" y="53" font-size="11" text-anchor="middle" fill="currentColor">控制寄存器</text>
    <rect x="111" y="72" width="117" height="29" rx="3" fill="#6489B6" fill-opacity=".16" stroke="#6489B6"/>
    <text x="170" y="90" font-size="11" text-anchor="middle" fill="currentColor">状态寄存器</text>
    <rect x="111" y="109" width="117" height="29" rx="3" fill="#6489B6" fill-opacity=".16" stroke="#6489B6"/>
    <text x="170" y="127" font-size="11" text-anchor="middle" fill="currentColor">数据寄存器</text>
    <path d="M73 65 H100 m-6 -4 l6 4 l-6 4 M100 85 H73 m6 -4 l-6 4 l6 4 M239 76 H263" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="263" y="51" width="69" height="50" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="297" y="81" font-size="12" text-anchor="middle" fill="currentColor">设备</text>
  </svg>
  <figcaption>设备控制器寄存器的辅助理解示意。</figcaption>
</figure>

控制寄存器用于接收CPU命令，状态寄存器用于报告设备是否忙碌、是否出错，数据寄存器用于交换数据。

由此可以理解课件列出的六项功能：接收和识别命令、数据交换、状态报告、地址识别、数据缓冲、差错控制。

CPU通过相应的I/O端口访问这些寄存器。

### I/O通道（P376）

如果系统中存在大量设备，即使每个设备都有控制器，CPU仍然需要负责组织许多I/O操作。

于是进一步引入I/O通道。

I/O通道本质上是一个专门负责输入输出的处理器，拥有自己的简单指令系统，能够执行由CPU安排的通道程序。

<figure class="lesson-visual lesson-flow">
<div class="lesson-flow-node">CPU · 安排 I/O 任务</div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
<div class="lesson-flow-node lesson-flow-focus"><strong>I/O 通道</strong><small>执行通道程序</small></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>两条控制支路</div>
<div class="lesson-flow-row"><div class="lesson-flow-node"><strong>控制器 1</strong><small>设备 1、设备 2</small></div><div class="lesson-flow-node"><strong>控制器 2</strong><small>设备 3、设备 4</small></div></div>
<figcaption>CPU 将 I/O 工作交给通道。不同控制器再指挥各自连接的设备。</figcaption>
</figure>

理解这三个层次：

- CPU：决定需要完成什么I/O任务。
- 通道：组织并执行I/O任务。
- 控制器：负责具体设备的硬件操作。

按照课件中的经典通道模型，通道没有自己的独立内存，其执行的通道程序存放在主机内存中，与CPU共享内存。

### 单通路与多通路I/O系统（P377～378）

<figure class="lesson-visual">
  <svg viewBox="0 0 340 181" role="img" aria-label="单通路与多通路设备到主存的连接方式。">
    <text x="85" y="14" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">单通路</text>
    <rect x="45" y="26" width="80" height="26" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="85" y="43" text-anchor="middle" font-size="10" fill="currentColor">主存</text>
    <rect x="6" y="75" width="70" height="27" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="41" y="92" text-anchor="middle" font-size="10" fill="currentColor">通道1</text>
    <rect x="94" y="75" width="70" height="27" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="129" y="92" text-anchor="middle" font-size="10" fill="currentColor">通道2</text>
    <rect x="6" y="139" width="70" height="27" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="41" y="156" text-anchor="middle" font-size="10" fill="currentColor">控制器1</text>
    <rect x="94" y="139" width="70" height="27" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="129" y="156" text-anchor="middle" font-size="10" fill="currentColor">控制器2</text>
    <g transform="translate(0 0)" fill="none" stroke="#8191A3" stroke-width="1.5">
      <path d="M85 52 V61 H41 V75 M85 61 H129 V75 M41 102 V139 M129 102 V139"/>
    </g>
    <text x="255" y="14" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">多通路</text>
    <rect x="215" y="26" width="80" height="26" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="255" y="43" text-anchor="middle" font-size="10" fill="currentColor">主存</text>
    <rect x="176" y="75" width="70" height="27" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="211" y="92" text-anchor="middle" font-size="10" fill="currentColor">通道1</text>
    <rect x="264" y="75" width="70" height="27" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="299" y="92" text-anchor="middle" font-size="10" fill="currentColor">通道2</text>
    <rect x="176" y="139" width="70" height="27" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="211" y="156" text-anchor="middle" font-size="10" fill="currentColor">控制器1</text>
    <rect x="264" y="139" width="70" height="27" rx="3" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="299" y="156" text-anchor="middle" font-size="10" fill="currentColor">控制器2</text>
    <g transform="translate(170 0)" fill="none" stroke="#8191A3" stroke-width="1.5">
      <path d="M85 52 V61 H41 V75 M85 61 H129 V75 M41 102 V139 M129 102 V139"/>
      <path d="M41 102 L129 139 M129 102 L41 139" stroke="#29966D"/>
    </g>
  </svg>
  <figcaption>单通路与多通路设备到主存的连接方式。</figcaption>
</figure>

单通路中，某设备到主存只有一条可用通路。如果这条通路上的控制器或通道发生故障，设备就可能无法继续使用。

多通路则提供冗余访问路径，一条路径故障后仍可能通过另一条路径访问设备，因此容错性更好。

---

## 四种I/O控制方式（P379～380）

这是本节最需要理解的部分。

四种方式的演进实际上在解决同一个问题：**怎样尽可能减少CPU在数据传输过程中的参与程度？**

### 程序I/O方式（轮询方式）

假设CPU需要从一个设备读取数据，但是设备还没有准备好。

CPU只能不断查询设备状态。

```c
while (!device_ready()) {
    // 等待设备准备好
}
data = read_device();
```

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>查询</strong></div>
    <div class="lesson-flow-node"><strong>查询</strong></div>
    <div class="lesson-flow-node"><strong>查询</strong></div>
    <div class="lesson-flow-node"><strong>查询</strong></div>
    <div class="lesson-flow-node"><strong>传送</strong></div>
  </div>
  <figcaption>从左往右看。CPU 反复查询，设备就绪后才传送数据。</figcaption>
</figure>

如果设备需要等待100ms才能准备好，CPU可能就在这个循环中浪费100ms。

这种方式简单，但CPU利用率较低。

### 中断驱动I/O方式

既然不断查询浪费CPU时间，那么能不能让设备准备好之后主动通知CPU？

这就是中断驱动方式。

启动I/O
执行其他程序
处理中断

设备就绪后发出中断，CPU再执行数据传送。

这样CPU不必忙等待，但数据传送仍然需要CPU执行。

例如设备每准备好一个字节，就产生一次中断。如果要传输大量数据，频繁进入中断处理程序仍然会消耗CPU时间。

### DMA方式（直接存储器存取）

中断方式解决了CPU忙等待的问题，但没有解决CPU亲自搬运数据的问题。

DMA（Direct Memory Access）就是将数据搬运工作交给专门的DMA控制器。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 174" role="img" aria-label="CPU 初始化 DMA，实际数据在设备和内存之间传送，完成后 DMA 通知 CPU。">
    <rect x="115" y="4" width="110" height="36" rx="4" fill="#6489B6" fill-opacity=".15" stroke="#6489B6"/>
    <text x="170" y="26" font-size="12" text-anchor="middle" fill="currentColor">CPU</text>
    <rect x="115" y="70" width="110" height="37" rx="4" fill="#6489B6" fill-opacity=".15" stroke="#6489B6"/>
    <text x="170" y="92" font-size="12" text-anchor="middle" fill="currentColor">DMA控制器</text>
    <rect x="8" y="130" width="90" height="35" rx="4" fill="#6489B6" fill-opacity=".15" stroke="#6489B6"/>
    <text x="53" y="152" font-size="12" text-anchor="middle" fill="currentColor">I/O设备</text>
    <rect x="242" y="130" width="90" height="35" rx="4" fill="#6489B6" fill-opacity=".15" stroke="#6489B6"/>
    <text x="287" y="152" font-size="12" text-anchor="middle" fill="currentColor">主存</text>
    <path d="M138 40 V70 m-4 -6 l4 6 l4 -6 M201 70 V40 m-4 6 l4 -6 l4 6" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <text x="126" y="57" text-anchor="end" font-size="10" fill="currentColor">初始化</text>
    <text x="211" y="57" font-size="10" fill="currentColor">完成中断</text>
    <path d="M138 107 L53 130 M201 107 L287 130" stroke="#8191A3" stroke-dasharray="3 3" fill="none"/>
    <path d="M98 147 H242 m-7 -5 l7 5 l-7 5" stroke="#29966D" stroke-width="2.5" fill="none"/>
    <text x="170" y="140" font-size="10" text-anchor="middle" fill="currentColor">数据直接传送</text>
  </svg>
  <figcaption>CPU 初始化 DMA，实际数据在设备和内存之间传送，完成后 DMA 通知 CPU。</figcaption>
</figure>

CPU只需要提前告诉DMA控制器：

- 数据从哪里传送到哪里；
- 传送方向是什么；
- 一共传送多少数据。

随后DMA控制器直接在设备和内存之间传输数据，完成后再通知CPU。

这与你使用STM32的串口DMA接收是同样的基本思想：不需要CPU逐字节读取USART数据寄存器，而由DMA将接收到的数据搬入指定内存缓冲区。

DMA方式一般以数据块为单位进行传送，从而减少CPU的中断处理开销。

### 通道控制方式

DMA已经能够独立完成数据块传送，但如果需要连续完成多个不同的数据传送任务，传统DMA模型仍可能要求CPU反复设置传输参数。

通道则可以执行一段程序，按照多条指令自主完成一系列I/O任务。

例如：

```text
将内存A处的80字节写入设备
将内存B处的140字节写入设备
将内存C处的60字节写入设备
结束本次I/O任务
```

CPU安排好通道程序后，就可以执行其他工作，通道负责执行这些指令。

按照PPT第380页的经典模型，一个通道还能控制多台设备。

### 四种方式对比

理解完原理后再记这张表。

| 方式 | CPU需要等待设备吗 | 数据由谁搬运 | 典型控制粒度 |
|---|---|---|---|
| 程序I/O | 忙等待 | CPU | 字节或字 |
| 中断驱动 | 不忙等待 | CPU | 字节或字 |
| DMA | 不忙等待 | DMA控制器 | 数据块 |
| 通道控制 | 不忙等待 | 通道控制传送 | 一组I/O操作 |

**演进过程：** 从解放CPU的等待时间，到解放CPU的数据搬运工作，再到解放CPU对多个I/O任务的组织工作。

这里讲的是课件中的经典I/O模型，现代DMA硬件也可能具备更复杂的任务链执行能力。

---

## 通道指令与通道程序（P381～382）

既然通道是一种特殊的处理器，那么它也需要指令来描述要执行的操作。

课件中的通道指令包括：

| 字段 | 含义 |
|---|---|
| 操作码 | 执行读还是写等操作 |
| 内存地址 | 要传送的数据从哪里开始存放 |
| 计数 | 传送多少字节 |
| 通道程序结束位 | 是否结束整个通道程序 |
| 记录结束标志 | 是否结束当前记录 |

为什么要分别设置两个结束标志？

因为一个通道程序可能写入多个逻辑记录，而一个记录又可能由多段不连续的内存数据组成。

### PPT第382页原例

| 操作 | 程序结束位 | 记录结束位 | 计数 | 内存地址 |
|---|---:|---:|---:|---:|
| WRITE | 0 | 0 | 80 | 813 |
| WRITE | 0 | 0 | 140 | 1034 |
| WRITE | 0 | 1 | 60 | 5830 |
| WRITE | 0 | 1 | 300 | 2000 |
| WRITE | 0 | 0 | 250 | 1850 |
| WRITE | 1 | 1 | 250 | 726 |

| 输出记录 | 按顺序传送的内存片段 | 长度 |
| --- | --- | --- |
| 记录 1 | 地址 813（80 字符）→ 地址 1034（140 字符）→ 地址 5830（60 字符） | 280 字符 |
| 记录 2 | 地址 2000（300 字符） | 300 字符 |
| 记录 3 | 地址 1850（250 字符）→ 地址 726（250 字符） | 500 字符 |

前三条指令虽然从不同内存位置读取数据，但记录结束位直到第三条才置1，所以它们组成同一个280字符的记录。

第四条指令独立组成一个300字符的记录。

第五、六条指令组成一个500字符的记录，第六条同时标志整个通道程序结束。

因此，六条指令共生成三个记录，传送1080个字符。

## 为什么要引入缓冲？（P383）

假设CPU每秒能够产生100MB的数据，而输出设备每秒只能处理10MB。

如果两者直接连接，CPU每产生一些数据就可能需要等待输出设备处理完成，不能充分发挥自身的处理能力。

缓冲区相当于两者之间设置的临时数据仓库。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 111" role="img" aria-label="缓冲区暂存 CPU 与外设之间来不及立即处理的数据。">
    <rect x="5" y="26" width="66" height="50" rx="4" fill="#6489B6" fill-opacity=".15" stroke="#6489B6"/>
    <text x="38" y="56" font-size="13" text-anchor="middle" fill="currentColor">CPU</text>
    <rect x="104" y="16" width="132" height="70" rx="4" stroke="#6489B6" fill="none"/>
    <rect x="111" y="24" width="35" height="23" rx="2" fill="#6489B6" fill-opacity="0.65"/>
    <rect x="151" y="24" width="35" height="23" rx="2" fill="#6489B6" fill-opacity="0.65"/>
    <rect x="191" y="24" width="35" height="23" rx="2" fill="#6489B6" fill-opacity="0.65"/>
    <rect x="111" y="51" width="35" height="23" rx="2" fill="#6489B6" fill-opacity="0.65"/>
    <rect x="151" y="51" width="35" height="23" rx="2" fill="#6489B6" fill-opacity="0.65"/>
    <rect x="191" y="51" width="35" height="23" rx="2" fill="#6489B6" fill-opacity="0.08"/>
    <rect x="270" y="26" width="65" height="50" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="302" y="56" font-size="12" text-anchor="middle" fill="currentColor">设备</text>
    <path d="M71 51 H104 m-6 -4 l6 4 l-6 4" stroke="#4D85D4" stroke-width="3" fill="none"/>
    <path d="M236 51 H270 m-6 -4 l6 4 l-6 4" stroke="#29966D" stroke-width="1.5" fill="none"/>
    <text x="170" y="103" font-size="11" text-anchor="middle" fill="currentColor">缓冲区暂存尚未处理的数据</text>
  </svg>
  <figcaption>缓冲区暂存 CPU 与外设之间来不及立即处理的数据。</figcaption>
</figure>

CPU可以先将数据写入缓冲区，再继续执行其他工作，输出设备按照自己的速度从缓冲区读取数据。

由此可以推导出课件的三个引入原因：

- 缓和速度矛盾：允许快慢不同的部件暂时独立工作。
- 减少中断频率：积累一定量的数据后再集中通知CPU。
- 提高并行性：CPU处理已有数据时，设备可以继续传输其他数据。

不过，缓冲区不能永久解决生产速度大于消费速度的问题。一旦缓冲区被填满，生产者仍然需要等待。这与之前的生产者—消费者问题完全对应。

---

## 单缓冲与双缓冲（P384～385）

### 单缓冲

系统为设备和用户进程之间设置一个缓冲区。

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>I/O 设备</strong></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>输入耗时 T</div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>缓冲区</strong></div>
  </div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>复制耗时 M</div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>进程工作区</strong><small>CPU 处理耗时 C</small></div>
  </div>
</figure>

三个时间分别表示：

| 符号 | 含义 |
|---|---|
| T | 设备向缓冲区输入一块数据的时间 |
| M | 将缓冲区的数据传送到用户工作区的时间 |
| C | CPU处理工作区中一块数据的时间 |

第一块数据必须先输入缓冲区，再复制到工作区，CPU才能开始处理。

但数据一旦复制到工作区，缓冲区就空闲了，此时设备可以输入第二块数据，同时CPU处理第一块数据。

所以 T 和 C 可以并行。

| 从上一块复制结束开始 | 设备或内存 | CPU |
| --- | --- | --- |
| 输入、处理重叠 | 设备把下一块写入缓冲区，耗时 T | 处理工作区中的上一块，耗时 C |
| 两项都完成后 | 把下一块复制到工作区，耗时 M | 下一块就绪后，开始新一轮 |

<figure class="lesson-visual">
  <svg viewBox="0 0 350 155" role="img" aria-label="单缓冲稳定阶段中，输入 T 和处理 C 重叠，之后复制数据耗时 M。">
    <text x="5" y="47" font-size="11" fill="currentColor">设备</text>
    <line x1="55" y1="55" x2="325" y2="55" stroke="#888888" stroke-opacity=".3"/>
    <text x="5" y="83" font-size="11" fill="currentColor">CPU</text>
    <line x1="55" y1="91" x2="325" y2="91" stroke="#888888" stroke-opacity=".3"/>
    <text x="5" y="119" font-size="11" fill="currentColor">复制</text>
    <line x1="55" y1="127" x2="325" y2="127" stroke="#888888" stroke-opacity=".3"/>
    <rect x="55" y="30" width="225" height="25" rx="2" fill="#4D85D4"/>
    <text x="167.5" y="46" font-size="11" text-anchor="middle" fill="white">T</text>
    <rect x="55" y="66" width="180" height="25" rx="2" fill="#29966D"/>
    <text x="145" y="82" font-size="11" text-anchor="middle" fill="white">C</text>
    <rect x="280" y="102" width="45" height="25" rx="2" fill="#C18845"/>
    <text x="302.5" y="118" font-size="10" text-anchor="middle" fill="white">M</text>
    <path d="M280 20 V135" stroke="#888888" stroke-dasharray="3 3"/>
    <text x="55" y="146" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="280" y="146" font-size="10" text-anchor="middle" fill="currentColor">10</text>
    <text x="325" y="146" font-size="10" text-anchor="middle" fill="currentColor">12</text>
  </svg>
  <figcaption>单缓冲稳定阶段中，输入 T 和处理 C 重叠，之后复制数据耗时 M。</figcaption>
</figure>

因此，T 和 C 取较大值，再加上数据复制时间 M：

$$
\boxed{单缓冲=\max(T,C)+M}
$$

注意，这是连续处理大量数据时的稳定平均周期，不是处理第一块数据的总耗时。

第一块数据从开始输入到处理完成，仍然需要 T＋M＋C。

### 双缓冲（缓冲对换）

单缓冲的问题是：当缓冲区中的数据还没有复制出去时，设备不能向其中写入新数据。

如果再设置一个缓冲区，就可以交替使用。

<div class="lesson-lab" data-lesson-steps aria-label="双缓冲的两个阶段">
<div class="lesson-controls" hidden>
  <button type="button" data-previous>上一步</button>
  <button type="button" data-next>下一步</button>
  <button type="button" data-play>播放</button>
  <button type="button" data-reset>重置</button>
  <output data-progress aria-live="polite"></output>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>设备写入缓冲区 1，工作区从缓冲区 2 读取</strong>
  <svg viewBox="0 0 340 155" role="img" aria-label="设备写入缓冲区 1，工作区从缓冲区 2 读取">
    <rect x="5" y="49" width="72" height="48" rx="4" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="41" y="77" font-size="12" text-anchor="middle" fill="currentColor">I/O设备</text>
    <rect x="123" y="15" width="94" height="50" rx="4" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="170" y="34" font-size="12" text-anchor="middle" fill="currentColor">缓冲区1</text>
    <text x="170" y="51" font-size="10" text-anchor="middle" fill="currentColor">正在输入</text>
    <rect x="123" y="89" width="94" height="50" rx="4" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="170" y="108" font-size="12" text-anchor="middle" fill="currentColor">缓冲区2</text>
    <text x="170" y="125" font-size="10" text-anchor="middle" fill="currentColor">正在读取</text>
    <rect x="263" y="49" width="72" height="48" rx="4" fill="#29966D" fill-opacity=".12" stroke="#29966D"/>
    <text x="299" y="69" font-size="11" text-anchor="middle" fill="currentColor">工作区</text>
    <text x="299" y="84" font-size="10" text-anchor="middle" fill="currentColor">CPU处理</text>
    <path d="M77 65 L123 40 m-7 0 l7 0 l-4 6" stroke="#4D85D4" stroke-width="2" fill="none"/>
    <path d="M217 114 L263 81" stroke="#29966D" stroke-width="2" fill="none"/>
  </svg>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>设备写入缓冲区 2，工作区从缓冲区 1 读取</strong>
  <svg viewBox="0 0 340 155" role="img" aria-label="设备写入缓冲区 2，工作区从缓冲区 1 读取">
    <rect x="5" y="49" width="72" height="48" rx="4" fill="#6489B6" fill-opacity=".12" stroke="#6489B6"/>
    <text x="41" y="77" font-size="12" text-anchor="middle" fill="currentColor">I/O设备</text>
    <rect x="123" y="15" width="94" height="50" rx="4" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="170" y="34" font-size="12" text-anchor="middle" fill="currentColor">缓冲区1</text>
    <text x="170" y="51" font-size="10" text-anchor="middle" fill="currentColor">正在读取</text>
    <rect x="123" y="89" width="94" height="50" rx="4" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="170" y="108" font-size="12" text-anchor="middle" fill="currentColor">缓冲区2</text>
    <text x="170" y="125" font-size="10" text-anchor="middle" fill="currentColor">正在输入</text>
    <rect x="263" y="49" width="72" height="48" rx="4" fill="#29966D" fill-opacity=".12" stroke="#29966D"/>
    <text x="299" y="69" font-size="11" text-anchor="middle" fill="currentColor">工作区</text>
    <text x="299" y="84" font-size="10" text-anchor="middle" fill="currentColor">CPU处理</text>
    <path d="M77 81 L123 114 m-7 -2 l7 2 l-2 -7" stroke="#4D85D4" stroke-width="2" fill="none"/>
    <path d="M217 40 L263 65" stroke="#29966D" stroke-width="2" fill="none"/>
  </svg>
</figure>
</div>
</div>

由于两个缓冲区交替工作，输入与读取过程的冲突减少，CPU和设备能够更充分地并行。

PPT第385页采用简化模型，将额外的数据传送时间视为可以忽略或被覆盖，因此：

$$
\boxed{双缓冲=\max(T,C)}
$$

严格来说，双缓冲并不会使复制时间凭空消失。如果实际系统仍需要串行完成 M 和 C，则需要结合具体执行过程计算。但本课程考试没有另外说明时，采用PPT公式。

### 计算例题

假设 T=12ms，C=15ms，M=2ms，求单缓冲和双缓冲的平均处理时间。

??? note "展开讲解或参考解"

    CPU处理时间比设备输入时间长，因此CPU是性能瓶颈。

    单缓冲：

    $$
    \max(12,15)+2=17\text{ ms}
    $$

    双缓冲（课件模型）：

    $$
    \max(12,15)=15\text{ ms}
    $$

    双缓冲减少了每块数据的平均处理时间，但仍然受到最慢环节的限制。

## 循环缓冲（P386～387）

双缓冲只有两块缓冲区。如果设备的输入速度和进程的处理速度经常波动，两块缓冲区可能不够。

因此，将多块缓冲区连接成一个循环结构。

PPT第387页中，缓冲区具有三种状态：

| 状态 | 含义 |
|---|---|
| R | 已装满数据的缓冲区 |
| G | 空缓冲区 |
| C | 用户进程正在使用的缓冲区 |

此外还设置三个指针：

- Nexti：指向下一个待输入数据的空缓冲区。
- Nextg：指向下一个可供进程提取数据的满缓冲区。
- current：指向进程当前正在使用的缓冲区。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 252" role="img" aria-label="依据PPT第387页的状态与指针机制绘制的独立示例。">
    <circle cx="170" cy="126" r="82" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="146" y="27" width="48" height="34" rx="4" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="170" y="49" font-size="13" text-anchor="middle" fill="currentColor">1:R</text>
    <rect x="217" y="68" width="48" height="34" rx="4" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="241" y="90" font-size="13" text-anchor="middle" fill="currentColor">2:R</text>
    <rect x="217" y="150" width="48" height="34" rx="4" fill="#C18845" fill-opacity=".18" stroke="#C18845"/>
    <text x="241" y="172" font-size="13" text-anchor="middle" fill="currentColor">3:C</text>
    <rect x="146" y="191" width="48" height="34" rx="4" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="170" y="213" font-size="13" text-anchor="middle" fill="currentColor">4:G</text>
    <rect x="75" y="150" width="48" height="34" rx="4" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="99" y="172" font-size="13" text-anchor="middle" fill="currentColor">5:G</text>
    <rect x="75" y="68" width="48" height="34" rx="4" fill="#29966D" fill-opacity=".18" stroke="#29966D"/>
    <text x="99" y="90" font-size="13" text-anchor="middle" fill="currentColor">6:G</text>
    <text x="170" y="11" font-size="11" text-anchor="middle" fill="currentColor">Nextg</text>
    <path d="M170 14 V25" stroke="#4D85D4" stroke-width="1.5"/>
    <text x="170" y="248" font-size="11" text-anchor="middle" fill="currentColor">Nexti</text>
    <path d="M170 237 V225" stroke="#29966D" stroke-width="1.5"/>
    <text x="268" y="154" font-size="10" fill="currentColor">current</text>
    <path d="M290 157 L266 167" stroke="#C18845" stroke-width="1.5"/>
    <text x="170" y="123" font-size="12" text-anchor="middle" fill="currentColor">循环缓冲</text>
    <text x="170" y="139" font-size="10" text-anchor="middle" fill="currentColor">循环使用</text>
  </svg>
  <figcaption>依据PPT第387页的状态与指针机制绘制的独立示例。</figcaption>
</figure>

设备不断向空缓冲区输入数据，输入完成后将其变为满缓冲区。用户进程从满缓冲区中读取数据，用完后再将其变为空缓冲区。

如果没有空缓冲区，设备必须等待；如果没有满缓冲区，用户进程必须等待。

这其实就是第二章的有界缓冲区生产者—消费者问题：

| 信号量 | 含义 |
|---|---|
| empty | 空缓冲区数量 |
| full | 满缓冲区数量 |
| mutex | 保护共享缓冲区管理结构 |

因此不需要把循环缓冲当成一种全新的机制来记忆。

## 公用缓冲池（P388～389）

前面的缓冲方式可以为某个设备或进程设置专用缓冲区。

但如果每个设备都拥有一组专用缓冲区，就可能出现一个设备的缓冲区大量闲置，另一个设备却没有足够缓冲区的情况。

为了提高利用率，系统可以建立一个公用缓冲池，让不同进程和设备共同使用其中的缓冲区。

课件将缓冲区组织为三个队列：

| 队列 | 存放内容 |
|---|---|
| 空缓冲队列 | 尚未使用的缓冲区 |
| 输入队列 | 已经输入、等待进程读取的数据 |
| 输出队列 | 已经写入、等待设备输出的数据 |

关键在于，同一个缓冲区可以在不同队列之间流转，而不是永久属于某个设备。

### 四种工作方式

| 操作 | 流转路径 |
| --- | --- |
| 收容输入 | 空缓冲队列 → 设备写入数据 → 输入队列 |
| 提取输入 | 输入队列 → 用户进程读取 → 空缓冲队列 |
| 收容输出 | 空缓冲队列 → 用户进程写入 → 输出队列 |
| 提取输出 | 输出队列 → 设备取走数据 → 空缓冲队列 |

<figure class="lesson-visual">
  <svg viewBox="0 0 340 253" role="img" aria-label="缓冲池的四种操作对应四条不同的数据流转路径。">
    <rect x="115" y="9" width="110" height="36" rx="4" fill="#8191A3" fill-opacity=".15" stroke="#8191A3"/>
    <text x="170" y="32" font-size="12" text-anchor="middle" fill="currentColor">空缓冲队列</text>
    <rect x="9" y="111" width="110" height="39" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="64" y="134" font-size="12" text-anchor="middle" fill="currentColor">输入队列</text>
    <rect x="221" y="111" width="110" height="39" rx="4" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="276" y="134" font-size="12" text-anchor="middle" fill="currentColor">输出队列</text>
    <path d="M129 45 L38 111 m3 -8 l-3 8 l8 -2 M90 111 L157 45 m-8 2 l8 -2 l-2 8" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
    <path d="M183 45 L250 111 m-2 -8 l2 8 l-8 -2 M302 111 L211 45 m3 8 l-3 -8 l8 2" stroke="#29966D" stroke-width="1.5" fill="none"/>
    <text x="35" y="64" font-size="10" fill="currentColor">收容输入</text>
    <text x="90" y="97" font-size="10" fill="currentColor">提取输入</text>
    <text x="245" y="64" font-size="10" fill="currentColor">提取输出</text>
    <text x="198" y="97" font-size="10" fill="currentColor">收容输出</text>
    <rect x="109" y="190" width="122" height="40" rx="4" fill="#888888" fill-opacity=".1" stroke="#888888"/>
    <text x="170" y="214" font-size="12" text-anchor="middle" fill="currentColor">用户进程</text>
    <path d="M64 150 V210 H109 M231 210 H276 V150" stroke="#8191A3" stroke-width="1.5" fill="none"/>
  </svg>
  <figcaption>缓冲池的四种操作对应四条不同的数据流转路径。</figcaption>
</figure>

课件中的两个基本操作就是用于完成队列之间的流转：

`GetBuf()`：从指定队列中获取一个缓冲区。

`PutBuf()`：将一个缓冲区放入指定队列。

由于多个进程可能并发修改队列，所以获取和放回缓冲区时也需要进行同步与互斥控制。

---

## 本校往年简答题

**1. 试说明引入缓冲的主要原因。**

PPT第383页、2022年B卷选择题11相关考点

??? note "展开讲解或参考解"

    ① 缓和CPU与I/O设备之间速度不匹配的矛盾。

    ② 减少CPU中断的频率。

    ③ 提高CPU与I/O设备之间的并行性。

**2. DMA方式与通道控制方式有何区别？**

PPT第380页重点简答变式

??? note "展开讲解或参考解"

    DMA方式和通道控制方式均可实现设备与内存之间的直接数据传输。

    DMA主要负责数据块传输，通道具有自己的指令系统，能够执行通道程序，组织多项I/O操作，并可控制多台设备，因此能够进一步减轻CPU负担。

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

应用程序不需要了解具体设备型号，主要得益于I/O系统的什么设计？

*来源：P372*

- A. 分层设计与设备抽象
- B. 增大页面大小
- C. 采用连续分配
- D. 增加时间片

??? note "展开答案"

    **参考答案：** A · 分层设计与设备抽象

    I/O系统将设备无关操作与具体设备控制分离，使上层不必了解底层硬件细节。

### 自测 2 { #self-2 }

CPU需要读取设备是否忙碌、是否出错的信息，通常访问设备控制器的（ ）。

*来源：P375*

- A. 数据寄存器
- B. 状态寄存器
- C. 程序计数器
- D. 页表基址寄存器

??? note "展开答案"

    **参考答案：** B · 状态寄存器

    状态寄存器用于向CPU报告设备的当前状态。

### 自测 3 { #self-3 }

通道又称I/O处理器，用于实现（ ）之间的信息传输。

*来源：2022年B卷选择题12变式*

- A. CPU与Cache
- B. CPU与外设
- C. 主存与外设
- D. CPU与寄存器

??? note "展开答案"

    **参考答案：** C · 主存与外设

    通道负责组织设备与主存之间的数据交换。

### 自测 4 { #self-4 }

与程序I/O方式相比，中断驱动方式首先解决了什么问题？

*来源：P379*

- A. 内存不足
- B. 外部碎片
- C. 设备容量不足
- D. CPU不断轮询设备状态

??? note "展开答案"

    **参考答案：** D · CPU不断轮询设备状态

    设备未准备好时，CPU可以执行其他任务，不必忙等待，但仍需参与数据搬运。

### 自测 5 { #self-5 }

DMA方式与中断驱动方式的主要区别是（ ）。

*来源：P379～380*

- A. DMA不需要CPU逐项搬运数据
- B. DMA完全不需要CPU参与
- C. 中断驱动不需要设备控制器
- D. DMA不需要使用内存

??? note "展开答案"

    **参考答案：** A · DMA不需要CPU逐项搬运数据

    CPU初始化DMA参数后，由DMA控制器完成设备和内存间的数据传送。

### 自测 6 { #self-6 }

与传统DMA方式相比，通道控制方式能够进一步减轻CPU负担的主要原因是（ ）。

*来源：P380～382*

- A. 通道能够增加内存容量
- B. 通道能够执行程序，自主组织多项I/O操作
- C. 通道能够提高磁盘转速
- D. 通道不需要任何硬件支持

??? note "展开答案"

    **参考答案：** B · 通道能够执行程序，自主组织多项I/O操作

    通道具有指令系统，可以执行多条通道指令，而非仅负责一次简单的数据块传输。

### 自测 7 { #self-7 }

单缓冲系统平均处理时间为max(T,C)+M，取T与C最大值的原因是（ ）。

*来源：P384*

- A. T和C中较小的操作可以省略
- B. 数据复制时间不需要计算
- C. 设备输入下一块数据与CPU处理上一块数据能够并行
- D. CPU和设备不能同时工作

??? note "展开答案"

    **参考答案：** C · 设备输入下一块数据与CPU处理上一块数据能够并行

    输入和处理过程发生重叠，二者都完成后才能进入下一复制阶段，所以取较大值。

### 自测 8 { #self-8 }

按照课件模型，T=8ms、C=12ms、M=3ms，单缓冲和双缓冲的平均处理时间分别为（ ）。

*来源：P384～385*

- A. 11ms、8ms
- B. 23ms、20ms
- C. 12ms、15ms
- D. 15ms、12ms

??? note "展开答案"

    **参考答案：** D · 15ms、12ms

    CPU处理较慢，单缓冲=max(8,12)+3=15ms，双缓冲=max(8,12)=12ms。

### 自测 9 { #self-9 }

公用缓冲池中，用户进程从输入队列取得数据并使用完缓冲区后，应将缓冲区放回（ ）。

*来源：P388～389*

- A. 空缓冲队列
- B. 输入队列
- C. 输出队列
- D. 进程就绪队列

??? note "展开答案"

    **参考答案：** A · 空缓冲队列

    提取输入操作完成后，缓冲区不再存放待处理数据，应回到空缓冲队列供其他操作使用。

### 自测 10 { #self-10 }

【错题复测】页面大小2KB，逻辑地址为0x1DAB，页号和页内偏移分别为（ ）。

*来源：第四章分页计算*

- A. 2，0x5AB
- B. 3，0x5AB
- C. 1，0xDAB
- D. 3，0xDAB

??? note "展开答案"

    **参考答案：** B · 3，0x5AB

    2KB=0x800，0x1DAB=3×0x800+0x5AB。

### 自测 11 { #self-11 }

【错题复测】TLB未命中后，首先需要进行什么操作？

*来源：第四章TLB*

- A. 立即从磁盘调入页面
- B. 扩大页框数量
- C. 查找主存中的页表
- D. 撤销当前进程

??? note "展开答案"

    **参考答案：** C · 查找主存中的页表

    TLB只是地址映射缓存，未命中不一定缺页，需查主存页表确认。

### 自测 12 { #self-12 }

【错题复测】3个初始为空的页框，访问序列1、2、3、1、4、2、1、5、2，采用LRU算法，实际置换次数为（ ）。

*来源：第四章LRU*

- A. 2次
- B. 4次
- C. 6次
- D. 3次

??? note "展开答案"

    **参考答案：** D · 3次

    前三次装入，此后按最久到最近排序：[2,3,1]→[3,1,4]→[1,4,2]→[4,2,1]→[2,1,5]→[1,5,2]，共淘汰3、2、4三个页面。


下一节：[**设备分配、独立性与 SPOOLing**](io-spooling.md)

*讲解整理自《开始操作系统复习》“第五章第一节：I/O系统与缓冲管理（重新讲解）”。课件页码沿用阅读版合订本。*
