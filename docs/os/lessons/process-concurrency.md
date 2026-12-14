---
title: 前趋图、顺序执行与并发
course: 操作系统
kind: knowledge
---

# 前趋图、顺序执行与并发

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 操作系统如何组织程序运行？

对应课件第 60 页。

一个程序从编写到运行，大致经历以下过程。

<figure class="lesson-visual lesson-flow">
<div class="lesson-flow-node"><strong>源程序 A.c</strong></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>编译、链接</div>
<div class="lesson-flow-node"><strong>可执行文件 A.exe</strong><small>保存于磁盘</small></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>操作系统装入内存、建立运行环境</div>
<div class="lesson-flow-node lesson-flow-focus"><strong>进程</strong><small>程序的一次执行活动</small></div>
<figcaption>从程序文件到进程。</figcaption>
</figure>

程序是静态的指令和数据，而进程是程序的动态执行活动。

操作系统需要解决的问题是：当多个程序被装入内存时，应当如何组织它们的执行？

有两种基本方式：顺序执行和并发执行。在研究它们之前，先引入描述程序执行次序的工具——前趋图。

## 前趋图（Precedence Graph）

对应课件第 61 页。

前趋图是一种有向无环图（Directed Acyclic Graph，DAG），用于描述语句、程序段或进程之间的执行先后关系。

- 结点：表示一条语句、一个程序段或一个进程。
- 有向边：表示两个执行实体之间的先后约束。
- 初始结点：没有前趋结点的结点。
- 终止结点：没有后继结点的结点。

如果存在一条有向边：

$$
P_i\rightarrow P_j
$$

意味着 $P_i$ 必须执行完成，$P_j$ 才能开始执行。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 142" role="img" aria-label="前趋边 Pi → Pj 要求 Pi 完成之后，Pj 才能开始。">
    <text x="7" y="16" font-size="11" fill="#29966D" font-weight="bold">正确：满足前趋约束</text>
    <rect x="35" y="26" width="110" height="24" rx="3" fill="#4D85D4"/>
    <text x="90" y="42" font-size="11" text-anchor="middle" fill="white">Pi</text>
    <rect x="145" y="26" width="110" height="24" rx="3" fill="#29966D"/>
    <text x="200" y="42" font-size="11" text-anchor="middle" fill="white">Pj</text>
    <line x1="145" y1="21" x2="145" y2="65" stroke="currentColor" stroke-dasharray="3 3" opacity=".5"/>
    <text x="145" y="77" font-size="10" text-anchor="middle" fill="currentColor">Pi 完成</text>
    <text x="7" y="96" font-size="11" fill="#C84646" font-weight="bold">错误：Pi 尚未完成，Pj 已经开始</text>
    <rect x="35" y="105" width="110" height="15" rx="2" fill="#4D85D4"/>
    <text x="90" y="116" font-size="10" text-anchor="middle" fill="white">Pi</text>
    <rect x="90" y="124" width="110" height="15" rx="2" fill="#C84646"/>
    <text x="145" y="135" font-size="10" text-anchor="middle" fill="white">Pj</text>
  </svg>
  <figcaption>前趋边 Pi → Pj 要求 Pi 完成之后，Pj 才能开始。</figcaption>
</figure>

### 课件原图分析

