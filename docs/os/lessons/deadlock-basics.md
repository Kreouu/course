---
title: 死锁与四个必要条件
course: 操作系统
kind: knowledge
---

# 死锁与四个必要条件

[返回本章速查](../scheduling.md) · [资料与覆盖](../sources.md)

## 死锁的基本概念（Deadlock）

对应 PPT 第225～227页。

死锁是指多个进程在运行过程中因争夺资源而造成的一种僵局，若无外力作用，这些进程都无法继续向前推进。

课件列出了四种死锁实例：

<figure class="lesson-visual">
  <strong>交通死锁</strong>
  <svg viewBox="0 0 150 125" role="img" aria-label="交通死锁">
    <path d="M50 0 H100 V50 H150 V100 H100 V125 H50 V100 H0 V50 H50 Z" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".4"/>
    <rect x="55" y="24" width="19" height="39" rx="4" transform="rotate(0 64.5 43.5)" fill="#4D85D4"/>
    <rect x="87" y="55" width="19" height="39" rx="4" transform="rotate(90 96.5 74.5)" fill="#29966D"/>
    <rect x="76" y="85" width="19" height="39" rx="4" transform="rotate(180 85.5 104.5)" fill="#C18845"/>
    <rect x="24" y="67" width="19" height="39" rx="4" transform="rotate(90 33.5 86.5)" fill="#9270C2"/>
    <text x="75" y="78" text-anchor="middle" font-size="10" fill="currentColor">互相等待</text>
  </svg>
  <figcaption>车辆相互占据对方需要通过的位置。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>哲学家进餐死锁</strong>
  <svg viewBox="0 0 150 125" role="img" aria-label="哲学家进餐死锁">
    <circle cx="75" cy="62" r="36" fill="#888888" fill-opacity=".08" stroke="#888888"/>
    <circle cx="75" cy="14" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="75" y="18" text-anchor="middle" font-size="9" fill="currentColor">P0</text>
    <path d="M86.75570504584947 45.819660112501055 L94.98469857794409 34.49342219125179" stroke="#C18845" stroke-width="4"/>
    <circle cx="120.65071278216737" cy="47.16718427000252" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="120.65071278216737" y="51.16718427000252" text-anchor="middle" font-size="9" fill="currentColor">P1</text>
    <path d="M94.02113032590307 68.18033988749895 L107.33592155403522 72.5065778087482" stroke="#C18845" stroke-width="4"/>
    <circle cx="103.2136921100387" cy="100.83281572999748" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="103.2136921100387" y="104.83281572999748" text-anchor="middle" font-size="9" fill="currentColor">P2</text>
    <path d="M75 82 L75 96" stroke="#C18845" stroke-width="4"/>
    <circle cx="46.78630788996129" cy="100.83281572999748" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="46.78630788996129" y="104.83281572999748" text-anchor="middle" font-size="9" fill="currentColor">P3</text>
    <path d="M55.97886967409693 68.18033988749895 L42.66407844596478 72.50657780874822" stroke="#C18845" stroke-width="4"/>
    <circle cx="29.349287217832632" cy="47.16718427000251" r="12" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="29.349287217832632" y="51.16718427000251" text-anchor="middle" font-size="9" fill="currentColor">P4</text>
    <path d="M63.24429495415053 45.819660112501055 L55.01530142205591 34.493422191251796" stroke="#C18845" stroke-width="4"/>
  </svg>
  <figcaption>每人持有一只筷子并等待另一只。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>两进程共享资源</strong>
  <svg viewBox="0 0 150 125" role="img" aria-label="两进程共享资源">
    <defs>
      <marker id="deadlock-basics-91-0-dl2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#8191A3"/>
      </marker>
    </defs>
    <circle cx="75" cy="15" r="14" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="75" y="19" text-anchor="middle" font-size="10" fill="currentColor">P1</text>
    <circle cx="75" cy="110" r="14" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="75" y="114" text-anchor="middle" font-size="10" fill="currentColor">P2</text>
    <rect x="12" y="48" width="30" height="30" rx="3" fill="#C18845" fill-opacity=".17" stroke="#C18845"/>
    <text x="27" y="67" font-size="10" text-anchor="middle" fill="currentColor">R1</text>
    <rect x="109" y="48" width="30" height="30" rx="3" fill="#C18845" fill-opacity=".17" stroke="#C18845"/>
    <text x="124" y="67" font-size="10" text-anchor="middle" fill="currentColor">R2</text>
    <g stroke="#8191A3" stroke-width="1.5" fill="none" marker-end="url(#deadlock-basics-91-0-dl2)">
      <path d="M37 48 L64 25"/>
      <path d="M86 25 L109 48"/>
      <path d="M109 78 L86 100"/>
      <path d="M64 100 L37 78"/>
    </g>
  </svg>
  <figcaption>各自持有一个资源，等待对方释放资源。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>消息通信死锁</strong>
  <svg viewBox="0 0 150 125" role="img" aria-label="消息通信死锁">
    <defs>
      <marker id="deadlock-basics-109-0-dl3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#8191A3"/>
      </marker>
    </defs>
    <circle cx="75" cy="17" r="15" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="75" y="21" text-anchor="middle" font-size="10" fill="currentColor">P1</text>
    <circle cx="126" cy="100" r="15" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="126" y="104" text-anchor="middle" font-size="10" fill="currentColor">P2</text>
    <circle cx="24" cy="100" r="15" fill="#4D85D4" fill-opacity=".15" stroke="#4D85D4"/>
    <text x="24" y="104" text-anchor="middle" font-size="10" fill="currentColor">P3</text>
    <g stroke="#8191A3" stroke-width="1.5" fill="none" marker-end="url(#deadlock-basics-109-0-dl3)">
      <path d="M83 31 L117 85"/>
      <path d="M110 100 H40"/>
      <path d="M33 85 L67 31"/>
    </g>
    <text x="75" y="72" font-size="10" text-anchor="middle" fill="currentColor">相互等待</text>
  </svg>
  <figcaption>三个进程都先等待接收消息。</figcaption>
