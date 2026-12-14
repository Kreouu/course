---
title: 页面置换算法与缺页次数
course: 操作系统
kind: knowledge
---

# 页面置换算法与缺页次数

[返回本章速查](../memory.md) · [资料与覆盖](../sources.md)

## 四种页面置换算法

当发生缺页且没有可用页框时，需要选择一个已经驻留内存的页面将其淘汰。

| 算法 | 淘汰对象 | 判断依据 |
|---|---|---|
| OPT | 未来最久不使用的页面 | 未来访问顺序 |
| FIFO | 最早装入内存的页面 | 装入时间 |
| LRU | 最近最久未访问的页面 | 历史访问时间 |
| CLOCK | 循环扫描中访问位为0的页面 | 访问位 A |

假设三个页框依次装入页面1、2、3，随后再次访问页面1。此时访问页面4，必须淘汰一个页面。

| 算法 | 淘汰页 | 理由 | 替换后的驻留页 |
| --- | --- | --- | --- |
| FIFO | 1 | 1 最早装入，命中也不更新装入顺序 | 4、2、3 |
| LRU | 2 | 1 刚被访问过，2 距离上次使用最久 | 1、4、3 |
| OPT | 2 | 若未来依次访问 3、1、2，2 的下一次访问最远 | 1、4、3 |

OPT 无法在一般实际运行环境中精确实现，因为无法预知未来的页面访问序列，主要作为评价其他算法的理论标准。

FIFO 实现简单，但忽视页面的访问频率和近期使用情况。

LRU 基于局部性原理。课件介绍了两种实现方案：

- 栈实现：每次访问页面，将其移至栈顶，淘汰栈底页面。
- 移位寄存器实现：访问时最高位置1，定期右移，淘汰寄存器数值最小的页面。这是对 LRU 的近似实现。

**FIFO 命中时不更新队列顺序，LRU 命中时必须更新访问顺序。**

## CLOCK 置换算法

CLOCK 又称时钟置换算法、最近未用算法的一种实现。PPT第355页列出了该算法，但后续没有独立展开，这里补充基本实现。

每个页面设置访问位 A，所有页框组成循环链表。

扫描规则：

- A=0：淘汰该页面。
- A=1：将其置0，继续扫描下一个页面。
- 新调入页面或页面被访问时，将 A 置1。

CLOCK 扫描示例
访问新页面4，初始指针指向页面1。