<figure class="lesson-visual">
  <svg viewBox="0 0 340 205" role="img" aria-label="依据合订本第61页的前趋图重绘。">
    <defs>
      <marker id="process-concurrency-82-0-dagarr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#7790AC"/>
      </marker>
    </defs>
    <line x1="49.64720248172123" y1="77.53771251305626" x2="102.7253305758653" y2="39.62476387438193" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-82-0-dagarr)"/>
    <line x1="53" y1="88" x2="99" y2="88" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-82-0-dagarr)"/>
    <line x1="48.82798303275276" y1="99.52331919396063" x2="103.63557440805249" y2="145.1963120067104" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-82-0-dagarr)"/>
    <line x1="136.21159919913376" y1="33.26885689769401" x2="197.87600088985135" y2="52.14571455811777" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-82-0-dagarr)"/>
    <line x1="136.21159919913376" y1="82.73114310230599" x2="197.87600088985135" y2="63.85428544188223" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-82-0-dagarr)"/>
    <line x1="137" y1="158" x2="197" y2="158" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-82-0-dagarr)"/>
    <line x1="232.65021803306982" y1="66.89216933697149" x2="287.6108688521446" y2="98.11981184780946" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-82-0-dagarr)"/>
    <line x1="232.65021803306982" y1="149.1078306630285" x2="287.6108688521446" y2="117.88018815219054" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-82-0-dagarr)"/>
    <circle cx="35" cy="88" r="17" fill="#4D85D4" stroke="#6384B0"/>
    <text x="35" y="92" text-anchor="middle" font-size="12" fill="white">P1</text>
    <circle cx="119" cy="28" r="17" fill="#7798BF" stroke="#6384B0"/>
    <text x="119" y="32" text-anchor="middle" font-size="12" fill="white">P2</text>
    <circle cx="119" cy="88" r="17" fill="#7798BF" stroke="#6384B0"/>
    <text x="119" y="92" text-anchor="middle" font-size="12" fill="white">P3</text>
    <circle cx="119" cy="158" r="17" fill="#7798BF" stroke="#6384B0"/>
    <text x="119" y="162" text-anchor="middle" font-size="12" fill="white">P4</text>
    <circle cx="217" cy="58" r="17" fill="#7798BF" stroke="#6384B0"/>
    <text x="217" y="62" text-anchor="middle" font-size="12" fill="white">P5</text>
    <circle cx="217" cy="158" r="17" fill="#7798BF" stroke="#6384B0"/>
    <text x="217" y="162" text-anchor="middle" font-size="12" fill="white">P6</text>
    <circle cx="305" cy="108" r="17" fill="#4D85D4" stroke="#6384B0"/>
    <text x="305" y="112" text-anchor="middle" font-size="12" fill="white">P7</text>
    <text x="35" y="120" font-size="10" text-anchor="middle" fill="currentColor">初始结点</text>
    <text x="305" y="140" font-size="10" text-anchor="middle" fill="currentColor">终止结点</text>
  </svg>
  <figcaption>依据合订本第61页的前趋图重绘。</figcaption>
</figure>

从图中可以得到：

| 结点 | 直接前趋结点 | 直接后继结点 |
|---|---|---|
| P1 | 无 | P2、P3、P4 |
| P2 | P1 | P5 |
| P3 | P1 | P5 |
| P4 | P1 | P6 |
| P5 | P2、P3 | P7 |
| P6 | P4 | P7 |
| P7 | P5、P6 | 无 |

重点理解以下三个关系：

- P1 执行完成后，P2、P3、P4 才具备执行条件。
- P5 必须等 P2 和 P3 **全部完成**后才能开始。
- P7 必须等 P5 和 P6 全部完成后才能开始。

P2、P3、P4 之间没有前趋约束，因此可以并发执行。

### 用拓扑顺序走一遍

起点是 P1。完成后，P2、P3 和 P4 都可开始。如果先完成 P2、P3，P5 就绪，即使 P4 还没结束也能开始 P5。P4 完成后 P6 就绪。P5 和 P6 都已完成时，才轮到 P7。

用这种方法逐步列「依赖已经全部完成」的节点，可以得到多个合法顺序。例如 P1、P2、P3、P5、P4、P6、P7。出现有向环时，环内互相等待，无法排出合法前趋顺序。

<div class="lesson-lab" data-precedence>
  <div class="lesson-controls" hidden>
    <button type="button" data-node="P1" data-needs="">P1</button>
    <button type="button" data-node="P2" data-needs="P1">P2</button>
    <button type="button" data-node="P3" data-needs="P1">P3</button>
    <button type="button" data-node="P4" data-needs="P1">P4</button>
    <button type="button" data-node="P5" data-needs="P2 P3">P5</button>
    <button type="button" data-node="P6" data-needs="P4">P6</button>
    <button type="button" data-node="P7" data-needs="P5 P6">P7</button>
    <button type="button" data-reset>重置</button>
  </div>
  <p data-message role="status"></p>
