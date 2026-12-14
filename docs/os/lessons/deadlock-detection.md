---
title: 死锁检测、资源分配图与解除
course: 操作系统
kind: knowledge
---

# 死锁检测、资源分配图与解除

[返回本章速查](../scheduling.md) · [资料与覆盖](../sources.md)

## 死锁检测的基本思想

对应 PPT 第252页。

与死锁预防、死锁避免不同，死锁检测允许系统发生死锁，不在每次资源分配时执行安全性检查，而是定期或按需检测系统是否已经发生死锁。如果发现死锁，再采取相应措施解除。

| 方法 | 核心操作 |
|---|---|
| 死锁预防 | 破坏必要条件 |
| 死锁避免 | 分配前检查安全性 |
| 死锁检测 | 检查当前是否已经死锁 |
| 死锁解除 | 恢复发生死锁的系统 |

## 资源分配图（Resource Allocation Graph）

对应 PPT 第253页。

资源分配图是一种描述进程与资源之间申请、分配关系的有向图。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 175" role="img" aria-label="图中 P1 已持有两个 R1 资源实例，同时申请另一个 R1 实例。">
    <defs>
      <marker id="deadlock-detection-0-req9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#C18845"/>
      </marker>
      <marker id="deadlock-detection-0-alloc9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#4D85D4"/>
      </marker>
    </defs>
    <circle cx="57" cy="77" r="24" fill="#4D85D4" fill-opacity=".1" stroke="#4D85D4"/>
    <text x="57" y="82" font-size="14" text-anchor="middle" fill="currentColor">P1</text>
    <rect x="235" y="42" width="87" height="72" rx="4" fill="#888888" fill-opacity=".07" stroke="#888888"/>
    <text x="278" y="30" font-size="13" text-anchor="middle" fill="currentColor">R1</text>
    <circle cx="251" cy="62" r="5" fill="#888888"/>
    <circle cx="251" cy="91" r="5" fill="#888888"/>
    <circle cx="297" cy="77" r="5" fill="#888888"/>
    <path d="M76 61 Q160 7 235 51" stroke="#C18845" stroke-width="1.7" fill="none" marker-end="url(#deadlock-detection-0-req9)"/>
    <path d="M251 62 Q160 32 81 72 M251 91 Q160 140 78 87" stroke="#4D85D4" stroke-width="1.7" fill="none" marker-end="url(#deadlock-detection-0-alloc9)"/>
    <text x="157" y="19" font-size="11" text-anchor="middle" fill="#C18845">申请边</text>
    <text x="161" y="117" font-size="11" text-anchor="middle" fill="#4D85D4">两条分配边</text>
    <text x="57" y="147" font-size="11" text-anchor="middle" fill="currentColor">进程结点</text>
    <text x="278" y="147" font-size="11" text-anchor="middle" fill="currentColor">资源结点</text>
    <text x="278" y="164" font-size="10" text-anchor="middle" fill="currentColor">3个资源实例</text>
  </svg>
  <figcaption>图中 P1 已持有两个 R1 资源实例，同时申请另一个 R1 实例。</figcaption>
</figure>

| 图形或边 | 含义 |
|---|---|
| 圆形 | 进程 |
| 矩形 | 一类资源 |
| 矩形内的小圆点 | 资源实例 |
| P → R | 申请边：进程请求资源 |
| R → P | 分配边：资源已经分配给进程 |

记忆方法：箭头指向谁，谁就是当前关系中的目标。申请指向资源，分配指向进程。

## 资源分配图化简与死锁定理

对应 PPT 第254页。

化简步骤：

1. 找出一个非阻塞、非孤立的进程结点，即当前空闲资源足以满足其全部未完成请求。
2. 假设该进程执行完成，释放它占有的全部资源，删除与该进程相连的所有边。
3. 利用新释放的资源，继续寻找下一个可以完成的进程。
4. 重复上述过程，直到不能继续化简。

**死锁定理：S 状态为死锁状态的充分必要条件是，当且仅当 S 状态的资源分配图不可完全化简。**

| 最终结果 | 判断 |
|---|---|
| 所有结点均成为孤立结点 | 无死锁 |
| 无法继续化简，仍存在相连结点 | 存在死锁 |

