---
title: RR 时间片轮转与多级反馈队列
course: 操作系统
kind: knowledge
---

# RR 时间片轮转与多级反馈队列

[返回本章速查](../scheduling.md) · [资料与覆盖](../sources.md)

## 时间片轮转调度算法（RR）

Round Robin，主要用于分时系统的进程调度。

基本思想：将就绪进程按 FCFS 原则排列，每次将 CPU 分配给队首进程，使其最多执行一个时间片（Time Slice）。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 160" role="img" aria-label="队首为 B，队尾为 D。A 用完时间片后若仍未完成，则排到 D 的后面。">
    <defs>
      <marker id="schedule-rr-mfq-0-rrarr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <text x="100" y="17" font-size="12" text-anchor="middle" fill="currentColor">就绪队列</text>
    <rect x="5" y="29" width="58" height="39" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="34" y="53" font-size="13" text-anchor="middle" fill="currentColor">D</text>
    <rect x="70" y="29" width="58" height="39" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="99" y="53" font-size="13" text-anchor="middle" fill="currentColor">C</text>
    <rect x="135" y="29" width="58" height="39" rx="4" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="164" y="53" font-size="13" text-anchor="middle" fill="currentColor">B</text>
    <path d="M194 48 H248" stroke="#8191A3" stroke-width="1.5" marker-end="url(#schedule-rr-mfq-0-rrarr)"/>
    <rect x="249" y="29" width="86" height="39" rx="4" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="292" y="53" font-size="12" text-anchor="middle" fill="currentColor">CPU：A</text>
    <path d="M292 68 V110 H34 V68" stroke="#8191A3" stroke-width="1.5" fill="none" marker-end="url(#schedule-rr-mfq-0-rrarr)"/>
    <text x="165" y="103" font-size="11" text-anchor="middle" fill="currentColor">时间片用完且未完成：返回队尾</text>
    <path d="M335 48 H339 V140 H292" stroke="#29966D" fill="none" marker-end="url(#schedule-rr-mfq-0-rrarr)"/>
    <text x="285" y="144" font-size="11" text-anchor="end" fill="currentColor">执行完毕：退出</text>
  </svg>
  <figcaption>队首为 B，队尾为 D。A 用完时间片后若仍未完成，则排到 D 的后面。</figcaption>
</figure>

RR 调度有以下规则：

- 新到达的进程进入就绪队列尾部。
- 时间片用完但进程未完成，由时钟中断触发调度，进程返回就绪队列尾部。
- 进程提前完成或阻塞，则立即释放 CPU，不必等待时间片用完。
- 新进程到达时，通常不会直接抢占正在执行且尚未用完时间片的进程。

因此，RR 属于抢占式调度算法。其抢占依据是时间片，而不是进程服务时间或优先权。

课件还将时间片分为固定时间片和可变时间片两种，计算题一般采用固定时间片。

## 时间片大小的选择

对应 PPT 第207页。

设就绪队列中有 n 个持续参与轮转的进程，时间片为 q，忽略调度及切换开销，则一轮调度时间为：

$$
\boxed{T=nq}
$$

课件用这一公式说明时间片大小与最大响应时间之间的关系。

例如，5 个进程各运行 20 ms，每次切换消耗 1 ms。课件模型的一轮时间是 5 × 20 = 100 ms。若一轮计入 5 次切换，则为 105 ms，有效执行时间占 100/105 ≈ 95.2%。

假设所有进程均用完整时间片，每轮发生 n 次切换。切换开销模型为辅助理解而补充。

| 时间片大小 | 后果 |
|---|---|
| 过大 | 响应时间延长，算法逐渐退化为 FCFS |
| 过小 | 进程切换过于频繁，系统开销增加 |
| 适中 | 兼顾交互响应速度与 CPU 有效利用率 |

注意，$nq$ 是理想情况下的一轮轮转时间。若 n 个进程同时到达，排在最后的进程首次获得 CPU 前实际等待的是 $(n-1)q$，两者不要混淆。

## RR 调度计算题

下面是自编计算例题，延续前几节的计算方式。

假设时间片 q = 2，忽略切换开销。

| 进程 | 到达时间 | 服务时间 |
|---|---:|---:|
| A | 0 | 7 |
| B | 1 | 4 |
| C | 4 | 2 |

若新进程恰好在时间片结束时到达，本例约定新到达进程先入队，再将用完时间片的进程放回队尾。考试若有其他约定，应以题意为准。

