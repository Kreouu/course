---
title: 磁盘结构、访问时间与调度
course: 操作系统
kind: knowledge
---

# 磁盘结构、访问时间与调度

[返回本章速查](../io.md) · [资料与覆盖](../sources.md)

## 磁盘的工作原理（P400～402）

课件这里讲的是机械硬盘 HDD，而不是固态硬盘 SSD。机械硬盘通过盘片旋转和磁头移动完成数据访问。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 248" role="img" aria-label="依据PPT第402页磁道、扇区结构重绘。">
    <circle cx="126" cy="119" r="103" fill="#6489B6" fill-opacity=".08" stroke="#8191A3"/>
    <circle cx="126" cy="119" r="22" stroke="#8191A3" stroke-width=".8" fill="none"/>
    <circle cx="126" cy="119" r="42" stroke="#8191A3" stroke-width=".8" fill="none"/>
    <circle cx="126" cy="119" r="62" stroke="#8191A3" stroke-width=".8" fill="none"/>
    <circle cx="126" cy="119" r="82" stroke="#8191A3" stroke-width=".8" fill="none"/>
    <circle cx="126" cy="119" r="102" stroke="#8191A3" stroke-width=".8" fill="none"/>
    <path d="M126 37 A82 82 0 0 1 167 48 L157 65.3 A62 62 0 0 0 126 57 Z" fill="#C18845" fill-opacity=".8"/>
    <line x1="148" y1="119" x2="228" y2="119" stroke="#8191A3" stroke-width=".7"/>
    <line x1="145.05255888325766" y1="130" x2="214.33459118601274" y2="170" stroke="#8191A3" stroke-width=".7"/>
    <line x1="137" y1="138.05255888325766" x2="177" y2="207.33459118601274" stroke="#8191A3" stroke-width=".7"/>
    <line x1="126" y1="141" x2="126" y2="221" stroke="#8191A3" stroke-width=".7"/>
    <line x1="115" y1="138.05255888325766" x2="75.00000000000003" y2="207.33459118601274" stroke="#8191A3" stroke-width=".7"/>
    <line x1="106.94744111674234" y1="130" x2="37.665408813987256" y2="170" stroke="#8191A3" stroke-width=".7"/>
    <line x1="104" y1="119" x2="24" y2="119.00000000000001" stroke="#8191A3" stroke-width=".7"/>
    <line x1="106.94744111674234" y1="108" x2="37.66540881398724" y2="68.00000000000003" stroke="#8191A3" stroke-width=".7"/>
    <line x1="114.99999999999999" y1="99.94744111674235" x2="74.99999999999996" y2="30.66540881398727" stroke="#8191A3" stroke-width=".7"/>
    <line x1="126" y1="97" x2="125.99999999999999" y2="17" stroke="#8191A3" stroke-width=".7"/>
    <line x1="137" y1="99.94744111674235" x2="177" y2="30.66540881398727" stroke="#8191A3" stroke-width=".7"/>
    <line x1="145.05255888325763" y1="107.99999999999999" x2="214.33459118601272" y2="67.99999999999996" stroke="#8191A3" stroke-width=".7"/>
    <circle cx="126" cy="119" r="62" stroke="#4D85D4" stroke-width="3" fill="none"/>
    <circle cx="126" cy="119" r="15" fill="#8191A3"/>
    <circle cx="294" cy="180" r="19" fill="#8191A3" fill-opacity=".2" stroke="#8191A3"/>
    <path d="M294 180 L182 145 L167 134" stroke="#8191A3" stroke-width="12" stroke-linecap="round" fill="none"/>
    <rect x="160" y="127" width="16" height="14" rx="2" fill="#29966D"/>
    <path d="M176 49 H245 V30" stroke="#C18845" stroke-width="1.5" fill="none"/>
    <text x="245" y="23" font-size="12" text-anchor="middle" fill="currentColor">扇区 Sector</text>
    <path d="M67 139 L16 208" stroke="#4D85D4" stroke-width="1.5"/>
    <text x="12" y="224" font-size="11" fill="currentColor">磁道 Track</text>
    <path d="M166 134 L225 100 H268" stroke="#29966D" stroke-width="1.5" fill="none"/>
    <text x="270" y="94" font-size="12" text-anchor="middle" fill="currentColor">磁头</text>
    <path d="M45 43 A111 111 0 0 1 103 10" stroke="#8191A3" stroke-width="1.8" fill="none"/>
    <path d="M95 7 L103 10 L98 17" stroke="#8191A3" stroke-width="1.8" fill="none"/>
  </svg>
  <figcaption>依据PPT第402页磁道、扇区结构重绘。</figcaption>
</figure>

磁盘由多个盘片（Platter）构成。每个可记录数据的盘面对应读写磁头。

盘面上划分出若干同心圆，每个圆称为一个磁道（Track）；每条磁道又划分为若干扇区（Sector）。不同盘面上半径相同的磁道组成柱面（Cylinder）。

在课件的传统磁盘寻址模型中，要确定一处数据的位置，需要三个信息：

- 磁头号：确定访问哪个盘面。
- 磁道号：确定磁头移动到哪个半径位置。
- 扇区号：确定磁道上的哪一段数据。

磁头不能任意瞬间到达一个扇区。它需要先移动到指定磁道，再等待目标扇区随着盘片旋转到磁头下方。

这两个机械过程正是磁盘访问速度较慢的主要原因。

## 磁盘访问时间（P403）

课件给出的磁盘访问时间为：

$$
\boxed{T=T_s+T_r+T_t}
$$

这不是三个需要死记的量，而是一次磁盘读写依次经历的三个阶段。

<figure class="lesson-visual">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node">
      <strong>寻道</strong>
      <svg viewBox="0 0 110 100" role="img" aria-label="寻道">
        <circle cx="49" cy="50" r="15" stroke="#8191A3" stroke-width="1" fill="none"/>
        <circle cx="49" cy="50" r="27" stroke="#8191A3" stroke-width="1" fill="none"/>
        <circle cx="49" cy="50" r="39" stroke="#8191A3" stroke-width="1" fill="none"/>
        <path d="M49 23 A27 27 0 0 1 72.38 36.5" stroke="#C18845" stroke-width="6" fill="none"/>
        <circle cx="49" cy="50" r="5" fill="#8191A3"/>
        <rect x="84" y="46" width="9" height="9" rx="1" fill="#29966D"/>
        <path d="M86 60 H76 m5 -4 l-5 4 l5 4" stroke="#29966D" stroke-width="2" fill="none"/>
      </svg>
    </div>
    <div class="lesson-flow-node">
      <strong>旋转延迟</strong>
      <svg viewBox="0 0 110 100" role="img" aria-label="旋转延迟">
        <circle cx="49" cy="50" r="15" stroke="#8191A3" stroke-width="1" fill="none"/>
        <circle cx="49" cy="50" r="27" stroke="#8191A3" stroke-width="1" fill="none"/>
        <circle cx="49" cy="50" r="39" stroke="#8191A3" stroke-width="1" fill="none"/>
        <path d="M49 23 A27 27 0 0 1 76 50" stroke="#C18845" stroke-width="6" fill="none"/>
        <circle cx="49" cy="50" r="5" fill="#8191A3"/>
        <rect x="45" y="19" width="9" height="9" rx="1" fill="#29966D"/>
        <path d="M16 24 A43 43 0 0 1 49 7 m-5 -4 l5 4 l-5 4" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
      </svg>
    </div>
    <div class="lesson-flow-node">
      <strong>数据传输</strong>
      <svg viewBox="0 0 110 100" role="img" aria-label="数据传输">
        <circle cx="49" cy="50" r="15" stroke="#8191A3" stroke-width="1" fill="none"/>
        <circle cx="49" cy="50" r="27" stroke="#8191A3" stroke-width="1" fill="none"/>
        <circle cx="49" cy="50" r="39" stroke="#8191A3" stroke-width="1" fill="none"/>
        <path d="M49 23 A27 27 0 0 1 72.38 36.5" stroke="#C18845" stroke-width="6" fill="none"/>
        <circle cx="49" cy="50" r="5" fill="#8191A3"/>
        <rect x="45" y="19" width="9" height="9" rx="1" fill="#29966D"/>
        <path d="M16 24 A43 43 0 0 1 49 7 m-5 -4 l5 4 l-5 4" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
      </svg>
    </div>
  </div>
  <figcaption>磁盘读写依次经历寻道、旋转等待和数据传输。</figcaption>