### 与银行家算法的区别（易考）

两者的计算过程非常相似，但判断依据不同。

| 比较项 | 银行家安全性算法 | 死锁检测算法 |
|---|---|---|
| 目的 | 避免未来可能发生的死锁 | 检测当前已经发生的死锁 |
| 比较对象 | Need ≤ Work | Request ≤ Work |
| Need | 最大剩余需求 | 不作为当前检测依据 |
| Request | 本次申请 | 当前尚未满足的请求 |
| 模拟完成 | Work += Allocation | Work += Allocation |
| 无法完全完成 | 不安全 | 存在死锁 |

这是一个重要区别：进程未来可能需要的资源，不等于它当前正在等待的资源。

## 课件四道原图例题

按合订本第 255–257 页的四张资源分配图，先数各类资源总实例，再列出每个进程已占有和正在请求的数量。下表中每组向量按资源编号顺排。

| 例题 | 总资源 | 按进程列 Allocation | 按进程列 Request |
|---|---|---|---|
| 例 1 | (3,2) | P1 (2,0)，P2 (1,1) | P1 (0,1)，P2 (1,0) |
| 例 2 | (3,2) | P1 (2,0)，P2 (1,2) | P1 (0,1)，P2 (1,0) |
| 例 3 | (3,2) | P1 (2,0)，P2 (1,1)，P3 (0,1) | P1 (0,1)，P2 (1,0)，P3 (0,0) |
| 例 4 | (1,1,2) | P1 (0,0,1)，P2 (1,0,1)，P3 (0,1,0) | P1 (1,0,0)，P2 (0,1,0)，P3 (0,0,1) |

