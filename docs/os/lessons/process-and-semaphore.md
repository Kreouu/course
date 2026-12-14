---
title: AND 型信号量与信号量集
course: 操作系统
kind: knowledge
---

# AND 型信号量与信号量集

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 为什么需要 AND 型信号量？

对应课件第 145 页。

之前学习的记录型信号量，每次 P 操作只能申请某一种资源的一个单位。

例如某进程同时需要资源 A 和 B：

```c
P(A);
P(B);

execute();

V(A);
V(B);
```

如果获得 A 后无法获得 B，进程就会持有 A 并等待 B，从而可能产生死锁。

AND 型信号量的思想是：**将所需的多种资源一次性全部分配给进程，要么全部获得，要么一个也不获得。**

| 申请方式 | A 有空闲、B 无空闲时的结果 |
| --- | --- |
| 依次执行普通 P 操作 | 取得 A，然后等待 B |
| 一次执行 AND 型申请 | A、B 都未取得，等待两项同时可用 |

之所以称为 AND 型信号量，是因为各项资源申请条件之间采用逻辑与（AND）关系。

$$
S_1\geq1\land S_2\geq1\land\cdots\land S_n\geq1
$$

只有所有条件同时成立，才允许资源分配。

当进程所需资源通过一次完整的原子申请获得时，可以破坏死锁的请求和保持条件。

## AND 型信号量的原语实现

对应课件第 146 页。

### Swait 原语

将课件中的 Pascal 风格代码转换为便于考试书写的伪代码：

```text
Swait(S1, S2, ..., Sn):
    if S1 >= 1 and S2 >= 1 and ... and Sn >= 1:
        for i = 1 to n:
            Si = Si - 1
    else:
        将当前进程加入第一个不满足条件的Si的阻塞队列
        阻塞
        被唤醒后重新执行Swait
```

注意以下三点：

- 必须先检查全部信号量，再统一进行减 1。
- 只要有一个条件不满足，所有信号量的数值都不变。
- 被唤醒后必须重新检查全部申请条件。

检查与分配过程具有原子性，不能在检查完部分资源后，被其他相关资源分配操作插入。

### Ssignal 原语

```text
Ssignal(S1, S2, ..., Sn):
    for i = 1 to n:
        Si = Si + 1
        将Si阻塞队列中的所有进程移入就绪队列
```

课件采用唤醒对应阻塞队列中所有等待进程的方式。

为什么唤醒后还要重新检查？

因为一个进程可能同时需要 A、B、C 三种资源。即使 A 已经释放，B 和 C 也不一定可用。

唤醒只是让进程重新获得申请资源的机会，并不意味着它已经获得了所有资源。

### 与普通记录型信号量的区别（重点）

| 比较项 | 记录型信号量 | AND 型信号量 |
|---|---|---|
| 申请操作 | Wait / P | Swait |
| 释放操作 | Signal / V | Ssignal |
| 单次申请 | 一种资源的一个单位 | 多种资源各一个单位 |
| 资源不足时 | 先减 1，再阻塞 | 不减少任何信号量，直接阻塞 |
| value 能否为负数 | 能 | 按课件算法不能 |
| 唤醒对象 | 一个等待进程 | 对应队列中的所有等待进程 |
| 唤醒之后 | 继续完成原来的 P | 重新检查全部条件 |

**不能将普通记录型信号量的负数含义直接套用到 AND 型信号量上。**

例如 A = 1、B = 0：

```c
Swait(A, B);
```

执行后进程阻塞，但 A 仍然为 1，B 仍然为 0，而不是 A = 0、B = -1。

### 同时申请两类资源

需要各 1 个 R1、R2，而眼下只有 R1 可用时，本次 Swait 不会留下已占用的 R1。进程等待条件成立后重新检查整组资源。两类均可供分配时，才一起占用。

## AND 型信号量的应用

### 生产者—消费者问题

对应课件第 147 页。

之前的标准算法中，生产者必须先执行 P(empty)，再执行 P(mutex)，不能随意交换顺序，否则可能产生死锁。

使用 AND 型信号量后，可以将两个 P 操作合并成一次原子申请。

```c
semaphore mutex = 1;
semaphore empty = n;
semaphore full  = 0;

int in = 0, out = 0;
item Buffer[n];
```

**生产者 Producer**

