---
title: FCFS、SJF/SPF 和 HRRN 调度
course: 操作系统
kind: knowledge
---

# FCFS、SJF/SPF 和 HRRN 调度

[返回本章速查](../scheduling.md) · [资料与覆盖](../sources.md)

## 先来先服务调度算法（FCFS）

First Come First Served，对应 PPT 第192～193页。

基本思想：按照作业或进程进入相应队列的先后顺序进行调度。

既可以用于高级调度，也可以用于低级调度。

<figure class="lesson-visual lesson-layout">
<small>
就绪队列
</small>
<div class="lesson-layout-row">
<div class="lesson-flow-node">
进程 D
</div>
<div class="lesson-flow-node">
进程 C
</div>
<div class="lesson-flow-node">
进程 B
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node lesson-flow-focus">
<strong>CPU</strong>
<small>
进程 A
</small>
</div>
</div>
<small>
执行顺序：A → B → C → D
</small>
</figure>

特点：

- 实现简单，只考虑到达时间。
- 按到达顺序服务，通常采用非抢占方式。
- 不利于短作业，短作业可能在长作业之后等待很长时间。

这种短进程排在长进程之后而长时间等待的现象，也称为护航效应（Convoy Effect）。

## 短作业优先调度算法（SJF/SPF）

Short Job First / Short Process First，对应 PPT 第194～195页。

基本思想：从当前已经到达的候选作业或就绪进程中，选择要求服务时间最短的一个。

用于作业调度称为 SJF，用于进程调度称为 SPF。

<figure class="lesson-visual lesson-flow">
  <strong>就绪队列中的进程及服务时间</strong>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>A</strong><small>8</small></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>B</strong><small>2</small></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>C</strong><small>4</small></div>
    <div class="lesson-flow-node"><strong>D</strong><small>6</small></div>
  </div>
  <figcaption>假设四个进程都已到达，优先执行服务时间最短的 B。执行顺序为 B → C → D → A。</figcaption>
</figure>

特点是有利于短作业，可以降低平均等待时间，但服务时间难以准确估计，而且长作业可能发生饥饿。

### 最重要的两个易错点

**1. 只能从已经到达的进程中选择。**

不能直接将所有进程按照服务时间排序，因为最短的进程可能尚未到达。

**2. SJF 默认采用非抢占方式。**

例如 A 正在执行，B 到达且服务时间更短，非抢占式 SJF 不会立即停止 A。

抢占式的对应算法称为最短剩余时间优先（SRTF）。这是对课件中抢占原则的补充，计算时比较的是剩余服务时间，而非原始服务时间。

## FCFS 与 SJF 的课件原例

对应 PPT 第196～198页。

五个进程的到达时间和服务时间如下。

| 进程 | 到达时间 | 服务时间 |
|---|---:|---:|
| A | 0 | 4 |
| B | 1 | 3 |
| C | 2 | 5 |
| D | 3 | 2 |
| E | 4 | 4 |

要求计算执行顺序、平均周转时间和平均带权周转时间。

### FCFS 调度过程

<figure class="lesson-visual">
  <strong>FCFS 甘特图</strong>
  <svg viewBox="0 0 350 76" role="img" aria-label="FCFS 甘特图">
    <rect x="14" y="10" width="71.2" height="36" rx="2" fill="#4D85D4"/>
    <text x="49.6" y="32" font-size="13" text-anchor="middle" fill="white">A</text>
    <text x="14" y="64" font-size="11" text-anchor="middle" fill="currentColor">0</text>
    <rect x="85.2" y="10" width="53.400000000000006" height="36" rx="2" fill="#29966D"/>
    <text x="111.9" y="32" font-size="13" text-anchor="middle" fill="white">B</text>
    <text x="85.2" y="64" font-size="11" text-anchor="middle" fill="currentColor">4</text>
    <rect x="138.60000000000002" y="10" width="89" height="36" rx="2" fill="#9270C2"/>
    <text x="183.1" y="32" font-size="13" text-anchor="middle" fill="white">C</text>
    <text x="138.60000000000002" y="64" font-size="11" text-anchor="middle" fill="currentColor">7</text>
    <rect x="227.60000000000002" y="10" width="35.6" height="36" rx="2" fill="#C18845"/>
    <text x="245.4" y="32" font-size="13" text-anchor="middle" fill="white">D</text>
    <text x="227.60000000000002" y="64" font-size="11" text-anchor="middle" fill="currentColor">12</text>
    <rect x="263.20000000000005" y="10" width="71.2" height="36" rx="2" fill="#607C91"/>
    <text x="298.8" y="32" font-size="13" text-anchor="middle" fill="white">E</text>
    <text x="263.20000000000005" y="64" font-size="11" text-anchor="middle" fill="currentColor">14</text>
    <text x="334.4" y="64" font-size="11" text-anchor="middle" fill="currentColor">18</text>
  </svg>
  <figcaption>从 A 到 E 依次运行，最后一个进程在时刻 18 完成。</figcaption>