<div class="lesson-lab" data-lesson-steps aria-label="CLOCK 扫描示例">
<div class="lesson-controls" hidden>
  <button type="button" data-previous>上一步</button>
  <button type="button" data-next>下一步</button>
  <button type="button" data-play>播放</button>
  <button type="button" data-reset>重置</button>
  <output data-progress aria-live="polite"></output>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <svg viewBox="0 0 300 200" role="img" aria-label="CLOCK 置换算法">
    <circle cx="150" cy="98" r="66" stroke="#8191A3" stroke-dasharray="5 4" fill="none"/>
    <circle cx="150" cy="34" r="34" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="150" y="31" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">P1</text>
    <text x="150" y="49" font-size="12" text-anchor="middle" fill="currentColor">A="1"</text>
    <circle cx="216" cy="139" r="34" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="216" y="136" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">P2</text>
    <text x="216" y="154" font-size="12" text-anchor="middle" fill="currentColor">A="0"</text>
    <circle cx="84" cy="139" r="34" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="84" y="136" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">P3</text>
    <text x="84" y="154" font-size="12" text-anchor="middle" fill="currentColor">A="1"</text>
    <path d="M150 98 L150 70" stroke="#C18845" stroke-width="3" stroke-linecap="round"/>
    <circle cx="150" cy="98" r="5" fill="#C18845"/>
  </svg>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <svg viewBox="0 0 300 200" role="img" aria-label="CLOCK 置换算法">
    <circle cx="150" cy="98" r="66" stroke="#8191A3" stroke-dasharray="5 4" fill="none"/>
    <circle cx="150" cy="34" r="34" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="150" y="31" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">P1</text>
    <text x="150" y="49" font-size="12" text-anchor="middle" fill="currentColor">A="0"</text>
    <circle cx="216" cy="139" r="34" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="216" y="136" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">P2</text>
    <text x="216" y="154" font-size="12" text-anchor="middle" fill="currentColor">A="0"</text>
    <circle cx="84" cy="139" r="34" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="84" y="136" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">P3</text>
    <text x="84" y="154" font-size="12" text-anchor="middle" fill="currentColor">A="1"</text>
    <path d="M150 98 L187 121" stroke="#C18845" stroke-width="3" stroke-linecap="round"/>
    <circle cx="150" cy="98" r="5" fill="#C18845"/>
  </svg>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <svg viewBox="0 0 300 200" role="img" aria-label="CLOCK 置换算法">
    <circle cx="150" cy="98" r="66" stroke="#8191A3" stroke-dasharray="5 4" fill="none"/>
    <circle cx="150" cy="34" r="34" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="150" y="31" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">P1</text>
    <text x="150" y="49" font-size="12" text-anchor="middle" fill="currentColor">A="0"</text>
    <circle cx="216" cy="139" r="34" fill="#29966D" fill-opacity=".14" stroke="#29966D"/>
    <text x="216" y="136" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">P4</text>
    <text x="216" y="154" font-size="12" text-anchor="middle" fill="currentColor">A="1"</text>
    <circle cx="84" cy="139" r="34" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="84" y="136" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">P3</text>
    <text x="84" y="154" font-size="12" text-anchor="middle" fill="currentColor">A="1"</text>
    <path d="M150 98 L113 121" stroke="#C18845" stroke-width="3" stroke-linecap="round"/>
    <circle cx="150" cy="98" r="5" fill="#C18845"/>
  </svg>
</figure>
</div>
</div>

CLOCK 不必精确记录每次访问的时间，因此比精确 LRU 更容易实现。

## 缺页次数与置换次数

| 访问情况 | 缺页 | 置换 |
|---|---|---|
| 页面已在内存 | 否 | 否 |
| 页面不在内存，有空闲页框 | 是 | 否 |
| 页面不在内存，无空闲页框 | 是 | 是 |

标准缺页率公式：

$$
\boxed{缺页率=\frac{缺页次数}{总访问次数}\times100\%}
$$

初始页框为空、固定分配 M 个页框且最终全部使用时：

$$
置换次数=缺页次数-M
$$

**注意课件口径：** PPT第362页将缺页率的分子写为“缺页置换次数”，而原作业第13题将初始装入也计入缺页次数。两者容易混淆，因此下面同时给出标准缺页率和仅统计实际置换的比例。

考试时尤其注意“不包括头3次”这样的限定。

## PPT第362页完整例题

进程分配3个物理块，初始为空。页面访问序列：

`7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1`

分别计算 OPT、FIFO、LRU 的缺页率。

每格列出访问结束后的三个页框及本次结果。「填入」和「置换」均计入缺页，「置换」另计实际淘汰次数。