</figure>

### 死锁、阻塞与饥饿的区别

| 比较项 | 普通阻塞 | 死锁 | 饥饿 |
|---|---|---|---|
| 原因 | 等待资源或事件 | 相互依赖、相互等待 | 长期得不到资源或调度机会 |
| 能否正常解除 | 可以 | 无法自行解除 | 可能长期无法解除 |
| 典型例子 | 等待磁盘I/O | 哲学家进餐死锁 | SJF中的长作业 |

饥饿是结合前面调度算法增加的辨析内容。

**死锁进程处于阻塞状态，但阻塞进程不一定发生死锁。** 普通阻塞所等待的事件仍有可能正常发生。

## 从 PV 程序分析死锁

### 生产者—消费者问题

对应 PPT 第228～229页。

课件在正确算法的基础上，将消费者的两个 P 操作交换顺序，构成错误算法。

正确的消费者程序
```c
P(full);
P(mutex);

consume_buffer();

V(mutex);
V(empty);
```

错误的消费者程序
```c
P(mutex);
P(full);

consume_buffer();

V(mutex);
V(empty);
```

假设缓冲池为空，初始 `empty=n, full=0, mutex=1`。

| 步骤 | 执行操作 | 结果 |
|---|---|---|
| ① | 消费者 P(mutex) | 获得互斥访问权 |
| ② | 消费者 P(full) | 无产品，阻塞 |
| ③ | 生产者 P(empty) | 获得空缓冲区 |
| ④ | 生产者 P(mutex) | 无法获得互斥访问权，阻塞 |

<figure class="lesson-visual">
  <svg viewBox="0 0 340 137" role="img" aria-label="缓冲池为空时，消费者等待 full，生产者等待 mutex，形成闭环。">
    <defs>
      <marker id="deadlock-basics-188-0-dlpc" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6Z" fill="#C84646"/>
      </marker>
    </defs>
    <rect x="10" y="43" width="100" height="45" rx="5" fill="#4D85D4" fill-opacity=".13" stroke="#4D85D4"/>
    <rect x="230" y="43" width="100" height="45" rx="5" fill="#29966D" fill-opacity=".13" stroke="#29966D"/>
    <text x="60" y="70" text-anchor="middle" font-size="12" fill="currentColor">消费者</text>
    <text x="280" y="70" text-anchor="middle" font-size="12" fill="currentColor">生产者</text>
    <path d="M60 43 V20 H280 V43" stroke="#C84646" stroke-width="1.5" fill="none" marker-end="url(#deadlock-basics-188-0-dlpc)"/>
    <path d="M280 88 V111 H60 V88" stroke="#C84646" stroke-width="1.5" fill="none" marker-end="url(#deadlock-basics-188-0-dlpc)"/>
    <text x="170" y="14" font-size="11" text-anchor="middle" fill="currentColor">等待生产者 V(full)</text>
    <text x="170" y="130" font-size="11" text-anchor="middle" fill="currentColor">等待消费者 V(mutex)</text>
    <text x="170" y="69" font-size="13" font-weight="bold" text-anchor="middle" fill="#C84646">死锁</text>
  </svg>
  <figcaption>缓冲池为空时，消费者等待 full，生产者等待 mutex，形成闭环。</figcaption>