<div class="lesson-lab" data-lesson-steps aria-label="资源分配图例题">
<div class="lesson-controls" hidden>
  <button type="button" data-previous>上一步</button>
  <button type="button" data-next>下一步</button>
  <button type="button" data-play>播放</button>
  <button type="button" data-reset>重置</button>
  <output data-progress aria-live="polite"></output>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>例 1 · PPT 第 255 页</strong>
  <svg viewBox="0 0 340 248" role="img" aria-label="例 1 · PPT 第 255 页">
    <defs>
      <marker id="deadlock-detection-174-0-allocEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#4D85D4"/>
      </marker>
      <marker id="deadlock-detection-174-0-reqEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#C18845"/>
      </marker>
    </defs>
    <rect x="253" y="41" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="34" font-size="12" text-anchor="middle" fill="currentColor">R1</text>
    <circle cx="267" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="313" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <rect x="253" y="119" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="112" font-size="12" text-anchor="middle" fill="currentColor">R2</text>
    <circle cx="267" cy="140" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="140" r="5" fill="none" stroke="#888888"/>
    <circle cx="34" cy="31" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="35" font-size="12" text-anchor="middle" fill="currentColor">P1</text>
    <path d="M54 24 C125 4 188 118 253 126" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-0-reqEx9)"/>
    <circle cx="34" cy="91" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="95" font-size="12" text-anchor="middle" fill="currentColor">P2</text>
    <path d="M54 84 C125 64 188 40 253 48" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-0-reqEx9)"/>
    <path d="M267 62 C237 88 122 54 55 37" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-0-allocEx9)"/>
    <path d="M290 62 C237 96 122 58 55 40" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-0-allocEx9)"/>
    <path d="M313 62 C237 104 122 122 55 103" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-0-allocEx9)"/>
    <path d="M267 140 C237 166 122 114 55 97" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-0-allocEx9)"/>
  </svg>
  <figcaption>蓝色为分配边，棕色为申请边，空心圆表示尚未分配的资源实例。</figcaption>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>例 2 · PPT 第 256 页</strong>
  <svg viewBox="0 0 340 248" role="img" aria-label="例 2 · PPT 第 256 页">
    <defs>
      <marker id="deadlock-detection-174-1-allocEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#4D85D4"/>
      </marker>
      <marker id="deadlock-detection-174-1-reqEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#C18845"/>
      </marker>
    </defs>
    <rect x="253" y="41" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="34" font-size="12" text-anchor="middle" fill="currentColor">R1</text>
    <circle cx="267" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="313" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <rect x="253" y="119" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="112" font-size="12" text-anchor="middle" fill="currentColor">R2</text>
    <circle cx="267" cy="140" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="140" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="34" cy="31" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="35" font-size="12" text-anchor="middle" fill="currentColor">P1</text>
    <path d="M54 24 C125 4 188 118 253 126" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-1-reqEx9)"/>
    <circle cx="34" cy="91" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="95" font-size="12" text-anchor="middle" fill="currentColor">P2</text>
    <path d="M54 84 C125 64 188 40 253 48" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-1-reqEx9)"/>
    <path d="M267 62 C237 88 122 54 55 37" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-1-allocEx9)"/>
    <path d="M290 62 C237 96 122 58 55 40" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-1-allocEx9)"/>
    <path d="M313 62 C237 104 122 122 55 103" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-1-allocEx9)"/>
    <path d="M267 140 C237 166 122 114 55 97" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-1-allocEx9)"/>
    <path d="M290 140 C237 174 122 118 55 100" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-1-allocEx9)"/>
  </svg>
  <figcaption>蓝色为分配边，棕色为申请边，空心圆表示尚未分配的资源实例。</figcaption>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>例 3 · PPT 第 256 页</strong>
  <svg viewBox="0 0 340 248" role="img" aria-label="例 3 · PPT 第 256 页">
    <defs>
      <marker id="deadlock-detection-174-2-allocEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#4D85D4"/>
      </marker>
      <marker id="deadlock-detection-174-2-reqEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#C18845"/>
      </marker>
    </defs>
    <rect x="253" y="41" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="34" font-size="12" text-anchor="middle" fill="currentColor">R1</text>
    <circle cx="267" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="313" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <rect x="253" y="119" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="112" font-size="12" text-anchor="middle" fill="currentColor">R2</text>
    <circle cx="267" cy="140" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="140" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="34" cy="31" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="35" font-size="12" text-anchor="middle" fill="currentColor">P1</text>
    <path d="M54 24 C125 4 188 118 253 126" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-2-reqEx9)"/>
    <circle cx="34" cy="91" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="95" font-size="12" text-anchor="middle" fill="currentColor">P2</text>
    <path d="M54 84 C125 64 188 40 253 48" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-2-reqEx9)"/>
    <circle cx="34" cy="151" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="155" font-size="12" text-anchor="middle" fill="currentColor">P3</text>
    <path d="M267 62 C237 88 122 54 55 37" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-2-allocEx9)"/>
    <path d="M290 62 C237 96 122 58 55 40" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-2-allocEx9)"/>
    <path d="M313 62 C237 104 122 122 55 103" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-2-allocEx9)"/>
    <path d="M267 140 C237 166 122 114 55 97" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-2-allocEx9)"/>
    <path d="M290 140 C237 174 122 178 55 160" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-2-allocEx9)"/>
  </svg>
  <figcaption>蓝色为分配边，棕色为申请边，空心圆表示尚未分配的资源实例。</figcaption>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>例 4 · PPT 第 257 页</strong>
  <svg viewBox="0 0 340 248" role="img" aria-label="例 4 · PPT 第 257 页">
    <defs>
      <marker id="deadlock-detection-174-3-allocEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#4D85D4"/>
      </marker>
      <marker id="deadlock-detection-174-3-reqEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#C18845"/>
      </marker>
    </defs>
    <rect x="253" y="41" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="34" font-size="12" text-anchor="middle" fill="currentColor">R1</text>
    <circle cx="267" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <rect x="253" y="119" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="112" font-size="12" text-anchor="middle" fill="currentColor">R2</text>
    <circle cx="267" cy="140" r="5" fill="#4D85D4" stroke="#888888"/>
    <rect x="253" y="197" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="190" font-size="12" text-anchor="middle" fill="currentColor">R3</text>
    <circle cx="267" cy="218" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="218" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="34" cy="31" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="35" font-size="12" text-anchor="middle" fill="currentColor">P1</text>
    <path d="M54 24 C125 4 188 40 253 48" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-3-reqEx9)"/>
    <circle cx="34" cy="91" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="95" font-size="12" text-anchor="middle" fill="currentColor">P2</text>
    <path d="M54 84 C125 64 188 118 253 126" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-3-reqEx9)"/>
    <circle cx="34" cy="151" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="155" font-size="12" text-anchor="middle" fill="currentColor">P3</text>
    <path d="M54 144 C125 124 188 196 253 204" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-3-reqEx9)"/>
    <path d="M267 62 C237 88 122 114 55 97" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-3-allocEx9)"/>
    <path d="M267 140 C237 166 122 174 55 157" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-3-allocEx9)"/>
    <path d="M267 218 C237 244 122 54 55 37" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-3-allocEx9)"/>
    <path d="M290 218 C237 252 122 118 55 100" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-3-allocEx9)"/>
  </svg>
  <figcaption>蓝色为分配边，棕色为申请边，空心圆表示尚未分配的资源实例。</figcaption>