</figure>

按到达时间排列即可。

FCFS 甘特图

| 进程 | 开始 | 完成 | 周转时间 | 带权周转时间 |
|---|---:|---:|---:|---:|
| A | 0 | 4 | 4 | 1 |
| B | 4 | 7 | 6 | 2 |
| C | 7 | 12 | 10 | 2 |
| D | 12 | 14 | 11 | 5.5 |
| E | 14 | 18 | 14 | 3.5 |

$$
\overline T=\frac{4+6+10+11+14}{5}=\boxed{9}
$$

$$
\overline W=\frac{1+2+2+5.5+3.5}{5}
=\boxed{2.8}
$$

### SPF 调度过程

不能直接按照服务时间排序，需要在每一次调度时重新检查就绪队列。

<div class="lesson-lab" data-lesson-steps aria-label="SPF 调度推演">
  <p><strong>SPF 调度推演</strong></p>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p><strong>时刻 0</strong>。已到达且未完成的进程及服务时间：A（4）。选 A 执行至时刻 4。</p></div>
  <div class="lesson-step" data-step><p><strong>时刻 4</strong>。已到达且未完成的进程及服务时间：B（3）、C（5）、D（2）、E（4）。选 D 执行至时刻 6。</p></div>
  <div class="lesson-step" data-step><p><strong>时刻 6</strong>。已到达且未完成的进程及服务时间：B（3）、C（5）、E（4）。选 B 执行至时刻 9。</p></div>
  <div class="lesson-step" data-step><p><strong>时刻 9</strong>。已到达且未完成的进程及服务时间：C（5）、E（4）。选 E 执行至时刻 13。</p></div>
  <div class="lesson-step" data-step><p><strong>时刻 13</strong>。已到达且未完成的进程及服务时间：C（5）。选 C 执行至时刻 18。</p></div>
</div>

最关键的是时刻0，虽然 D 的服务时间最短，但只有 A 已经到达，因此必须先执行 A。

最终执行顺序为：

A → D → B → E → C

| 进程 | 开始 | 完成 | 周转时间 | 带权周转时间 |
|---|---:|---:|---:|---:|
| A | 0 | 4 | 4 | 1 |
| B | 6 | 9 | 8 | 2.67 |
| C | 13 | 18 | 16 | 3.2 |
| D | 4 | 6 | 3 | 1.5 |
| E | 9 | 13 | 9 | 2.25 |

$$
\overline T=\frac{4+8+16+3+9}{5}=\boxed{8}
$$

$$
\overline W=\frac{1+\frac83+\frac{16}{5}
+\frac32+\frac94}{5}\approx\boxed{2.12}
$$

与课件第198页的答案一致。

## 高响应比优先调度算法（HRRN）

Highest Response Ratio Next，对应 PPT 第203～204页。

FCFS 只考虑到达顺序，SJF 只考虑服务时间，而高响应比优先算法综合考虑等待时间和服务时间。

课件将其用于作业调度，每次选择响应比最高的作业。

### 响应比公式（必背）

$$
\boxed{R_p=\frac{等待时间+要求服务时间}{要求服务时间}}
$$

也可以写成：

$$
\boxed{R_p=1+\frac{等待时间}{要求服务时间}}
$$

等待时间越长，响应比越高；在等待时间相同的情况下，服务时间越短，响应比越高（等待时间为0时响应比均为1）。

<div class="lesson-lab" data-calculator="ratio">
  <div class="lesson-inputs" hidden>
    <label>等待时间<input type="number" value="3" min="0" step="0.01" required></label>
    <label>服务时间<input type="number" value="3" min="0.01" step="0.01" required></label>
  </div>
  <p><output aria-live="polite">响应比 R = (3 + 3) ÷ 3 = 2.00。</output></p>
</div>