### 就绪队列变化

<div class="lesson-lab" data-lesson-steps aria-label="RR 调度逐步推演">
  <p><strong>RR 调度逐步推演</strong>。依次查看当时的就绪队列与 CPU 时间线。</p>
<div class="lesson-gantt" aria-label="CPU 时间线"><span style="flex-grow:2">A<small>0–2</small></span><span style="flex-grow:2">B<small>2–4</small></span><span style="flex-grow:2">A<small>4–6</small></span><span style="flex-grow:2">C<small>6–8</small></span><span style="flex-grow:2">B<small>8–10</small></span><span style="flex-grow:2">A<small>10–12</small></span><span style="flex-grow:1">A<small>12–13</small></span></div>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p><strong>0–2：CPU 执行 A</strong></p><div>就绪队列（队首在左）：<div class="lesson-pills"><span>A</span></div></div><p>本步开始时剩余服务时间：A 7、B 4、C 2。</p><p>只有A到达，A执行2个单位。B在时刻1进入就绪队列。</p></div>
  <div class="lesson-step" data-step><p><strong>2–4：CPU 执行 B</strong></p><div>就绪队列（队首在左）：<div class="lesson-pills"><span>B</span><span>A</span></div></div><p>本步开始时剩余服务时间：A 5、B 4、C 2。</p><p>A用完时间片，排在B后面。B开始运行。</p></div>
  <div class="lesson-step" data-step><p><strong>4–6：CPU 执行 A</strong></p><div>就绪队列（队首在左）：<div class="lesson-pills"><span>A</span><span>C</span><span>B</span></div></div><p>本步开始时剩余服务时间：A 5、B 2、C 2。</p><p>C到达，随后B返回队尾。A处于队首。</p></div>
  <div class="lesson-step" data-step><p><strong>6–8：CPU 执行 C</strong></p><div>就绪队列（队首在左）：<div class="lesson-pills"><span>C</span><span>B</span><span>A</span></div></div><p>本步开始时剩余服务时间：A 3、B 2、C 2。</p><p>A返回队尾，C执行并完成。</p></div>
  <div class="lesson-step" data-step><p><strong>8–10：CPU 执行 B</strong></p><div>就绪队列（队首在左）：<div class="lesson-pills"><span>B</span><span>A</span></div></div><p>本步开始时剩余服务时间：A 3、B 2、C 0。</p><p>B继续执行剩余的2个时间单位并完成。</p></div>
  <div class="lesson-step" data-step><p><strong>10–12：CPU 执行 A</strong></p><div>就绪队列（队首在左）：<div class="lesson-pills"><span>A</span></div></div><p>本步开始时剩余服务时间：A 3、B 0、C 0。</p><p>A执行一个时间片，剩余1个单位。</p></div>
  <div class="lesson-step" data-step><p><strong>12–13：CPU 执行 A</strong></p><div>就绪队列（队首在左）：<div class="lesson-pills"><span>A</span></div></div><p>本步开始时剩余服务时间：A 1、B 0、C 0。</p><p>只有A尚未完成，继续运行1个时间单位。</p></div>
</div>

### 周转时间计算

最终执行顺序：

A → B → A → C → B → A → A

| 进程 | 到达 | 完成 | 周转时间 | 带权周转时间 |
|---|---:|---:|---:|---:|
| A | 0 | 13 | 13 | 13/7 |
| B | 1 | 10 | 9 | 9/4 |
| C | 4 | 8 | 4 | 2 |

$$
\overline T=\frac{13+9+4}{3}\approx\boxed{8.67}
$$

$$
\overline W=\frac{\frac{13}{7}+\frac94+2}{3}
\approx\boxed{2.04}
$$

RR 计算题最容易出现的错误，是将某次时间片结束时刻当作进程完成时刻。只有剩余服务时间变为0，才代表该进程真正完成。

## 多级反馈队列调度算法（MFQ）

Multilevel Feedback Queue，也常简写为 MLFQ。对应 PPT 第208～210页。