| 步骤 | 访问页 | OPT | FIFO | LRU |
|---:|---:|---|---|---|
| 1 | 7 | 7 · 填入 | 7 · 填入 | 7 · 填入 |
| 2 | 0 | 7 0 · 填入 | 7 0 · 填入 | 7 0 · 填入 |
| 3 | 1 | 7 0 1 · 填入 | 7 0 1 · 填入 | 7 0 1 · 填入 |
| 4 | 2 | 2 0 1 · 置换 | 2 0 1 · 置换 | 2 0 1 · 置换 |
| 5 | 0 | 2 0 1 · 命中 | 2 0 1 · 命中 | 2 0 1 · 命中 |
| 6 | 3 | 2 0 3 · 置换 | 2 3 1 · 置换 | 2 0 3 · 置换 |
| 7 | 0 | 2 0 3 · 命中 | 2 3 0 · 置换 | 2 0 3 · 命中 |
| 8 | 4 | 2 4 3 · 置换 | 4 3 0 · 置换 | 4 0 3 · 置换 |
| 9 | 2 | 2 4 3 · 命中 | 4 2 0 · 置换 | 4 0 2 · 置换 |
| 10 | 3 | 2 4 3 · 命中 | 4 2 3 · 置换 | 4 3 2 · 置换 |
| 11 | 0 | 2 0 3 · 置换 | 0 2 3 · 置换 | 0 3 2 · 置换 |
| 12 | 3 | 2 0 3 · 命中 | 0 2 3 · 命中 | 0 3 2 · 命中 |
| 13 | 2 | 2 0 3 · 命中 | 0 2 3 · 命中 | 0 3 2 · 命中 |
| 14 | 1 | 2 0 1 · 置换 | 0 1 3 · 置换 | 1 3 2 · 置换 |
| 15 | 2 | 2 0 1 · 命中 | 0 1 2 · 置换 | 1 3 2 · 命中 |
| 16 | 0 | 2 0 1 · 命中 | 0 1 2 · 命中 | 1 0 2 · 置换 |
| 17 | 1 | 2 0 1 · 命中 | 0 1 2 · 命中 | 1 0 2 · 命中 |
| 18 | 7 | 7 0 1 · 置换 | 7 1 2 · 置换 | 1 0 7 · 置换 |
| 19 | 0 | 7 0 1 · 命中 | 7 0 2 · 置换 | 1 0 7 · 命中 |
| 20 | 1 | 7 0 1 · 命中 | 7 0 1 · 置换 | 1 0 7 · 命中 |

计算结果：

| 算法 | 缺页次数 | 实际置换次数 | 缺页率 | 置换比例 |
|---|---:|---:|---:|---:|
| OPT | 9 | 6 | 45% | 30% |
| FIFO | 15 | 12 | 75% | 60% |
| LRU | 12 | 9 | 60% | 45% |

<figure class="lesson-visual">
  <strong>OPT</strong>
  <svg viewBox="0 0 350 125" role="img" aria-label="OPT">
    <text x="27" y="14" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="19" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="27" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <text x="27" y="106" font-size="9" text-anchor="middle" fill="#C84646">F</text>
    <text x="43.2" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="35.2" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="43.2" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="35.2" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="43.2" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="43.2" y="106" font-size="9" text-anchor="middle" fill="#C84646">F</text>
    <text x="59.4" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="51.4" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="59.4" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="51.4" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="59.4" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="51.4" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="59.4" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="59.4" y="106" font-size="9" text-anchor="middle" fill="#C84646">F</text>
    <text x="75.6" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="67.6" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="75.6" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="67.6" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="75.6" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="67.6" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="75.6" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="75.6" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="91.8" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="83.8" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="91.8" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="83.8" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="91.8" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="83.8" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="91.8" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="108" y="14" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="100" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="108" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="100" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="108" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="100" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="108" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="108" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="124.19999999999999" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="116.19999999999999" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="124.19999999999999" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="116.19999999999999" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="124.19999999999999" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="116.19999999999999" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="124.19999999999999" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="140.39999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="132.39999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="140.39999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="132.39999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="140.39999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="132.39999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="140.39999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="140.39999999999998" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="156.6" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="148.6" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="156.6" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="148.6" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="156.6" y="60" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="148.6" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="156.6" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="172.79999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="164.79999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="172.79999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="164.79999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="172.79999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="164.79999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="172.79999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="189" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="181" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="189" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="181" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="189" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="181" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="189" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="189" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="205.2" y="14" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="197.2" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="205.2" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="197.2" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="205.2" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="197.2" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="205.2" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="221.39999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="213.39999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="221.39999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="213.39999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="221.39999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="213.39999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="221.39999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="237.6" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="229.6" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="237.6" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="229.6" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="237.6" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="229.6" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="237.6" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="237.6" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="253.79999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="245.79999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="253.79999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="245.79999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="253.79999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="245.79999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="253.79999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="270" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="262" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="270" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="262" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="270" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="262" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="270" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="286.2" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="278.2" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="286.2" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="278.2" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="286.2" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="278.2" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="286.2" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="302.4" y="14" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="294.4" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="302.4" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="294.4" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="302.4" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="294.4" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="302.4" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="302.4" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="318.59999999999997" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="310.59999999999997" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="318.59999999999997" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="310.59999999999997" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="318.59999999999997" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="310.59999999999997" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="318.59999999999997" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="334.8" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="326.8" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="334.8" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="326.8" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="334.8" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="326.8" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="334.8" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
  </svg>
