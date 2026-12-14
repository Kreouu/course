---
title: 实时调度、EDF 和 LLF
course: 操作系统
kind: knowledge
---

# 实时调度、EDF 和 LLF

[返回本章速查](../scheduling.md) · [资料与覆盖](../sources.md)

## 实时调度的基本概念及可调度条件

实时系统中的任务通常具有明确的时间限制。例如无人机飞控中的周期性姿态控制任务，不仅要求计算结果正确，还要求在规定时间内完成计算。

假设单处理机系统存在 m 个周期性实时任务，第 i 个任务的执行时间为 $C_i$，周期为 $P_i$。

课件第212页给出的可调度条件：

$$
\boxed{U=\sum_{i=1}^{m}\frac{C_i}{P_i}\leq1}
$$

其中 U 表示所有实时任务所需要的 CPU 利用率。

### 课件原例

| 任务 | 周期 | 示例1执行时间 | 示例2执行时间 |
|---|---:|---:|---:|
| A | 1000ms | 70ms | 700ms |
| B | 1000ms | 90ms | 900ms |

示例1：

$$
U=\frac{70}{1000}+\frac{90}{1000}=0.16
$$

CPU 负载为16%，满足可调度条件。

示例2：

$$
U=\frac{700}{1000}+\frac{900}{1000}=1.6
$$

CPU 负载为160%，超过单处理机的处理能力，不可调度。

<div class="lesson-lab" data-calculator="load">
  <div class="lesson-inputs" hidden>
    <label>A 执行时间（ms）<input type="number" value="70" min="0" step="0.01" required></label>
    <label>A 周期（ms）<input type="number" value="1000" min="0.01" step="0.01" required></label>
    <label>B 执行时间（ms）<input type="number" value="90" min="0" step="0.01" required></label>
    <label>B 周期（ms）<input type="number" value="1000" min="0.01" step="0.01" required></label>
  </div>
  <p><output aria-live="polite">CPU 总负载：16.00%。</output></p>
</div>

<figure class="lesson-visual">
  <svg viewBox="0 0 330 62" role="img" aria-label="负载条以 100% 为单处理机的容量上限。">
    <rect x="5" y="10" width="320" height="25" rx="3" fill="#888888" fill-opacity=".13"/>
    <rect x="5" y="10" width="11.200000000000001" height="25" rx="2" fill="#4D85D4"/>
    <rect x="16.200000000000003" y="10" width="14.399999999999999" height="25" rx="2" fill="#C18845"/>
    <path d="M165 5 V42" stroke="currentColor" stroke-dasharray="3 2"/>
    <text x="5" y="55" font-size="10" fill="currentColor">0%</text>
    <text x="165" y="55" font-size="10" text-anchor="middle" fill="currentColor">100%</text>
  </svg>
  <figcaption>负载条以 100% 为单处理机的容量上限。</figcaption>
</figure>

**补充辨析：** 严格来说，U ≤ 1 并不能保证任意实时调度算法都能满足所有截止时间。对于独立周期任务、截止时间等于周期、单核且允许抢占的 EDF 理想模型，它才是充分必要条件。考试若直接考查课件第212页公式，按该公式计算即可。

## 实时调度算法的分类

对应 PPT 第213～217页。

| 分类依据 | 类型 |
|---|---|
| 实时任务性质 | 硬实时、软实时 |
| 是否允许抢占 | 非抢占式、抢占式 |
| 确定调度顺序的时间 | 静态调度、动态调度 |

硬实时要求严格满足时间限制；软实时允许一定程度的超时，但会影响服务质量。

课件进一步列出了四种算法：

| 调度算法 | 重新调度的时机 | 课件给出的典型响应时间 |
|---|---|---|
| 非抢占式轮转 | 当前任务完成 | 数秒～数十秒 |
| 非抢占式优先权 | 当前任务完成后选择高优先级任务 | 数百毫秒～数秒 |
| 基于时钟中断的抢占式优先权 | 等待下一次时钟中断 | 数毫秒～数十毫秒 |
| 立即抢占的优先权 | 高优先级任务到达，且允许抢占 | 数百微秒～数毫秒 |

这里的响应时间是课件用于比较算法的典型数量级，不是现代实时系统的固定性能保证。

理解其区别即可，不需要专门背诵具体时间范围。

## 最早截止时间优先调度算法（EDF）

Earliest Deadline First，对应 PPT 第218页。

基本思想：**截止时间越早，优先级越高。**

将已经就绪的实时任务按照截止时间排序，每次选择截止时间最早的任务执行。

例如在时刻0，三个任务均已就绪：