</figure>

**① 寻道**
磁头沿径向移动到目标磁道。

**② 旋转延迟**
等待目标扇区转到磁头下方。

**③ 数据传输**
盘片继续旋转，磁头读写目标数据。

### 寻道时间 Ts（Seek Time）

磁头从当前位置移动到目标磁道所需的时间。

例如磁头当前位于80号磁道，目标数据位于100号磁道，那么磁头需要跨越20个磁道。

原作业第30题采用的教材近似公式为：

$$
\boxed{T_s=s+m\times n}
$$

其中 s 是启动磁臂需要的时间，n 是跨越的磁道数量，m 是与磁盘有关的比例系数。

这个公式说明，磁头移动距离越长，通常寻道时间越长。因此后面的磁盘调度算法会着重减少磁头的移动距离。

课件给出的典型寻道时间为8～10ms。

### 旋转延迟 Tr（Rotational Latency）

磁头已经到达目标磁道，但目标扇区不一定正好在磁头下方，还需要等待盘片旋转。

设磁盘转速为 r 转/秒，那么旋转一整圈需要：

$$
T_{\text{一圈}}=\frac{1}{r}
$$

最幸运时不需要等待，最不幸运时接近等待一整圈。假设目标扇区的位置均匀分布，平均需要等待半圈。

所以：

$$
\boxed{T_r=\frac{1}{2r}}
$$

这里最容易出错的是单位。

假设磁盘转速为7200RPM，即每分钟7200转：

$$
r=\frac{7200}{60}=120\text{ 转/秒}
$$

$$
T_r=\frac{1}{2\times120}\text{ s}
\approx4.17\text{ ms}
$$

不能直接把7200代入以转/秒为单位的公式。

### 传输时间 Tt（Transfer Time）

当磁头已经对准目标扇区后，才真正开始读取数据。

设每条磁道包含 N 字节，磁盘每秒旋转 r 圈，那么在课件的简化模型中，每秒可以经过磁头的数据量为：

$$
传输速率=rN\quad(\text{B/s})
$$

若需要传输 b 字节，则根据时间等于数据量除以传输速率：

$$
\boxed{T_t=\frac{b}{rN}}
$$

也可以这样理解：b/N 表示需要读取一圈磁道的多少比例，而 1/r 是旋转一圈的时间。

<div class="lesson-lab" data-calculator="disk">
  <div class="lesson-inputs" hidden>
    <label>转速（RPM）<select><option>5400</option><option selected>7200</option><option>10000</option></select></label>
    <label>寻道时间（ms）<input type="number" value="9" min="0" step="0.01" required></label>
    <label>读取扇区数（每圈 128）<input type="number" value="1" min="1" step="1" max="128" required></label>
  </div>
  <p><output aria-live="polite">平均旋转等待 4.17 ms，传输 0.065 ms，总访问时间 13.23 ms。</output></p>
</div>

PPT第403页假设每次只读一条磁道的1/128，得出的结论是：

$$
T_s>T_r\gg T_t
$$

即小块随机访问时，主要时间消耗在磁头寻道和等待盘片旋转，而不是实际传输数据。

这就解释了为什么机械硬盘的随机小文件读写速度往往远低于连续大文件读写速度。

课件中的7200RPM旋转延迟写作4.3ms，按照公式精确计算约为4.17ms，计算题以公式结果为准。

## 磁盘调度算法（P404～409）

假设多个进程同时提交磁盘访问请求，操作系统应该按照什么顺序处理？

如果机械硬盘不断在最内侧和最外侧磁道之间来回移动，就会产生大量不必要的寻道时间。

因此，磁盘调度的核心目标是：**减少平均寻道时间，同时兼顾公平性。**

以下四种算法统一使用PPT第405～409页的文字例题。

当前磁头位于100号磁道，请求序列为：

`55、58、39、18、90、160、150、38、184`

### 先来先服务 FCFS（P405）

FCFS不考虑磁头当前的位置，只按照请求到达的先后顺序进行处理。

例如磁头先从100移动到55，再移动到58，然后移动到39。

优点是简单、公平，不会使某个请求长期得不到处理；缺点是磁头可能频繁往返，造成大量无效移动。

### 最短寻道时间优先 SSTF（P406～407）

SSTF（Shortest Seek Time First）每次选择距离当前位置最近的待访问磁道。

初始位置100：

- 90距离100最近，先访问90。
- 到达90后，58距离90最近，再访问58。
- 到达58后，55距离58最近，继续访问55。

每完成一次访问，都需要根据磁头的新位置重新选择最近的磁道，而不是一开始就按距离排序。

它的问题是可能产生**磁臂粘着现象**：如果当前位置附近不断产生新的访问请求，那么远处磁道的请求就可能长期得不到处理，出现饥饿。

### 扫描算法 SCAN（P408）

SSTF之所以可能产生饥饿，是因为磁头可以不断改变移动方向，始终在某个局部区域活动。

SCAN通过限制移动方向解决这个问题。

假设磁头当前位于100号磁道，移动方向为磁道号增加：

首先处理大于100的磁道，依次访问150、160、184；然后反向移动，按照磁道号递减的顺序访问剩余请求。

这就像电梯一样：电梯正在向上运行时，优先处理上方楼层的请求，到达上方最后一个需要停靠的位置后，再反向处理下方请求。

因此SCAN又称电梯调度算法。

### 循环扫描算法 CSCAN（P409）

SCAN还有一个问题：靠近磁盘中间的磁道可能在较短时间内被连续扫描，而靠近两端的磁道等待时间相对较长。

CSCAN只在一个方向上处理请求。