注意区分响应比与带权周转时间：响应比是在调度前根据当前等待时间计算的，带权周转时间是在作业完成后计算的。

### HRRN 计算实例

继续使用课件第196页的五个进程，作为 HRRN 的补充计算例题。

假设所有进程到达后立即进入候选队列，采用非抢占式调度。

时刻0：只有 A 到达，执行 A 至时刻4。

时刻4：计算其余四个进程的响应比。

| 进程 | 等待时间 | 服务时间 | 响应比 |
|---|---:|---:|---:|
| B | 3 | 3 | **2.00** |
| C | 2 | 5 | 1.40 |
| D | 1 | 2 | 1.50 |
| E | 0 | 4 | 1.00 |

因此选择 B，而不是服务时间最短的 D。

<div class="lesson-lab" data-lesson-steps aria-label="HRRN 调度推演">
  <p><strong>HRRN 调度推演</strong></p>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p><strong>时刻 4</strong>。重新计算就绪进程的响应比：B（2.00）、C（1.40）、D（1.50）、E（1.00）。选 B 执行至时刻 7。</p></div>
  <div class="lesson-step" data-step><p><strong>时刻 7</strong>。重新计算就绪进程的响应比：C（2.00）、D（3.00）、E（1.75）。选 D 执行至时刻 9。</p></div>
  <div class="lesson-step" data-step><p><strong>时刻 9</strong>。重新计算就绪进程的响应比：C（2.40）、E（2.25）。选 C 执行至时刻 14。</p></div>
  <div class="lesson-step" data-step><p><strong>时刻 14</strong>。重新计算就绪进程的响应比：E（3.50）。选 E 执行至时刻 18。</p></div>
</div>

最终执行顺序：A → B → D → C → E。

| 进程 | 完成时间 | 周转时间 | 带权周转时间 |
|---|---:|---:|---:|
| A | 4 | 4 | 1 |
| B | 7 | 6 | 2 |
| C | 14 | 12 | 2.4 |
| D | 9 | 6 | 3 |
| E | 18 | 14 | 3.5 |

$$
\overline T=\boxed{8.4}
$$

$$
\overline W=\boxed{2.38}
$$

## 三种算法的比较

| 算法 | 平均周转时间 | 平均带权周转时间 |
| --- | --- | --- |
| FCFS | 9 | 2.80 |
| SPF | 8 | 2.12 |
| HRRN | 8.4 | 2.38 |

仅比较本例中的结果，并不代表 SPF 在所有到达条件下都能获得全局最优结果。

| 比较项 | FCFS | SJF/SPF | HRRN |
|---|---|---|---|
| 考虑因素 | 到达时间 | 服务时间 | 等待及服务时间 |
| 选择依据 | 最先到达 | 服务时间最短 | 响应比最高 |
| 实现复杂度 | 低 | 中 | 较高 |
| 短作业 | 不利 | 有利 | 有利 |
| 长作业 | 按序执行 | 可能饥饿 | 随等待时间提高优先权 |
| 抢占方式 | 通常非抢占 | 默认非抢占 | 通常非抢占 |