| 任务 | 执行时间 | 截止时间 |
|---|---:|---:|
| A | 3 | 8 |
| B | 2 | 5 |
| C | 4 | 12 |

EDF 调度顺序为 B → A → C。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 115" role="img" aria-label="本补充例题以完成截止时间为 Deadline，三个任务均能在截止时间之前完成。">
    <rect x="14" y="12" width="52" height="32" rx="2" fill="#29966D"/>
    <text x="40" y="32" font-size="12" text-anchor="middle" fill="white">B</text>
    <rect x="66" y="12" width="78" height="32" rx="2" fill="#4D85D4"/>
    <text x="105" y="32" font-size="12" text-anchor="middle" fill="white">A</text>
    <rect x="144" y="12" width="104" height="32" rx="2" fill="#9270C2"/>
    <text x="196" y="32" font-size="12" text-anchor="middle" fill="white">C</text>
    <text x="14" y="62" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="66" y="62" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="144" y="62" font-size="10" text-anchor="middle" fill="currentColor">5</text>
    <text x="248" y="62" font-size="10" text-anchor="middle" fill="currentColor">9</text>
    <text x="326" y="62" font-size="10" text-anchor="middle" fill="currentColor">12</text>
    <path d="M144 69 V88" stroke="#C18845" stroke-width="1.5"/>
    <text x="144" y="101" font-size="10" text-anchor="middle" fill="currentColor">B截止</text>
    <path d="M222 69 V88" stroke="#C18845" stroke-width="1.5"/>
    <text x="222" y="101" font-size="10" text-anchor="middle" fill="currentColor">A截止</text>
    <path d="M326 69 V88" stroke="#C18845" stroke-width="1.5"/>
    <text x="326" y="101" font-size="10" text-anchor="middle" fill="currentColor">C截止</text>
  </svg>
  <figcaption>本补充例题以完成截止时间为 Deadline，三个任务均能在截止时间之前完成。</figcaption>
</figure>

EDF 不直接比较任务的执行时间，也不直接比较已经等待的时间。

老师 PPT 使用的是“开始截止时间”的表述，而通常的实时调度理论中，EDF 多以任务的完成截止时间为依据。计算时应以题目给定的截止时间定义为准。

## 最低松弛度优先调度算法（LLF）

Least Laxity First，对应 PPT 第219～220页。

松弛度表示一个任务在不超过截止时间的前提下，还可以推迟执行多久。

### 松弛度公式（必背）

$$
\boxed{L_i=D_i-C_{i,\text{剩余}}-t}
$$

其中：

| 参数 | 含义 |
|---|---|
| D | 必须完成的绝对时刻 |
| C | 剩余执行时间 |
| t | 当前时刻 |
| L | 松弛度 |

<div class="lesson-lab" data-calculator="laxity">
  <div class="lesson-inputs" hidden>
    <label>截止时刻（ms）<input type="number" value="20" min="0" step="0.01" required></label>
    <label>剩余执行时间（ms）<input type="number" value="6" min="0" step="0.01" required></label>
    <label>当前时刻（ms）<input type="number" value="10" min="0" step="0.01" required></label>
  </div>
  <p><output aria-live="polite">松弛度 L = 20 − 6 − 10 = 4 ms。</output></p>
</div>

| 松弛度 | 含义 |
|---|---|
| L > 0 | 还有一定等待余量 |
| L = 0 | 必须立即执行 |
| L < 0 | 已经无法满足截止时间 |

<figure class="lesson-visual">
  <svg viewBox="0 0 330 85" role="img" aria-label="截止前的可用时间减去任务剩余执行时间，就是该时刻的松弛度。">
    <path d="M10 51 H320" stroke="currentColor" opacity=".4"/>
    <rect x="70" y="22" width="36" height="25" rx="2" fill="#4D85D4"/>
    <text x="88" y="38" font-size="10" text-anchor="middle" fill="white">执行</text>
    <rect x="106" y="22" width="24" height="25" rx="2" fill="#29966D" fill-opacity=".3" stroke="#29966D"/>
    <path d="M130 5 V57" stroke="#C18845" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="130" y="12" font-size="10" text-anchor="middle" fill="currentColor">截止</text>
    <text x="10" y="68" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="70" y="68" font-size="10" text-anchor="middle" fill="currentColor">10</text>
    <text x="130" y="68" font-size="10" text-anchor="middle" fill="currentColor">20</text>
    <text x="190" y="68" font-size="10" text-anchor="middle" fill="currentColor">30</text>
    <text x="250" y="68" font-size="10" text-anchor="middle" fill="currentColor">40</text>
    <text x="310" y="68" font-size="10" text-anchor="middle" fill="currentColor">50</text>
  </svg>
  <figcaption>截止前的可用时间减去任务剩余执行时间，就是该时刻的松弛度。</figcaption>