例如规定只在磁道号增加时提供服务，那么磁头处理完184号磁道后，返回低磁道区域，返回过程中不处理请求，再从低到高进行扫描。

这样不同磁道获得服务的机会更加均匀，可以有效降低请求的最大等待延迟。

### 四种算法的完整计算

<div class="lesson-lab" data-lesson-steps aria-label="PPT 原例：比较四种磁头移动路线">
  <p><strong>PPT 原例：比较四种磁头移动路线</strong>。依次查看各算法的访问顺序和移动距离。</p>

  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p><strong>FCFS</strong>。完全按照请求到达的顺序访问。</p><p>磁道顺序：100 → 55 → 58 → 39 → 18 → 90 → 160 → 150 → 38 → 184</p><p>总移动 <strong>498</strong> 个磁道，平均 55.33 个。</p>
<figure class="lesson-visual">
  <svg viewBox="0 0 340 258" role="img" aria-label="FCFS · 先来先服务">
    <line x1="25" y1="24" x2="25" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="25" y="15" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <line x1="99" y1="24" x2="99" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="99" y="15" font-size="10" text-anchor="middle" fill="currentColor">50</text>
    <line x1="173" y1="24" x2="173" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="173" y="15" font-size="10" text-anchor="middle" fill="currentColor">100</text>
    <line x1="247" y1="24" x2="247" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="247" y="15" font-size="10" text-anchor="middle" fill="currentColor">150</text>
    <line x1="321" y1="24" x2="321" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="321" y="15" font-size="10" text-anchor="middle" fill="currentColor">200</text>
    <line x1="173" y1="30" x2="106.4" y2="53" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="106.4" y1="53" x2="110.84" y2="76" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="110.84" y1="76" x2="82.72" y2="99" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="82.72" y1="99" x2="51.64" y2="122" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="51.64" y1="122" x2="158.2" y2="145" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="158.2" y1="145" x2="261.8" y2="168" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="261.8" y1="168" x2="247" y2="191" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="247" y1="191" x2="81.24000000000001" y2="214" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="81.24000000000001" y1="214" x2="297.32" y2="237" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <circle cx="173" cy="30" r="4.5" fill="#29966D"/>
    <text x="181" y="34" text-anchor="start" font-size="10" fill="currentColor">100</text>
    <circle cx="106.4" cy="53" r="4.5" fill="#4D85D4"/>
    <text x="114.4" y="57" text-anchor="start" font-size="10" fill="currentColor">55</text>
    <circle cx="110.84" cy="76" r="4.5" fill="#4D85D4"/>
    <text x="118.84" y="80" text-anchor="start" font-size="10" fill="currentColor">58</text>
    <circle cx="82.72" cy="99" r="4.5" fill="#4D85D4"/>
    <text x="90.72" y="103" text-anchor="start" font-size="10" fill="currentColor">39</text>
    <circle cx="51.64" cy="122" r="4.5" fill="#4D85D4"/>
    <text x="59.64" y="126" text-anchor="start" font-size="10" fill="currentColor">18</text>
    <circle cx="158.2" cy="145" r="4.5" fill="#4D85D4"/>
    <text x="166.2" y="149" text-anchor="start" font-size="10" fill="currentColor">90</text>
    <circle cx="261.8" cy="168" r="4.5" fill="#4D85D4"/>
    <text x="269.8" y="172" text-anchor="start" font-size="10" fill="currentColor">160</text>
    <circle cx="247" cy="191" r="4.5" fill="#4D85D4"/>
    <text x="255" y="195" text-anchor="start" font-size="10" fill="currentColor">150</text>
    <circle cx="81.24000000000001" cy="214" r="4.5" fill="#4D85D4"/>
    <text x="89.24000000000001" y="218" text-anchor="start" font-size="10" fill="currentColor">38</text>
    <circle cx="297.32" cy="237" r="4.5" fill="#4D85D4"/>
    <text x="289.32" y="241" text-anchor="end" font-size="10" fill="currentColor">184</text>
  </svg>
  <figcaption>横轴为磁道号，纵向为访问先后顺序，并非实际时间。</figcaption>
</figure>
</div>
  <div class="lesson-step" data-step><p><strong>SSTF</strong>。每次选择距离当前磁头最近的磁道。</p><p>磁道顺序：100 → 90 → 58 → 55 → 39 → 38 → 18 → 150 → 160 → 184</p><p>总移动 <strong>248</strong> 个磁道，平均 27.56 个。</p>
<figure class="lesson-visual">
  <svg viewBox="0 0 340 258" role="img" aria-label="SSTF · 最短寻道时间优先">
    <line x1="25" y1="24" x2="25" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="25" y="15" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <line x1="99" y1="24" x2="99" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="99" y="15" font-size="10" text-anchor="middle" fill="currentColor">50</text>
    <line x1="173" y1="24" x2="173" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="173" y="15" font-size="10" text-anchor="middle" fill="currentColor">100</text>
    <line x1="247" y1="24" x2="247" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="247" y="15" font-size="10" text-anchor="middle" fill="currentColor">150</text>
    <line x1="321" y1="24" x2="321" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="321" y="15" font-size="10" text-anchor="middle" fill="currentColor">200</text>
    <line x1="173" y1="30" x2="158.2" y2="53" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="158.2" y1="53" x2="110.84" y2="76" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="110.84" y1="76" x2="106.4" y2="99" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="106.4" y1="99" x2="82.72" y2="122" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="82.72" y1="122" x2="81.24000000000001" y2="145" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="81.24000000000001" y1="145" x2="51.64" y2="168" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="51.64" y1="168" x2="247" y2="191" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="247" y1="191" x2="261.8" y2="214" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="261.8" y1="214" x2="297.32" y2="237" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <circle cx="173" cy="30" r="4.5" fill="#29966D"/>
    <text x="181" y="34" text-anchor="start" font-size="10" fill="currentColor">100</text>
    <circle cx="158.2" cy="53" r="4.5" fill="#4D85D4"/>
    <text x="166.2" y="57" text-anchor="start" font-size="10" fill="currentColor">90</text>
    <circle cx="110.84" cy="76" r="4.5" fill="#4D85D4"/>
    <text x="118.84" y="80" text-anchor="start" font-size="10" fill="currentColor">58</text>
    <circle cx="106.4" cy="99" r="4.5" fill="#4D85D4"/>
    <text x="114.4" y="103" text-anchor="start" font-size="10" fill="currentColor">55</text>
    <circle cx="82.72" cy="122" r="4.5" fill="#4D85D4"/>
    <text x="90.72" y="126" text-anchor="start" font-size="10" fill="currentColor">39</text>
    <circle cx="81.24000000000001" cy="145" r="4.5" fill="#4D85D4"/>
    <text x="89.24000000000001" y="149" text-anchor="start" font-size="10" fill="currentColor">38</text>
    <circle cx="51.64" cy="168" r="4.5" fill="#4D85D4"/>
    <text x="59.64" y="172" text-anchor="start" font-size="10" fill="currentColor">18</text>
    <circle cx="247" cy="191" r="4.5" fill="#4D85D4"/>
    <text x="255" y="195" text-anchor="start" font-size="10" fill="currentColor">150</text>
    <circle cx="261.8" cy="214" r="4.5" fill="#4D85D4"/>
    <text x="269.8" y="218" text-anchor="start" font-size="10" fill="currentColor">160</text>
    <circle cx="297.32" cy="237" r="4.5" fill="#4D85D4"/>
    <text x="289.32" y="241" text-anchor="end" font-size="10" fill="currentColor">184</text>
  </svg>
  <figcaption>横轴为磁道号，纵向为访问先后顺序，并非实际时间。</figcaption>