</figure>

<figure class="lesson-visual">
  <strong>FIFO</strong>
  <svg viewBox="0 0 350 125" role="img" aria-label="FIFO">
    <text x="27" y="14" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="19" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="27" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <text x="27" y="106" font-size="9" text-anchor="middle" fill="#C84646">F</text>
    <text x="43.2" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="35.2" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="43.2" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="35.2" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="43.2" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="43.2" y="106" font-size="9" text-anchor="middle" fill="#C84646">F</text>
    <text x="59.4" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="51.4" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="59.4" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="51.4" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="59.4" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="51.4" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="59.4" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="59.4" y="106" font-size="9" text-anchor="middle" fill="#C84646">F</text>
    <text x="75.6" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="67.6" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="75.6" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="67.6" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="75.6" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="67.6" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="75.6" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="75.6" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="91.8" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="83.8" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="91.8" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="83.8" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="91.8" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="83.8" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="91.8" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="108" y="14" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="100" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="108" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="100" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="108" y="60" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="100" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="108" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="108" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="124.19999999999999" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="116.19999999999999" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="124.19999999999999" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="116.19999999999999" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="124.19999999999999" y="60" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="116.19999999999999" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="124.19999999999999" y="83" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="124.19999999999999" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="140.39999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="132.39999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="140.39999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="132.39999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="140.39999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="132.39999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="140.39999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="140.39999999999998" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="156.6" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="148.6" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="156.6" y="37" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="148.6" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="156.6" y="60" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="148.6" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="156.6" y="83" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="156.6" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="172.79999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="164.79999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="172.79999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="164.79999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="172.79999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="164.79999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="172.79999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="172.79999999999998" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="189" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="181" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="189" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="181" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="189" y="60" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="181" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="189" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="189" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="205.2" y="14" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="197.2" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="205.2" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="197.2" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="205.2" y="60" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="197.2" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="205.2" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="221.39999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="213.39999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="221.39999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="213.39999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="221.39999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="213.39999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="221.39999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="237.6" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="229.6" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="237.6" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="229.6" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="237.6" y="60" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="229.6" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="237.6" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="237.6" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="253.79999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="245.79999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="253.79999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="245.79999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="253.79999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="245.79999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="253.79999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="253.79999999999998" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="270" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="262" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="270" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="262" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="270" y="60" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="262" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="270" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="286.2" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="278.2" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="286.2" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="278.2" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="286.2" y="60" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="278.2" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="286.2" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="302.4" y="14" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="294.4" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="302.4" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="294.4" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="302.4" y="60" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="294.4" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="302.4" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="302.4" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="318.59999999999997" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="310.59999999999997" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="318.59999999999997" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="310.59999999999997" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="318.59999999999997" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="310.59999999999997" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="318.59999999999997" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="318.59999999999997" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="334.8" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="326.8" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="334.8" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="326.8" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="334.8" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="326.8" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="334.8" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="334.8" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
  </svg>
</figure>