```c
while (true) {
    produce(x);

    Swait(empty, mutex);

    Buffer[in] = x;
    in = (in+1)%n;

    Ssignal(mutex, full);
}
```

**消费者 Consumer**

```c
while (true) {
    Swait(full, mutex);

    y = Buffer[out];
    out = (out+1)%n;

    Ssignal(mutex, empty);

    consume(y);
}
```

与原算法的对应关系：

| 普通记录型信号量 | AND 型信号量 |
|---|---|
| P(empty); P(mutex); | Swait(empty, mutex); |
| P(full); P(mutex); | Swait(full, mutex); |
| V(mutex); V(full); | Ssignal(mutex, full); |
| V(mutex); V(empty); | Ssignal(mutex, empty); |

使用 `Swait` 后，生产者必须同时获得空缓冲区与互斥访问权，才可以执行写入操作。

如果 empty = 0，即使 mutex = 1，生产者也不会提前占有 mutex，因此不会产生之前讨论的持锁等待死锁。

`Swait(empty, mutex)` 和 `Swait(mutex, empty)` 的资源获取语义相同，仅可能影响课件算法选择哪个阻塞队列。

### 哲学家进餐问题

对应课件第 148 页。

```c
semaphore chopsticks[5] = {1,1,1,1,1};

Process Philosopher_i {
    while (true) {
        Swait(chopsticks[i],
              chopsticks[(i+1)%5]);

        eat();

        Ssignal(chopsticks[i],
                chopsticks[(i+1)%5]);

        think();
    }
}
```

<figure class="lesson-visual">
  <strong>普通 P 操作申请</strong>
  <svg viewBox="0 0 340 95" role="img" aria-label="普通 P 操作申请">
    <circle cx="60" cy="45" r="24" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="60" y="49" font-size="12" text-anchor="middle" fill="currentColor">P0</text>
    <rect x="187" y="23" width="59" height="44" rx="4" fill="#29966D" fill-opacity=".16" stroke="#29966D"/>
    <text x="216" y="40" font-size="12" text-anchor="middle" fill="currentColor">C0</text>
    <text x="216" y="55" font-size="10" text-anchor="middle" fill="currentColor">空闲</text>
    <rect x="264" y="23" width="59" height="44" rx="4" fill="#C18845" fill-opacity=".16" stroke="#C18845"/>
    <text x="293" y="40" font-size="12" text-anchor="middle" fill="currentColor">C1</text>
    <text x="293" y="55" font-size="10" text-anchor="middle" fill="currentColor">被占用</text>
    <path d="M84 40 H187" stroke="#29966D" stroke-width="1.7"/>
    <path d="M84 50 L264 73 V67" stroke="#888888" stroke-dasharray="4 3" fill="none"/>
    <text x="136" y="29" font-size="10" text-anchor="middle" fill="currentColor">获得 C0</text>
    <text x="136" y="85" font-size="10" text-anchor="middle" fill="currentColor">等待 C1</text>
  </svg>
  <figcaption>可能形成持有资源并相互等待的环路。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>AND 型信号量申请</strong>
  <svg viewBox="0 0 340 95" role="img" aria-label="AND 型信号量申请">
    <circle cx="60" cy="45" r="24" fill="#4D85D4" fill-opacity=".16" stroke="#4D85D4"/>
    <text x="60" y="49" font-size="12" text-anchor="middle" fill="currentColor">P0</text>
    <rect x="187" y="23" width="59" height="44" rx="4" fill="#29966D" fill-opacity=".16" stroke="#29966D"/>
    <text x="216" y="40" font-size="12" text-anchor="middle" fill="currentColor">C0</text>
    <text x="216" y="55" font-size="10" text-anchor="middle" fill="currentColor">空闲</text>
    <rect x="264" y="23" width="59" height="44" rx="4" fill="#C18845" fill-opacity=".16" stroke="#C18845"/>
    <text x="293" y="40" font-size="12" text-anchor="middle" fill="currentColor">C1</text>
    <text x="293" y="55" font-size="10" text-anchor="middle" fill="currentColor">被占用</text>
    <path d="M84 40 H187" stroke="#888888" stroke-dasharray="4 3" stroke-width="1.7"/>
    <path d="M84 50 L264 73 V67" stroke="#888888" stroke-dasharray="4 3" fill="none"/>
    <text x="136" y="29" font-size="10" text-anchor="middle" fill="currentColor">不获取</text>
    <text x="136" y="85" font-size="10" text-anchor="middle" fill="currentColor">两只都不获得</text>
  </svg>
  <figcaption>不会出现只拿一只筷子等待另一只筷子的情况。</figcaption>
