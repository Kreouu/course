---
title: 哲学家进餐与睡眠理发师
course: 操作系统
kind: knowledge
---

# 哲学家进餐与睡眠理发师

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 哲学家进餐问题（Dining Philosophers Problem）

对应课件第 139～140 页。

五位哲学家围绕圆桌而坐，桌上共有五只筷子，每位哲学家的活动只有思考和进餐。

每位哲学家必须同时持有自己两侧的筷子才能进餐，进餐结束后放下筷子，继续思考。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 310" role="img" aria-label="P 表示哲学家进程，C 表示筷子资源。编号方式与课件第141页一致。">
    <circle cx="170" cy="151" r="98" fill="#888888" fill-opacity=".07" stroke="#888888" stroke-opacity=".5"/>
    <circle cx="291.73523408577967" cy="111.44582472000673" r="23" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="291.73523408577967" y="115.44582472000673" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">P0</text>
    <circle cx="235.62289962436557" cy="129.67782738812863" r="15" fill="#888888" fill-opacity=".1" stroke="#888888" stroke-opacity=".6"/>
    <circle cx="235.62289962436557" cy="129.67782738812863" r="10" fill="#888888" fill-opacity=".08"/>
    <line x1="197.62590685774623" y1="112.97620126437747" x2="224.07624321090753" y2="76.57043651750483" stroke="#C18845" stroke-width="5" stroke-linecap="round"/>
    <text x="232.30523674300215" y="69.24419859625557" font-size="11" font-weight="bold" text-anchor="middle" fill="#C18845">C0</text>
    <circle cx="245.23651229343656" cy="254.55417527999327" r="23" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="245.23651229343656" y="258.5541752799933" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">P1</text>
    <circle cx="210.55718240818064" cy="206.82217261187137" r="15" fill="#888888" fill-opacity=".1" stroke="#888888" stroke-opacity=".6"/>
    <circle cx="210.55718240818064" cy="206.82217261187137" r="10" fill="#888888" fill-opacity=".08"/>
    <line x1="214.69965626587222" y1="165.52379873562253" x2="257.49719949915414" y2="179.42956348249515" stroke="#C18845" stroke-width="5" stroke-linecap="round"/>
    <text x="270.8119907272863" y="187.7558014037444" font-size="11" font-weight="bold" text-anchor="middle" fill="#C18845">C1</text>
    <circle cx="94.76348770656345" cy="254.55417527999327" r="23" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="94.76348770656345" y="258.5541752799933" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">P2</text>
    <circle cx="129.44281759181936" cy="206.82217261187137" r="15" fill="#888888" fill-opacity=".1" stroke="#888888" stroke-opacity=".6"/>
    <circle cx="129.44281759181936" cy="206.82217261187137" r="10" fill="#888888" fill-opacity=".08"/>
    <line x1="170" y1="198" x2="170" y2="243" stroke="#C18845" stroke-width="5" stroke-linecap="round"/>
    <text x="170" y="261" font-size="11" font-weight="bold" text-anchor="middle" fill="#C18845">C2</text>
    <circle cx="48.26476591422035" cy="111.4458247200067" r="23" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="48.26476591422035" y="115.4458247200067" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">P3</text>
    <circle cx="104.37710037563441" cy="129.6778273881286" r="15" fill="#888888" fill-opacity=".1" stroke="#888888" stroke-opacity=".6"/>
    <circle cx="104.37710037563441" cy="129.6778273881286" r="10" fill="#888888" fill-opacity=".08"/>
    <line x1="125.30034373412778" y1="165.52379873562253" x2="82.50280050084588" y2="179.42956348249515" stroke="#C18845" stroke-width="5" stroke-linecap="round"/>
    <text x="69.18800927271373" y="187.75580140374444" font-size="11" font-weight="bold" text-anchor="middle" fill="#C18845">C3</text>
    <circle cx="169.99999999999997" cy="23" r="23" fill="#4D85D4" fill-opacity=".18" stroke="#4D85D4"/>
    <text x="169.99999999999997" y="27" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">P4</text>
    <circle cx="170" cy="82" r="15" fill="#888888" fill-opacity=".1" stroke="#888888" stroke-opacity=".6"/>
    <circle cx="170" cy="82" r="10" fill="#888888" fill-opacity=".08"/>
    <line x1="142.37409314225374" y1="112.97620126437747" x2="115.92375678909247" y2="76.57043651750485" stroke="#C18845" stroke-width="5" stroke-linecap="round"/>
    <text x="107.69476325699785" y="69.24419859625559" font-size="11" font-weight="bold" text-anchor="middle" fill="#C18845">C4</text>
    <text x="170" y="147" font-size="13" font-weight="bold" text-anchor="middle" fill="currentColor">圆桌</text>
    <text x="170" y="165" font-size="10" text-anchor="middle" fill="currentColor">5 位哲学家</text>
  </svg>
  <figcaption>P 表示哲学家进程，C 表示筷子资源。编号方式与课件第141页一致。</figcaption>