<figure class="lesson-visual">
  <strong>LRU</strong>
  <svg viewBox="0 0 350 125" role="img" aria-label="LRU">
    <text x="27" y="14" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="19" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="27" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <text x="27" y="106" font-size="9" text-anchor="middle" fill="#C84646">F</text>
    <text x="43.2" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="35.2" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="43.2" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="35.2" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="43.2" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <text x="43.2" y="106" font-size="9" text-anchor="middle" fill="#C84646">F</text>
    <text x="59.4" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="51.4" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="59.4" y="37" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="51.4" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="59.4" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="51.4" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="59.4" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="59.4" y="106" font-size="9" text-anchor="middle" fill="#C84646">F</text>
    <text x="75.6" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="67.6" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="75.6" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="67.6" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="75.6" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="67.6" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="75.6" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="75.6" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="91.8" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="83.8" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="91.8" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="83.8" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="91.8" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="83.8" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="91.8" y="83" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <text x="108" y="14" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="100" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="108" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="100" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="108" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="100" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="108" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="108" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="124.19999999999999" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="116.19999999999999" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="124.19999999999999" y="37" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="116.19999999999999" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="124.19999999999999" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="116.19999999999999" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="124.19999999999999" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="140.39999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="132.39999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="140.39999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="132.39999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="140.39999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="132.39999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="140.39999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <text x="140.39999999999998" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="156.6" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="148.6" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="156.6" y="37" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="148.6" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="156.6" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="148.6" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="156.6" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="156.6" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="172.79999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="164.79999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="172.79999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">4</text>
    <rect x="164.79999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="172.79999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="164.79999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="172.79999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="172.79999999999998" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="189" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="181" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="189" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="181" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="189" y="60" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="181" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="189" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="189" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="205.2" y="14" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="197.2" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="205.2" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="197.2" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="205.2" y="60" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="197.2" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="205.2" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="221.39999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="213.39999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="221.39999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="213.39999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="221.39999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="213.39999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="221.39999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="237.6" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="229.6" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="237.6" y="37" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="229.6" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="237.6" y="60" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="229.6" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="237.6" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="237.6" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="253.79999999999998" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <rect x="245.79999999999998" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="253.79999999999998" y="37" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="245.79999999999998" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="253.79999999999998" y="60" font-size="10" text-anchor="middle" fill="currentColor">3</text>
    <rect x="245.79999999999998" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="253.79999999999998" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="270" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="262" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="270" y="37" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="262" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="270" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="262" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="270" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="270" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="286.2" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="278.2" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="286.2" y="37" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="278.2" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="286.2" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="278.2" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="286.2" y="83" font-size="10" text-anchor="middle" fill="currentColor">2</text>
    <text x="302.4" y="14" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <rect x="294.4" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="302.4" y="37" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="294.4" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="302.4" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="294.4" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="302.4" y="83" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <text x="302.4" y="106" font-size="9" text-anchor="middle" fill="#C84646">R</text>
    <text x="318.59999999999997" y="14" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="310.59999999999997" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="318.59999999999997" y="37" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="310.59999999999997" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="318.59999999999997" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="310.59999999999997" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="318.59999999999997" y="83" font-size="10" text-anchor="middle" fill="currentColor">7</text>
    <text x="334.8" y="14" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="326.8" y="22" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="334.8" y="37" font-size="10" text-anchor="middle" fill="currentColor">1</text>
    <rect x="326.8" y="45" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="334.8" y="60" font-size="10" text-anchor="middle" fill="currentColor">0</text>
    <rect x="326.8" y="68" width="16" height="22" fill="#6489B6" fill-opacity=".15" stroke="#888888" stroke-width=".5"/>
    <text x="334.8" y="83" font-size="10" text-anchor="middle" fill="currentColor">7</text>
  </svg>
</figure>

本例中 OPT 效果最好，LRU 次之，FIFO 最差。但 LRU 并非对任何访问序列都优于 FIFO。

## 原作业第13题：Belady 异常

第四章第二次作业 · 教材第5章第13题
采用 FIFO 页面置换算法，页面访问序列为：

`4, 3, 2, 1, 4, 3, 5, 4, 3, 2, 1, 5`

当物理块数 M 分别为3和4时，计算缺页次数与缺页率，并比较结果。