</div>

## 程序的顺序执行

对应课件第 62～64 页。

### 顺序执行的三个层级

老师课件按照执行对象划分为三个层级。

| 层级 | 示例 |
|---|---|
| 程序级 | 程序 A 完成后执行程序 B |
| 程序段级 | 输入 I → 计算 C → 打印 P |
| 语句级 | S1 → S2 → S3 |

例如语句级顺序执行：

```c
a = x + y;    // S1
b = a - 5;    // S2
c = b + 1;    // S3
```

S2 需要 S1 计算出的 a，S3 又需要 S2 计算出的 b，因此存在：

$$
S_1\rightarrow S_2\rightarrow S_3
$$

这里不能任意改变执行顺序。

### 顺序执行的三个特征

| 特征 | 含义 |
|---|---|
| 顺序性 | 处理机严格按照规定的次序执行程序 |
| 封闭性 | 在课件的顺序执行模型中，程序独占系统资源，不受其他程序影响 |
| 可再现性 | 相同初始条件和执行环境下，程序能够得到相同结果 |

封闭性是理解可再现性的重要条件。因为没有其他程序改变共享资源，所以在相同条件下，程序的运行结果能够复现。

### 顺序执行存在的问题

顺序执行的主要缺陷是：

- 整体资源利用率低。
- 单位时间内完成的作业数量少。

这就是第一章学习过的资源窝工问题。

## 程序的并发执行

对应课件第 65 页。

对于一个程序，输入、计算、打印三个程序段可能具有先后约束；但是不同程序之间的输入、计算和打印操作不一定存在依赖关系。

因此，可以通过多道程序设计技术，让多个程序交错执行。

### 顺序执行与并发执行的效率比较

假设有四道程序，每道程序均包括三个阶段：

- I：输入数据。
- C：CPU 计算。
- P：打印结果。

每个阶段均耗费一个时间单位，且分别使用不同的硬件资源。

顺序执行共需 12 个时间单位。采用流水线时，程序 1 输入之后，下一时段可同时启动程序 2 的输入和程序 1 的计算。

| 时间段 | 输入 I | 计算 C | 打印 P |
| --- | --- | --- | --- |
| 0–1 | 程序 1 | 空闲 | 空闲 |
| 1–2 | 程序 2 | 程序 1 | 空闲 |
| 2–3 | 程序 3 | 程序 2 | 程序 1 |
| 3–4 | 程序 4 | 程序 3 | 程序 2 |
| 4–5 | 空闲 | 程序 4 | 程序 3 |
| 5–6 | 空闲 | 空闲 | 程序 4 |

忽略调度开销，流水线共需 6 个时间单位，CPU 利用率从 4/12 提高到 4/6，整体吞吐量从 4/12 提高到 4/6 道程序每单位时间。