</figure>

结合你的历史错题，此时记录型信号量的值为：

$$
empty=n-1,\quad full=-1,\quad mutex=-1
$$

对称地，如果生产者先 P(mutex) 再 P(empty)，则缓冲池满时也可能产生死锁。

### 哲学家进餐问题

对应 PPT 第230页。

```c
P(chopstick[i]);
P(chopstick[(i+1)%5]);

eat();

V(chopstick[i]);
V(chopstick[(i+1)%5]);
```

如果五位哲学家分别获得第一只筷子，再同时申请第二只筷子，就会形成循环等待：

$$
P_0\rightarrow P_1\rightarrow P_2
\rightarrow P_3\rightarrow P_4\rightarrow P_0
$$

每只筷子的信号量均变为 -1。

之前学习的按序申请资源、限制竞争人数、AND 型信号量，都是为了解决这一类死锁问题。

## 产生死锁的两个原因

对应 PPT 第231页，也是原作业第27题的内容。

| 原因 | 解释 |
|---|---|
| 竞争非剥夺性资源 | 进程已经占有的资源不能随意被强制收回 |
| 进程推进顺序非法 | 并发进程以不恰当的次序申请和释放资源 |

课件将资源分为：

- 可剥夺性资源：例如内存、CPU，可以通过对换或保存现场等方式收回。
- 非剥夺性资源：例如正在使用的打印机，通常必须等当前操作完成后才能安全释放。

资源竞争本身不一定产生死锁，不恰当的资源申请和释放顺序才可能使竞争演变为死锁。

## 死锁产生的四个必要条件

对应 PPT 第232页。

**互斥条件**
Mutual Exclusion
一个资源实例在同一时刻只能由一个进程使用。
实例：一只筷子不能同时被两位哲学家持有。

**请求和保持条件**
Hold and Wait
进程已经持有资源，同时又提出新的资源请求。
实例：拿着第一只筷子，等待第二只筷子。

**不剥夺条件**
No Preemption
进程已获得的资源，在正常使用完之前不能被强制剥夺。
实例：不能强行夺走其他哲学家的筷子。

**环路等待条件**
Circular Wait
存在一个进程与资源相互等待的环形链。
实例：五位哲学家形成完整的等待环路。

记忆口诀：**互、保、不、环。**

四个条件必须同时存在，资源死锁才有可能发生。破坏其中任意一个必要条件，就能预防资源死锁。

注意逻辑关系：

$$
死锁\Rightarrow 四个必要条件成立
$$

$$
任一必要条件不成立\Rightarrow 不发生资源死锁
$$

四个必要条件不能不加区分地当作充分条件。例如存在多个同类资源实例时，资源分配图中出现环路，也不一定已经发生死锁。这个问题将在死锁检测部分详细讲解。

## 处理死锁的基本方法

对应 PPT 第233页。

| 比较项 | 预防死锁 | 避免死锁 | 检测与解除 |
|---|---|---|---|
| 基本思想 | 破坏必要条件 | 检查分配安全性 | 允许发生后处理 |
| 处理时机 | 事先 | 分配资源时 | 运行过程中检测，发现后解除 |
| 典型方法 | 资源有序分配 | 银行家算法 | 资源分配图化简 |
| 主要缺点 | 资源利用率较低 | 实现较复杂 | 检测和恢复存在开销 |