</figure>
</div>
  <div class="lesson-step" data-step><p><strong>SCAN</strong>。先沿磁道号增加方向处理，再反向处理。</p><p>磁道顺序：100 → 150 → 160 → 184 → 90 → 58 → 55 → 39 → 38 → 18</p><p>总移动 <strong>250</strong> 个磁道，平均 27.78 个。</p>
<figure class="lesson-visual">
  <svg viewBox="0 0 340 258" role="img" aria-label="SCAN · 扫描">
    <line x1="25" y1="24" x2="25" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="25" y="15" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <line x1="99" y1="24" x2="99" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="99" y="15" font-size="10" text-anchor="middle" fill="currentColor">50</text>
    <line x1="173" y1="24" x2="173" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="173" y="15" font-size="10" text-anchor="middle" fill="currentColor">100</text>
    <line x1="247" y1="24" x2="247" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="247" y="15" font-size="10" text-anchor="middle" fill="currentColor">150</text>
    <line x1="321" y1="24" x2="321" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="321" y="15" font-size="10" text-anchor="middle" fill="currentColor">200</text>
    <line x1="173" y1="30" x2="247" y2="53" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="247" y1="53" x2="261.8" y2="76" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="261.8" y1="76" x2="297.32" y2="99" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="297.32" y1="99" x2="158.2" y2="122" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="158.2" y1="122" x2="110.84" y2="145" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="110.84" y1="145" x2="106.4" y2="168" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="106.4" y1="168" x2="82.72" y2="191" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="82.72" y1="191" x2="81.24000000000001" y2="214" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="81.24000000000001" y1="214" x2="51.64" y2="237" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <circle cx="173" cy="30" r="4.5" fill="#29966D"/>
    <text x="181" y="34" text-anchor="start" font-size="10" fill="currentColor">100</text>
    <circle cx="247" cy="53" r="4.5" fill="#4D85D4"/>
    <text x="255" y="57" text-anchor="start" font-size="10" fill="currentColor">150</text>
    <circle cx="261.8" cy="76" r="4.5" fill="#4D85D4"/>
    <text x="269.8" y="80" text-anchor="start" font-size="10" fill="currentColor">160</text>
    <circle cx="297.32" cy="99" r="4.5" fill="#4D85D4"/>
    <text x="289.32" y="103" text-anchor="end" font-size="10" fill="currentColor">184</text>
    <circle cx="158.2" cy="122" r="4.5" fill="#4D85D4"/>
    <text x="166.2" y="126" text-anchor="start" font-size="10" fill="currentColor">90</text>
    <circle cx="110.84" cy="145" r="4.5" fill="#4D85D4"/>
    <text x="118.84" y="149" text-anchor="start" font-size="10" fill="currentColor">58</text>
    <circle cx="106.4" cy="168" r="4.5" fill="#4D85D4"/>
    <text x="114.4" y="172" text-anchor="start" font-size="10" fill="currentColor">55</text>
    <circle cx="82.72" cy="191" r="4.5" fill="#4D85D4"/>
    <text x="90.72" y="195" text-anchor="start" font-size="10" fill="currentColor">39</text>
    <circle cx="81.24000000000001" cy="214" r="4.5" fill="#4D85D4"/>
    <text x="89.24000000000001" y="218" text-anchor="start" font-size="10" fill="currentColor">38</text>
    <circle cx="51.64" cy="237" r="4.5" fill="#4D85D4"/>
    <text x="59.64" y="241" text-anchor="start" font-size="10" fill="currentColor">18</text>
  </svg>
  <figcaption>横轴为磁道号，纵向为访问先后顺序，并非实际时间。</figcaption>
</figure>
</div>
  <div class="lesson-step" data-step><p><strong>CSCAN</strong>。只沿增加方向提供服务，返回低磁道时不处理请求。</p><p>磁道顺序：100 → 150 → 160 → 184 → 18 → 38 → 39 → 55 → 58 → 90</p><p>总移动 <strong>322</strong> 个磁道，平均 35.78 个。</p>
<figure class="lesson-visual">
  <svg viewBox="0 0 340 258" role="img" aria-label="C-SCAN · 循环扫描">
    <line x1="25" y1="24" x2="25" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="25" y="15" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <line x1="99" y1="24" x2="99" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="99" y="15" font-size="10" text-anchor="middle" fill="currentColor">50</text>
    <line x1="173" y1="24" x2="173" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="173" y="15" font-size="10" text-anchor="middle" fill="currentColor">100</text>
    <line x1="247" y1="24" x2="247" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="247" y="15" font-size="10" text-anchor="middle" fill="currentColor">150</text>
    <line x1="321" y1="24" x2="321" y2="242" stroke="#888888" stroke-opacity=".2" stroke-dasharray="3 3"/>
    <text x="321" y="15" font-size="10" text-anchor="middle" fill="currentColor">200</text>
    <line x1="173" y1="30" x2="247" y2="53" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="247" y1="53" x2="261.8" y2="76" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="261.8" y1="76" x2="297.32" y2="99" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="297.32" y1="99" x2="51.64" y2="122" stroke="#C18845" stroke-width="2" stroke-dasharray="5 4"/>
    <line x1="51.64" y1="122" x2="81.24000000000001" y2="145" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="81.24000000000001" y1="145" x2="82.72" y2="168" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="82.72" y1="168" x2="106.4" y2="191" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="106.4" y1="191" x2="110.84" y2="214" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <line x1="110.84" y1="214" x2="158.2" y2="237" stroke="#4D85D4" stroke-width="2" stroke-dasharray="none"/>
    <circle cx="173" cy="30" r="4.5" fill="#29966D"/>
    <text x="181" y="34" text-anchor="start" font-size="10" fill="currentColor">100</text>
    <circle cx="247" cy="53" r="4.5" fill="#4D85D4"/>
    <text x="255" y="57" text-anchor="start" font-size="10" fill="currentColor">150</text>
    <circle cx="261.8" cy="76" r="4.5" fill="#4D85D4"/>
    <text x="269.8" y="80" text-anchor="start" font-size="10" fill="currentColor">160</text>
    <circle cx="297.32" cy="99" r="4.5" fill="#4D85D4"/>
    <text x="289.32" y="103" text-anchor="end" font-size="10" fill="currentColor">184</text>
    <circle cx="51.64" cy="122" r="4.5" fill="#4D85D4"/>
    <text x="59.64" y="126" text-anchor="start" font-size="10" fill="currentColor">18</text>
    <circle cx="81.24000000000001" cy="145" r="4.5" fill="#4D85D4"/>
    <text x="89.24000000000001" y="149" text-anchor="start" font-size="10" fill="currentColor">38</text>
    <circle cx="82.72" cy="168" r="4.5" fill="#4D85D4"/>
    <text x="90.72" y="172" text-anchor="start" font-size="10" fill="currentColor">39</text>
    <circle cx="106.4" cy="191" r="4.5" fill="#4D85D4"/>
    <text x="114.4" y="195" text-anchor="start" font-size="10" fill="currentColor">55</text>
    <circle cx="110.84" cy="214" r="4.5" fill="#4D85D4"/>
    <text x="118.84" y="218" text-anchor="start" font-size="10" fill="currentColor">58</text>
    <circle cx="158.2" cy="237" r="4.5" fill="#4D85D4"/>
    <text x="166.2" y="241" text-anchor="start" font-size="10" fill="currentColor">90</text>
  </svg>
  <figcaption>横轴为磁道号，纵向为访问先后顺序，并非实际时间。</figcaption>