</figure>

所有哲学家都可以使用完全相同的代码，不需要再对 P4 单独改变筷子申请顺序。

这里破坏的是**请求和保持条件**。上一节课件中的按序申请算法破坏的则是循环等待条件。考试要区分两种算法的原理。

---

## 一般信号量集机制

对应课件第 149～150 页。

AND 型信号量虽然可以同时申请多种资源，但每种资源一次只能申请一个单位。

如果进程需要：

- 3 台相同设备；
- 2 个缓冲区；
- 以及一个独占资源；

普通 AND 型信号量就不够灵活了。

一般信号量集机制在 AND 型信号量的基础上进一步引入两个参数：申请阈值 t 和实际分配数量 d。

### Swait 的参数形式

$$
Swait(S_1,t_1,d_1,\ldots,S_n,t_n,d_n)
$$

每三个参数组成一组。

| 参数 | 含义 |
| --- | --- |
| `S` | 信号量，说明申请哪一种资源 |
| `t` | 申请阈值，说明至少剩多少才允许申请 |
| `d` | 分配数量，说明成功后实际扣除多少 |

先判断阈值 t，成功后才扣除数量 d。

例如：

```c
Swait(S, 5, 2);
```

表示必须满足 S ≥ 5，才允许分配 2 个单位的资源。

如果 S = 6，则申请成功，S 变为 4。

如果 S = 4，尽管 4 个资源足够分配 2 个，仍然不能成功，因为没有满足申请阈值 5。

通常合理的资源申请参数应满足 $0\leq d\leq t$，避免扣除后出现负的可用资源数量。

### 一般信号量集原语实现

按照课件第 150 页：

```text
Swait(S1,t1,d1, ..., Sn,tn,dn):
    if S1 >= t1 and ... and Sn >= tn:
        for i = 1 to n:
            Si = Si - di
    else:
        加入第一个不满足条件的信号量阻塞队列
        阻塞
        被唤醒后重新执行Swait
```

释放操作：

```text
Ssignal(S1,d1, ..., Sn,dn):
    for i = 1 to n:
        Si = Si + di
        唤醒Si阻塞队列中的所有进程
```

Ssignal 不需要申请阈值参数，只需要说明释放哪一种资源、释放多少单位。

### 阈值与实际扣减分开算

S 当前值等于 4，阈值 t=3、扣减量 d=2 时，满足阈值检查，扣减后 S=2。相同参数的下一次调用会因低于阈值而等待，S 保持 2。

### 三种特殊形式

| 操作 | 含义 |
|---|---|
| Swait(S, d, d) | 有至少 d 个资源时，申请 d 个 |
| Swait(S, 1, 1) | 有至少一个资源时，申请一个 |
| Swait(S, 1, 0) | 检查是否有资源，但不占用资源 |

第三种形式尤其重要。

当 d = 0 时，操作虽然不改变信号量的值，但如果阈值条件不满足，进程仍然会被阻塞。

下一道读者—写者问题正是利用了这一特性。

## 一般信号量集的应用：读者—写者问题

对应课件第 151 页。

与之前的读者—写者问题相比，这里增加了一个限制：最多允许 RN 个读者同时读取文件。

### 定义信号量

```c
semaphore L = RN;
semaphore mutex = 1;
```

| 信号量 | 初值 | 物理含义 |
|---|---:|---|
| L | RN | 剩余的读者访问名额 |
| mutex | 1 | 写者的独占访问控制 |

以前的 `readcount` 记录当前读者数量，而这里的 L 记录剩余读者名额。

两者的关系为：

$$
readcount=RN-L
$$

例如 RN = 5，当前 L = 3，表示已经有两个读者获得了读取权限。

### 老师课件中的标准代码

**Reader**

```c
while (true) {
    Swait(L, 1, 1,
          mutex, 1, 0);

    read();

    Ssignal(L, 1);
}
```

**Writer**

```c
while (true) {
    Swait(mutex, 1, 1,
          L, RN, 0);

    write();

    Ssignal(mutex, 1);
}
```