<figure class="lesson-visual">
  <svg viewBox="0 0 350 158" role="img" aria-label="四道程序的输入、计算和打印阶段。流水执行时，不同程序可同时使用不同设备。">
    <text x="58" y="31" text-anchor="end" font-size="10" fill="currentColor">输入设备</text>
    <rect x="65" y="15" width="276" height="27" rx="3" fill="#888888" fill-opacity=".09"/>
    <rect x="65" y="15" width="22" height="27" rx="2" fill="#4D85D4"/>
    <text x="76" y="32" font-size="10" text-anchor="middle" fill="white">I1</text>
    <rect x="88" y="15" width="22" height="27" rx="2" fill="#29966D"/>
    <text x="99" y="32" font-size="10" text-anchor="middle" fill="white">I2</text>
    <rect x="111" y="15" width="22" height="27" rx="2" fill="#9270C2"/>
    <text x="122" y="32" font-size="10" text-anchor="middle" fill="white">I3</text>
    <rect x="134" y="15" width="22" height="27" rx="2" fill="#C18845"/>
    <text x="145" y="32" font-size="10" text-anchor="middle" fill="white">I4</text>
    <text x="58" y="65" text-anchor="end" font-size="10" fill="currentColor">CPU</text>
    <rect x="65" y="49" width="276" height="27" rx="3" fill="#888888" fill-opacity=".09"/>
    <rect x="88" y="49" width="22" height="27" rx="2" fill="#4D85D4"/>
    <text x="99" y="66" font-size="10" text-anchor="middle" fill="white">C1</text>
    <rect x="111" y="49" width="22" height="27" rx="2" fill="#29966D"/>
    <text x="122" y="66" font-size="10" text-anchor="middle" fill="white">C2</text>
    <rect x="134" y="49" width="22" height="27" rx="2" fill="#9270C2"/>
    <text x="145" y="66" font-size="10" text-anchor="middle" fill="white">C3</text>
    <rect x="157" y="49" width="22" height="27" rx="2" fill="#C18845"/>
    <text x="168" y="66" font-size="10" text-anchor="middle" fill="white">C4</text>
    <text x="58" y="99" text-anchor="end" font-size="10" fill="currentColor">打印机</text>
    <rect x="65" y="83" width="276" height="27" rx="3" fill="#888888" fill-opacity=".09"/>
    <rect x="111" y="83" width="22" height="27" rx="2" fill="#4D85D4"/>
    <text x="122" y="100" font-size="10" text-anchor="middle" fill="white">P1</text>
    <rect x="134" y="83" width="22" height="27" rx="2" fill="#29966D"/>
    <text x="145" y="100" font-size="10" text-anchor="middle" fill="white">P2</text>
    <rect x="157" y="83" width="22" height="27" rx="2" fill="#9270C2"/>
    <text x="168" y="100" font-size="10" text-anchor="middle" fill="white">P3</text>
    <rect x="180" y="83" width="22" height="27" rx="2" fill="#C18845"/>
    <text x="191" y="100" font-size="10" text-anchor="middle" fill="white">P4</text>
    <line x1="65" y1="124" x2="341" y2="124" stroke="currentColor" opacity=".4"/>
    <text x="65" y="138" text-anchor="middle" font-size="9" fill="currentColor">0</text>
    <text x="88" y="138" text-anchor="middle" font-size="9" fill="currentColor">1</text>
    <text x="111" y="138" text-anchor="middle" font-size="9" fill="currentColor">2</text>
    <text x="134" y="138" text-anchor="middle" font-size="9" fill="currentColor">3</text>
    <text x="157" y="138" text-anchor="middle" font-size="9" fill="currentColor">4</text>
    <text x="180" y="138" text-anchor="middle" font-size="9" fill="currentColor">5</text>
    <text x="203" y="138" text-anchor="middle" font-size="9" fill="currentColor">6</text>
    <text x="226" y="138" text-anchor="middle" font-size="9" fill="currentColor">7</text>
    <text x="249" y="138" text-anchor="middle" font-size="9" fill="currentColor">8</text>
    <text x="272" y="138" text-anchor="middle" font-size="9" fill="currentColor">9</text>
    <text x="295" y="138" text-anchor="middle" font-size="9" fill="currentColor">10</text>
    <text x="318" y="138" text-anchor="middle" font-size="9" fill="currentColor">11</text>
    <text x="341" y="138" text-anchor="middle" font-size="9" fill="currentColor">12</text>
    <line x1="203" y1="7" x2="203" y2="124" stroke="#29966D" stroke-dasharray="4 3"/>
    <text x="341" y="153" text-anchor="end" font-size="10" fill="currentColor">时间 t</text>
  </svg>
  <figcaption>四道程序的输入、计算和打印阶段。流水执行时，不同程序可同时使用不同设备。</figcaption>
</figure>

并发执行并没有减少每个程序所需要的实际计算量，而是通过不同资源之间的重叠工作，减少系统的空闲时间。

这与流水线 CPU 提高指令吞吐量的设计思想相似：都是通过重叠执行提高资源利用率，但两者的执行对象和实现机制不同。

## 并发执行带来的问题

对应课件第 66 页，也是后面学习进程同步的基础。