??? note "展开讲解或参考解"

    | 访问页 | 3个页框 | 4个页框 |
    | --- | --- | --- |
    | 4 | 4 | 4 |
    | 3 | 4 3 | 4 3 |
    | 2 | 4 3 2 | 4 3 2 |
    | 1 | 3 2 1 | 4 3 2 1 |
    | 4 | 2 1 4 | 4 3 2 1 |
    | 3 | 1 4 3 | 4 3 2 1 |
    | 5 | 4 3 5 | 3 2 1 5 |
    | 4 | 4 3 5 | 2 1 5 4 |
    | 3 | 4 3 5 | 1 5 4 3 |
    | 2 | 3 5 2 | 5 4 3 2 |
    | 1 | 5 2 1 | 4 3 2 1 |
    | 5 | 5 2 1 | 3 2 1 5 |

    此处按FIFO队列顺序书写，最左侧为最早装入的页面。
    | 物理块数 | 缺页次数 | 缺页率 |
    |---|---:|---:|
    | 3 | 9 | 75% |
    | 4 | 10 | 83.33% |

    增加一个物理块，缺页次数反而增加，这就是 Belady 异常。

Belady 异常：增加分配给进程的物理块数量，缺页次数反而增加的现象。

FIFO 可能发生 Belady 异常；OPT 和 LRU 不会发生这种异常。

## 考前速记

| 算法 | 记忆关键词 |
|---|---|
| OPT | 看未来 |
| FIFO | 看装入时间 |
| LRU | 看最近访问时间 |
| CLOCK | 看访问位 |
| Belady异常 | 页框增加，缺页反增 |
| 缺页次数 | 包含初始装入 |
| 置换次数 | 实际淘汰页面的次数 |

资料说明：本节依据PPT第355～362页、原作业汇编第7页、往年题汇编第23页整理。三种算法的完整计算已逐步核算。课堂笔记无独立置换算法记录；CLOCK 具体实现为补充内容。2014—2015学年A卷LRU题的访问序列存在扫描缺损，未擅自补全；2022年B卷自定义置换策略综合题留到本章综合测试。

### 补充例题：LRU 命中后调整次序

3 个页框，访问序列为 1、3、2、1、5、2、4、5、3、2、5、2。第 5、7、9、10 次访问分别淘汰 3、1、2、4。