相比之前使用 readcount、rmutex、wmutex 的标准算法，这个版本简洁很多。

### 分析读者的 Swait

```c
Swait(L, 1, 1, mutex, 1, 0);
```

| 资源 | 判断条件 | 实际操作 |
|---|---|---|
| L | L ≥ 1 | L 减 1 |
| mutex | mutex ≥ 1 | mutex 不变 |

读者必须同时满足两个条件：

- 还有剩余的读者名额。
- 没有写者正在写入。

注意 mutex 对应的 d = 0，读者只检查 mutex，而不占用它，因此其他读者仍然可以继续进入。

### 分析写者的 Swait

```c
Swait(mutex, 1, 1, L, RN, 0);
```

| 资源 | 判断条件 | 实际操作 |
|---|---|---|
| mutex | mutex ≥ 1 | mutex 减 1 |
| L | L ≥ RN | L 不变 |

由于 L 的最大值为 RN，条件 L ≥ RN 实际上要求 L = RN，即没有读者持有读取权限。

写者进入后将 mutex 变为 0，其他读者和写者都无法进入。

| 状态（RN = 3） | 可用读许可 L | 写锁 mutex |
| --- | --- | --- |
| 文件空闲 | 3 | 1 |
| 两个读者正在读取 | 1 | 1 |
| 一个写者独占文件 | 3 | 0 |

### 用一个等待中的写者验证条件

在有读者活动时，写者检查读者是否已全部离开。最后一位读者离开并归还其许可后，写者才具备进入条件。若题目要求写者优先，还需阻止持续到来的新读者抢先进入。

## 课件思考题：程序能否进一步简化？

PPT 第 151 页最后提出了这个问题，但没有给出答案。

实际上，可以删除 mutex，只保留一个初值为 RN 的信号量 L。

将文件的访问权限抽象为 RN 个单位：

- 每个读者申请一个单位。
- 每个写者一次性申请全部 RN 个单位。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 145" role="img" aria-label="每个读者使用一个资源名额，写者独占全部名额。">
    <text x="5" y="17" font-size="11" font-weight="bold" fill="currentColor">读者访问：每个读者占用一个名额</text>
    <rect x="5" y="28" width="60" height="34" rx="4" fill="#4D85D4" fill-opacity=".22" stroke="#4D85D4"/>
    <text x="35" y="49" font-size="11" text-anchor="middle" fill="currentColor">R1</text>
    <rect x="70" y="28" width="60" height="34" rx="4" fill="#4D85D4" fill-opacity=".22" stroke="#4D85D4"/>
    <text x="100" y="49" font-size="11" text-anchor="middle" fill="currentColor">R2</text>
    <rect x="135" y="28" width="60" height="34" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="165" y="49" font-size="11" text-anchor="middle" fill="currentColor">空闲</text>
    <rect x="200" y="28" width="60" height="34" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="230" y="49" font-size="11" text-anchor="middle" fill="currentColor">空闲</text>
    <rect x="265" y="28" width="60" height="34" rx="4" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <text x="295" y="49" font-size="11" text-anchor="middle" fill="currentColor">空闲</text>
    <text x="5" y="91" font-size="11" font-weight="bold" fill="currentColor">写者访问：独占全部名额</text>
    <rect x="5" y="102" width="320" height="35" rx="4" fill="#C18845" fill-opacity=".18" stroke="#C18845"/>
    <path d="M69 102 V137" stroke="#C18845" stroke-dasharray="3 3"/>
    <path d="M133 102 V137" stroke="#C18845" stroke-dasharray="3 3"/>
    <path d="M197 102 V137" stroke="#C18845" stroke-dasharray="3 3"/>
    <path d="M261 102 V137" stroke="#C18845" stroke-dasharray="3 3"/>
    <text x="165" y="124" font-size="12" text-anchor="middle" fill="currentColor">Writer 占用全部 RN 个名额</text>
  </svg>
  <figcaption>每个读者使用一个资源名额，写者独占全部名额。</figcaption>
</figure>

**请写出仅使用一个信号量的一般信号量集算法。**

```c
semaphore L = RN;
```

**Reader**

```c
while (true) {
    Swait(L, 1, 1);

    read();

    Ssignal(L, 1);
}
```

**Writer**

```c
while (true) {
    Swait(L, RN, RN);

    write();

    Ssignal(L, RN);
}
```