老师给出了两个共享变量 N 的并发程序。

初始条件：

```pascal
VAR N : integer := 3;
```

**程序 A**
```pascal
while TRUE do
    N := N + 1;
```

**程序 B**
```pascal
while TRUE do
begin
    print(N);
    N := 0;
end;
```

程序 A 不断将 N 加 1，程序 B 不断打印 N 并将其清零。

由于两个程序并发执行，CPU 何时执行 A、何时执行 B 并不确定，所以即使 N 的初始值相同，程序 B 也可能得到不同的打印结果。

### 课件中的四种执行情况

| 执行顺序 | 打印结果 |
|---|---|
| A 加1 → B 打印 → B 清零 | 4 |
| B 打印 → B 清零 → A 加1 | 3 |
| B 打印 → B 清零 → B 再次打印 | 3、0 |
| A 连续执行若干次 → B 打印 | 取决于 A 的执行次数 |

### 手工追踪共享变量

跟踪并发代码时，把读取、计算、写回拆开记录。两方都在写回之前读到同一个旧值时，后写入的一方会覆盖先写入的结果。判断是否可再现，要看所有允许的交错，而不是只演算一种顺序。

## 什么条件下允许程序并发执行？

对应课件第 67 页。

并不是所有语句都能够任意交换执行顺序。

### 课件原例题

```c
S1: a = x + 2;
S2: b = y + 1;
S3: c = a + b;
S4: d = c + 6;
```

分析每条语句之间的依赖关系：

| 语句 | 读取变量 | 写入变量 |
|---|---|---|
| S1 | x | a |
| S2 | y | b |
| S3 | a、b | c |
| S4 | c | d |

S1 和 S2 相互独立，可以并发执行；S3 必须等待 S1、S2 完成；S4 必须等待 S3 完成。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 140" role="img" aria-label="课件第67页前趋图。箭头旁的变量表示产生依赖关系的数据。">
    <defs>
      <marker id="process-concurrency-0-arrDep" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#7790AC"/>
      </marker>
    </defs>
    <line x1="75" y1="32" x2="138" y2="64" stroke="#7790AC" stroke-width="1.8" marker-end="url(#process-concurrency-0-arrDep)"/>
    <line x1="75" y1="108" x2="138" y2="76" stroke="#7790AC" stroke-width="1.8" marker-end="url(#process-concurrency-0-arrDep)"/>
    <line x1="182" y1="70" x2="263" y2="70" stroke="#7790AC" stroke-width="1.8" marker-end="url(#process-concurrency-0-arrDep)"/>
    <circle cx="55" cy="25" r="20" fill="#4D85D4"/>
    <text x="55" y="29" font-size="12" text-anchor="middle" fill="white">S1</text>
    <circle cx="55" cy="115" r="20" fill="#4D85D4"/>
    <text x="55" y="119" font-size="12" text-anchor="middle" fill="white">S2</text>
    <circle cx="160" cy="70" r="20" fill="#4D85D4"/>
    <text x="160" y="74" font-size="12" text-anchor="middle" fill="white">S3</text>
    <circle cx="285" cy="70" r="20" fill="#4D85D4"/>
    <text x="285" y="74" font-size="12" text-anchor="middle" fill="white">S4</text>
    <text x="103" y="40" font-size="11" fill="currentColor">a</text>
    <text x="103" y="106" font-size="11" fill="currentColor">b</text>
    <text x="222" y="60" font-size="11" fill="currentColor">c</text>
  </svg>
  <figcaption>课件第67页前趋图。箭头旁的变量表示产生依赖关系的数据。</figcaption>
</figure>

如果每条语句执行时间均为一个时间单位：

- 全部顺序执行需要 4 个时间单位。
- S1、S2 在两个处理单元上同时执行时，最短需要 3 个时间单位。

前趋图描述的是执行约束，而不是具体的处理机调度方案。存在多个可执行结点，不意味着它们一定会在同一时刻执行。

### 老师原作业第2题

教材第84页 · 第二章第2题
**试画出下面四条语句的前趋图：**
```c
S1: a = x + y;
S2: b = z + 1;
S3: c = a - b;
S4: w = c + 1;
```