</figure>

每位哲学家可以看作一个并发进程，每只筷子是一个临界资源。

| 哲学家 | 进餐所需的两只筷子 |
|---|---|
| P0 | C0、C1 |
| P1 | C1、C2 |
| P2 | C2、C3 |
| P3 | C3、C4 |
| P4 | C4、C0 |

一般地，哲学家 $P_i$ 需要的筷子编号为：

$$
i,\quad (i+1)\bmod 5
$$

这个问题没有规定哲学家必须按照某种顺序进餐，主要解决的是相邻哲学家之间对筷子的互斥访问问题。

## 定义信号量及初始算法

对应课件第 141 页。

### 信号量定义

每只筷子都是独立的临界资源，因此需要设置五个互斥信号量。

```c
semaphore chopsticks[5] = {1, 1, 1, 1, 1};
```

每个信号量的初值均为 1，表示对应的筷子初始可用。

注意，不是设置一个初值为 5 的信号量。因为哲学家需要的是自己两侧的特定筷子，而不是任意两只筷子。

### 课件初始算法

```c
Process Philosopher_i {
    while (true) {
        P(chopsticks[i]);
        P(chopsticks[(i+1)%5]);

        eat();

        V(chopsticks[i]);
        V(chopsticks[(i+1)%5]);

        think();
    }
}
```

每位哲学家依次申请两只筷子，进餐结束后释放它们。

这个算法能够保证每只筷子被互斥使用，但**不能保证系统不发生死锁。**

## 为什么会产生死锁？

对应课件第 142 页。

假设五位哲学家恰好都执行完第一次 P 操作，但尚未执行第二次 P 操作。