<figure class="lesson-visual">
  <strong>同一组进程的调度结果</strong>
  <svg viewBox="0 0 350 186" role="img" aria-label="同一组进程的调度结果">
    <text x="4" y="13" font-size="11" font-weight="bold" fill="currentColor">FCFS</text>
    <rect x="12" y="20" width="72" height="27" rx="2" fill="#4D85D4"/>
    <text x="48" y="37" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="84" y="20" width="54" height="27" rx="2" fill="#29966D"/>
    <text x="111" y="37" font-size="11" text-anchor="middle" fill="white">B</text>
    <rect x="138" y="20" width="90" height="27" rx="2" fill="#9270C2"/>
    <text x="183" y="37" font-size="11" text-anchor="middle" fill="white">C</text>
    <rect x="228" y="20" width="36" height="27" rx="2" fill="#C18845"/>
    <text x="246" y="37" font-size="11" text-anchor="middle" fill="white">D</text>
    <rect x="264" y="20" width="72" height="27" rx="2" fill="#607C91"/>
    <text x="300" y="37" font-size="11" text-anchor="middle" fill="white">E</text>
    <text x="4" y="67" font-size="11" font-weight="bold" fill="currentColor">SPF</text>
    <rect x="12" y="74" width="72" height="27" rx="2" fill="#4D85D4"/>
    <text x="48" y="91" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="84" y="74" width="36" height="27" rx="2" fill="#C18845"/>
    <text x="102" y="91" font-size="11" text-anchor="middle" fill="white">D</text>
    <rect x="120" y="74" width="54" height="27" rx="2" fill="#29966D"/>
    <text x="147" y="91" font-size="11" text-anchor="middle" fill="white">B</text>
    <rect x="174" y="74" width="72" height="27" rx="2" fill="#607C91"/>
    <text x="210" y="91" font-size="11" text-anchor="middle" fill="white">E</text>
    <rect x="246" y="74" width="90" height="27" rx="2" fill="#9270C2"/>
    <text x="291" y="91" font-size="11" text-anchor="middle" fill="white">C</text>
    <text x="4" y="121" font-size="11" font-weight="bold" fill="currentColor">HRRN</text>
    <rect x="12" y="128" width="72" height="27" rx="2" fill="#4D85D4"/>
    <text x="48" y="145" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="84" y="128" width="54" height="27" rx="2" fill="#29966D"/>
    <text x="111" y="145" font-size="11" text-anchor="middle" fill="white">B</text>
    <rect x="138" y="128" width="36" height="27" rx="2" fill="#C18845"/>
    <text x="156" y="145" font-size="11" text-anchor="middle" fill="white">D</text>
    <rect x="174" y="128" width="90" height="27" rx="2" fill="#9270C2"/>
    <text x="219" y="145" font-size="11" text-anchor="middle" fill="white">C</text>
    <rect x="264" y="128" width="72" height="27" rx="2" fill="#607C91"/>
    <text x="300" y="145" font-size="11" text-anchor="middle" fill="white">E</text>
    <text x="12" y="178" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="66" y="178" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="120" y="178" font-size="10" text-anchor="middle" fill="currentColor">6</text>
    <text x="174" y="178" font-size="10" text-anchor="middle" fill="currentColor">9</text>
    <text x="228" y="178" font-size="10" text-anchor="middle" fill="currentColor">12</text>
    <text x="282" y="178" font-size="10" text-anchor="middle" fill="currentColor">15</text>
    <text x="336" y="178" font-size="10" text-anchor="middle" fill="currentColor">18</text>
  </svg>
  <figcaption>同一组进程在 FCFS、SPF 和 HRRN 三种算法下的甘特图。</figcaption>
</figure>

HRRN 本质上是 FCFS 和 SJF 的一种折衷。

---

## 原作业及本校往年题

第三章原作业第12题
**1. 试比较 FCFS 和 SJF 两种进程调度算法。**

??? note "展开讲解或参考解"

    | 比较项 | FCFS | SJF |
    |---|---|---|
    | 调度依据 | 到达顺序 | 服务时间长短 |
    | 优点 | 实现简单 | 有利于短进程，通常平均等待时间较短 |
    | 缺点 | 不利于短进程 | 服务时间难以估计，长进程可能饥饿 |

    两者均可用于作业调度和进程调度。

2021—2022学年B卷 · 填空题第4题
**2. 有四进程 P1、P2、P3、P4 分别于时刻0、1、2、3进入就绪队列，其CPU执行时间分别为5、3、6、4个时间单位。采用短进程优先调度算法时，平均周转时间是多少？**

??? note "展开讲解或参考解"

    | 进程 | 到达 | 完成 | 周转时间 |
    |---|---:|---:|---:|
    | P1 | 0 | 5 | 5 |
    | P2 | 1 | 8 | 7 |
    | P3 | 2 | 18 | 16 |
    | P4 | 3 | 12 | 9 |

    $$
    \overline T=\frac{5+7+16+9}{4}=\boxed{9.25}
    $$

    <figure class="lesson-visual">
      <svg viewBox="0 0 350 75" role="img" aria-label="这道短进程优先原题的执行顺序为 P1 → P2 → P4 → P3。">
        <rect x="12" y="8" width="90" height="34" rx="2" fill="#4D85D4"/>
        <text x="57" y="29" font-size="12" text-anchor="middle" fill="white">P1</text>
        <text x="12" y="60" font-size="11" text-anchor="middle" fill="currentColor">0</text>
        <rect x="102" y="8" width="54" height="34" rx="2" fill="#29966D"/>
        <text x="129" y="29" font-size="12" text-anchor="middle" fill="white">P2</text>
        <text x="102" y="60" font-size="11" text-anchor="middle" fill="currentColor">5</text>
        <rect x="156" y="8" width="72" height="34" rx="2" fill="#C18845"/>
        <text x="192" y="29" font-size="12" text-anchor="middle" fill="white">P4</text>
        <text x="156" y="60" font-size="11" text-anchor="middle" fill="currentColor">8</text>
        <rect x="228" y="8" width="108" height="34" rx="2" fill="#9270C2"/>
        <text x="282" y="29" font-size="12" text-anchor="middle" fill="white">P3</text>
        <text x="228" y="60" font-size="11" text-anchor="middle" fill="currentColor">12</text>
        <text x="336" y="60" font-size="11" text-anchor="middle" fill="currentColor">18</text>
      </svg>
      <figcaption>这道短进程优先原题的执行顺序为 P1 → P2 → P4 → P3。</figcaption>
    </figure>