??? note "展开讲解或参考解"

    前趋关系集合为：
    $$
    \{(S_1,S_3),(S_2,S_3),(S_3,S_4)\}
    $$

    <figure class="lesson-visual">
      <svg viewBox="0 0 330 125" role="img" aria-label="S1 与 S2 都完成后才能执行 S3，S3 先于 S4。">
        <defs>
          <marker id="process-concurrency-445-0-arrHw" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6 Z" fill="#7790AC"/>
          </marker>
        </defs>
        <line x1="75" y1="28" x2="138" y2="57" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-445-0-arrHw)"/>
        <line x1="75" y1="98" x2="138" y2="68" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-445-0-arrHw)"/>
        <line x1="182" y1="62" x2="263" y2="62" stroke="#7790AC" stroke-width="1.7" marker-end="url(#process-concurrency-445-0-arrHw)"/>
        <circle cx="55" cy="22" r="20" fill="#4D85D4"/>
        <text x="55" y="26" text-anchor="middle" font-size="12" fill="white">S1</text>
        <circle cx="55" cy="103" r="20" fill="#4D85D4"/>
        <text x="55" y="107" text-anchor="middle" font-size="12" fill="white">S2</text>
        <circle cx="160" cy="62" r="20" fill="#4D85D4"/>
        <text x="160" y="66" text-anchor="middle" font-size="12" fill="white">S3</text>
        <circle cx="285" cy="62" r="20" fill="#4D85D4"/>
        <text x="285" y="66" text-anchor="middle" font-size="12" fill="white">S4</text>
      </svg>
      <figcaption>S1 与 S2 都完成后才能执行 S3，S3 先于 S4。</figcaption>
    </figure>

    S1、S2 可以并发执行，S3 必须等两者完成后才能执行，S4 必须在 S3 完成后执行。
    考试中如果只要求画出前趋图，正确画出结点及有向边即可。

这道作业与课件第 67 页例题的依赖结构完全一致，只是具体表达式有所不同。

## Bernstein 并发判定条件

对应老师 9 月 14 日布置的拓展作业第 2 题。

前面的例子可以通过人工分析变量依赖关系绘制前趋图。那么，能否设计一个通用算法，自动判定两段程序能否并发执行？

### 读集合与写集合

对于程序段 A，定义：

$$
R(A)=\{\text{A读取的变量或存储位置}\}
$$

$$
W(A)=\{\text{A写入的变量或存储位置}\}
$$

例如：

```c
a = x + y;
```

读集合与写集合分别为：

$$
R(A)=\{x,y\},\quad W(A)=\{a\}
$$

注意，下面这条语句既读取 N，又写入 N。

```c
N = N + 1;
```

$$
R(A)=\{N\},\quad W(A)=\{N\}
$$

### Bernstein 条件（重点）

如果两段程序 A、B 满足以下三个条件：

$$
\boxed{
\begin{aligned}
W(A)\cap R(B)&=\varnothing\\
R(A)\cap W(B)&=\varnothing\\
W(A)\cap W(B)&=\varnothing
\end{aligned}
}
$$

在读写集合完整描述相关共享访问的前提下，两段程序就满足无需额外同步的独立并发条件。

| 交集 | 冲突类型 | 含义 |
|---|---|---|
| $W(A)\cap R(B)$ | RAW，写后读 | A 写入的数据可能被 B 读取 |
| $R(A)\cap W(B)$ | WAR，读后写 | A 读取的数据可能被 B 修改 |
| $W(A)\cap W(B)$ | WAW，写后写 | A、B 可能修改同一位置 |
| $R(A)\cap R(B)$ | RAR，读后读 | 双方仅读取同一数据，不构成上述冲突 |

其中，RAW、WAR、WAW 是按照 A 在 B 之前的顺序描述的数据依赖类型，与计算机组成原理中学习的流水线数据相关概念一致。

**两段程序可以读取相同的数据，但不能存在未经处理的读写或写写冲突。**

### 手工检查读写集合