此时每个人都拿到了一只筷子，却需要等待下一只筷子。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 275" role="img" aria-label="箭头表示等待关系：P0 等待 P1 持有的筷子，以此类推，最终构成闭环。">
    <defs>
      <marker id="process-philosophers-134-0-philcycle" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#C84646"/>
      </marker>
    </defs>
    <line x1="187.79187360416103" y1="41.92655282631901" x2="249.78523101327778" y2="86.96736343787857" stroke="#C84646" stroke-width="1.8" marker-end="url(#process-philosophers-134-0-philcycle)"/>
    <text x="229.4410322684471" y="57.186437851565785" font-size="10" text-anchor="middle" fill="#C84646">等 C1</text>
    <circle cx="170" cy="29" r="23" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="170" y="25" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">P0</text>
    <text x="170" y="39" text-anchor="middle" font-size="9" fill="currentColor">持有 C0</text>
    <line x1="264.01609973403885" y1="123.15980042661076" x2="240.33674428047638" y2="196.03736287696105" stroke="#C84646" stroke-width="1.8" marker-end="url(#process-philosophers-134-0-philcycle)"/>
    <text x="266.17761053672666" y="170.25" font-size="10" text-anchor="middle" fill="#C84646">等 C2</text>
    <circle cx="270.8119907272863" cy="102.24419859625559" r="23" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="270.8119907272863" y="98.24419859625559" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">P1</text>
    <text x="270.8119907272863" y="112.24419859625559" text-anchor="middle" font-size="9" fill="currentColor">持有 C1</text>
    <line x1="210.31327152117493" y1="220.75580140374444" x2="133.6852676100664" y2="220.75580140374444" stroke="#C84646" stroke-width="1.8" marker-end="url(#process-philosophers-134-0-philcycle)"/>
    <text x="170" y="240.12712429686843" font-size="10" text-anchor="middle" fill="#C84646">等 C3</text>
    <circle cx="232.30523674300215" cy="220.75580140374444" r="23" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="232.30523674300215" y="216.75580140374444" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">P2</text>
    <text x="232.30523674300215" y="230.75580140374444" text-anchor="middle" font-size="9" fill="currentColor">持有 C2</text>
    <line x1="100.89887226375043" y1="199.84019957338927" x2="77.21951681018795" y2="126.96263712303895" stroke="#C84646" stroke-width="1.8" marker-end="url(#process-philosophers-134-0-philcycle)"/>
    <text x="73.82238946327334" y="170.24999999999997" font-size="10" text-anchor="middle" fill="#C84646">等 C4</text>
    <circle cx="107.69476325699786" cy="220.75580140374444" r="23" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="107.69476325699786" y="216.75580140374444" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">P3</text>
    <text x="107.69476325699786" y="230.75580140374444" text-anchor="middle" font-size="9" fill="currentColor">持有 C3</text>
    <line x1="86.97988287687477" y1="89.31764576993653" x2="148.97324028599147" y2="44.27683515837701" stroke="#C84646" stroke-width="1.8" marker-end="url(#process-philosophers-134-0-philcycle)"/>
    <text x="110.55896773155288" y="57.18643785156577" font-size="10" text-anchor="middle" fill="#C84646">等 C0</text>
    <circle cx="69.18800927271373" cy="102.24419859625554" r="23" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="69.18800927271373" y="98.24419859625554" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">P4</text>
    <text x="69.18800927271373" y="112.24419859625554" text-anchor="middle" font-size="9" fill="currentColor">持有 C4</text>
    <text x="170" y="130" font-size="14" text-anchor="middle" font-weight="bold" fill="#C84646">循环等待</text>
    <text x="170" y="150" font-size="11" text-anchor="middle" fill="currentColor">无人能够进餐</text>
  </svg>
  <figcaption>箭头表示等待关系：P0 等待 P1 持有的筷子，以此类推，最终构成闭环。</figcaption>
</figure>

等待关系为：

$$
P_0\rightarrow P_1\rightarrow P_2
\rightarrow P_3\rightarrow P_4\rightarrow P_0
$$

此时任何一位哲学家都无法获得第二只筷子，也就无法完成进餐并释放第一只筷子。

### 五个人都先拿左侧会怎样

把每支筷子看成一个二值信号量。若五人都先成功拿到左侧，桌上已没有空闲筷子。每人下一步都需要邻座手中的筷子，但都要吃完才释放。任何一人都无法先完成，形成环。

### 死锁产生的四个必要条件

这是第三章的知识，在这里先结合哲学家进餐问题理解。

| 必要条件 | 在本题中的表现 |
|---|---|
| 互斥条件 | 每只筷子只能由一个哲学家持有 |
| 请求和保持条件 | 持有一只筷子，同时申请另一只 |
| 不剥夺条件 | 已取得的筷子不能被其他哲学家强行夺走 |
| 循环等待条件 | 五位哲学家形成环形等待关系 |

四个条件同时具备，才可能发生资源死锁。只要通过算法破坏其中一个必要条件，就可以预防这类死锁。

## 课件标准算法：按序申请资源

对应课件第 143 页。

老师给出的解决方案非常简单：只改变最后一位哲学家 P4 的筷子申请顺序。

| 哲学家 | 原申请顺序 | 修改后申请顺序 |
|---|---|---|
| P0 | C0 → C1 | C0 → C1 |
| P1 | C1 → C2 | C1 → C2 |
| P2 | C2 → C3 | C2 → C3 |
| P3 | C3 → C4 | C3 → C4 |
| P4 | C4 → C0 | **C0 → C4** |

修改之后，所有哲学家均遵循同一规则：先申请编号较小的筷子，再申请编号较大的筷子。

### 完整代码

```c
semaphore chopsticks[5] = {1, 1, 1, 1, 1};

Process Philosopher_i {
    while (true) {
        if (i == 4) {
            P(chopsticks[0]);
            P(chopsticks[4]);
        } else {
            P(chopsticks[i]);
            P(chopsticks[i+1]);
        }

        eat();

        V(chopsticks[i]);
        V(chopsticks[(i+1)%5]);

        think();
    }
}
```