</figure>
</div>
</div>

计算公式非常简单：每次用目标磁道号减去当前磁道号，再取绝对值。

$$
D=\sum_{i=1}^{n}|x_i-x_{i-1}|
$$

平均移动距离就是总移动距离除以请求数量。本例有9个请求，初始位置100不算请求。

注意，本例SSTF的移动距离最短，但不代表它在任何情况下都最优，也不代表它最公平。

### SCAN考试中需要特别注意的问题

严格意义上的SCAN会移动到磁盘端点再反向，而LOOK算法在当前方向的最后一个请求处就反向。CSCAN与C-LOOK也存在类似区别。

但本校PPT第408～409页示意图和往年试卷采用的是访问到该方向最后一个请求后反向或回绕的口径，即实际上接近LOOK和C-LOOK。

所以考试时：

- 未给磁盘边界，按照本校课件和往年题的访问序列处理。
- 若明确给出磁盘范围，并要求移动到端点，则必须计入端点的移动距离。
- CSCAN返回低磁道时虽然不提供服务，但计算实际移动距离仍应计入这一段。

另外，PPT第405～409页的配图使用了与文字题目不同的磁道序列。上面的计算统一采用文字序列，并与第407页FCFS、SSTF原表核对。

## 磁盘高速缓存（P410）

前面四种算法都是通过调整磁盘访问顺序来降低寻道开销。

但还有一种更直接的办法：如果某个磁盘块已经被读取过，为什么不把它暂时保存在内存中，下次直接访问内存？

这就是磁盘高速缓存（Disk Cache）。

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
进程请求访问磁盘块
</div>
<div class="lesson-layout-row">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
</div>
<div class="lesson-flow-node">
检查主存中的磁盘高速缓存
</div>
<div class="lesson-layout-grid">
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<strong>命中</strong>
<div class="lesson-flow-node">
直接从内存读取
</div>
<small>
避免磁盘I/O
</small>
</div>
</div>
<div class="lesson-layout-grid-item">
<div class="lesson-flow-node">
<span class="lesson-layout-arrow" aria-hidden="true">↓</span>
<strong>未命中</strong>
<div class="lesson-flow-node">
读取磁盘并缓存
</div>
<small>
下次访问可直接命中
</small>
</div>
</div>
</div>
</figure>

这里同样利用了程序访问的局部性原理，与第四章请求分页的基本思想存在联系。

但是磁盘高速缓存的主要目的是减少磁盘I/O次数，而虚拟存储器的主要目的是从逻辑上扩充内存容量。

PPT第410页采用缓冲池组织磁盘缓存，包括空缓冲队列、输入队列和输出队列。

## 提高磁盘I/O速度的方法（P411）

### 磁盘高速缓存的实现技术

课件列出了三个方面。

**数据交付：** 当进程需要某个磁盘块时，可以将缓存中的数据复制给进程，或者通过适当的指针、映射等机制访问缓存数据，以减少复制开销。

**置换算法：** 内存中的磁盘缓存容量有限，当需要缓存新磁盘块却没有空闲缓存时，可以使用LRU算法淘汰最近最久未访问的磁盘块。

**周期性写回：** 如果修改后的磁盘数据长期只保存在内存中，系统突然掉电就可能造成数据丢失。因此系统可以定期将被修改的缓存数据写回磁盘。

### 其他提速方法

**提前读（Read-ahead）**

假设程序正在依次读取磁盘块1、2、3，那么系统可以在读取第3块时，提前将第4、5块也读入内存。

当程序真正需要第4块时，就不必再等待磁盘完成一次独立的读取操作。

其依据是空间局部性。

**延迟写（Delayed Write）**

程序修改数据后，系统先将修改结果保存在内存缓冲区中，不必每修改一次就立即写入磁盘。

例如同一个磁盘块连续被修改10次，如果每次都立即写盘，就会产生10次I/O操作。采用延迟写，可以将多次修改合并为一次实际写盘。

缺点是尚未写回的数据可能在系统故障时丢失。

**优化物理块分布**

将同一文件的数据块合理安排在磁盘上，可以减少跨磁道寻道次数，也可以通过合理安排同一磁道内的记录位置来减少旋转等待时间。

下面这道往年题就是专门考查物理块分布优化。

---

## 原作业及本校往年计算题

原作业第30题
**1. 磁盘访问时间由哪几部分组成？每部分时间应如何计算？**

??? note "展开讲解或参考解"

    磁盘访问时间由寻道时间、旋转延迟时间和传输时间组成。

    $$
    T=T_s+T_r+T_t
    $$

    寻道时间：磁头移动到目标磁道所需的时间。

    $$
    T_s=s+mn
    $$

    旋转延迟时间：等待目标扇区旋转到磁头下方所需的平均时间。

    $$
    T_r=\frac{1}{2r}
    $$

    传输时间：实际读写数据所需的时间。

    $$
    T_t=\frac{b}{rN}
    $$

    其中r为每秒转数，b为传输字节数，N为每条磁道的字节数。

2014—2015学年A卷 · 填空题5
**2. 磁盘调度计算**

磁头位于80号磁道，移动方向为磁道号增加，请求序列为：

`36、18、90、123、75、38、156、63`

求采用SCAN算法时的磁头移动序列。

??? note "展开讲解或参考解"

    先访问大于80的请求，按升序排列；再访问小于80的请求，按降序排列。

    **80 → 90 → 123 → 156 → 75 → 63 → 38 → 36 → 18**

    若进一步求总移动距离：

    $$
    (156-80)+(156-18)=214
    $$

    平均移动距离为214/8=26.75个磁道。

### 第3题：磁盘记录优化计算（重点真题）

2022年宣城校区A卷 · 综合题44

假设磁盘的每个磁道分为9个块，一个文件由A～I共9个记录组成，每个记录大小与磁盘块大小相等。

磁盘旋转一圈需要27ms，每读出一块数据后需要2ms的处理时间，忽略其他辅助时间。

（1）如果这些记录顺序存放于同一磁道，程序顺序读取且顺序处理记录，处理文件需要多长时间？