</figure>
</div>
<div class="lesson-step" data-step>
<figure class="lesson-visual">
  <strong>2014—2015 学年 A 卷简答题 4</strong>
  <svg viewBox="0 0 340 248" role="img" aria-label="2014—2015 学年 A 卷简答题 4">
    <defs>
      <marker id="deadlock-detection-174-4-allocEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#4D85D4"/>
      </marker>
      <marker id="deadlock-detection-174-4-reqEx9" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#C18845"/>
      </marker>
    </defs>
    <rect x="253" y="41" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="34" font-size="12" text-anchor="middle" fill="currentColor">R1</text>
    <circle cx="267" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="62" r="5" fill="#4D85D4" stroke="#888888"/>
    <rect x="253" y="119" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="112" font-size="12" text-anchor="middle" fill="currentColor">R2</text>
    <circle cx="267" cy="140" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="140" r="5" fill="#4D85D4" stroke="#888888"/>
    <rect x="253" y="197" width="77" height="42" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="291" y="190" font-size="12" text-anchor="middle" fill="currentColor">R3</text>
    <circle cx="267" cy="218" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="290" cy="218" r="5" fill="#4D85D4" stroke="#888888"/>
    <circle cx="313" cy="218" r="5" fill="none" stroke="#888888"/>
    <circle cx="34" cy="31" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="35" font-size="12" text-anchor="middle" fill="currentColor">P1</text>
    <path d="M54 24 C125 4 188 40 253 48" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-4-reqEx9)"/>
    <circle cx="34" cy="91" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="95" font-size="12" text-anchor="middle" fill="currentColor">P2</text>
    <path d="M54 84 C125 64 188 118 253 126" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-4-reqEx9)"/>
    <circle cx="34" cy="151" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="155" font-size="12" text-anchor="middle" fill="currentColor">P3</text>
    <circle cx="34" cy="211" r="22" fill="#4D85D4" fill-opacity=".12" stroke="#4D85D4"/>
    <text x="34" y="215" font-size="12" text-anchor="middle" fill="currentColor">P4</text>
    <path d="M54 204 C125 184 188 196 253 204" stroke="#C18845" stroke-width="1.5" fill="none" marker-end="url(#deadlock-detection-174-4-reqEx9)"/>
    <path d="M267 62 C237 88 122 114 55 97" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-4-allocEx9)"/>
    <path d="M290 62 C237 96 122 178 55 160" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-4-allocEx9)"/>
    <path d="M267 140 C237 166 122 54 55 37" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-4-allocEx9)"/>
    <path d="M290 140 C237 174 122 238 55 220" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-4-allocEx9)"/>
    <path d="M267 218 C237 244 122 54 55 37" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-4-allocEx9)"/>
    <path d="M290 218 C237 252 122 178 55 160" stroke="#4D85D4" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-174-4-allocEx9)"/>
  </svg>
  <figcaption>蓝色为分配边，棕色为申请边，空心圆表示尚未分配的资源实例。</figcaption>
</figure>
</div>
</div>

### 四道课件例题总结