<figure class="lesson-visual">
  <svg viewBox="0 0 340 179" role="img" aria-label="预防、避免、检测和解除死锁的不同介入时机。">
    <path d="M15 35 H325" stroke="#8191A3" stroke-width="1.5"/>
    <circle cx="45" cy="35" r="4" fill="#8191A3"/>
    <text x="45" y="20" font-size="11" text-anchor="middle" fill="currentColor">制定策略</text>
    <circle cx="165" cy="35" r="4" fill="#8191A3"/>
    <text x="165" y="20" font-size="11" text-anchor="middle" fill="currentColor">申请资源</text>
    <circle cx="290" cy="35" r="4" fill="#8191A3"/>
    <text x="290" y="20" font-size="11" text-anchor="middle" fill="currentColor">发生死锁</text>
    <path d="M45 40 V59" stroke="#4D85D4" stroke-width="1.5" stroke-dasharray="3 2"/>
    <rect x="5" y="59" width="330" height="34" rx="4" fill="#4D85D4" fill-opacity=".11"/>
    <text x="16" y="80" font-size="12" font-weight="bold" fill="currentColor">预防死锁</text>
    <text x="324" y="80" font-size="11" text-anchor="end" fill="currentColor">事先限制申请规则</text>
    <path d="M165 40 V100" stroke="#29966D" stroke-width="1.5" stroke-dasharray="3 2"/>
    <rect x="5" y="100" width="330" height="34" rx="4" fill="#29966D" fill-opacity=".11"/>
    <text x="16" y="121" font-size="12" font-weight="bold" fill="currentColor">避免死锁</text>
    <text x="324" y="121" font-size="11" text-anchor="end" fill="currentColor">分配前进行安全检查</text>
    <path d="M290 40 V141" stroke="#C18845" stroke-width="1.5" stroke-dasharray="3 2"/>
    <rect x="5" y="141" width="330" height="34" rx="4" fill="#C18845" fill-opacity=".11"/>
    <text x="16" y="162" font-size="12" font-weight="bold" fill="currentColor">检测与解除</text>
    <text x="324" y="162" font-size="11" text-anchor="end" fill="currentColor">发现后进行恢复</text>
  </svg>
  <figcaption>预防、避免、检测和解除死锁的不同介入时机。</figcaption>
</figure>

预防与避免的区别尤其重要：

- **预防：** 制定规则，使死锁产生的必要条件无法同时成立。
- **避免：** 不必破坏必要条件，但每次分配资源时都要保证系统处于安全状态。

这是本校往年直接考查过的简答题。

---

## 原作业与本校往年题

第三章原作业第27题
**1. 何谓死锁？产生死锁的原因和必要条件是什么？**

??? note "展开讲解或参考解"

    死锁是指多个进程在运行过程中因争夺资源而形成的一种僵局，若无外力作用，进程将无法继续推进。

    产生原因：竞争非剥夺性资源、进程推进顺序非法。

    四个必要条件：互斥条件、请求和保持条件、不剥夺条件、环路等待条件。

    如果题目分值较高，应进一步解释四个必要条件的具体含义。

2022年B卷 · 简答题第41题
**2. 简述死锁的防止与死锁的避免的区别。**

??? note "展开讲解或参考解"

    死锁的防止是预先制定资源分配策略，通过破坏死锁产生的必要条件防止死锁。

    死锁的避免是在进程申请资源时检查资源分配的安全性，仅当分配后系统仍处于安全状态时才允许分配。

    依据往年题汇编第20页参考答案压缩整理。防止即课件中的预防。

2014—2015学年A卷 · 填空题第3题
**3. 五个进程共享资源A，资源总数为x，每个进程最多要求3个A资源。在无任何死锁控制机制的情况下，为保证系统不会发生死锁，x的最小值是多少？**