当写者进入时，L 从 RN 直接变为 0，所有其他读者和写者均无法获得资源。

写者完成后释放全部 RN 个访问名额。

这是根据课件思考题独立推导的参考答案，而非课件原答案。

关键在于写者必须通过一次原子操作获得全部 RN 个名额，不能改成循环执行 RN 次普通 P 操作，否则又可能发生持有部分资源并等待其他资源的问题。

---

## 三种信号量机制总结

| 比较项 | 记录型 | AND 型 | 一般信号量集 |
|---|---|---|---|
| 申请原语 | P(S) | Swait(S1, S2, …) | Swait(S1,t1,d1, …) |
| 释放原语 | V(S) | Ssignal(S1, S2, …) | Ssignal(S1,d1, …) |
| 一次申请多种资源 | 不支持 | 支持 | 支持 |
| 一次申请多个同类资源 | 不支持 | 不支持 | 支持 |
| 独立设置申请阈值 | 不支持 | 不支持 | 支持 |
| 申请失败时 | 减1后阻塞 | 数值不变 | 数值不变 |
| 被唤醒后重新检查 | 不需要重新执行P | 需要 | 需要 |
| 让权等待 | 支持 | 支持 | 支持 |

从参数表达能力来看，一般信号量集可以表达 AND 型信号量的申请操作：

$$
Swait(A,B)
$$

相当于：

$$
Swait(A,1,1,B,1,1)
$$

不过，普通记录型信号量与信号量集在阻塞计数和唤醒机制上存在区别，不能认为它们的内部实现完全相同。

## 补充拓展作业第6题

重新检查课程作业汇编时，确认第 17 页还有一道 10 月 11 日布置的哲学家进餐拓展作业。上一节已经讲过对应算法，但遗漏了作业编号，本节补充纳入复习记录。

10月11日 · 拓展作业第6题
**写出哲学家进餐问题的无死锁算法。**

??? note "展开讲解或参考解"

    课程作业汇编采用最多允许四位哲学家参与筷子竞争的方案。

    ```c
    semaphore room = 4;
    semaphore chopstick[5] = {1,1,1,1,1};

    Process Philosopher_i {
        while (true) {
            think();

            P(room);
            P(chopstick[i]);
            P(chopstick[(i+1)%5]);

            eat();

            V(chopstick[(i+1)%5]);
            V(chopstick[i]);
            V(room);
        }
    }
    ```

    **无死锁证明：**最多允许四位哲学家参与筷子竞争，因此不可能出现五人分别占有一只筷子并循环等待的情况。至少存在一个哲学家能够继续取得所需资源，完成进餐后释放筷子。

    依据课程作业与拓展作业汇编第17页整理，假设进餐在有限时间内完成且可运行进程能够得到调度。

如果考试明确要求记录型信号量实现无死锁算法，使用课件的按序申请方案或者这道拓展作业的 room 方案即可，不要未经说明就改用 AND 型信号量。

---

## 本节考前速记

| 知识点 | 核心结论 |
|---|---|
| AND 型信号量 | 全部申请成功或全部不分配 |
| Swait 失败 | 信号量不变，进程阻塞 |
| Ssignal | 释放资源，唤醒对应队列的等待者 |
| 唤醒之后 | 重新检查全部申请条件 |
| t | 申请阈值 |
| d | 实际分配数量 |
| d = 0 | 只检查条件，不扣除资源 |
| 哲学家进餐 | 原子申请两只筷子 |
| 读者—写者简化算法 | 读者申请一个名额，写者申请全部名额 |
| 一次性分配资源 | 破坏请求和保持条件 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

AND型信号量机制的核心思想是（ ）。

*来源：PPT第145页*

- A. 按照固定顺序逐个分配资源
- B. 一次性原子分配所申请的全部资源，否则一个也不分配
- C. 允许进程占用资源后无限期等待
- D. 每次只能申请一个单位的资源

??? note "展开答案"

    **参考答案：** B · 一次性原子分配所申请的全部资源，否则一个也不分配

    所有资源申请条件必须同时满足，才能进行统一的原子分配。

### 自测 2 { #self-2 }

当前AND型信号量A=2、B=0，某进程执行Swait(A,B)，并完成失败后的阻塞处理，则A、B的值分别为（ ）。

*来源：PPT第146页*