这就是 PPT 第 143 页的标准程序，只是将课件分别定义的两个哲学家程序合并成一个带条件判断的程序。

也可以使用更通用的写法：

```c
int a = i;
int b = (i+1)%5;

P(chopsticks[min(a,b)]);
P(chopsticks[max(a,b)]);

eat();

V(chopsticks[a]);
V(chopsticks[b]);
```

### 为什么修改一个进程就能预防死锁？

<figure class="lesson-visual">
  <strong>原始申请顺序</strong>
  <svg viewBox="0 0 340 115" role="img" aria-label="原始申请顺序">
    <defs>
      <marker id="process-philosophers-282-0-orderarrow0" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <circle cx="30" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="30" y="37" text-anchor="middle" font-size="12" fill="currentColor">C0</text>
    <path d="M49 33 H80" stroke="#8191A3" stroke-width="1.6" marker-end="url(#process-philosophers-282-0-orderarrow0)"/>
    <circle cx="100" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="100" y="37" text-anchor="middle" font-size="12" fill="currentColor">C1</text>
    <path d="M119 33 H150" stroke="#8191A3" stroke-width="1.6" marker-end="url(#process-philosophers-282-0-orderarrow0)"/>
    <circle cx="170" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="170" y="37" text-anchor="middle" font-size="12" fill="currentColor">C2</text>
    <path d="M189 33 H220" stroke="#8191A3" stroke-width="1.6" marker-end="url(#process-philosophers-282-0-orderarrow0)"/>
    <circle cx="240" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="240" y="37" text-anchor="middle" font-size="12" fill="currentColor">C3</text>
    <path d="M259 33 H290" stroke="#8191A3" stroke-width="1.6" marker-end="url(#process-philosophers-282-0-orderarrow0)"/>
    <circle cx="310" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="310" y="37" text-anchor="middle" font-size="12" fill="currentColor">C4</text>
    <path d="M310 53 V89 H30 V54" fill="none" stroke="#C84646" stroke-width="1.8"/>
    <path d="M25 60 L30 53 L35 60" stroke="#C84646" fill="none" stroke-width="1.8"/>
    <text x="170" y="106" font-size="11" text-anchor="middle" fill="#C84646">C4 → C0，形成环</text>
  </svg>
  <figcaption>最后一个哲学家从C4申请C0，可能构成循环等待。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>按序申请资源</strong>
  <svg viewBox="0 0 340 115" role="img" aria-label="按序申请资源">
    <defs>
      <marker id="process-philosophers-282-1-orderarrow1" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8191A3"/>
      </marker>
    </defs>
    <circle cx="30" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="30" y="37" text-anchor="middle" font-size="12" fill="currentColor">C0</text>
    <path d="M49 33 H80" stroke="#8191A3" stroke-width="1.6" marker-end="url(#process-philosophers-282-1-orderarrow1)"/>
    <circle cx="100" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="100" y="37" text-anchor="middle" font-size="12" fill="currentColor">C1</text>
    <path d="M119 33 H150" stroke="#8191A3" stroke-width="1.6" marker-end="url(#process-philosophers-282-1-orderarrow1)"/>
    <circle cx="170" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="170" y="37" text-anchor="middle" font-size="12" fill="currentColor">C2</text>
    <path d="M189 33 H220" stroke="#8191A3" stroke-width="1.6" marker-end="url(#process-philosophers-282-1-orderarrow1)"/>
    <circle cx="240" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="240" y="37" text-anchor="middle" font-size="12" fill="currentColor">C3</text>
    <path d="M259 33 H290" stroke="#8191A3" stroke-width="1.6" marker-end="url(#process-philosophers-282-1-orderarrow1)"/>
    <circle cx="310" cy="33" r="19" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="310" y="37" text-anchor="middle" font-size="12" fill="currentColor">C4</text>
    <path d="M30 53 V89 H310 V54" fill="none" stroke="#29966D" stroke-width="1.8"/>
    <path d="M305 60 L310 53 L315 60" stroke="#29966D" fill="none" stroke-width="1.8"/>
    <text x="170" y="106" font-size="11" text-anchor="middle" fill="#29966D">C0 → C4，不存在环</text>
  </svg>
  <figcaption>资源申请关系始终由较小编号指向较大编号。</figcaption>