MFQ 将优先权调度与时间片轮转结合起来，并根据进程实际运行情况动态调整其所在队列。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 283" role="img" aria-label="三级反馈队列示例：Q1 优先级最高、时间片最小；Q3 优先级最低、时间片最大。具体时间片数值由题目决定。">
    <defs>
      <marker id="schedule-rr-mfq-208-0-mfqa" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <text x="102" y="14" font-size="11" text-anchor="middle" fill="currentColor">新创建的进程</text>
    <path d="M102 20 V41" stroke="#8191A3" marker-end="url(#schedule-rr-mfq-208-0-mfqa)"/>
    <rect x="5" y="42" width="204" height="58" rx="5" fill="#4D85D4" fill-opacity="0.16" stroke="#4D85D4" stroke-opacity=".7"/>
    <text x="15" y="58" font-size="11" font-weight="bold" fill="currentColor">Q1 · 时间片 = 2</text>
    <rect x="15" y="65" width="41" height="24" rx="3" fill="#4D85D4" fill-opacity=".24" stroke="#8191A3" stroke-opacity=".6"/>
    <rect x="61" y="65" width="41" height="24" rx="3" fill="#4D85D4" fill-opacity=".24" stroke="#8191A3" stroke-opacity=".6"/>
    <rect x="107" y="65" width="41" height="24" rx="3" fill="#4D85D4" fill-opacity=".24" stroke="#8191A3" stroke-opacity=".6"/>
    <rect x="153" y="65" width="41" height="24" rx="3" fill="#888888" fill-opacity=".05" stroke="#8191A3" stroke-opacity=".6"/>
    <path d="M209 71 L267 158" stroke="#8191A3" stroke-width="1.4" marker-end="url(#schedule-rr-mfq-208-0-mfqa)" fill="none"/>
    <path d="M102 100 V129" stroke="#C18845" stroke-width="1.5" marker-end="url(#schedule-rr-mfq-208-0-mfqa)"/>
    <text x="110" y="118" font-size="9" fill="currentColor">用完时间片未完成，降级</text>
    <rect x="5" y="129" width="204" height="58" rx="5" fill="#4D85D4" fill-opacity="0.115" stroke="#4D85D4" stroke-opacity=".7"/>
    <text x="15" y="145" font-size="11" font-weight="bold" fill="currentColor">Q2 · 时间片 = 4</text>
    <rect x="15" y="152" width="41" height="24" rx="3" fill="#4D85D4" fill-opacity=".24" stroke="#8191A3" stroke-opacity=".6"/>
    <rect x="61" y="152" width="41" height="24" rx="3" fill="#4D85D4" fill-opacity=".24" stroke="#8191A3" stroke-opacity=".6"/>
    <rect x="107" y="152" width="41" height="24" rx="3" fill="#888888" fill-opacity=".05" stroke="#8191A3" stroke-opacity=".6"/>
    <rect x="153" y="152" width="41" height="24" rx="3" fill="#888888" fill-opacity=".05" stroke="#8191A3" stroke-opacity=".6"/>
    <path d="M209 158 L267 158" stroke="#8191A3" stroke-width="1.4" marker-end="url(#schedule-rr-mfq-208-0-mfqa)" fill="none"/>
    <path d="M102 187 V216" stroke="#C18845" stroke-width="1.5" marker-end="url(#schedule-rr-mfq-208-0-mfqa)"/>
    <text x="110" y="205" font-size="9" fill="currentColor">用完时间片未完成，降级</text>
    <rect x="5" y="216" width="204" height="58" rx="5" fill="#4D85D4" fill-opacity="0.07" stroke="#4D85D4" stroke-opacity=".7"/>
    <text x="15" y="232" font-size="11" font-weight="bold" fill="currentColor">Q3 · 时间片 = 8</text>
    <rect x="15" y="239" width="41" height="24" rx="3" fill="#4D85D4" fill-opacity=".24" stroke="#8191A3" stroke-opacity=".6"/>
    <rect x="61" y="239" width="41" height="24" rx="3" fill="#888888" fill-opacity=".05" stroke="#8191A3" stroke-opacity=".6"/>
    <rect x="107" y="239" width="41" height="24" rx="3" fill="#888888" fill-opacity=".05" stroke="#8191A3" stroke-opacity=".6"/>
    <rect x="153" y="239" width="41" height="24" rx="3" fill="#888888" fill-opacity=".05" stroke="#8191A3" stroke-opacity=".6"/>
    <path d="M209 245 L267 158" stroke="#8191A3" stroke-width="1.4" marker-end="url(#schedule-rr-mfq-208-0-mfqa)" fill="none"/>
    <rect x="268" y="136" width="68" height="45" rx="5" fill="#29966D" fill-opacity=".17" stroke="#29966D"/>
    <text x="302" y="163" font-size="13" text-anchor="middle" font-weight="bold" fill="currentColor">CPU</text>
    <path d="M170 274 H30 V265" stroke="#8191A3" fill="none" marker-end="url(#schedule-rr-mfq-208-0-mfqa)"/>
    <text x="100" y="282" font-size="9" text-anchor="middle" fill="currentColor">末级队列内部轮转</text>
  </svg>
  <figcaption>三级反馈队列示例：Q1 优先级最高、时间片最小；Q3 优先级最低、时间片最大。具体时间片数值由题目决定。</figcaption>