对 `S1: a = x + y` 和 `S2: b = a + z`，S1 写集合与 S2 读集合交于 a，因此 S2 要等 S1 产生结果。若把 S2 改成 `b = y + z`，两者只共同读取 y，其他读写集合没有冲突，可以并发。

### 老师拓展作业第2题

9月14日课堂布置 · 拓展作业第2题
**能否制作一个算法，用于判定两段程序能否并发运行？**

??? note "展开讲解或参考解"

    可以采用 Bernstein 条件进行判定。
    ```text
    CanConcurrent(A, B):
        RA = ReadSet(A)
        WA = WriteSet(A)
        RB = ReadSet(B)
        WB = WriteSet(B)

        if 无法可靠确定读写集合:
            return UNKNOWN

        C = (WA ∩ RB) ∪
            (RA ∩ WB) ∪
            (WA ∩ WB)

        if C == ∅:
            return TRUE
        else:
            return POTENTIAL_CONFLICT
    ```
    算法首先提取两段程序的读写集合，然后检查读写冲突和写写冲突。如果三个交集均为空，则满足独立并发条件，否则需要进一步分析或加入同步机制。

    实际程序可能包含指针别名、数组、动态输入及文件 I/O，因此不一定能够准确获得全部读写集合。

    依据课程作业汇编第13页简化整理。

这里需要注意 Bernstein 条件的适用范围：它用于判定无需额外同步的独立并发。条件不满足，不代表两段程序绝对不能并发，而是说明可能存在冲突，需要进一步处理。

这一拓展知识不必深入到编译器静态分析的具体实现，能够计算读写集合及三个交集即可。

## 并发执行的三个特征

对应课件第 68 页。

| 特征 | 含义 | 产生原因 |
|---|---|---|
| 间断性 | 执行—暂停—继续执行 | 资源竞争与调度 |
| 失去封闭性 | 程序运行可能受到其他程序影响 | 不再独占系统资源 |
| 不可再现性 | 相同初始条件下，执行结果可能不同 | 不确定的执行时序及共享资源访问 |

其中，程序失去封闭性后，其他程序便可能改变其执行环境，进而导致运行结果失去可再现性。

### 顺序执行与并发执行比较

| 比较项 | 顺序执行 | 并发执行 |
|---|---|---|
| 执行过程 | 按规定顺序执行 | 可能间断、交替执行 |
| 资源使用 | 独占资源 | 共享资源 |
| 封闭性 | 具有 | 失去 |
| 可再现性 | 具有 | 不加控制时可能失去 |
| 资源利用率 | 较低 | 较高 |
| 系统吞吐量 | 较低 | 较高 |

注意，这里的顺序执行是课件中用于比较的经典模型，而不是说现代操作系统中每个顺序程序都独占全机资源。

**进程同步的目的之一，就是在保留并发执行效率优势的同时，限制不合理的执行次序，保证程序结果正确。**

---

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

前趋图中的有向边 Pi → Pj 表示（ ）。

*来源：PPT第61页*

- A. Pi和Pj必须同时执行
- B. Pi开始执行后，Pj立即开始
- C. Pi执行完成后，Pj才允许开始
- D. Pj必须在Pi之前执行

??? note "展开答案"

    **参考答案：** C · Pi执行完成后，Pj才允许开始

    前趋关系强调前一个实体必须执行完成，后一个实体才具备开始执行的条件。

### 自测 2 { #self-2 }

某前趋图中存在S1→S3、S2→S3、S3→S4四个结点之间的依赖关系。下列执行顺序中，不符合前趋约束的是（ ）。

*来源：第二章原作业第2题变式*

- A. S1、S2、S3、S4
- B. S2、S1、S3、S4
- C. S1和S2并发执行，随后执行S3、S4
- D. S1、S3、S2、S4

??? note "展开答案"

    **参考答案：** D · S1、S3、S2、S4

    S3必须等待S1、S2全部完成，不能在S2之前执行。

### 自测 3 { #self-3 }

下列哪一项不属于程序顺序执行的特征？

*来源：PPT第63页*