</figure>

当所有资源都按照编号递增的顺序申请时，等待链上的资源编号必须不断增大，不可能最终回到原来的编号。

因此，不可能形成循环等待。

**按序申请资源破坏的是循环等待条件，也称环路等待条件。**

这个知识点在本校往年试卷中直接考过。

### 最多允许几个哲学家同时进餐？

每位哲学家需要两只筷子，系统共有五只筷子。

因此：

$$
N_{\max}=\left\lfloor\frac{5}{2}\right\rfloor=2
$$

例如 P0 使用 C0、C1，P2 使用 C2、C3，两位哲学家可以同时进餐。

五只筷子不意味着五位哲学家可以同时进餐。

---

## 其他死锁预防方案

以下是对课件标准算法的补充。考试优先使用第 143 页的资源有序分配方案。

### 方案一：最多允许四位哲学家同时尝试拿筷子

增加一个计数信号量：

```c
semaphore room = 4;
semaphore chopsticks[5] = {1,1,1,1,1};
```

```c
Process Philosopher_i {
    while (true) {
        P(room);

        P(chopsticks[i]);
        P(chopsticks[(i+1)%5]);

        eat();

        V(chopsticks[i]);
        V(chopsticks[(i+1)%5]);

        V(room);

        think();
    }
}
```

最多有四位哲学家参与筷子竞争，因此不可能出现五个人各持有一只筷子、又全部等待下一只筷子的完整环路。

注意 `room = 4` 限制的是参与竞争的哲学家数量，而不是同时进餐的数量。最多仍然只有两位哲学家同时进餐。

### 方案二：一次性申请两只筷子

只有两只筷子都可用时，才允许哲学家获得资源；否则一只也不分配。

```text
原子地申请两只筷子
eat()
释放两只筷子
think()
```

该方案破坏了请求和保持条件，因为不会出现持有一只筷子、等待另一只筷子的情况。

下一节课件中的 AND 型信号量正是用于实现这种操作。

### 方案三：奇偶哲学家采用不同的申请顺序

奇数编号哲学家先申请一侧筷子，偶数编号哲学家先申请另一侧筷子，同样可以破坏完整的循环等待。

| 解决方案 | 核心思想 |
|---|---|
| 课件标准算法 | 按资源编号递增申请 |
| room = 4 | 限制参与资源竞争的进程数量 |
| 一次性申请 | 要么获得全部资源，要么一个也不获得 |
| 奇偶不同顺序 | 破坏环形申请关系 |

上述方案能够预防相应的死锁，但不代表在任意调度策略下都能够保证每个哲学家不会发生饥饿。

---

## 睡眠理发师问题（Sleeping Barber Problem）

对应课件第 144 页，老师将其列为课后思考题，PPT 没有给出标准答案。

### 问题描述

理发店内有一位理发师、一把理发椅和 n 把等候椅。