（2）如何安排记录的存放位置，使处理时间最短？

??? note "展开讲解或参考解"

    **第一步：计算读取每个记录的时间。**

    一圈有9个等大的记录，一圈需要27ms。

    $$
    T_t=\frac{27}{9}=3\text{ ms}
    $$

    **第二步：分析顺序存放的问题。**

    <figure class="lesson-visual">
      <strong>第二步：分析顺序存放的问题。</strong>
      <svg viewBox="0 0 340 164" role="img" aria-label="第二步：分析顺序存放的问题。">
        <rect x="8" y="26" width="35" height="35" fill="#4D85D4" fill-opacity="0.75" stroke="#888888" stroke-width=".5"/>
        <text x="25.5" y="48" font-size="12" text-anchor="middle" fill="white">A</text>
        <rect x="44" y="26" width="35" height="35" fill="#C18845" fill-opacity="0.75" stroke="#888888" stroke-width=".5"/>
        <text x="61.5" y="48" font-size="12" text-anchor="middle" fill="white">B</text>
        <rect x="80" y="26" width="35" height="35" fill="#888888" fill-opacity="0.12" stroke="#888888" stroke-width=".5"/>
        <text x="97.5" y="48" font-size="12" text-anchor="middle" fill="currentColor">C</text>
        <rect x="116" y="26" width="35" height="35" fill="#888888" fill-opacity="0.12" stroke="#888888" stroke-width=".5"/>
        <text x="133.5" y="48" font-size="12" text-anchor="middle" fill="currentColor">D</text>
        <rect x="152" y="26" width="35" height="35" fill="#888888" fill-opacity="0.12" stroke="#888888" stroke-width=".5"/>
        <text x="169.5" y="48" font-size="12" text-anchor="middle" fill="currentColor">E</text>
        <rect x="188" y="26" width="35" height="35" fill="#888888" fill-opacity="0.12" stroke="#888888" stroke-width=".5"/>
        <text x="205.5" y="48" font-size="12" text-anchor="middle" fill="currentColor">F</text>
        <rect x="224" y="26" width="35" height="35" fill="#888888" fill-opacity="0.12" stroke="#888888" stroke-width=".5"/>
        <text x="241.5" y="48" font-size="12" text-anchor="middle" fill="currentColor">G</text>
        <rect x="260" y="26" width="35" height="35" fill="#888888" fill-opacity="0.12" stroke="#888888" stroke-width=".5"/>
        <text x="277.5" y="48" font-size="12" text-anchor="middle" fill="currentColor">H</text>
        <rect x="296" y="26" width="35" height="35" fill="#888888" fill-opacity="0.12" stroke="#888888" stroke-width=".5"/>
        <text x="313.5" y="48" font-size="12" text-anchor="middle" fill="currentColor">I</text>
        <text x="8" y="18" font-size="9" text-anchor="middle" fill="currentColor">0</text>
        <text x="44" y="18" font-size="9" text-anchor="middle" fill="currentColor">3</text>
        <text x="80" y="18" font-size="9" text-anchor="middle" fill="currentColor">6</text>
        <text x="116" y="18" font-size="9" text-anchor="middle" fill="currentColor">9</text>
        <text x="152" y="18" font-size="9" text-anchor="middle" fill="currentColor">12</text>
        <text x="188" y="18" font-size="9" text-anchor="middle" fill="currentColor">15</text>
        <text x="224" y="18" font-size="9" text-anchor="middle" fill="currentColor">18</text>
        <text x="260" y="18" font-size="9" text-anchor="middle" fill="currentColor">21</text>
        <text x="296" y="18" font-size="9" text-anchor="middle" fill="currentColor">24</text>
        <text x="332" y="18" font-size="9" text-anchor="middle" fill="currentColor">27</text>
        <path d="M68 75 V61 m-5 6 l5 -6 l5 6" stroke="#C84646" stroke-width="2" fill="none"/>
        <text x="68" y="91" text-anchor="middle" font-size="10" fill="currentColor">5ms时刻</text>
        <rect x="8" y="105" width="36" height="21" rx="2" fill="#4D85D4"/>
        <rect x="44" y="105" width="24" height="21" rx="2" fill="#29966D"/>
        <text x="26" y="119" font-size="9" text-anchor="middle" fill="white">读A</text>
        <text x="56" y="119" font-size="9" text-anchor="middle" fill="white">处理</text>
        <text x="170" y="150" font-size="11" text-anchor="middle" fill="currentColor">CPU处理完成时，B的起始位置已经经过磁头</text>
      </svg>
      <figcaption>顺序存放时，A 处理完成的那一刻已经错过 B 的扇区起点。</figcaption>
    </figure>

    读取记录A需要3ms，处理A又需要2ms，共5ms。

    然而在处理A的2ms期间，磁盘并没有停止旋转。原本紧挨着A的记录B已经有一部分经过磁头。

    由于需要完整地从B的起始位置读取，只能等待磁盘再转接近一圈：

    $$
    等待时间=27-2=25\text{ ms}
    $$

    9个记录之间有8次这样的等待，最后一个记录处理完就结束，不需要再等待。

    $$
    T=9(3+2)+8\times25
    $$

    $$
    \boxed{T=245\text{ ms}}
    $$

    **第三步：优化记录存放位置。**

    读取并处理一个记录需要5ms，而每个盘块经过磁头需要3ms。

    因此应当每隔一个盘块存放下一条逻辑记录。这样下一记录的起始位置在6ms时到达磁头，只需要额外等待1ms。

    | 盘块号 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
    |---|---|---|---|---|---|---|---|---|---|
    | 记录 | A | F | B | G | C | H | D | I | E |

    <figure class="lesson-visual">
      <svg viewBox="0 0 340 274" role="img" aria-label="交叉存放可以让下一条记录的起始位置在 CPU 处理结束后不久到达。">
        <circle cx="170" cy="130" r="89" stroke="#8191A3" stroke-width="1.5" fill="#888888" fill-opacity=".04"/>
        <g transform="translate(170 41)">
          <circle r="23" fill="#6489B6" fill-opacity=".18" stroke="#6489B6"/>
          <text y="-3" font-size="14" text-anchor="middle" fill="currentColor" font-weight="bold">A</text>
          <text y="12" font-size="9" text-anchor="middle" fill="currentColor">块1</text>
        </g>
        <g transform="translate(227.208097262102 61.82204456241095)">
          <circle r="23" fill="#6489B6" fill-opacity=".18" stroke="#6489B6"/>
          <text y="-3" font-size="14" text-anchor="middle" fill="currentColor" font-weight="bold">F</text>
          <text y="12" font-size="9" text-anchor="middle" fill="currentColor">块2</text>
        </g>
        <g transform="translate(257.6478900180865 114.54531218764319)">
          <circle r="23" fill="#6489B6" fill-opacity=".18" stroke="#6489B6"/>
          <text y="-3" font-size="14" text-anchor="middle" fill="currentColor" font-weight="bold">B</text>
          <text y="12" font-size="9" text-anchor="middle" fill="currentColor">块3</text>
        </g>
        <g transform="translate(247.07626093681506 174.49999999999997)">
          <circle r="23" fill="#6489B6" fill-opacity=".18" stroke="#6489B6"/>
          <text y="-3" font-size="14" text-anchor="middle" fill="currentColor" font-weight="bold">G</text>
          <text y="12" font-size="9" text-anchor="middle" fill="currentColor">块4</text>
        </g>
        <g transform="translate(200.43979275598454 213.63264324994583)">
          <circle r="23" fill="#6489B6" fill-opacity=".18" stroke="#6489B6"/>
          <text y="-3" font-size="14" text-anchor="middle" fill="currentColor" font-weight="bold">C</text>
          <text y="12" font-size="9" text-anchor="middle" fill="currentColor">块5</text>
        </g>
        <g transform="translate(139.5602072440155 213.63264324994583)">
          <circle r="23" fill="#6489B6" fill-opacity=".18" stroke="#6489B6"/>
          <text y="-3" font-size="14" text-anchor="middle" fill="currentColor" font-weight="bold">H</text>
          <text y="12" font-size="9" text-anchor="middle" fill="currentColor">块6</text>
        </g>
        <g transform="translate(92.92373906318497 174.50000000000006)">
          <circle r="23" fill="#6489B6" fill-opacity=".18" stroke="#6489B6"/>
          <text y="-3" font-size="14" text-anchor="middle" fill="currentColor" font-weight="bold">D</text>
          <text y="12" font-size="9" text-anchor="middle" fill="currentColor">块7</text>
        </g>
        <g transform="translate(82.35210998191347 114.54531218764323)">
          <circle r="23" fill="#6489B6" fill-opacity=".18" stroke="#6489B6"/>
          <text y="-3" font-size="14" text-anchor="middle" fill="currentColor" font-weight="bold">I</text>
          <text y="12" font-size="9" text-anchor="middle" fill="currentColor">块8</text>
        </g>
        <g transform="translate(112.79190273789797 61.82204456241098)">
          <circle r="23" fill="#6489B6" fill-opacity=".18" stroke="#6489B6"/>
          <text y="-3" font-size="14" text-anchor="middle" fill="currentColor" font-weight="bold">E</text>
          <text y="12" font-size="9" text-anchor="middle" fill="currentColor">块9</text>
        </g>
        <path d="M170 71 A59 59 0 0 1 228.10365742772026 119.7547575176511" stroke="#C18845" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>
        <path d="M228.10365742772026 119.7547575176511 A59 59 0 0 1 190.17918845621446 185.44186462636858" stroke="#C18845" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>
        <path d="M190.17918845621446 185.44186462636858 A59 59 0 0 1 118.90450117671813 159.50000000000003" stroke="#C18845" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>
        <path d="M118.90450117671813 159.50000000000003 A59 59 0 0 1 132.07553102849417 84.8033778559803" stroke="#C18845" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>
        <path d="M132.07553102849417 84.8033778559803 A59 59 0 0 1 207.9244689715058 84.8033778559803" stroke="#C18845" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>
        <path d="M207.9244689715058 84.8033778559803 A59 59 0 0 1 221.0954988232819 159.5" stroke="#C18845" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>
        <path d="M221.0954988232819 159.5 A59 59 0 0 1 149.82081154378554 185.4418646263686" stroke="#C18845" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>
        <path d="M149.82081154378554 185.4418646263686 A59 59 0 0 1 111.89634257227972 119.75475751765113" stroke="#C18845" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>
        <text x="170" y="125" font-size="12" text-anchor="middle" fill="currentColor">间隔存放</text>
        <text x="170" y="143" font-size="11" text-anchor="middle" fill="currentColor">每次前进2块</text>
      </svg>
      <figcaption>交叉存放可以让下一条记录的起始位置在 CPU 处理结束后不久到达。</figcaption>
    </figure>

    每两个相邻逻辑记录的开始读取时刻相隔6ms，最后一块只需要读取和处理的5ms。

    $$
    T=8\times6+5
    $$

    $$
    \boxed{T=53\text{ ms}}
    $$

    顺序存放
    245ms

    优化存放
    53ms

    这种方法称为交叉存放（Interleaving），本质是让数据在CPU准备好读取它的时候恰好旋转到磁头附近。

    两问均假设初始时磁头已经对准记录A的起始位置，与原卷参考答案一致。