| 例题 | 初始空闲资源 | 化简顺序 | 结论 |
|---|---|---|---|
| 例1 | (0,1) | P1→P2 | 无死锁 |
| 例2 | (0,0) | 无法化简 | 死锁 |
| 例3 | (0,0) | P3→P1→P2 | 无死锁 |
| 例4 | (0,0,0) | 无法化简 | 死锁 |

重点比较例2和例3：两者都没有空闲资源，也都存在环路。但是例3中的 P3 可以正常完成并释放资源，从而打破环路。

## 资源分配图中存在环路，是否一定死锁？

这是本节最重要的概念辨析。

<figure class="lesson-visual">
  <strong>单实例资源</strong>
  <svg viewBox="0 0 160 150" role="img" aria-label="单实例资源">
    <defs>
      <marker id="deadlock-detection-261-0-cycle9a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#8191A3"/>
      </marker>
    </defs>
    <circle cx="80" cy="19" r="16" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="80" y="23" font-size="10" text-anchor="middle" fill="currentColor">P1</text>
    <circle cx="80" cy="130" r="16" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="80" y="134" font-size="10" text-anchor="middle" fill="currentColor">P2</text>
    <rect x="8" y="54" width="33" height="42" fill="#888888" fill-opacity=".07" stroke="#888888"/>
    <text x="24.5" y="66" font-size="10" text-anchor="middle" fill="currentColor">R1</text>
    <circle cx="24.5" cy="81" r="4" fill="#4D85D4"/>
    <rect x="119" y="54" width="33" height="42" fill="#888888" fill-opacity=".07" stroke="#888888"/>
    <text x="135.5" y="66" font-size="10" text-anchor="middle" fill="currentColor">R2</text>
    <circle cx="135.5" cy="81" r="4" fill="#4D85D4"/>
    <g stroke="#8191A3" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-261-0-cycle9a)">
      <path d="M25 81 Q24 24 65 19"/>
      <path d="M96 19 Q135 25 135 54"/>
      <path d="M135 81 Q135 130 96 130"/>
      <path d="M64 130 Q24 130 24 96"/>
    </g>
  </svg>
  <figcaption>单实例资源图。有环时，进程互相等待。</figcaption>
</figure>

如果 P1 持有 R1 并等待 R2，P2 持有 R2 并等待 R1，从边的方向就能看出一个环。若 R1、R2 各只有一个实例，两者都无法继续；若 R2 还有空闲实例，则可以分配给 P1，让它先完成并释放 R1。

| 情况 | 结论 |
|---|---|
| 资源分配图无环 | 一定没有资源死锁 |
| 每类资源只有一个实例，且存在环路 | 一定发生死锁 |
| 存在多实例资源，且存在环路 | 可能发生死锁，需要进一步化简 |

<figure class="lesson-visual">
  <strong>多实例资源</strong>
  <svg viewBox="0 0 160 150" role="img" aria-label="多实例资源">
    <defs>
      <marker id="deadlock-detection-285-0-cycle9b" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#8191A3"/>
      </marker>
    </defs>
    <circle cx="80" cy="19" r="16" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="80" y="23" font-size="10" text-anchor="middle" fill="currentColor">P1</text>
    <circle cx="80" cy="130" r="16" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="80" y="134" font-size="10" text-anchor="middle" fill="currentColor">P2</text>
    <rect x="8" y="54" width="33" height="42" fill="#888888" fill-opacity=".07" stroke="#888888"/>
    <text x="24.5" y="66" font-size="10" text-anchor="middle" fill="currentColor">R1</text>
    <circle cx="18" cy="81" r="4" fill="#4D85D4"/>
    <rect x="119" y="54" width="33" height="42" fill="#888888" fill-opacity=".07" stroke="#888888"/>
    <text x="135.5" y="66" font-size="10" text-anchor="middle" fill="currentColor">R2</text>
    <circle cx="129" cy="81" r="4" fill="#4D85D4"/>
    <circle cx="142" cy="81" r="4" fill="none" stroke="#29966D" stroke-width="2"/>
    <g stroke="#8191A3" stroke-width="1.4" fill="none" marker-end="url(#deadlock-detection-285-0-cycle9b)">
      <path d="M18 81 Q24 24 65 19"/>
      <path d="M96 19 Q135 25 135 54"/>
      <path d="M129 81 Q135 130 96 130"/>
      <path d="M64 130 Q24 130 24 96"/>
    </g>
    <text x="80" y="75" font-size="9" text-anchor="middle" fill="#29966D">R2尚有空闲</text>
  </svg>
  <figcaption>多实例资源图。R2 仍有一个空闲实例，环可能被打破。</figcaption>