</figure>

### 六条调度规则（必记）

| 规则 | 内容 |
|---|---|
| 队列设置 | 设置多个不同优先级的就绪队列 |
| 时间片 | 优先级越高，时间片越小 |
| 新进程 | 首先进入第一级队列末尾 |
| 降级机制 | 用完时间片仍未完成，进入下一级队列末尾 |
| 抢占机制 | 高优先级队列中的进程可以抢占低优先级队列中的运行进程 |
| 最后一级 | 采用时间片轮转方式运行 |

只有前面所有高优先级队列均为空，才会调度当前低优先级队列中的进程。

### 区分降级与抢占

这是 MFQ 计算题最重要的区别。

| 情况 | 运行进程的处理方式 |
|---|---|
| 用完当前时间片，尚未完成 | 降入下一级队列末尾 |
| 时间片未用完，被高优先级进程抢占 | 返回原队列末尾 |
| 已经处于最后一级，用完时间片 | 返回最后一级队列末尾 |
| 执行完成 | 退出系统 |

**被抢占不等于用完时间片，因此不一定需要降级。**

课件第208页明确规定，被高优先级进程抢占的运行进程应返回原所在队列末尾。

## MFQ 调度计算题

假设系统有三级队列，时间片分别为2、4、8，Q1 优先级最高。

| 进程 | 到达时间 | 服务时间 |
|---|---:|---:|
| A | 0 | 9 |
| B | 1 | 3 |
| C | 5 | 1 |

本例约定被抢占的进程保留当前级别尚未用完的时间片。课件没有明确规定这项细节，考试应以具体题目为准。

<div class="lesson-lab" data-lesson-steps aria-label="多级反馈队列逐步推演">
  <p><strong>多级反馈队列逐步推演</strong>。依次查看当时的就绪队列与 CPU 时间线。</p>
<div class="lesson-gantt" aria-label="CPU 时间线"><span style="flex-grow:2">A<small>0–2</small></span><span style="flex-grow:2">B<small>2–4</small></span><span style="flex-grow:1">A<small>4–5</small></span><span style="flex-grow:1">C<small>5–6</small></span><span style="flex-grow:1">B<small>6–7</small></span><span style="flex-grow:3">A<small>7–10</small></span><span style="flex-grow:3">A<small>10–13</small></span></div>
  <div class="lesson-controls" hidden>
    <button type="button" data-previous>上一步</button>
    <button type="button" data-next>下一步</button>
    <button type="button" data-play>播放</button>
    <button type="button" data-reset>重置</button>
    <output data-progress aria-live="polite"></output>
  </div>
  <div class="lesson-step" data-step><p><strong>0–2：CPU 执行 A</strong></p><div>Q1（时间片 2）：<div class="lesson-pills"><span>A</span></div></div><div>Q2（时间片 4）：空</div><div>Q3（时间片 8）：空</div><p>A在Q1执行2个单位，剩余7，降入Q2。</p></div>
  <div class="lesson-step" data-step><p><strong>2–4：CPU 执行 B</strong></p><div>Q1（时间片 2）：<div class="lesson-pills"><span>B</span></div></div><div>Q2（时间片 4）：<div class="lesson-pills"><span>A</span></div></div><div>Q3（时间片 8）：空</div><p>B在Q1执行2个单位，剩余1，降入Q2队尾。</p></div>
  <div class="lesson-step" data-step><p><strong>4–5：CPU 执行 A</strong></p><div>Q1（时间片 2）：空</div><div>Q2（时间片 4）：<div class="lesson-pills"><span>A</span><span>B</span></div></div><div>Q3（时间片 8）：空</div><p>Q1为空，A在Q2运行。时刻5，C到达Q1并抢占A。A返回Q2队尾。</p></div>
  <div class="lesson-step" data-step><p><strong>5–6：CPU 执行 C</strong></p><div>Q1（时间片 2）：<div class="lesson-pills"><span>C</span></div></div><div>Q2（时间片 4）：<div class="lesson-pills"><span>B</span><span>A</span></div></div><div>Q3（时间片 8）：空</div><p>C在Q1执行1个单位，提前完成。</p></div>
  <div class="lesson-step" data-step><p><strong>6–7：CPU 执行 B</strong></p><div>Q1（时间片 2）：空</div><div>Q2（时间片 4）：<div class="lesson-pills"><span>B</span><span>A</span></div></div><div>Q3（时间片 8）：空</div><p>B位于Q2队首，执行剩余的1个单位并完成。</p></div>
  <div class="lesson-step" data-step><p><strong>7–10：CPU 执行 A</strong></p><div>Q1（时间片 2）：空</div><div>Q2（时间片 4）：<div class="lesson-pills"><span>A</span></div></div><div>Q3（时间片 8）：空</div><p>A继续使用Q2剩余的3个时间单位。仍剩3个服务时间单位，降入Q3。</p></div>
  <div class="lesson-step" data-step><p><strong>10–13：CPU 执行 A</strong></p><div>Q1（时间片 2）：空</div><div>Q2（时间片 4）：空</div><div>Q3（时间片 8）：<div class="lesson-pills"><span>A</span></div></div><p>A在Q3继续运行3个单位，完成。</p></div>