这道题建议理解之后自己重新推导一次，容易失分的地方是认为顺序存放一定最快，忽略CPU处理期间盘片仍然在旋转。

---

### 盘块起始位置与最短读取间隔

盘片转一圈用 20 ms，每圈 10 个盘块，处理一条记录用 1 ms。读取记录用 2 ms，处理完还要等盘块起始位置对准磁头。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 145" role="img" aria-label="盘块通过磁头需要 2 ms，CPU 处理 1 ms，最早从第 4 ms 开始读取下一块。">
    <text x="20" y="15" font-size="11" text-anchor="middle" fill="currentColor">0ms</text>
    <line x1="20" y1="22" x2="20" y2="108" stroke="#888888" stroke-opacity=".35" stroke-dasharray="3 3"/>
    <text x="70" y="15" font-size="11" text-anchor="middle" fill="currentColor">1ms</text>
    <line x1="70" y1="22" x2="70" y2="108" stroke="#888888" stroke-opacity=".35" stroke-dasharray="3 3"/>
    <text x="120" y="15" font-size="11" text-anchor="middle" fill="currentColor">2ms</text>
    <line x1="120" y1="22" x2="120" y2="108" stroke="#888888" stroke-opacity=".35" stroke-dasharray="3 3"/>
    <text x="170" y="15" font-size="11" text-anchor="middle" fill="currentColor">3ms</text>
    <line x1="170" y1="22" x2="170" y2="108" stroke="#888888" stroke-opacity=".35" stroke-dasharray="3 3"/>
    <text x="220" y="15" font-size="11" text-anchor="middle" fill="currentColor">4ms</text>
    <line x1="220" y1="22" x2="220" y2="108" stroke="#888888" stroke-opacity=".35" stroke-dasharray="3 3"/>
    <text x="270" y="15" font-size="11" text-anchor="middle" fill="currentColor">5ms</text>
    <line x1="270" y1="22" x2="270" y2="108" stroke="#888888" stroke-opacity=".35" stroke-dasharray="3 3"/>
    <text x="320" y="15" font-size="11" text-anchor="middle" fill="currentColor">6ms</text>
    <line x1="320" y1="22" x2="320" y2="108" stroke="#888888" stroke-opacity=".35" stroke-dasharray="3 3"/>
    <rect x="20" y="28" width="100" height="32" fill="#6489B6" fill-opacity=".2" stroke="#888888"/>
    <text x="70" y="48" text-anchor="middle" font-size="12" fill="currentColor">盘块1</text>
    <rect x="120" y="28" width="100" height="32" fill="#888888" fill-opacity=".2" stroke="#888888"/>
    <text x="170" y="48" text-anchor="middle" font-size="12" fill="currentColor">盘块2</text>
    <rect x="220" y="28" width="100" height="32" fill="#6489B6" fill-opacity=".2" stroke="#888888"/>
    <text x="270" y="48" text-anchor="middle" font-size="12" fill="currentColor">盘块3</text>
    <rect x="20" y="75" width="100" height="30" rx="2" fill="#4D85D4"/>
    <text x="70" y="94" font-size="10" text-anchor="middle" fill="white">读取</text>
    <rect x="120" y="75" width="50" height="30" rx="2" fill="#29966D"/>
    <text x="145" y="94" font-size="10" text-anchor="middle" fill="white">处理</text>
    <rect x="170" y="75" width="50" height="30" rx="2" fill="#C18845"/>
    <text x="195" y="94" font-size="10" text-anchor="middle" fill="white">等待</text>
    <rect x="220" y="75" width="100" height="30" rx="2" fill="#4D85D4"/>
    <text x="270" y="94" font-size="10" text-anchor="middle" fill="white">下次读取</text>
    <path d="M20 115 V121 H220 V115" stroke="currentColor" fill="none"/>
    <text x="120" y="137" font-size="11" text-anchor="middle" fill="currentColor">最短读取间隔：4ms</text>
  </svg>
  <figcaption>盘块通过磁头需要 2 ms，CPU 处理 1 ms，最早从第 4 ms 开始读取下一块。</figcaption>