</figure>

对于一般的资源分配图，存在环路是死锁的必要条件，但不是充分条件。

## 死锁检测算法

对应 PPT 第258页的思考题：如何将化简过程写成算法？

下面是根据课件化简规则写出的补充伪码：

```c
Work = Available;
Finish[0..n-1] = false;

while (存在未完成进程 Pi
       且 Request[i] <= Work) {

    Work += Allocation[i];
    Finish[i] = true;
}

if (所有 Finish[i] == true)
    无死锁;
else
    存在无法完成的进程;
```

这里采用课件的资源分配图完全化简模型。剩余无法完成的进程可能包括直接参与死锁的进程以及受死锁影响而无法推进的进程。

考试重点是图形化简，检测算法的伪码了解即可。

## 死锁的解除

对应 PPT 第259～260页。

课件给出了两种基本方法。

| 方法 | 基本思想 | 缺点 |
|---|---|---|
| 剥夺资源 | 从部分进程收回资源，分配给其他死锁进程 | 可能需要回滚或恢复现场 |
| 撤销进程 | 终止部分进程并释放其资源 | 丢失已经完成的计算工作 |

撤销进程还需要决定撤销哪些进程，尽量降低解除死锁的代价。

### 广度优先与深度优先撤销策略

PPT 第260页将撤销不同进程后的系统状态组织成搜索树。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 210" role="img" aria-label="根据PPT第260页简化重绘，每条分支代表一次进程撤销操作。">
    <path d="M170 17 L55 75" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M170 17 L170 75" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M170 17 L285 75" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M55 75 L25 140" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M55 75 L85 140" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M170 75 L140 140" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M170 75 L200 140" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M285 75 L255 140" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M285 75 L315 140" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M25 140 L25 193" stroke="#8191A3" stroke-width="1.3"/>
    <path d="M85 140 L85 193" stroke="#8191A3" stroke-width="1.3"/>
    <circle cx="170" cy="17" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="170" y="21" font-size="10" text-anchor="middle" fill="currentColor">S</text>
    <circle cx="55" cy="75" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="55" y="79" font-size="10" text-anchor="middle" fill="currentColor">S1</text>
    <circle cx="170" cy="75" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="170" y="79" font-size="10" text-anchor="middle" fill="currentColor">S2</text>
    <circle cx="285" cy="75" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="285" y="79" font-size="10" text-anchor="middle" fill="currentColor">S3</text>
    <circle cx="25" cy="140" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="25" y="144" font-size="10" text-anchor="middle" fill="currentColor">S12</text>
    <circle cx="85" cy="140" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="85" y="144" font-size="10" text-anchor="middle" fill="currentColor">S13</text>
    <circle cx="140" cy="140" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="140" y="144" font-size="10" text-anchor="middle" fill="currentColor">S21</text>
    <circle cx="200" cy="140" r="15" fill="#29966D" fill-opacity=".16" stroke="#29966D"/>
    <text x="200" y="144" font-size="10" text-anchor="middle" fill="currentColor">S23</text>
    <circle cx="255" cy="140" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="255" y="144" font-size="10" text-anchor="middle" fill="currentColor">S31</text>
    <circle cx="315" cy="140" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="315" y="144" font-size="10" text-anchor="middle" fill="currentColor">S32</text>
    <circle cx="25" cy="193" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="25" y="197" font-size="10" text-anchor="middle" fill="currentColor">…</text>
    <circle cx="85" cy="193" r="15" fill="#888888" fill-opacity=".16" stroke="#8191A3"/>
    <text x="85" y="197" font-size="10" text-anchor="middle" fill="currentColor">…</text>
    <text x="213" y="44" font-size="10" fill="currentColor">撤销一个进程</text>
    <text x="225" y="174" font-size="10" fill="#29966D">解除死锁的状态</text>
  </svg>
  <figcaption>根据PPT第260页简化重绘，每条分支代表一次进程撤销操作。</figcaption>