- A. 1，-1
- B. 1，0
- C. 2，-1
- D. 2，0

??? note "展开答案"

    **参考答案：** D · 2，0

    AND型信号量在全部条件满足之前不会减少任何信号量，因此A和B均保持原值。

### 自测 3 { #self-3 }

等待AND型信号量的进程被Ssignal唤醒后，是否一定已经获得了全部所需资源？

*来源：PPT第146页*

- A. 是
- B. 否

??? note "展开答案"

    **参考答案：** B · 否

    唤醒只代表能够重新参与调度和资源申请，进程仍需重新检查全部资源条件。

### 自测 4 { #self-4 }

哲学家通过一次Swait操作原子地申请两只筷子，不再持有一只筷子等待另一只。这主要破坏了死锁的哪一个必要条件？

*来源：PPT第148页*

- A. 请求和保持条件
- B. 互斥条件
- C. 不剥夺条件
- D. 资源有限条件

??? note "展开答案"

    **参考答案：** A · 请求和保持条件

    一次性获得全部所需资源，消除了持有部分筷子并等待其他筷子的情况。

### 自测 5 { #self-5 }

一般信号量集中的Swait(S,t,d)，其中t、d分别表示（ ）。

*来源：PPT第150页*

- A. 分配数量、资源总数
- B. 当前资源数量、申请阈值
- C. 申请阈值、实际分配数量
- D. 等待时间、阻塞进程数量

??? note "展开答案"

    **参考答案：** C · 申请阈值、实际分配数量

    t决定是否允许申请，d决定成功申请后实际扣除的资源数量。

### 自测 6 { #self-6 }

当前S=4，某进程执行Swait(S,5,2)，结果是（ ）。

*来源：一般信号量集计算变式*

- A. 申请成功，S=2
- B. 申请成功，S=-1
- C. 申请失败，S=2
- D. 申请失败，S=4

??? note "展开答案"

    **参考答案：** D · 申请失败，S=4

    虽然4个资源足够分配2个，但是不满足阈值5，因此申请失败，信号量保持不变。

### 自测 7 { #self-7 }

某进程执行Swait(A,3,2,B,4,1)，已知A=5、B=4，则操作成功后A、B分别为（ ）。

*来源：PPT第150页计算变式*

- A. 2，0
- B. 3，3
- C. 3，0
- D. 5，4

??? note "展开答案"

    **参考答案：** B · 3，3

    A≥3且B≥4，全部条件满足，分别扣除实际分配数量2和1，得到A=3、B=3。

### 自测 8 { #self-8 }

当S=0时，执行一般信号量集操作Swait(S,1,0)，进程会发生什么情况？

*来源：申请阈值与实际分配量辨析*

- A. 直接通过，S=0
- B. 直接通过，S=1
- C. 进程阻塞，S=0
- D. 进程阻塞，S=-1

??? note "展开答案"

    **参考答案：** C · 进程阻塞，S=0

    d=0只表示不扣除资源，不代表可以忽略申请阈值。S不满足大于等于1的条件，因此阻塞且数值不变。

### 自测 9 { #self-9 }

使用初值为RN的单个信号量L实现限制读者数量的读者—写者问题，写者应该通过哪个操作申请访问权？

*来源：PPT第151页思考题变式*

- A. Swait(L,RN,RN)
- B. Swait(L,1,1)
- C. Swait(L,RN,0)
- D. Ssignal(L,RN)

??? note "展开答案"

    **参考答案：** A · Swait(L,RN,RN)

    写者必须一次性占用全部RN个名额，将L变为0，从而阻止其他读者和写者进入。

### 自测 10 { #self-10 }

【错题复测】某普通记录型筷子信号量初值为1，哲学家P0成功申请该筷子后，P4也对该筷子执行一次P操作并阻塞。此时信号量的值为（ ）。

*来源：上一节第3题变式*

- A. 1
- B. 0
- C. -2
- D. -1

??? note "展开答案"

    **参考答案：** D · -1

    普通记录型信号量在阻塞前也会执行减1，因此S=1−1−1=−1。不要与AND型信号量的失败不扣减机制混淆。


下一节：[**进程通信 IPC**](process-ipc.md)

*讲解整理自《开始操作系统复习》“第二章第十一节：AND 型信号量与一般信号量集机制”。课件页码沿用阅读版合订本。*