</figure>

LLF 应选择**松弛度最小**的就绪任务。

注意：PPT 第219页写的是“紧急程度（松弛度）最大任务”，这里表述有误。紧急程度越大，松弛度应越小。结合算法名称及下一页计算例题，应以最小松弛度优先为准。

### EDF 与 LLF 的区别

假设当前时刻为0：

| 任务 | 截止时间 | 剩余执行时间 | 松弛度 |
|---|---:|---:|---:|
| A | 10 | 2 | 8 |
| B | 15 | 10 | 5 |

EDF 选择 A，因为 A 的截止时间更早。

LLF 选择 B，因为 B 剩余的执行时间较长，能够推迟执行的时间反而更少。

这是两种算法最核心的区别。

## LLF 课件原例

对应 PPT 第219～220页。

两个周期性任务的参数如下，假设截止时间等于周期结束时刻。

| 任务 | 执行时间 | 周期 |
|---|---:|---:|
| A | 10ms | 20ms |
| B | 25ms | 50ms |

首先判断可调度性：

$$
U=\frac{10}{20}+\frac{25}{50}=1
$$

刚好满足课件的可调度条件。

### 按照课件给出的推演过程

| 时刻 | A的松弛度 | B的松弛度 | 选择 |
|---:|---:|---:|---|
| 0 | 20−10−0=10 | 50−25−0=25 | A1 |
| 10 | A2尚未到达 | 50−25−10=15 | B1 |
| 30 | 40−10−30=0 | 50−5−30=15 | A2 |
| 40 | 60−10−40=10 | 50−5−40=5 | B1 |

课件的执行过程及其后续推演如下：

<figure class="lesson-visual">
  <svg viewBox="0 0 340 86" role="img" aria-label="按照课件第220页所示调度时刻整理，40ms以后的执行区间为继续推演的结果。">
    <rect x="12" y="10" width="57" height="36" rx="2" fill="#4D85D4"/>
    <text x="40.5" y="32" font-size="11" text-anchor="middle" fill="white">A1</text>
    <text x="12" y="62" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="69" y="10" width="114" height="36" rx="2" fill="#29966D"/>
    <text x="126" y="32" font-size="11" text-anchor="middle" fill="white">B1</text>
    <text x="69" y="62" font-size="10" text-anchor="middle" fill="currentColor">10</text>
    <rect x="183" y="10" width="57" height="36" rx="2" fill="#4D85D4"/>
    <text x="211.5" y="32" font-size="11" text-anchor="middle" fill="white">A2</text>
    <text x="183" y="62" font-size="10" text-anchor="middle" fill="currentColor">30</text>
    <rect x="240" y="10" width="28.5" height="36" rx="2" fill="#29966D"/>
    <text x="254.25" y="32" font-size="11" text-anchor="middle" fill="white">B1</text>
    <text x="240" y="62" font-size="10" text-anchor="middle" fill="currentColor">40</text>
    <rect x="268.5" y="10" width="57" height="36" rx="2" fill="#4D85D4"/>
    <text x="297" y="32" font-size="11" text-anchor="middle" fill="white">A3</text>
    <text x="268.5" y="62" font-size="10" text-anchor="middle" fill="currentColor">45</text>
    <text x="325.5" y="62" font-size="10" text-anchor="middle" fill="currentColor">55</text>
  </svg>
  <figcaption>按照课件第220页所示调度时刻整理，40ms以后的执行区间为继续推演的结果。</figcaption>
</figure>

### 课件例题与严格 LLF 的差异

课件在10ms时提前计算了尚未到达的 A2，并且直到30ms才重新选择 A2。

如果采用严格的抢占式 LLF，那么在20ms时 A2 到达：

$$
L_{A2}=40-10-20=10
$$

$$
L_{B1}=50-15-20=15
$$