</figure>

| 策略 | 特点 | 课件给出的复杂度 |
|---|---|---|
| 广度优先 | 优先搜索撤销进程数量较少的状态 | O(2ⁿ) |
| 深度优先 | 沿某条撤销路径深入搜索 | O(2ⁿ) |
| 启发式深度优先 | 根据撤销代价等信息选择路径 | O(n²) |

复杂度按照课件的搜索模型记忆，不是所有具体搜索实现的通用复杂度保证。

---

## 本校往年题

2014—2015学年A卷 · 简答题第4题
**1. 对资源分配图进行化简，画出化简过程，并判断是否有死锁发生。**

资源总数为 R1=2、R2=2、R3=3。原图对应的数据如下：

| 进程 | Allocation | Request |
|---|---|---|
| P1 | (0,1,1) | (1,0,0) |
| P2 | (1,0,0) | (0,1,0) |
| P3 | (1,0,1) | (0,0,0) |
| P4 | (0,1,0) | (0,0,1) |

??? note "展开讲解或参考解"

    初始 Available = (0,0,1)。

    | 化简进程 | 完成前 Work | 完成后 Work |
    |---|---|---|
    | P3 | (0,0,1) | (1,0,2) |
    | P1 | (1,0,2) | (1,1,3) |
    | P2 | (1,1,3) | (2,1,3) |
    | P4 | (2,1,3) | (2,2,3) |

    资源分配图能够完全化简，因此系统没有发生死锁。

    可结合[原卷图](../exams/paper-1.md#q4-4)逐步化简。写出每步选择的进程、释放的资源，以及删除的请求边和分配边。

课件第233、252、259页 · 综合简答变式
**2. 试说明死锁预防、避免、检测与解除的区别。**

??? note "展开讲解或参考解"

    （1）预防死锁：通过破坏死锁产生的必要条件防止死锁。

    （2）避免死锁：动态检查资源分配后的安全性，使系统始终保持安全状态。

    （3）检测死锁：允许死锁发生，定期或按需检查系统是否已经发生死锁。

    （4）解除死锁：通过剥夺资源或撤销进程等方法恢复系统。

## 考前速记

| 知识点 | 核心结论 |
|---|---|
| 申请边 | P→R |
| 分配边 | R→P |
| 化简条件 | Request ≤ Work |
| 化简后 | Work += Allocation |
| 死锁定理 | 不可完全化简 ⇔ 死锁 |
| 单实例资源 | 有环必死锁 |
| 多实例资源 | 有环不一定死锁 |
| 死锁解除 | 剥夺资源、撤销进程 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

在资源分配图中，由进程结点指向资源结点的有向边称为（ ）。

*来源：PPT第253页*

- A. 分配边
- B. 申请边
- C. 释放边
- D. 前趋边

??? note "展开答案"

    **参考答案：** B · 申请边

    P→R表示进程申请资源，R→P表示资源已分配给进程。

### 自测 2 { #self-2 }

资源分配图中，矩形内部有三个小圆点，表示（ ）。

*来源：PPT第253页*

- A. 三个进程
- B. 三种不同资源
- C. 三个阻塞进程
- D. 该类资源具有三个实例

??? note "展开答案"

    **参考答案：** D · 该类资源具有三个实例

    矩形代表资源类型，小圆点代表该类型下的资源实例。

### 自测 3 { #self-3 }

资源分配图完全化简后，所有结点均成为孤立结点，则原系统（ ）。

*来源：PPT第254页*

- A. 没有发生死锁
- B. 一定发生死锁
- C. 一定处于银行家算法的不安全状态
- D. 无法判断是否发生死锁

??? note "展开答案"

    **参考答案：** A · 没有发生死锁

    能够完全化简是原状态不存在资源死锁的判据。

### 自测 4 { #self-4 }

如果资源分配图中不存在环路，则系统一定没有发生资源死锁。

*来源：环路与死锁辨析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    环路等待是资源死锁的必要条件。

### 自测 5 { #self-5 }

当每类资源都只有一个实例时，若资源分配图存在环路，则（ ）。

*来源：PPT第255～257页补充辨析*

- A. 一定没有死锁
- B. 可能死锁，但一定能完全化简
- C. 一定发生死锁
- D. 所有进程均处于执行态

??? note "展开答案"

    **参考答案：** C · 一定发生死锁

    单实例资源模型中，存在环路是死锁的充分必要条件。

### 自测 6 { #self-6 }

某资源分配图存在环路，但部分资源具有多个实例，这说明（ ）。

*来源：PPT第255～256页*

- A. 一定发生死锁
- B. 可能发生死锁，需要继续化简
- C. 一定没有死锁
- D. 不需要检查资源申请关系

??? note "展开答案"

    **参考答案：** B · 可能发生死锁，需要继续化简

    多实例资源可能还有空闲实例，或者其他进程可以释放资源并打破环路。

### 自测 7 { #self-7 }

某进程Allocation=(2,1)，当前Request=(1,2)，Work=(1,2)。模拟该进程完成后的Work为（ ）。

*来源：资源分配图化简计算*

- A. (0,0)
- B. (2,1)
- C. (4,5)
- D. (3,3)

??? note "展开答案"

    **参考答案：** D · (3,3)

    当前请求能够满足，模拟完成时直接执行Work+=Allocation，得到(3,3)。

### 自测 8 { #self-8 }

死锁检测算法与银行家安全性算法的主要区别是（ ）。

*来源：检测与避免比较*

- A. 检测比较当前Request与Work，安全性算法比较Need与Work
- B. 两者都必须使用Max
- C. 检测算法必须预知最大需求
- D. 银行家算法不需要进行向量比较

??? note "展开答案"

    **参考答案：** A · 检测比较当前Request与Work，安全性算法比较Need与Work

    检测关注当前等待关系，避免关注未来最大剩余需求。

### 自测 9 { #self-9 }

系统检测到死锁后，撤销一个死锁进程并释放其资源，这属于（ ）。

*来源：PPT第259页*

- A. 死锁避免
- B. 死锁预防
- C. 死锁解除
- D. 死锁检测

??? note "展开答案"

    **参考答案：** C · 死锁解除

    撤销进程及剥夺资源是解除死锁的两种基本策略。

### 自测 10 { #self-10 }

课件例3中，P1和P2形成等待环路，但P3持有一个R2实例且没有申请边。首先应该化简哪个进程？

*来源：PPT第256页例3*

- A. P1
- B. P3
- C. P2
- D. 三个进程均不能化简

??? note "展开答案"

    **参考答案：** B · P3

    P3不需要等待其他资源即可完成，释放R2后可以打破环路。

### 自测 11 { #self-11 }

【错题复测】银行家算法的主要局限性是（ ）。

*来源：上一节第11题变式*

- A. 不允许动态申请资源
- B. 必须在进程开始时分配所有资源
- C. 不能避免资源死锁
- D. 需要提前知道进程对各类资源的最大需求

??? note "展开答案"

    **参考答案：** D · 需要提前知道进程对各类资源的最大需求

    必须预知最大需求是银行家算法的重要缺点；较好的进程并发度是其优点。

### 自测 12 { #self-12 }

【错题复测】P0、P1、P2的Allocation分别为(1,0)、(0,1)、(0,1)，Need分别为(1,2)、(2,1)、(1,0)，Available=(1,0)。系统的安全性如何？

*来源：上一节第12题强化复测*

- A. 安全，序列P2→P0→P1
- B. 安全，序列P2→P1→P0
- C. 不安全，不存在完整安全序列
- D. 安全，序列P0→P1→P2

??? note "展开答案"

    **参考答案：** C · 不安全，不存在完整安全序列

    初始只有P2能够完成。P2完成后Work=(1,1)，P0还需要2个B，P1还需要2个A，均不能完成，因此不安全。


*讲解整理自《开始操作系统复习》“第三章第九节：死锁的检测与解除”。课件页码沿用阅读版合订本。*