- 没有顾客时，理发师睡觉。
- 顾客到来时，如果理发师空闲，则接受理发。
- 如果理发师忙，但还有空闲等候椅，则坐下等待。
- 如果理发师忙且所有等候椅均已占用，则顾客直接离开。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 220" role="img" aria-label="理发椅不计入 n 把等候椅，所以店内最多可接纳 n+1 位尚未完成理发的顾客。">
    <rect x="7" y="5" width="326" height="210" rx="6" fill="#888888" fill-opacity=".04" stroke="#888888" stroke-opacity=".5"/>
    <rect x="17" y="19" width="306" height="88" rx="5" fill="#4D85D4" fill-opacity=".06" stroke="#4D85D4" stroke-opacity=".5"/>
    <text x="170" y="34" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">理发区</text>
    <circle cx="104" cy="55" r="9" fill="#4D85D4"/>
    <path d="M104 66 V87 M90 74 H118 M104 87 L94 99 M104 87 L114 99" stroke="#4D85D4" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="142" y="55" width="62" height="36" rx="5" fill="#C18845" fill-opacity=".25" stroke="#C18845"/>
    <text x="173" y="76" font-size="11" text-anchor="middle" fill="currentColor">顾客 A</text>
    <text x="104" y="51" text-anchor="end" font-size="10" fill="currentColor">理发师</text>
    <text x="254" y="77" text-anchor="middle" font-size="10" fill="currentColor">1 把理发椅</text>
    <rect x="17" y="121" width="220" height="82" rx="5" fill="#888888" fill-opacity=".05" stroke="#888888" stroke-opacity=".5"/>
    <text x="127" y="138" font-size="11" text-anchor="middle" fill="currentColor">等候区（n = 3）</text>
    <rect x="26" y="148" width="61" height="44" rx="5" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="56" y="174" font-size="11" text-anchor="middle" fill="currentColor">顾客 B</text>
    <rect x="95" y="148" width="61" height="44" rx="5" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="125" y="174" font-size="11" text-anchor="middle" fill="currentColor">顾客 C</text>
    <rect x="164" y="148" width="61" height="44" rx="5" fill="#888888" fill-opacity=".05" stroke="#888888"/>
    <text x="194" y="174" font-size="11" text-anchor="middle" fill="currentColor">空椅</text>
    <path d="M328 165 H246 m7 -4 l-7 4 l7 4" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <text x="286" y="153" font-size="10" text-anchor="middle" fill="currentColor">新顾客</text>
  </svg>
  <figcaption>理发椅不计入 n 把等候椅，所以店内最多可接纳 n+1 位尚未完成理发的顾客。</figcaption>
</figure>

### 分析同步与互斥关系

| 关系 | 类型 |
|---|---|
| 没有顾客时，理发师等待 | 同步 |
| 顾客到来后通知理发师 | 同步 |
| 顾客等待理发完成 | 同步 |
| 多个顾客竞争有限的座位 | 互斥 |
| 修改顾客计数及等待队列 | 互斥 |

它与生产者—消费者问题有相似之处，但有一个关键区别：**等候区已满时，新顾客直接离开，而不是继续阻塞等待空位。**

## 睡眠理发师问题的参考算法

为了完整满足课件要求，这里采用顾客计数和 FIFO 队列实现，并为每位顾客设置独立的完成信号量，保证顾客不会在自己的理发尚未完成时离开。

### 定义变量

| 变量 | 初值 | 含义 |
|---|---:|---|
| mutex | 1 | 互斥保护顾客计数和队列 |
| customers | 0 | 等待理发师处理的顾客请求 |
| done[i] | 0 | 顾客 i 的理发完成信号 |
| count | 0 | 店内已接纳且尚未完成服务的顾客数量 |

`count` 包括正在理发及等待理发的顾客，最大值为 n+1。

### 完整并发程序

```c
semaphore mutex = 1;
semaphore customers = 0;
semaphore done[N] = {0};

int count = 0;
Queue Q;
```

理发师进程：

```c
Process Barber {
    while (true) {
        P(customers);    // 没有请求则睡眠

        P(mutex);
        i = Q.dequeue();
        V(mutex);

        cut_hair(i);

        P(mutex);
        count--;
        V(mutex);
        V(done[i]);      // 通知该顾客理发完成
    }
}
```

第 i 个顾客进程（一次到店）：

```c
Process Customer_i {
    P(mutex);

    if (count == n+1) {
        V(mutex);
        leave();
        return;
    }

    count++;
    Q.enqueue(i);
    V(mutex);

    V(customers);        // 发出理发请求
    P(done[i]);         // 等待自己的理发完成
    leave();
}
```

其中 N 表示顾客进程总数，队列按接纳次序服务。模型将叫号、就座及理发过程统一抽象为 `cut_hair(i)`。

### 沿着顾客进店顺序推一遍

设有 2 把等待椅。第一名顾客可由空闲理发师服务，随后进来的两人可以等待。第四名到达时，服务位和等候椅都已满，应释放对共享计数的互斥访问权后离开。完成一个服务时释放位置，理发师从队列取下一位。

### 算法的两个易错点

**错误一：持有 mutex 等待理发完成。**

```c
P(mutex);
count++;
V(customers);
P(done[i]);  // 错误：此处还持有 mutex
V(mutex);
```