</div>

特别注意时刻5：A 被 C 抢占后返回 Q2 队尾，而不是降入 Q3。因此 C 完成后，先执行 B，再继续执行 A。

最终计算结果：

| 进程 | 完成时间 | 周转时间 | 带权周转时间 |
|---|---:|---:|---:|
| A | 13 | 13 | 13/9 |
| B | 7 | 6 | 2 |
| C | 6 | 1 | 1 |

$$
\overline T=\frac{13+6+1}{3}\approx\boxed{6.67}
$$

$$
\overline W=\frac{\frac{13}{9}+2+1}{3}
\approx\boxed{1.48}
$$

## MFQ 的特点及各算法比较

对应 PPT 第210页。

MFQ 不需要事先估计进程的执行时间，可以根据进程实际运行情况调整其优先级。

| 用户类型 | MFQ 的处理效果 |
|---|---|
| 终端交互型用户 | 优先在第一级队列执行，响应快 |
| 短批处理作业用户 | 通常在前几级队列完成，周转时间短 |
| 长批处理作业用户 | 逐级降入低优先级队列，最终采用轮转方式 |

课件强调 MFQ 可以照顾不同类型的用户。不过，严格优先级的 MFQ 在高优先级进程持续到达时，低优先级进程仍可能饥饿。实际实现可以通过周期性提升优先级等机制改善这一问题。

### 六种普通调度算法总表

| 算法 | 选择依据 | 主要特点 |
|---|---|---|
| FCFS | 到达顺序 | 简单，不利于短作业 |
| SJF/SPF | 服务时间最短 | 有利于短作业 |
| HRRN | 响应比最高 | 兼顾长短作业 |
| FPF | 优先权最高 | 可反映任务紧迫程度 |
| RR | 队首进程、时间片 | 适合分时系统 |
| MFQ | 多级优先队列 | 综合调度性能较好 |

---

## 原作业与本校往年题

第三章原作业第13题
**1. 在时间片轮转法中，应如何确定时间片的大小？**

??? note "展开讲解或参考解"

    时间片大小应根据系统要求的响应时间、就绪进程数量及系统处理能力确定。

    时间片过大，会使响应时间延长，算法趋近于 FCFS；时间片过小，会导致进程切换频繁，增加系统开销。因此，应在满足响应时间要求的前提下，选择适当的时间片。

    忽略切换开销时，有 $T=nq$。

    得分关键词：响应时间、进程数量、系统开销、时间片过大与过小的影响。

2021—2022学年B卷 · 简答题第2题（5分）
**2. 请简要解释进程调度的多级反馈队列调度算法。**

??? note "展开讲解或参考解"

    （1）设置多个优先级不同的就绪队列，优先级越高，时间片越小。

    （2）新进程首先进入第一级队列，按FCFS原则排队。

    （3）进程用完时间片仍未完成，则进入下一级队列末尾，最后一级采用时间片轮转。

    （4）只有高优先级队列均为空时，才调度低优先级队列；高优先级进程可抢占低优先级进程。

    这四点即可作为考试简答答案，无须写出完整的计算实例。