2022年宣城校区A卷选择题第4题、2022年B卷选择题第3题
**3. 作业8:00到达系统，估计运行时间为1h。若从10:00开始执行该作业，其响应比是多少？**

??? note "展开讲解或参考解"

    等待时间为2小时，服务时间为1小时。

    $$
    R_p=\frac{2+1}{1}=\boxed{3}
    $$

    原题答案为C。这道题在两套往年卷中重复出现。

2022年B卷 · 选择题第5题
**4. 三个作业同时到达，执行时间分别为 $T_1,T_2,T_3$，且 $T_1<T_2<T_3$。采用单道短作业优先调度算法，求平均周转时间。**

??? note "展开讲解或参考解"

    由于同时到达，执行顺序为 J1、J2、J3。

    三个作业的周转时间分别为：

    $$
    T_1,\quad T_1+T_2,\quad T_1+T_2+T_3
    $$

    因此：

    $$
    \boxed{\overline T=\frac{3T_1+2T_2+T_3}{3}}
    $$

    原题答案为C。

## 调度算法计算题的标准做题流程

**整理题目数据**
到达时间、服务时间、调度方式

**确定调度时刻**
只考虑当前已经到达且未完成的候选进程

**选择进程并画甘特图**
FCFS比较到达时间，SJF比较服务时间，HRRN计算响应比

**填写完成时间**
从甘特图读取每个进程的最终完成时刻

**计算周转时间**
完成时间－到达时间

**计算带权周转时间及平均值**
每个进程分别计算，再求平均

考试中的计算题，建议同时写出甘特图和计算表格。这不仅便于老师按步骤给分，也能避免计算过程中弄错完成时间。

---

## 考前公式速记

| 知识点 | 核心结论 |
|---|---|
| FCFS | 先到达者先执行 |
| SJF/SPF | 已到达者中服务时间最短者先执行 |
| SRTF | 剩余服务时间最短者优先，允许抢占 |
| HRRN | 响应比最高者先执行 |
| 响应比 | 1＋等待时间/服务时间 |
| 周转时间 | 完成时间－到达时间 |
| 带权周转时间 | 周转时间/服务时间 |
| 平均带权周转时间 | 分别计算后求平均 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

FCFS调度算法主要依据哪个因素选择作业或进程？

*来源：PPT第192～193页*

- A. 要求服务时间
- B. 到达时间
- C. 剩余时间
- D. 响应比

??? note "展开答案"

    **参考答案：** B · 到达时间

    FCFS按照进入相应队列的先后顺序选择。

### 自测 2 { #self-2 }

采用非抢占式SPF时，应该选择（ ）。

*来源：PPT第194页*

- A. 所有未完成进程中服务时间最短者，包括尚未到达的进程
- B. 等待时间最长的进程
- C. 当前就绪队列中服务时间最短的进程
- D. 响应比最高的进程

??? note "展开答案"

    **参考答案：** C · 当前就绪队列中服务时间最短的进程

    尚未到达的进程不能参加当前调度。

### 自测 3 { #self-3 }

下面的调度算法中，（ ）综合考虑了作业/进程的执行时间和等待时间。

*来源：2021—2022学年B卷 · 选择题第6题*

- A. 高响应比优先
- B. 先来先服务
- C. 短作业/进程优先
- D. 时间片轮转调度算法

??? note "展开答案"

    **参考答案：** A · 高响应比优先

    HRRN通过R=1+等待时间/服务时间综合考虑两个因素。

### 自测 4 { #self-4 }

下列关于SJF的说法中，错误的是（ ）。