此时 A2 的松弛度更小，应当立即抢占 B1。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 138" role="img" aria-label="两种执行安排都满足图示期间的截止时间，但严格 LLF 应在新任务到达并具有更小松弛度时重新调度。">
    <text x="12" y="13" font-size="11" font-weight="bold" fill="currentColor">课件推演</text>
    <rect x="12" y="21" width="57" height="27" rx="2" fill="#4D85D4"/>
    <text x="40.5" y="38" font-size="10" text-anchor="middle" fill="white">A1</text>
    <rect x="69" y="21" width="114" height="27" rx="2" fill="#29966D"/>
    <text x="126" y="38" font-size="10" text-anchor="middle" fill="white">B1</text>
    <rect x="183" y="21" width="57" height="27" rx="2" fill="#4D85D4"/>
    <text x="211.5" y="38" font-size="10" text-anchor="middle" fill="white">A2</text>
    <rect x="240" y="21" width="28.5" height="27" rx="2" fill="#29966D"/>
    <text x="254.25" y="38" font-size="10" text-anchor="middle" fill="white">B1</text>
    <rect x="268.5" y="21" width="57" height="27" rx="2" fill="#4D85D4"/>
    <text x="297" y="38" font-size="10" text-anchor="middle" fill="white">A3</text>
    <text x="12" y="77" font-size="11" font-weight="bold" fill="currentColor">严格抢占式 LLF</text>
    <rect x="12" y="85" width="57" height="27" rx="2" fill="#4D85D4"/>
    <text x="40.5" y="102" font-size="10" text-anchor="middle" fill="white">A1</text>
    <rect x="69" y="85" width="57" height="27" rx="2" fill="#29966D"/>
    <text x="97.5" y="102" font-size="10" text-anchor="middle" fill="white">B1</text>
    <rect x="126" y="85" width="57" height="27" rx="2" fill="#4D85D4"/>
    <text x="154.5" y="102" font-size="10" text-anchor="middle" fill="white">A2</text>
    <rect x="183" y="85" width="85.5" height="27" rx="2" fill="#29966D"/>
    <text x="225.75" y="102" font-size="10" text-anchor="middle" fill="white">B1</text>
    <rect x="268.5" y="85" width="57" height="27" rx="2" fill="#4D85D4"/>
    <text x="297" y="102" font-size="10" text-anchor="middle" fill="white">A3</text>
    <text x="12" y="133" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="69" y="133" font-size="10" text-anchor="middle" fill="currentColor">10</text>
    <text x="126" y="133" font-size="10" text-anchor="middle" fill="currentColor">20</text>
    <text x="183" y="133" font-size="10" text-anchor="middle" fill="currentColor">30</text>
    <text x="240" y="133" font-size="10" text-anchor="middle" fill="currentColor">40</text>
    <text x="268.5" y="133" font-size="10" text-anchor="middle" fill="currentColor">45</text>
    <text x="325.5" y="133" font-size="10" text-anchor="middle" fill="currentColor">55</text>
  </svg>
  <figcaption>两种执行安排都满足图示期间的截止时间，但严格 LLF 应在新任务到达并具有更小松弛度时重新调度。</figcaption>
</figure>

考试主要掌握松弛度公式、剩余执行时间的计算以及选择松弛度最小的就绪任务，不要机械背诵这个例题的执行顺序。

---

## 优先级倒置回顾及本校往年题

对应 PPT 第221～223页。

这部分已经在第三章第三节讲解，原作业第23题及2022—2023学年A卷简答题第2题也已经覆盖。

原作业第23题、2022—2023学年A卷简答题第2题
**1. 何谓优先级倒置？如何解决？**

??? note "展开讲解或参考解"

    高优先级进程等待低优先级进程持有的资源，而中优先级进程又抢占低优先级进程，使高优先级进程的执行受到延迟。

    可采用优先级继承法，将持有资源的低优先级进程的优先级临时提高至等待它的最高优先级进程的优先级，释放资源后恢复原优先级。

2014—2015学年A卷 · 选择题第1题
**2. 响应时间要求最严格的操作系统是（ ）。**

A. 批处理系统

B. 分时系统

C. 实时系统

D. 三者一样

??? note "展开讲解或参考解"

    答案：C。实时系统强调在规定的时间限制内响应外部事件。

现有本校往年题汇编中未检索到直接考查 EDF、LLF 的计算原题，因此下面主要使用课件例题的变式进行训练。本节没有新增独立课后作业。

## 考前速记

| 知识点 | 核心结论 |
|---|---|
| 可调度条件 | Σ(C/P) ≤ 1 |
| 硬实时 | 严格满足时间限制 |
| 软实时 | 允许一定程度的超时 |
| EDF | 截止时间最早者优先 |
| LLF | 松弛度最小者优先 |
| 松弛度 | 截止时间－剩余执行时间－当前时间 |
| 松弛度为0 | 必须立即执行 |
| 松弛度为负 | 无法按时完成 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

实时调度与普通进程调度相比，最主要的关注点是（ ）。

*来源：PPT第211页*

- A. 尽可能增加作业数量
- B. 保证任务满足规定的时间限制
- C. 扩大虚拟地址空间
- D. 让所有进程拥有相同优先级