??? note "展开讲解或参考解"

    考虑最坏情况：五个进程分别获得两个资源，且都在等待第三个资源。

    <figure class="lesson-visual">
      <svg viewBox="0 0 340 105" role="img" aria-label="五个进程各占两个资源时，还需一个空闲资源才能保证有进程继续。">
        <rect x="5" y="5" width="51" height="75" rx="4" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4"/>
        <text x="30" y="20" font-size="11" text-anchor="middle" fill="currentColor">P0</text>
        <circle cx="30" cy="33" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="30" cy="50" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="30" cy="67" r="6" fill="none" stroke="#4D85D4" stroke-dasharray="2 2"/>
        <rect x="62" y="5" width="51" height="75" rx="4" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4"/>
        <text x="87" y="20" font-size="11" text-anchor="middle" fill="currentColor">P1</text>
        <circle cx="87" cy="33" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="87" cy="50" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="87" cy="67" r="6" fill="none" stroke="#4D85D4" stroke-dasharray="2 2"/>
        <rect x="119" y="5" width="51" height="75" rx="4" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4"/>
        <text x="144" y="20" font-size="11" text-anchor="middle" fill="currentColor">P2</text>
        <circle cx="144" cy="33" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="144" cy="50" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="144" cy="67" r="6" fill="none" stroke="#4D85D4" stroke-dasharray="2 2"/>
        <rect x="176" y="5" width="51" height="75" rx="4" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4"/>
        <text x="201" y="20" font-size="11" text-anchor="middle" fill="currentColor">P3</text>
        <circle cx="201" cy="33" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="201" cy="50" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="201" cy="67" r="6" fill="none" stroke="#4D85D4" stroke-dasharray="2 2"/>
        <rect x="233" y="5" width="51" height="75" rx="4" fill="#4D85D4" fill-opacity=".08" stroke="#4D85D4"/>
        <text x="258" y="20" font-size="11" text-anchor="middle" fill="currentColor">P4</text>
        <circle cx="258" cy="33" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="258" cy="50" r="6" fill="#4D85D4" stroke="#4D85D4"/>
        <circle cx="258" cy="67" r="6" fill="none" stroke="#4D85D4" stroke-dasharray="2 2"/>
        <circle cx="310" cy="44" r="9" fill="#29966D"/>
        <text x="310" y="70" font-size="10" text-anchor="middle" fill="currentColor">额外资源</text>
        <text x="140" y="97" font-size="11" text-anchor="middle" fill="currentColor">10个已占有资源</text>
      </svg>
      <figcaption>五个进程各占两个资源时，还需一个空闲资源才能保证有进程继续。</figcaption>
    </figure>

    此时如果再多一个资源，就至少能让一个进程取得全部所需资源，完成后释放资源，其他进程便能够继续执行。

    $$
    x_{\min}=5(3-1)+1=\boxed{11}
    $$

    一般公式为：

    $$
    \boxed{R_{\min}=n(k-1)+1}
    $$

    其中 n 为进程数，k 为每个进程最多需要的同类资源数量。

    该公式适用于单一类型的可重用资源，进程满足最大需求后能够完成并释放资源的经典考试模型。

## 考前速记

| 知识点 | 核心结论 |
|---|---|
| 死锁定义 | 相互等待，无法自行推进 |
| 两个原因 | 竞争非剥夺性资源、推进顺序非法 |
| 四个必要条件 | 互斥、请求和保持、不剥夺、环路等待 |
| 死锁预防 | 破坏任一必要条件 |
| 死锁避免 | 保证资源分配后的安全性 |
| 死锁检测 | 判断系统是否已发生死锁 |
| 死锁解除 | 恢复发生死锁的系统 |
| 单类资源防死锁计算 | n(k−1)+1 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

下列关于死锁与阻塞的关系，正确的是（ ）。

*来源：PPT第227页*

- A. 所有阻塞进程都已死锁
- B. 死锁进程处于阻塞状态，但阻塞不一定是死锁
- C. 死锁与阻塞完全无关
- D. 死锁进程可以自行解除死锁

??? note "展开答案"

    **参考答案：** B · 死锁进程处于阻塞状态，但阻塞不一定是死锁

    普通阻塞可以随着等待事件发生而解除，死锁则无法依靠相关进程自行解除。

### 自测 2 { #self-2 }

按照课件，产生死锁的两个主要原因是（ ）。

*来源：原作业第27题*

- A. CPU速度过慢、内存不足
- B. 进程数量过少、调度频繁
- C. 采用动态优先权、时间片过大
- D. 竞争非剥夺性资源、进程推进顺序非法

??? note "展开答案"

    **参考答案：** D · 竞争非剥夺性资源、进程推进顺序非法

    资源竞争与不恰当的推进顺序是课件归纳的两个主要原因。

### 自测 3 { #self-3 }

下列哪一项不属于资源死锁产生的四个必要条件？

*来源：PPT第232页*

- A. 让权等待条件
- B. 互斥条件
- C. 请求和保持条件
- D. 不剥夺条件

??? note "展开答案"

    **参考答案：** A · 让权等待条件

    四个条件为互斥、请求和保持、不剥夺、环路等待。让权等待是进程同步机制的准则。