理发师也需要 mutex 才能操作队列，因此可能发生死锁。顾客等待 P(done[i]) 前应先释放 mutex。

**错误二：没有顾客时不断查询顾客数量。**

```c
while (count == 0);
```

这属于忙等待，不能真正实现理发师睡眠。记录型信号量 `P(customers)` 可以使理发师阻塞并释放 CPU，满足让权等待原则。

## 本校往年题与课件思考题

在现有往年题汇编中，没有检索到直接以哲学家进餐或睡眠理发师为题面的试题，但检索到了与两种死锁预防方案直接相关的真题。

2014—2015 学年 A 卷 · 选择题第3题
**1. 采用为系统中的所有资源编号，并在分配资源时严格按编号从小到大进行分配的方法，破坏了产生死锁的（ ）条件。**

A. 互斥条件

B. 请求和保持条件

C. 不剥夺条件

D. 环路等待条件

??? note "展开讲解或参考解"

    **答案：D。**

    资源申请始终按照编号递增的方向进行，因此无法形成循环等待。这正是 PPT 第143页哲学家进餐标准算法的理论依据。

2022 年 B 卷 · 简答题第40题
**2. 试说明资源的静态分配策略能防止死锁的原因。**

??? note "展开讲解或参考解"

    资源静态分配策略要求进程在运行前一次性申请全部所需资源，只有在获得全部资源后才开始执行，运行过程中不再申请新的资源。因此破坏了死锁的请求和保持条件，从而防止死锁发生。

    得分关键词：一次性分配、请求和保持条件。

PPT 第141～143页 · 课件算法分析题
**3. 为什么五位哲学家按相同方向依次申请两只筷子可能产生死锁？如何修改程序？**

??? note "展开讲解或参考解"

    当五位哲学家分别获得第一只筷子后，每位哲学家都在等待被相邻哲学家占有的第二只筷子，形成循环等待，导致死锁。

    可规定所有哲学家先申请编号较小的筷子，再申请编号较大的筷子，破坏循环等待条件，从而防止死锁。

    完整 PV 程序见本节第四部分。

PPT 第144页 · 课后思考题
**4. 使用记录型信号量实现睡眠理发师问题。**

??? note "展开讲解或参考解"

    应首先定义顾客请求信号量、互斥信号量及顾客计数变量，并明确初值。

    理发师通过 P 操作等待顾客请求；顾客在互斥保护下判断是否还有接纳空间，满员则离开，否则加入等待队列并通知理发师。理发完成后，通过同步信号通知相应顾客离开。

    完整参考算法见本节第七部分。

---

## 本节考前速记

| 知识点 | 核心结论 |
|---|---|
| 筷子信号量 | 五个，初值均为1 |
| Pi 所需筷子 | Ci、C(i+1)%5 |
| 最大同时进餐人数 | 2人 |
| 初始算法缺陷 | 可能发生循环等待 |
| 课件标准算法 | P4改变筷子申请次序 |
| 按序申请资源 | 破坏循环等待条件 |
| 限制竞争人数 | room = 4 |
| 一次性申请资源 | 破坏请求和保持条件 |
| 理发店最大容量 | n+1 |
| 理发师睡眠 | P(customers) 阻塞 |
| 等候区满 | 顾客直接离开 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

在五位哲学家、五只筷子的经典进餐问题中，为分别控制每只筷子的互斥访问，应设置（ ）。

*来源：PPT第141页*

- A. 一个初值为5的信号量
- B. 五个初值均为1的信号量
- C. 五个初值均为0的信号量
- D. 一个初值为2的信号量

??? note "展开答案"

    **参考答案：** B · 五个初值均为1的信号量

    每只筷子都是独立的临界资源，哲学家需要指定的两只筷子，因此应分别设置互斥信号量。

### 自测 2 { #self-2 }

按照老师PPT的筷子编号方式，哲学家P4进餐需要获得哪两只筷子？

*来源：PPT第141页*

- A. C3、C4
- B. C4、C5
- C. C0、C1
- D. C4、C0

??? note "展开答案"

    **参考答案：** D · C4、C0

    哲学家Pi需要Ci和C(i+1)%5。对于P4，(4+1)%5=0。

### 自测 3 { #self-3 }