2014—2015学年A卷判断题第4题、2022—2023学年A卷判断题第3题
**3. 多级反馈队列调度算法中，通常进程的优先级越高，分到的时间片越小。**

??? note "展开讲解或参考解"

    答案：正确。

    MFQ 对高优先级队列设置较小的时间片，以提高响应速度；低优先级队列时间片较大，以减少长进程频繁切换的开销。

## 考前速记

| 知识点 | 核心结论 |
|---|---|
| RR | 队首进程执行一个时间片 |
| 时间片过大 | 退化为FCFS |
| 时间片过小 | 切换开销过大 |
| 一轮轮转时间 | T=nq，忽略切换开销 |
| MFQ时间片 | 优先级越高，时间片越小 |
| 新进程 | 第一级队列末尾 |
| 时间片用完未完成 | 降入下一级 |
| 被高优先级进程抢占 | 返回原队列末尾 |
| 最后一级队列 | RR调度 |
| MFQ优势 | 不需要预先估计服务时间 |

### 补充例题：时间片结束时的入队顺序

<figure class="lesson-visual">
  <strong>时间片轮转：先完成 B，再完成 C</strong>
  <svg viewBox="0 0 340 74" role="img" aria-label="时间片轮转：先完成 B，再完成 C">
    <rect x="14" y="8" width="78" height="32" rx="2" fill="#4D85D4"/>
    <text x="53" y="28" font-size="12" text-anchor="middle" fill="white">A</text>
    <text x="14" y="58" font-size="11" text-anchor="middle" fill="currentColor">0</text>
    <rect x="92" y="8" width="78" height="32" rx="2" fill="#8191A3"/>
    <text x="131" y="28" font-size="12" text-anchor="middle" fill="white">B</text>
    <text x="92" y="58" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="170" y="8" width="78" height="32" rx="2" fill="#4D85D4"/>
    <text x="209" y="28" font-size="12" text-anchor="middle" fill="white">A</text>
    <text x="170" y="58" font-size="11" text-anchor="middle" fill="currentColor">4</text>
    <rect x="248" y="8" width="39" height="32" rx="2" fill="#8191A3"/>
    <text x="267.5" y="28" font-size="12" text-anchor="middle" fill="white">B</text>
    <text x="248" y="58" font-size="11" text-anchor="middle" fill="currentColor">6</text>
    <rect x="287" y="8" width="39" height="32" rx="2" fill="#29966D"/>
    <text x="306.5" y="28" font-size="12" text-anchor="middle" fill="white">C</text>
    <text x="287" y="58" font-size="11" text-anchor="middle" fill="currentColor">7</text>
    <text x="326" y="58" font-size="11" text-anchor="middle" fill="currentColor">8</text>
  </svg>
  <figcaption>另一个时间片轮转例题中，已有等待进程 B 在 C 之前入队。</figcaption>
</figure>

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

分时系统中，常用的进程调度算法为（ ）。

*来源：2021—2022学年B卷、2022—2023学年A卷 · 选择题第5题*

- A. 先来先服务
- B. 优先权调度算法
- C. 时间片轮转
- D. 短进程优先

??? note "展开答案"

    **参考答案：** C · 时间片轮转

    RR使各就绪进程轮流获得处理机，适合分时系统的交互响应要求。

### 自测 2 { #self-2 }

在时间片轮转调度中，若时间片设置得过大，则该算法将逐渐趋近于（ ）。

*来源：原作业第13题变式*

- A. FCFS
- B. SJF
- C. HRRN
- D. SRTF

??? note "展开答案"

    **参考答案：** A · FCFS

    当时间片足够大时，进程通常能在一个时间片内完成，实际执行顺序便接近FCFS。

### 自测 3 { #self-3 }

时间片设置得过小，最直接的不利影响是（ ）。

*来源：PPT第207页*

- A. 所有长进程必然死锁
- B. 进程不再具有并发性
- C. 新进程不能进入就绪队列
- D. 进程切换频繁，系统开销增大

??? note "展开答案"

    **参考答案：** D · 进程切换频繁，系统开销增大

    时间片过小会使上下文切换更加频繁，减少CPU有效执行任务的时间。