*来源：PPT第195页及算法性质补充*

- A. 有利于短作业
- B. 需要估计作业服务时间
- C. 长作业可能长期等待
- D. 在任何到达条件下均能保证所有作业的平均周转时间全局最小

??? note "展开答案"

    **参考答案：** D · 在任何到达条件下均能保证所有作业的平均周转时间全局最小

    非抢占式SJF在同时到达等特定条件下具有最优性，但不能推广到所有到达条件。

### 自测 5 { #self-5 }

作业8:00到达系统，估计运行时间为1h。若从10:00开始执行该作业，其响应比为（ ）。

*来源：2022年宣城校区A卷第4题、2022年B卷第3题*

- A. 2
- B. 1
- C. 3
- D. 0.5

??? note "展开答案"

    **参考答案：** C · 3

    等待时间为2小时，响应比为(2+1)/1=3。

### 自测 6 { #self-6 }

三个进程A、B、C分别在0、1、2时刻到达，服务时间分别为6、3、1。采用非抢占式SPF，执行顺序为（ ）。

*来源：SPF调度顺序变式*

- A. C→B→A
- B. A→C→B
- C. A→B→C
- D. B→C→A

??? note "展开答案"

    **参考答案：** B · A→C→B

    时刻0只有A到达，必须先执行A。时刻6时B、C均已到达，C的服务时间更短，因此顺序为A、C、B。

### 自测 7 { #self-7 }

沿用第6题数据，若采用FCFS，三个进程的平均周转时间为（ ）。

*来源：FCFS计算变式*

- A. 22/3
- B. 20/3
- C. 8
- D. 6

??? note "展开答案"

    **参考答案：** A · 22/3

    甘特图为A:0～6，B:6～9，C:9～10。周转时间为6、8、8，平均为22/3。

### 自测 8 { #self-8 }

沿用第6题数据，采用非抢占式SPF时，三个进程的平均带权周转时间为（ ）。

*来源：SPF计算变式*

- A. 2
- B. 3
- C. 7/3
- D. 28/9

??? note "展开答案"

    **参考答案：** B · 3

    SPF顺序A、C、B，完成时间分别为6、7、10。A、B、C的带权周转时间分别为6/6=1、(10−1)/3=3、(7−2)/1=5，平均为3。

### 自测 9 { #self-9 }

HRRN调度时，当前有A、B、C三个候选作业，等待时间分别为8、3、6，服务时间分别为4、1、3，应选择哪个作业？

*来源：PPT第203页计算变式*

- A. A
- B. C
- C. B
- D. 三者响应比相同

??? note "展开答案"

    **参考答案：** C · B

    A的响应比为3，B为4，C为3，因此B的响应比最高。

### 自测 10 { #self-10 }

三个同时到达的作业执行时间分别为T1、T2、T3，且T1<T2<T3。单道系统采用SJF时，平均周转时间为（ ）。

*来源：2022年B卷 · 选择题第5题*

- A. (T1+T2+T3)/3
- B. (T1+2T2+3T3)/3
- C. T1+T2+T3
- D. (3T1+2T2+T3)/3

??? note "展开答案"

    **参考答案：** D · (3T1+2T2+T3)/3

    三个完成时间分别为T1、T1+T2、T1+T2+T3。到达时刻相同，求和后除以3即可。

### 自测 11 { #self-11 }

【错题复测】操作系统因内存空间不足，将一个已经创建且处于阻塞态的进程换出到外存。这属于（ ）。

*来源：上一节第4题变式*

- A. 高级调度
- B. 中级调度
- C. 低级调度
- D. 设备调度

??? note "展开答案"

    **参考答案：** B · 中级调度

    已经创建的进程在内存与外存之间换入换出，属于中级调度。

### 自测 12 { #self-12 }

【错题复测】下列哪一项属于面向用户的调度性能准则？

*来源：上一节第10题变式*

- A. 系统吞吐量高
- B. CPU利用率高
- C. 资源利用均衡
- D. 响应时间快

??? note "展开答案"

    **参考答案：** D · 响应时间快

    响应时间、周转时间和截止时间属于面向用户的准则，其余三个属于面向系统的准则。


下一节：[**优先权调度、倒置与继承**](schedule-priority.md)

*讲解整理自《开始操作系统复习》“第三章第二节：FCFS、SJF 与高响应比优先调度算法”。课件页码沿用阅读版合订本。*