- A. 顺序性
- B. 间断性
- C. 封闭性
- D. 可再现性

??? note "展开答案"

    **参考答案：** B · 间断性

    顺序执行的三个特征是顺序性、封闭性、可再现性。间断性是并发执行的特征。

### 自测 4 { #self-4 }

程序的并发执行如果不加任何限制，则会造成运行结果的________。

*来源：2021—2022学年B卷 · 填空题第2题改编*

- A. 独立性
- B. 封闭性
- C. 不可再现性
- D. 顺序性

??? note "展开答案"

    **参考答案：** C · 不可再现性

    并发程序可能受到其他程序的影响，相同初始条件下可能得到不同结果。

### 自测 5 { #self-5 }

【并发结果分析】共享变量N初值为1。程序PA顺序执行N:=N+1、N:=0；程序PB执行Print(N)。若两个程序各并发执行一次，假定每条语句不可分割，则PB可能打印的结果为（ ）。

*来源：2022—2023学年A卷 · 选择题第4题（简化题面）*

- A. 仅1
- B. 仅2
- C. 仅1、2
- D. 1、2、0均有可能

??? note "展开答案"

    **参考答案：** D · 1、2、0均有可能

    PB可以在PA执行前打印1，在PA执行加1后打印2，也可以在PA执行清零后打印0。

### 自测 6 { #self-6 }

【读写集合】对于语句 a = a + b，其读集合R和写集合W分别为（ ）。

*来源：拓展作业第2题*

- A. R={a,b}，W={a}
- B. R={b}，W={a}
- C. R={a}，W={b}
- D. R={a,b}，W={a,b}

??? note "展开答案"

    **参考答案：** A · R={a,b}，W={a}

    计算右侧表达式需要读取a和b，赋值运算则将结果写入a。

### 自测 7 { #self-7 }

程序段A执行a=x+y，程序段B执行b=x+z，假设所有不同名称的变量互不重叠。两段程序是否满足Bernstein独立并发条件？

*来源：拓展作业第2题变式*

- A. 满足，因为共享读取x不会造成读写或写写冲突
- B. 不满足，因为两段程序读取了同一个x
- C. 不满足，因为两个程序均有写操作
- D. 无法并发，因为必须使用相同CPU

??? note "展开答案"

    **参考答案：** A · 满足，因为共享读取x不会造成读写或写写冲突

    只有R(A)∩R(B)不为空，三个需要检查的读写、写读及写写交集均为空，因此满足条件。

### 自测 8 { #self-8 }

程序段A执行a=x+1，程序段B执行x=y+1。按照A在B之前的顺序分析，主要存在下列哪一种数据依赖？

*来源：拓展作业第2题变式*

- A. RAW，写后读
- B. WAR，读后写
- C. WAW，写后写
- D. RAR，读后读

??? note "展开答案"

    **参考答案：** B · WAR，读后写

    A读取x，B写入x，因此R(A)∩W(B)={x}，属于WAR依赖。

### 自测 9 { #self-9 }

若两段程序不满足Bernstein条件，则无论使用何种同步或互斥机制，都无法让它们并发执行。

*来源：并发判定综合辨析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    Bernstein条件判定的是无需额外同步的独立并发。存在依赖时，可以利用同步和互斥约束相关操作的执行。

### 自测 10 { #self-10 }

假设四道程序均需要依次进行输入、计算、打印三个阶段，每个阶段均需1个时间单位，三个阶段使用不同资源。采用理想的流水线式并发执行，忽略调度开销，完成全部程序最少需要多少时间单位？

*来源：PPT第65页计算变式*

- A. 4
- B. 5
- C. 6
- D. 12

??? note "展开答案"

    **参考答案：** C · 6

    第一道程序需要3个时间单位完成，之后每过1个时间单位完成一道程序，总时间为3+(4−1)=6。


下一节：[**进程概念、组成与状态转换**](process-states.md)

*讲解整理自《开始操作系统复习》“第二章第二节：前趋图、程序的顺序执行与并发执行”。课件页码沿用阅读版合订本。*