### 自测 4 { #self-4 }

进程已经获得打印机，同时等待其他资源，且不释放打印机。这主要体现了哪个必要条件？

*来源：PPT第232页*

- A. 互斥条件
- B. 环路等待条件
- C. 请求和保持条件
- D. 让权等待条件

??? note "展开答案"

    **参考答案：** C · 请求和保持条件

    持有已有资源，同时申请新的资源，即请求和保持。

### 自测 5 { #self-5 }

只要破坏资源死锁的四个必要条件中的任意一个，就可以预防该类死锁。

*来源：PPT第232～233页*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    四个必要条件必须同时成立，缺少任意一个便不能发生该类资源死锁。

### 自测 6 { #self-6 }

生产者—消费者问题中，消费者错误地先执行P(mutex)，再执行P(full)。什么情况下可能发生死锁？

*来源：PPT第229页*

- A. 缓冲池已满
- B. 缓冲池为空
- C. 缓冲池容量为奇数
- D. 缓冲池容量为偶数

??? note "展开答案"

    **参考答案：** B · 缓冲池为空

    消费者持有mutex等待产品，生产者又需要获得mutex才能写入产品，形成死锁。

### 自测 7 { #self-7 }

五位哲学家各自取得第一只筷子，再分别执行一次申请第二只筷子的P操作并阻塞。此时每个记录型筷子信号量的值为（ ）。

*来源：PPT第230页 · 历史易错点强化*

- A. 1
- B. 0
- C. -5
- D. -1

??? note "展开答案"

    **参考答案：** D · -1

    每个信号量初值为1，经历两次P操作，1−2=−1。阻塞的P操作同样要执行减1。

### 自测 8 { #self-8 }

采用预先规定的资源申请策略，破坏产生死锁的必要条件，这种方法属于（ ）。

*来源：PPT第233页*

- A. 死锁检测
- B. 死锁解除
- C. 死锁预防
- D. 死锁避免

??? note "展开答案"

    **参考答案：** C · 死锁预防

    预防通过事先限制资源分配规则破坏必要条件。

### 自测 9 { #self-9 }

进程提出资源申请时，系统检查此次分配是否安全，只有安全时才进行分配。这属于（ ）。

*来源：2022年B卷 · 简答题第41题变式*

- A. 死锁避免
- B. 死锁解除
- C. 死锁检测
- D. 死锁预防

??? note "展开答案"

    **参考答案：** A · 死锁避免

    死锁避免在每次资源分配前进行安全性检查，银行家算法就是典型方法。

### 自测 10 { #self-10 }

允许系统发生死锁，然后通过相关算法识别死锁并采取恢复措施，属于（ ）。

*来源：PPT第233页*

- A. 静态资源分配
- B. 死锁检测与解除
- C. 死锁预防
- D. 死锁避免

??? note "展开答案"

    **参考答案：** B · 死锁检测与解除

    检测与解除不要求事先禁止可能引发死锁的所有资源申请，而是在运行中发现并处理死锁。

### 自测 11 { #self-11 }

六个进程共享同一种资源，每个进程最多需要4个单位。在经典单类资源模型下，为保证不会发生死锁，资源总数至少为（ ）。

*来源：2014—2015学年A卷 · 填空题第3题变式*

- A. 18
- B. 24
- C. 25
- D. 19

??? note "展开答案"

    **参考答案：** D · 19

    最坏情况为6个进程分别占有3个资源，再提供一个资源即可打破僵局，因此6×(4−1)+1=19。

### 自测 12 { #self-12 }

【错题复测】高优先级实时任务到达时，如果当前进程允许被抢占，哪种算法不需要等待下一次时钟中断就能进行抢占？

*来源：上一节第4题变式*

- A. 非抢占式轮转
- B. 非抢占式优先权
- C. 立即抢占的优先权调度
- D. 基于时钟中断的抢占式优先权调度

??? note "展开答案"

    **参考答案：** C · 立即抢占的优先权调度

    立即抢占式调度在满足抢占条件时直接切换，不必等待下一次时钟中断。


下一节：[**预防死锁**](deadlock-prevention.md)

*讲解整理自《开始操作系统复习》“第三章第六节：死锁的基本概念与必要条件”。课件页码沿用阅读版合订本。*