</figure>

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

在传统机械磁盘中，磁头已经到达目标磁道，但目标扇区尚未到达磁头下方，这段等待时间属于（ ）。

*来源：P403*

- A. 寻道时间
- B. 传输时间
- C. 旋转延迟时间
- D. 进程周转时间

??? note "展开答案"

    **参考答案：** C · 旋转延迟时间

    寻道已经完成，接下来等待盘片旋转。

### 自测 2 { #self-2 }

磁盘转速为6000RPM，其平均旋转延迟时间为（ ）。

*来源：原作业第30题变式*

- A. 5ms
- B. 10ms
- C. 0.5ms
- D. 1ms

??? note "展开答案"

    **参考答案：** A · 5ms

    6000RPM=100转/秒，一圈10ms，平均等待半圈，即5ms。

### 自测 3 { #self-3 }

某磁盘转速为7200RPM，读取的数据量为一条磁道容量的1/4，则传输时间约为（ ）。

*来源：P403公式计算*

- A. 8.33ms
- B. 4.17ms
- C. 0.25ms
- D. 2.08ms

??? note "展开答案"

    **参考答案：** D · 2.08ms

    7200RPM=120转/秒，一圈8.33ms，读取四分之一圈需要2.08ms。

### 自测 4 { #self-4 }

磁盘调度算法的主要目标是（ ）。

*来源：P404*

- A. 提高磁盘转速
- B. 减少平均寻道时间
- C. 增大磁盘容量
- D. 减少每条磁道的扇区数

??? note "展开答案"

    **参考答案：** B · 减少平均寻道时间

    调度通过优化访问顺序减少磁头移动距离，不能改变硬件转速。

### 自测 5 { #self-5 }

磁头当前位于50号磁道，请求序列为80、20、60、90。采用FCFS算法，总移动距离为（ ）。

*来源：FCFS计算*

- A. 100
- B. 90
- C. 160
- D. 70

??? note "展开答案"

    **参考答案：** C · 160

    50→80→20→60→90，总距离30+60+40+30=160。

### 自测 6 { #self-6 }

磁头当前位于50号磁道，请求序列为80、20、60、90。采用SSTF算法，访问顺序为（ ）。

*来源：SSTF计算*

- A. 50→60→80→90→20
- B. 50→20→60→80→90
- C. 50→80→20→60→90
- D. 50→60→20→80→90

??? note "展开答案"

    **参考答案：** A · 50→60→80→90→20

    每次根据当前位置选择最近的请求，依次为60、80、90、20。

### 自测 7 { #self-7 }

下列哪种磁盘调度算法可能因为附近不断产生新请求，而出现磁臂粘着现象？

*来源：P406*

- A. FCFS
- B. SCAN
- C. CSCAN
- D. SSTF

??? note "展开答案"

    **参考答案：** D · SSTF

    SSTF不断优先服务最近的请求，可能使远处请求长期等待。

### 自测 8 { #self-8 }

磁头位于80号磁道，方向为磁道号增加，请求为15、90、131、38、164、56、102、74、155。按本校SCAN口径，访问序列为（ ）。

*来源：2022—2023学年A卷选择题12*

- A. 80→90→102→131→155→164→15→38→56→74
- B. 80→74→56→38→15→90→102→131→155→164
- C. 80→74→90→102→131→155→164→56→38→15
- D. 80→90→102→131→155→164→74→56→38→15

??? note "展开答案"

    **参考答案：** D · 80→90→102→131→155→164→74→56→38→15

    先沿增加方向处理，再反向按递减顺序处理。

### 自测 9 { #self-9 }

CSCAN与SCAN最主要的区别是（ ）。

*来源：P409*

- A. CSCAN不需要移动磁头
- B. CSCAN只在规定的一个移动方向上处理请求
- C. CSCAN完全按照请求到达顺序处理
- D. CSCAN每次选择全局最近的请求

??? note "展开答案"

    **参考答案：** B · CSCAN只在规定的一个移动方向上处理请求

    CSCAN返回时不提供服务，下一轮仍按原方向扫描。

### 自测 10 { #self-10 }

磁盘高速缓存采用延迟写技术，主要优点是（ ）。

*来源：P411*

- A. 合并多次写入，减少实际磁盘I/O次数
- B. 彻底消除掉电造成的数据丢失
- C. 增加磁盘物理容量
- D. 提高盘片转速

??? note "展开答案"

    **参考答案：** A · 合并多次写入，减少实际磁盘I/O次数

    延迟写可以合并多次修改，但存在未写回数据丢失的风险。

### 自测 11 { #self-11 }

一磁道分为10个等大盘块，旋转一圈20ms，每读取一块后需要1ms处理时间，读取和处理不能重叠。采用最合适的交叉存放方式时，相邻逻辑记录的开始读取时刻至少间隔（ ）。

*来源：2022年宣城A卷综合题44变式*

- A. 2ms
- B. 3ms
- C. 4ms
- D. 20ms

??? note "展开答案"

    **参考答案：** C · 4ms

    读取2ms加处理1ms需要3ms，但盘块边界每2ms出现一次，所以最近的可用起始时刻是4ms。

### 自测 12 { #self-12 }

【错题复测】Linux命令 ls > result.txt 将原本显示在终端的内容写入文件，体现了（ ）。

*来源：上一节第6题*

- A. 缓冲对换
- B. 动态重定位
- C. 磁盘寻道
- D. I/O重定向

??? note "展开答案"

    **参考答案：** D · I/O重定向

    应用程序的输出对象发生改变，而程序本身无须修改。


*讲解整理自《开始操作系统复习》“第五章第三节：磁盘存储管理与磁盘调度算法”。课件页码沿用阅读版合订本。*