<figure class="lesson-visual">
  <svg viewBox="0 0 350 145" role="img" aria-label="按照从最久未使用到最近使用排列，命中时也调整顺序。">
    <text x="52" y="15" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <rect x="41" y="24" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="52" y="41" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <rect x="41" y="51" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.05" stroke="#888888" stroke-width=".5"/>
    <text x="52" y="68" font-size="11" text-anchor="middle" fill="currentColor">–</text>
    <rect x="41" y="78" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.05" stroke="#888888" stroke-width=".5"/>
    <text x="52" y="95" font-size="11" text-anchor="middle" fill="currentColor">–</text>
    <text x="52" y="123" font-size="10" text-anchor="middle" fill="currentColor">缺</text>
    <text x="77" y="15" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <rect x="66" y="24" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="77" y="41" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <rect x="66" y="51" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="77" y="68" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <rect x="66" y="78" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.05" stroke="#888888" stroke-width=".5"/>
    <text x="77" y="95" font-size="11" text-anchor="middle" fill="currentColor">–</text>
    <text x="77" y="123" font-size="10" text-anchor="middle" fill="currentColor">缺</text>
    <text x="102" y="15" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="91" y="24" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="102" y="41" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <rect x="91" y="51" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="102" y="68" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <rect x="91" y="78" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="102" y="95" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <text x="102" y="123" font-size="10" text-anchor="middle" fill="currentColor">缺</text>
    <text x="127" y="15" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <rect x="116" y="24" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="127" y="41" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <rect x="116" y="51" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="127" y="68" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="116" y="78" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="127" y="95" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <text x="127" y="123" font-size="10" text-anchor="middle" fill="currentColor">–</text>
    <text x="152" y="15" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <rect x="141" y="24" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="152" y="41" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="141" y="51" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="152" y="68" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <rect x="141" y="78" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="152" y="95" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <text x="152" y="123" font-size="10" text-anchor="middle" fill="#C84646">换</text>
    <text x="177" y="15" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="166" y="24" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="177" y="41" font-size="11" text-anchor="middle" fill="currentColor">1</text>
    <rect x="166" y="51" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="177" y="68" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <rect x="166" y="78" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="177" y="95" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <text x="177" y="123" font-size="10" text-anchor="middle" fill="currentColor">–</text>
    <text x="202" y="15" font-size="11" text-anchor="middle" fill="currentColor">4</text>
    <rect x="191" y="24" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="202" y="41" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <rect x="191" y="51" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="202" y="68" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="191" y="78" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="202" y="95" font-size="11" text-anchor="middle" fill="currentColor">4</text>
    <text x="202" y="123" font-size="10" text-anchor="middle" fill="#C84646">换</text>
    <text x="227" y="15" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <rect x="216" y="24" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="227" y="41" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="216" y="51" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="227" y="68" font-size="11" text-anchor="middle" fill="currentColor">4</text>
    <rect x="216" y="78" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="227" y="95" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <text x="227" y="123" font-size="10" text-anchor="middle" fill="currentColor">–</text>
    <text x="252" y="15" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <rect x="241" y="24" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="252" y="41" font-size="11" text-anchor="middle" fill="currentColor">4</text>
    <rect x="241" y="51" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="252" y="68" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <rect x="241" y="78" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="252" y="95" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <text x="252" y="123" font-size="10" text-anchor="middle" fill="#C84646">换</text>
    <text x="277" y="15" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="266" y="24" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="277" y="41" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <rect x="266" y="51" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="277" y="68" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <rect x="266" y="78" width="23" height="25" rx="2" fill="#C18845" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="277" y="95" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <text x="277" y="123" font-size="10" text-anchor="middle" fill="#C84646">换</text>
    <text x="302" y="15" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <rect x="291" y="24" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="302" y="41" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <rect x="291" y="51" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="302" y="68" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="291" y="78" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="302" y="95" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <text x="302" y="123" font-size="10" text-anchor="middle" fill="currentColor">–</text>
    <text x="327" y="15" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <rect x="316" y="24" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="327" y="41" font-size="11" text-anchor="middle" fill="currentColor">3</text>
    <rect x="316" y="51" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="327" y="68" font-size="11" text-anchor="middle" fill="currentColor">5</text>
    <rect x="316" y="78" width="23" height="25" rx="2" fill="#6489B6" fill-opacity="0.18" stroke="#888888" stroke-width=".5"/>
    <text x="327" y="95" font-size="11" text-anchor="middle" fill="currentColor">2</text>
    <text x="327" y="123" font-size="10" text-anchor="middle" fill="currentColor">–</text>
    <text x="2" y="15" font-size="10" fill="currentColor">访问</text>
    <text x="2" y="41" font-size="9" fill="currentColor">最久</text>
    <text x="2" y="95" font-size="9" fill="currentColor">最近</text>
  </svg>
  <figcaption>按照从最久未使用到最近使用排列，命中时也调整顺序。</figcaption>
</figure>

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

OPT最佳置换算法应当淘汰哪个页面？

*来源：PPT第357页*

- A. 最早装入的页面
- B. 最近最久未访问的页面
- C. 未来最长时间不再访问的页面
- D. 访问次数最多的页面

??? note "展开答案"

    **参考答案：** C · 未来最长时间不再访问的页面

    OPT依据未来访问序列选择淘汰对象。

### 自测 2 { #self-2 }

FIFO与LRU在页面命中时的区别是（ ）。

*来源：PPT第358～361页*

- A. FIFO更新队列顺序，LRU不更新
- B. FIFO不更新队列顺序，LRU更新访问顺序
- C. 两者均不更新
- D. 两者均淘汰一个页面