五位哲学家均已获得第一只筷子，并执行了申请第二只筷子的P操作，此时五个记录型筷子信号量的值分别为（ ）。

*来源：记录型信号量与哲学家进餐综合计算*

- A. 均为-1
- B. 均为0
- C. 均为1
- D. 均为-2

??? note "展开答案"

    **参考答案：** A · 均为-1

    每个信号量初值为1，先被一个进程成功申请而变为0，再被另一个进程申请而变为-1，后者阻塞。

### 自测 4 { #self-4 }

在五位哲学家、五只筷子的情况下，最多允许多少位哲学家同时进餐？

*来源：PPT第139页变式*

- A. 1
- B. 3
- C. 2
- D. 4

??? note "展开答案"

    **参考答案：** C · 2

    每位哲学家需要两只独立的筷子，最多只能有floor(5/2)=2位哲学家同时进餐。

### 自测 5 { #self-5 }

采用为系统中的所有资源编号，并在分配资源时严格按编号从小到大进行分配的方法，破坏了产生死锁的（ ）条件。

*来源：2014—2015学年A卷 · 选择题第3题*

- A. 互斥条件
- B. 请求和保持条件
- C. 不剥夺条件
- D. 环路等待条件

??? note "展开答案"

    **参考答案：** D · 环路等待条件

    严格按照资源编号递增申请，使等待链不可能形成闭环。

### 自测 6 { #self-6 }

按照老师PPT第143页的标准算法，哲学家P0～P3依次申请Ci、C(i+1)%5，则P4应按照什么顺序申请筷子？

*来源：PPT第143页*

- A. 先C4，再C0
- B. 先C0，再C4
- C. 只申请C4
- D. 不需要申请筷子

??? note "展开答案"

    **参考答案：** B · 先C0，再C4

    P4需要改变申请次序，先申请编号较小的C0，再申请C4，使所有哲学家均按照资源编号递增申请。

### 自测 7 { #self-7 }

如果哲学家必须一次性获得进餐所需的全部筷子，否则一只也不分配，这主要破坏了死锁的什么必要条件？

*来源：2022年B卷 · 简答题第40题变式*

- A. 请求和保持条件
- B. 互斥条件
- C. 不剥夺条件
- D. 资源共享条件

??? note "展开答案"

    **参考答案：** A · 请求和保持条件

    进程不能在持有部分筷子的同时等待其余筷子，因此破坏请求和保持条件。

### 自测 8 { #self-8 }

睡眠理发师问题中有一位理发师、一把理发椅和5把等候椅。店内最多可以接纳多少位尚未完成理发的顾客？

*来源：PPT第144页*

- A. 4
- B. 5
- C. 6
- D. 7

??? note "展开答案"

    **参考答案：** C · 6

    5把等候椅容纳5位等待顾客，理发椅另外容纳1位顾客，所以总容量为6。

### 自测 9 { #self-9 }

在睡眠理发师问题中，当店内没有顾客时，使用P(customers)使理发师进程阻塞，相较于while空循环等待，主要满足了什么原则？

*来源：PPT第144页及记录型信号量综合分析*

- A. 忙则等待
- B. 有限等待
- C. 封闭性
- D. 让权等待

??? note "展开答案"

    **参考答案：** D · 让权等待

    记录型信号量使理发师阻塞并释放CPU，而不是持续占用CPU检查是否有顾客。

### 自测 10 { #self-10 }

睡眠理发师算法中，顾客在持有mutex的情况下执行P(done[i])等待理发完成，而理发师必须获得mutex才能处理顾客队列。这种写法可能导致（ ）。

*来源：理发师算法分析变式*

- A. 理发师自动提高优先级
- B. 顾客与理发师发生死锁
- C. 系统自动取消互斥关系
- D. 等待队列容量自动增加

??? note "展开答案"

    **参考答案：** B · 顾客与理发师发生死锁

    顾客持有mutex等待理发师完成服务，理发师又等待顾客释放mutex，形成循环等待。


下一节：[**AND 型信号量与信号量集**](process-and-semaphore.md)

*讲解整理自《开始操作系统复习》“第二章第十节：哲学家进餐问题与睡眠理发师问题”。课件页码沿用阅读版合订本。*