??? note "展开答案"

    **参考答案：** B · 保证任务满足规定的时间限制

    实时调度强调截止时间和响应时间约束，而不仅是降低平均周转时间。

### 自测 2 { #self-2 }

两个周期性实时任务的周期均为100ms，执行时间分别为30ms和50ms。按照课件的可调度条件，CPU总负载为（ ）。

*来源：PPT第212页计算变式*

- A. 30%
- B. 50%
- C. 100%
- D. 80%

??? note "展开答案"

    **参考答案：** D · 80%

    U=30/100+50/100=0.8，满足课件的可调度条件。

### 自测 3 { #self-3 }

三个实时任务的执行时间分别为10ms、20ms、30ms，周期分别为20ms、50ms、100ms。按照课件公式，其可调度性判断为（ ）。

*来源：实时任务可调度性计算*

- A. U=1.2，不可调度
- B. U=0.6，可调度
- C. U=0.9，可调度
- D. U=1，可调度

??? note "展开答案"

    **参考答案：** A · U=1.2，不可调度

    U=10/20+20/50+30/100=0.5+0.4+0.3=1.2，超过单处理机容量。

### 自测 4 { #self-4 }

下列哪种实时调度算法通常能够提供最快的抢占响应？

*来源：PPT第214～217页*

- A. 非抢占式轮转
- B. 非抢占式优先权
- C. 立即抢占的优先权调度
- D. 基于时钟中断的抢占式优先权

??? note "展开答案"

    **参考答案：** C · 立即抢占的优先权调度

    立即抢占不需要等待下一次时钟中断或当前任务完成，只需满足允许抢占的条件。

### 自测 5 { #self-5 }

EDF调度算法确定任务优先级的主要依据是（ ）。

*来源：PPT第218页*

- A. 任务服务时间
- B. 任务截止时间
- C. 任务已等待的时间
- D. 任务剩余松弛度

??? note "展开答案"

    **参考答案：** B · 任务截止时间

    截止时间越早，EDF赋予任务的优先级越高。

### 自测 6 { #self-6 }

某实时任务必须在时刻50完成，剩余执行时间为12，当前时刻为30，则该任务的松弛度为（ ）。

*来源：PPT第219页计算变式*

- A. 20
- B. 12
- C. 32
- D. 8

??? note "展开答案"

    **参考答案：** D · 8

    L=D−C−t=50−12−30=8。

### 自测 7 { #self-7 }

某任务的松弛度为0，说明（ ）。

*来源：LLF概念辨析*

- A. 必须立即执行，不能继续等待
- B. 任务已经执行完成
- C. 任务没有截止时间
- D. 该任务一定已经超时

??? note "展开答案"

    **参考答案：** A · 必须立即执行，不能继续等待

    松弛度为0意味着当前到截止时间的剩余时间恰好等于所需执行时间。

### 自测 8 { #self-8 }

当前时刻为5，任务A的截止时间为15、剩余执行时间为2；任务B的截止时间为20、剩余执行时间为10。采用LLF时应选择（ ）。

*来源：EDF与LLF比较*

- A. A，因为截止时间较早
- B. A，因为服务时间较短
- C. B，因为松弛度较小
- D. 两者松弛度相同

??? note "展开答案"

    **参考答案：** C · B，因为松弛度较小

    A的松弛度为15−2−5=8，B为20−10−5=5。LLF选择松弛度较小的B。

### 自测 9 { #self-9 }

按照课件的周期任务例题，A执行时间10ms、周期20ms，B执行时间25ms、周期50ms。两者总CPU利用率为（ ）。

*来源：PPT第219～220页原例*

- A. 50%
- B. 100%
- C. 70%
- D. 35%

??? note "展开答案"

    **参考答案：** B · 100%

    U=10/20+25/50=1，即100%。

### 自测 10 { #self-10 }

高优先级任务H因等待低优先级任务L持有的锁而阻塞。采用优先级继承机制时，正确的处理方法是（ ）。

*来源：PPT第221～223页、原作业第23题*

- A. 永久降低H的优先级
- B. 立即撤销L
- C. 提高所有任务的优先级
- D. 临时将L的优先级提高至H的优先级

??? note "展开答案"

    **参考答案：** D · 临时将L的优先级提高至H的优先级

    优先级继承使L尽快运行并释放锁，减少中优先级任务造成的额外延迟。


下一节：[**死锁与四个必要条件**](deadlock-basics.md)

*讲解整理自《开始操作系统复习》“第三章第五节：实时调度（Real-Time Scheduling）”。课件页码沿用阅读版合订本。*