??? note "展开答案"

    **参考答案：** B · FIFO不更新队列顺序，LRU更新访问顺序

    FIFO关心装入时间，LRU关心最近访问时间。

### 自测 3 { #self-3 }

最佳置换算法OPT难以在实际系统中实现的主要原因是（ ）。

*来源：PPT第357页*

- A. 无法预知未来的页面访问顺序
- B. 需要使用磁盘
- C. 无法判断页面是否在内存
- D. 不支持多道程序设计

??? note "展开答案"

    **参考答案：** A · 无法预知未来的页面访问顺序

    精确预测未来访问序列通常是不可能的。

### 自测 4 { #self-4 }

CLOCK算法扫描到访问位A=1的页面时，通常执行（ ）。

*来源：CLOCK补充考点*

- A. 立即淘汰
- B. 将A置1并停止
- C. 直接清除修改位M
- D. 将A置0并继续扫描

??? note "展开答案"

    **参考答案：** D · 将A置0并继续扫描

    访问位为1表示近期被访问过，给予第二次机会。

### 自测 5 { #self-5 }

下列算法中，可能出现Belady异常的是（ ）。

*来源：原作业第13题*

- A. OPT
- B. FIFO
- C. LRU
- D. OPT和LRU

??? note "展开答案"

    **参考答案：** B · FIFO

    FIFO不具有栈算法的包含性质，增加页框可能反而增加缺页次数。

### 自测 6 { #self-6 }

某进程分配3个初始为空的页框，访问序列为1、2、3、1、4。采用FIFO算法，访问4后内存中的页面为（ ）。

*来源：FIFO计算变式*

- A. 1、3、4
- B. 1、2、4
- C. 2、3、4
- D. 1、2、3

??? note "展开答案"

    **参考答案：** C · 2、3、4

    再次访问1不改变FIFO队列顺序，因此淘汰最早装入的1。

### 自测 7 { #self-7 }

某进程分配3个初始为空的页框，访问序列为1、2、3、1、4。采用LRU算法，访问4后内存中的页面为（ ）。

*来源：LRU计算变式*

- A. 1、3、4
- B. 2、3、4
- C. 1、2、4
- D. 1、2、3

??? note "展开答案"

    **参考答案：** A · 1、3、4

    1刚被访问，2才是最近最久未使用的页面，因此淘汰2。

### 自测 8 { #self-8 }

某请求页式系统，页面走向为1、3、2、1、5、2、4、5、3、2、5、2，分配存储块为3，用LRU调度时，缺页置换次数（不包括头3次）为（ ）。

*来源：2022—2023学年A卷 · 选择题11原题*

- A. 2
- B. 3
- C. 4
- D. 5

??? note "展开答案"

    **参考答案：** C · 4

    按从最久未用到最近使用的顺序，首次装入1、3、2；随后四次置换分别发生在第5、7、9、10次访问，淘汰3、1、2、4。总缺页7次，实际置换4次。

### 自测 9 { #self-9 }

某进程有3个初始为空的页框，共访问20次页面，发生12次缺页，最终3个页框均已使用。实际置换次数和标准缺页率分别为（ ）。

*来源：PPT第362页计算辨析*

- A. 12次，60%
- B. 9次，45%
- C. 12次，45%
- D. 9次，60%

??? note "展开答案"

    **参考答案：** D · 9次，60%

    实际置换12−3=9次，标准缺页率12÷20=60%。

### 自测 10 { #self-10 }

【错题复测】哪种分配与置换策略可能因不同进程相互争夺页框而使页面抖动扩散？

*来源：上一节第9题变式*

- A. 可变分配、全局置换
- B. 固定分配、局部置换
- C. 可变分配、局部置换
- D. 单一连续分配

??? note "展开答案"

    **参考答案：** A · 可变分配、全局置换

    全局置换可以从其他进程取得页框，使不同进程相互影响。


下一节：[**请求分段存储管理**](memory-demand-segments.md)

*讲解整理自《开始操作系统复习》“第四章第六节：页面置换算法”。课件页码沿用阅读版合订本。*