### 自测 4 { #self-4 }

在按时间片轮转的系统中，时间片未用完不会发生进程调度。

*来源：2021—2022学年B卷 · 判断题第2题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    进程提前完成或主动阻塞时，即使时间片尚未用完，也会释放CPU并触发调度。

### 自测 5 { #self-5 }

系统中有20个持续轮转的进程，时间片为15ms，忽略切换开销。按课件公式T=nq，一轮调度时间为（ ）。

*来源：PPT第207页计算变式*

- A. 15ms
- B. 285ms
- C. 300ms
- D. 35ms

??? note "展开答案"

    **参考答案：** C · 300ms

    T=20×15=300ms。285ms是在全部同时到达的情况下，最后一个进程首次获得CPU前的等待时间。

### 自测 6 { #self-6 }

三个进程A、B、C的到达时间分别为0、1、3，服务时间分别为5、2、1。采用RR调度，时间片为2，执行顺序为（ ）。

*来源：RR调度计算变式*

- A. A→B→A→C→A
- B. A→B→C→A→A
- C. A→C→B→A
- D. A→A→B→C→A

??? note "展开答案"

    **参考答案：** A · A→B→A→C→A

    甘特图为A(0～2)、B(2～4)、A(4～6)、C(6～7)、A(7～8)。C到达时A已经在就绪队列中等待，因此A先于C获得CPU。

### 自测 7 { #self-7 }

沿用第6题的数据，三个进程的平均周转时间为（ ）。

*来源：RR周转时间计算*

- A. 8
- B. 4
- C. 6
- D. 5

??? note "展开答案"

    **参考答案：** D · 5

    A、B、C的完成时间分别为8、4、7，周转时间分别为8、3、4，平均为(8+3+4)/3=5。

### 自测 8 { #self-8 }

多级反馈队列调度算法中，通常进程的优先级越高，分到的时间片越小。

*来源：2014—2015学年A卷、2022—2023学年A卷 · 判断题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    MFQ通常为高优先级队列分配较短的时间片，为低优先级队列分配较长的时间片。

### 自测 9 { #self-9 }

按照老师课件中的MFQ算法，新创建的进程首先进入（ ）。

*来源：PPT第209页*

- A. 优先级最低的队列
- B. 任意空闲队列
- C. 优先级最高的队列末尾
- D. 优先级最高的队列队首

??? note "展开答案"

    **参考答案：** C · 优先级最高的队列末尾

    新进程首先进入第一级队列末尾，按照FCFS原则排队。

### 自测 10 { #self-10 }

MFQ系统中，进程A正在第二级队列运行，时间片尚未用完，此时新的进程B进入第一级队列。进程A应该（ ）。

*来源：PPT第208页*

- A. 继续运行，直到用完时间片
- B. 被抢占并返回第二级队列末尾
- C. 被抢占并进入第三级队列
- D. 直接进入阻塞态

??? note "展开答案"

    **参考答案：** B · 被抢占并返回第二级队列末尾

    PPT第208页规定，高优先级进程可以抢占低优先级进程，被抢占的进程返回原所在队列末尾，而不是降级。

### 自测 11 { #self-11 }

三级MFQ的时间片分别为2、4、8。只有一个服务时间为9的进程进入系统，无其他进程到达。该进程在哪一级队列完成？

*来源：MFQ降级机制计算变式*

- A. 第一级
- B. 第二级
- C. 无法完成
- D. 第三级

??? note "展开答案"

    **参考答案：** D · 第三级

    在第一级执行2，第二级执行4，还剩9−2−4=3，因此在第三级完成。

### 自测 12 { #self-12 }

多级反馈队列调度算法相对于短作业优先算法的一项重要优势是（ ）。

*来源：PPT第210页*

- A. 不需要事先估计进程的执行时间
- B. 完全没有进程切换开销
- C. 所有进程均具有固定优先级
- D. 在所有情况下都能保证平均周转时间全局最小

??? note "展开答案"

    **参考答案：** A · 不需要事先估计进程的执行时间

    MFQ根据进程实际占用时间片的情况调整队列，不需要像SJF那样预先估计服务时间。


下一节：[**实时调度、EDF 和 LLF**](schedule-real-time.md)

*讲解整理自《开始操作系统复习》“第三章第四节：时间片轮转 RR 与多级反馈队列 MFQ”。课件页码沿用阅读版合订本。*
