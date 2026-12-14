---
title: 读者与写者问题
course: 操作系统
kind: knowledge
---

# 读者与写者问题

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 读者—写者问题的基本模型

对应课件第 133～134 页。

多个读者（Reader）与多个写者（Writer）共享某个资源，例如文件、数据库或表格。

要求多个读者可以同时读取资源，但是写者修改资源时，不允许其他进程读取或修改资源。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 166" role="img" aria-label="多个读者允许同时读取，而写操作必须独占共享资源。">
    <rect x="4" y="5" width="90" height="36" rx="5" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="49" y="27" text-anchor="middle" font-size="11" fill="currentColor">读者 R1</text>
    <path d="M122 81 L94 23 m6 -5" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
    <rect x="4" y="60" width="90" height="36" rx="5" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="49" y="82" text-anchor="middle" font-size="11" fill="currentColor">读者 R2</text>
    <path d="M122 81 L94 78 m6 -5" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
    <rect x="4" y="115" width="90" height="36" rx="5" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="49" y="137" text-anchor="middle" font-size="11" fill="currentColor">读者 R3</text>
    <path d="M122 81 L94 133 m6 -5" stroke="#4D85D4" stroke-width="1.5" fill="none"/>
    <rect x="122" y="53" width="96" height="56" rx="5" fill="#888888" fill-opacity=".12" stroke="#888888"/>
    <text x="170" y="76" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">共享文件</text>
    <text x="170" y="93" text-anchor="middle" font-size="10" fill="currentColor">数据资源</text>
    <rect x="246" y="27" width="90" height="36" rx="5" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="291" y="49" text-anchor="middle" font-size="11" fill="currentColor">写者 W1</text>
    <path d="M246 45 L218 81" stroke="#C18845" stroke-width="1.5" stroke-dasharray="4 3"/>
    <rect x="246" y="100" width="90" height="36" rx="5" fill="#C18845" fill-opacity=".15" stroke="#C18845"/>
    <text x="291" y="122" text-anchor="middle" font-size="11" fill="currentColor">写者 W2</text>
    <path d="M246 118 L218 81" stroke="#C18845" stroke-width="1.5" stroke-dasharray="4 3"/>
  </svg>
  <figcaption>多个读者允许同时读取，而写操作必须独占共享资源。</figcaption>
</figure>

| 并发访问关系 | 读者 | 写者 |
| --- | --- | --- |
| 读者 | 允许并发 | 互斥 |
| 写者 | 互斥 | 互斥 |

三种关系必须记住：

- 读者与读者：允许并发。
- 写者与写者：必须互斥。
- 读者与写者：必须互斥。

与生产者—消费者问题不同，读者与写者之间没有固定的前趋关系，不要求必须先读后写，也不要求必须先写后读。

## 算法一：使用一个互斥信号量

对应课件第 135 页。

最容易想到的方法，是设置一个互斥信号量 `wmutex = 1`，所有读者和写者访问文件之前都申请该信号量。

**Reader**

```c
while (true) {
    P(wmutex);

    read();

    V(wmutex);
}
```

**Writer**

```c
while (true) {
    P(wmutex);

    write();

    V(wmutex);
}
```

这种算法可以保证数据访问安全，但存在一个明显缺点：读者之间也被强制互斥。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 172" role="img" aria-label="假设各读操作耗时相同，允许读者并发可以明显提高资源访问效率。">
    <text x="5" y="13" font-size="11" font-weight="bold" fill="currentColor">算法一：读者串行访问</text>
    <text x="30" y="34" text-anchor="end" font-size="10" fill="currentColor">R1</text>
    <rect x="42" y="22" width="90" height="15" rx="2" fill="#4D85D4"/>
    <text x="87" y="33" font-size="9" fill="white" text-anchor="middle">读取</text>
    <text x="30" y="52" text-anchor="end" font-size="10" fill="currentColor">R2</text>
    <rect x="134" y="40" width="90" height="15" rx="2" fill="#4D85D4"/>
    <text x="179" y="51" font-size="9" fill="white" text-anchor="middle">读取</text>
    <text x="30" y="70" text-anchor="end" font-size="10" fill="currentColor">R3</text>
    <rect x="226" y="58" width="90" height="15" rx="2" fill="#4D85D4"/>
    <text x="271" y="69" font-size="9" fill="white" text-anchor="middle">读取</text>
    <text x="5" y="100" font-size="11" font-weight="bold" fill="currentColor">目标：读者并发访问</text>
    <text x="30" y="121" text-anchor="end" font-size="10" fill="currentColor">R1</text>
    <rect x="42" y="109" width="90" height="15" rx="2" fill="#4D85D4"/>
    <text x="87" y="120" font-size="9" fill="white" text-anchor="middle">读取</text>
    <text x="30" y="139" text-anchor="end" font-size="10" fill="currentColor">R2</text>
    <rect x="42" y="127" width="90" height="15" rx="2" fill="#4D85D4"/>
    <text x="87" y="138" font-size="9" fill="white" text-anchor="middle">读取</text>
    <text x="30" y="157" text-anchor="end" font-size="10" fill="currentColor">R3</text>
    <rect x="42" y="145" width="90" height="15" rx="2" fill="#4D85D4"/>
    <text x="87" y="156" font-size="9" fill="white" text-anchor="middle">读取</text>
  </svg>
  <figcaption>假设各读操作耗时相同，允许读者并发可以明显提高资源访问效率。</figcaption>
</figure>

所以，该算法不是因为数据错误而不正确，而是**不能满足读者之间允许并发的要求**。

## 算法二：引入读者计数 readcount

对应课件第 136 页。

既然读者之间不需要互斥，就可以将多个读者看成一个整体。整个读者群体与写者互斥。

设置：

```c
semaphore wmutex = 1;
int readcount = 0;
```

readcount 用于记录已经进入读者群体、尚未完成退出操作的读者数量。

### 第一个读者与最后一个读者

<figure class="lesson-visual">
  <svg viewBox="0 0 340 176" role="img" aria-label="第一位读者取得写锁，最后一位读者离开时释放写锁。">
    <text x="30" y="30" font-size="11" text-anchor="end" fill="currentColor">R1</text>
    <rect x="44" y="15" width="129" height="22" rx="3" fill="#4D85D4" fill-opacity=".8"/>
    <text x="108.5" y="30" font-size="10" text-anchor="middle" fill="white">读取</text>
    <text x="30" y="57" font-size="11" text-anchor="end" fill="currentColor">R2</text>
    <rect x="87" y="42" width="172" height="22" rx="3" fill="#4D85D4" fill-opacity=".8"/>
    <text x="173" y="57" font-size="10" text-anchor="middle" fill="white">读取</text>
    <text x="30" y="84" font-size="11" text-anchor="end" fill="currentColor">R3</text>
    <rect x="130" y="69" width="172" height="22" rx="3" fill="#4D85D4" fill-opacity=".8"/>
    <text x="216" y="84" font-size="10" text-anchor="middle" fill="white">读取</text>
    <text x="30" y="112" font-size="10" text-anchor="end" fill="currentColor">写锁</text>
    <rect x="44" y="96" width="258" height="25" rx="3" fill="#C18845" fill-opacity=".8"/>
    <text x="173" y="112" font-size="11" text-anchor="middle" fill="white">wmutex 被读者群体占用</text>
    <path d="M44 121 V144 M302 121 V144" stroke="currentColor" opacity=".6"/>
    <text x="44" y="157" font-size="10" fill="currentColor">P(wmutex)</text>
    <text x="302" y="157" font-size="10" text-anchor="end" fill="currentColor">V(wmutex)</text>
    <text x="44" y="171" font-size="10" fill="currentColor">第一个读者</text>
    <text x="302" y="171" font-size="10" text-anchor="end" fill="currentColor">最后一个读者</text>
  </svg>
  <figcaption>第一位读者取得写锁，最后一位读者离开时释放写锁。</figcaption>
</figure>

第一个读者到来时，必须申请 wmutex，防止写者进入。

后续读者到来时，不必再次申请 wmutex，可以直接加入读者群体。

读者离开时，只有最后一个读者才释放 wmutex，因为只要还有读者正在访问资源，就不能允许写者进入。

### 课件中的第二版算法

```c
// Reader
while (true) {
    if (readcount == 0)
        P(wmutex);

    readcount++;

    read();

    readcount--;

    if (readcount == 0)
        V(wmutex);
}
```

写者代码保持不变。

这已经解决了读者之间被强制串行的问题，但又引入了新的问题：**readcount 本身是共享变量。**

例如当前 readcount = 1，两个新读者同时执行 `readcount++`，如果加法操作没有受到保护，可能出现丢失更新。

| 操作 | R2 | R3 | readcount |
| --- | --- | --- | --- |
| 初始状态 | — | — | 1 |
| 读取 | 1 | — | 1 |
| 读取 | 1 | 1 | 1 |
| 计算并写回 | 2 | 1 | 2 |
| 计算并写回 | — | 2 | 2 |

实际已经有三个读者，但 readcount 错误地记录为 2。

即使单独的加减操作是原子的，检查 `readcount == 0` 与后续操作之间仍然可能发生竞争。因此需要保护整个计数更新及判断过程，而不仅是加减指令。

这就引出了第三版标准算法。

## 读者—写者标准算法

对应课件第 137～138 页。

### 定义变量与信号量

| 变量 | 初值 | 作用 |
|---|---:|---|
| readcount | 0 | 记录读者数量 |
| rmutex | 1 | 保护 readcount 的检查与修改 |
| wmutex | 1 | 实现写者之间、读者群体与写者之间的互斥 |

注意，readcount 是普通整型变量，而不是信号量。

rmutex 保护的是读者计数相关的临界区，wmutex 保护的是共享文件资源的访问权。

### 完整代码

这是老师 PPT 第 137 页的标准算法，将 Wait/Signal 简写为 P/V。

```c
semaphore rmutex = 1;
semaphore wmutex = 1;
int readcount = 0;
```

**读者 Reader**

```c
while (true) {
    P(rmutex);

    if (readcount == 0)
        P(wmutex);

    readcount++;
    V(rmutex);

    read();

    P(rmutex);
    readcount--;

    if (readcount == 0)
        V(wmutex);

    V(rmutex);
}
```

**写者 Writer**

```c
while (true) {
    P(wmutex);

    write();

    V(wmutex);
}
```

写者的代码很简单，只需要独占共享资源即可。

读者代码则可以分为三个部分。

**进入读者群体**
```c
P(rmutex);
if (readcount == 0)
    P(wmutex);
readcount++;
V(rmutex);
```
第一个读者申请 wmutex；所有读者都需要更新计数。

**并发读取**
```c
read();
```
不持有 rmutex，允许其他读者同时读取。

**退出读者群体**
```c
P(rmutex);
readcount--;
if (readcount == 0)
    V(wmutex);
V(rmutex);
```
最后一个读者释放 wmutex，允许写者竞争资源。

### 算法记忆方法

进入时先判断是否为第一个读者，再加 1；退出时先减 1，再判断是否为最后一个读者。

两个计数操作分别使用 rmutex 保护。

实际读取操作放在两个 rmutex 临界区之间。

## 标准算法的两个重要问题

对应课件第 138 页。老师在这一页专门提出了两个需要思考的问题。

### 执行 Wait 和 Signal 的进程可以不同吗？

可以。

在读者—写者标准算法中，可能是 R1 执行 P(wmutex)，而 R3 最终执行 V(wmutex)。

| 操作 | readcount | wmutex.value |
|---|---:|---:|
| R1 进入，执行 P(wmutex) | 1 | 0 |
| R2 进入 | 2 | 0 |
| R3 进入 | 3 | 0 |
| R1 退出 | 2 | 0 |
| R2 退出 | 1 | 0 |
| R3 退出，执行 V(wmutex) | 0 | 1 |

虽然申请与释放由不同进程完成，但整个读者群体只执行了一次 P 和一次 V，因此算法正确。

这里使用的是记录型信号量。不要将其直接等同于某些实际编程库中要求由持锁线程解锁的 Mutex 对象。

### 为什么 read() 必须放在 rmutex 临界区之外？

如果写成：

```c
P(rmutex);
if (readcount == 0)
    P(wmutex);

readcount++;

read();       // 错误的临界区设置

V(rmutex);
```

那么当前读者在读取文件期间始终持有 rmutex，其他读者无法进入计数临界区，也就无法加入读者群体。

结果又退化成读者之间串行访问。

**rmutex 只负责保护读者计数及相关判断，不负责限制整个读取过程。**

### 第一个读者持有 rmutex 等待 wmutex，会死锁吗？

这是结合上一节生产者—消费者死锁问题进行的补充分析。

不会因此形成死锁。因为此时 readcount = 0，没有其他已经进入读者群体的读者；如果 wmutex 被写者持有，写者完成操作时只需要执行 V(wmutex)，并不需要申请 rmutex。

因此写者可以正常释放资源，唤醒第一个读者。

这与生产者持有 mutex 等待 empty 的情况不同。后者释放 empty 所依赖的消费者也需要 mutex，所以才会形成循环等待。

不能机械地认为，只要连续执行两个 P 操作就会产生死锁。

## 读者优先与写者饥饿

老师课件第 137 页的标准算法属于**读者优先算法（Reader Preference）**。

当已有读者正在读取资源时，即使有写者正在等待，新的读者也可以直接加入读者群体。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 210" role="img" aria-label="如果读者不断到来，readcount 始终大于 0，写者就可能无限期等待。">
    <text x="28" y="25" text-anchor="end" font-size="11" fill="currentColor">R1</text>
    <rect x="39" y="9" width="100" height="23" rx="3" fill="#4D85D4" fill-opacity=".85"/>
    <text x="89" y="24" text-anchor="middle" font-size="10" fill="white">读取</text>
    <text x="28" y="53" text-anchor="end" font-size="11" fill="currentColor">R2</text>
    <rect x="84" y="37" width="100" height="23" rx="3" fill="#4D85D4" fill-opacity=".85"/>
    <text x="134" y="52" text-anchor="middle" font-size="10" fill="white">读取</text>
    <text x="28" y="81" text-anchor="end" font-size="11" fill="currentColor">R3</text>
    <rect x="129" y="65" width="100" height="23" rx="3" fill="#4D85D4" fill-opacity=".85"/>
    <text x="179" y="80" text-anchor="middle" font-size="10" fill="white">读取</text>
    <text x="28" y="109" text-anchor="end" font-size="11" fill="currentColor">R4</text>
    <rect x="174" y="93" width="100" height="23" rx="3" fill="#4D85D4" fill-opacity=".85"/>
    <text x="224" y="108" text-anchor="middle" font-size="10" fill="white">读取</text>
    <text x="28" y="137" text-anchor="end" font-size="11" fill="currentColor">R5</text>
    <rect x="219" y="121" width="100" height="23" rx="3" fill="#4D85D4" fill-opacity=".85"/>
    <text x="269" y="136" text-anchor="middle" font-size="10" fill="white">读取</text>
    <text x="28" y="166" font-size="11" text-anchor="end" fill="currentColor">W1</text>
    <rect x="70" y="150" width="249" height="24" rx="3" fill="#C18845" fill-opacity=".12" stroke="#C18845" stroke-dasharray="4 3"/>
    <text x="194" y="166" text-anchor="middle" font-size="11" fill="currentColor">持续等待 wmutex</text>
    <path d="M39 185 H330 m-6 -4 l6 4 l-6 4" stroke="currentColor" opacity=".5" fill="none"/>
    <text x="330" y="201" text-anchor="end" font-size="10" fill="currentColor">时间</text>
  </svg>
  <figcaption>如果读者不断到来，readcount 始终大于 0，写者就可能无限期等待。</figcaption>
</figure>

这种现象称为**写者饥饿（Writer Starvation）**。

它不属于死锁，因为读者仍然可以不断完成读取操作，整个系统仍然在推进，只是某个写者长期得不到资源。

### 三种读写调度策略

| 策略 | 基本思想 | 可能的问题 |
|---|---|---|
| 读者优先 | 已有读者时允许新读者继续进入 | 写者饥饿 |
| 写者优先 | 有写者等待时，限制新读者进入 | 读者饥饿 |
| 公平策略 | 按公平的申请次序安排读写访问 | 实现相对复杂 |

公平策略可以通过增加一个公共入口信号量等方式实现，防止后来的读者不断越过等待中的写者。

写者优先和公平策略是对课件标准算法的补充分析，不属于本节 PPT 给出的独立算法。考试优先掌握课件的读者优先代码即可。

---

## 本校往年真题

### 真题1：标准读者—写者算法

2021—2022 学年 B 卷 · 五、计算题第2题
**解释经典的读者—写者问题，请使用记录型信号量写出相应并发程序。**

??? note "展开讲解或参考解"

    **（1）问题描述**

    多个读者与多个写者共享同一资源，允许多个读者同时读取，但写者访问资源时，不允许其他读者或写者访问该资源。

    **（2）定义变量及信号量**

    ```c
    semaphore rmutex = 1; // 保护读者计数
    semaphore wmutex = 1; // 控制文件访问
    int readcount = 0;
    ```

    **（3）并发程序**

    **Reader**

    ```c
    while (true) {
        Wait(rmutex);
        if (readcount == 0)
            Wait(wmutex);
        readcount++;
        Signal(rmutex);

        read();

        Wait(rmutex);
        readcount--;
        if (readcount == 0)
            Signal(wmutex);
        Signal(rmutex);
    }
    ```

    **Writer**

    ```c
    while (true) {
        Wait(wmutex);

        write();

        Signal(wmutex);
    }
    ```

    得分要点：说明读写互斥关系、变量及信号量含义与初值、正确写出两个并发程序。

### 真题2：既读又写的进程

2022 年 B 卷 · 综合题第45题
进程 P1、P2、P3 共享一个表格 F，P1 对 F 只读不写，P2 对 F 只写不读，P3 对 F 先读后写。

进程可同时读 F，但有进程写时，其他进程不能读和写。

要求正常运行时不能产生死锁，并且 F 的并发度要高。

??? note "展开讲解或参考解"

    <figure class="lesson-visual">
      <svg viewBox="0 0 330 142" role="img" aria-label="需先读再写的进程，读完要先退出读者组，再申请独占写锁。">
        <rect x="4" y="4" width="100" height="50" rx="5" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
        <text x="54" y="23" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">P1</text>
        <text x="54" y="41" font-size="11" text-anchor="middle" fill="currentColor">只读</text>
        <path d="M54 54 L165 92" stroke="#8191A3" stroke-width="1.5"/>
        <rect x="115" y="4" width="100" height="50" rx="5" fill="#C18845" fill-opacity=".14" stroke="#C18845"/>
        <text x="165" y="23" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">P2</text>
        <text x="165" y="41" font-size="11" text-anchor="middle" fill="currentColor">只写</text>
        <path d="M165 54 L165 92" stroke="#8191A3" stroke-width="1.5"/>
        <rect x="226" y="4" width="100" height="50" rx="5" fill="#9270C2" fill-opacity=".14" stroke="#9270C2"/>
        <text x="276" y="23" font-size="12" font-weight="bold" text-anchor="middle" fill="currentColor">P3</text>
        <text x="276" y="41" font-size="11" text-anchor="middle" fill="currentColor">先读后写</text>
        <path d="M276 54 L165 92" stroke="#8191A3" stroke-width="1.5"/>
        <rect x="100" y="92" width="130" height="42" rx="5" fill="#888888" fill-opacity=".12" stroke="#888888"/>
        <text x="165" y="118" font-size="12" text-anchor="middle" fill="currentColor">共享表格 F</text>
      </svg>
      <figcaption>需先读再写的进程，读完要先退出读者组，再申请独占写锁。</figcaption>
    </figure>

    仍采用标准读者—写者算法。将读者的进入和退出操作分别封装成两个过程。

    ```c
    semaphore rmutex = 1;
    semaphore wmutex = 1;
    int readcount = 0;

    void begin_read() {
        P(rmutex);
        if (readcount == 0)
            P(wmutex);
        readcount++;
        V(rmutex);
    }

    void end_read() {
        P(rmutex);
        readcount--;
        if (readcount == 0)
            V(wmutex);
        V(rmutex);
    }
    ```

    三个并发进程：

    **P1**
    ```c
    while (true) {
      begin_read();
      read(F);
      end_read();
    }
    ```

    **P2**
    ```c
    while (true) {
      P(wmutex);
      write(F);
      V(wmutex);
    }
    ```

    **P3**
    ```c
    while (true) {
      begin_read();
      read(F);
      end_read();

      P(wmutex);
      write(F);
      V(wmutex);
    }
    ```

    P3 必须先完整退出读者群体，再以写者身份申请 wmutex。

    该答案与往年题汇编第21页的参考答案一致，其中将共享资源互斥信号量统一命名为课件中的 wmutex。

    该方案允许其他进程在 P3 的读取和写入操作之间访问表格。如果题目额外要求整个读—修改—写过程不可分割，就需要不同的控制方案。

    这道变式最容易出现的错误是让 P3 在仍然属于读者群体时直接执行 P(wmutex)。由于读者群体尚未释放 wmutex，P3 可能阻塞在自己参与持有的信号量上，导致死锁。

以上两道真题分别对应往年题汇编第 8 页和第 19、21 页。尤其需要能够独立完成第一道标准算法题。

---

## 本节考前速记

| 知识点 | 核心结论 |
|---|---|
| 读者与读者 | 允许并发 |
| 写者与写者 | 互斥 |
| 读者与写者 | 互斥 |
| readcount | 读者计数，初值0 |
| rmutex | 保护读者计数，初值1 |
| wmutex | 控制共享文件访问，初值1 |
| 第一个读者 | P(wmutex) |
| 最后一个读者 | V(wmutex) |
| read()的位置 | rmutex 临界区之外 |
| 标准算法 | 读者优先 |
| 标准算法缺陷 | 可能造成写者饥饿 |
| 先读后写变式 | 先退出读者群体，再申请写权限 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

经典读者—写者问题中，下列哪种访问关系允许并发执行？

*来源：PPT第133～134页*

- A. 读者与写者
- B. 写者与写者
- C. 读者与读者
- D. 所有进程均可同时访问

??? note "展开答案"

    **参考答案：** C · 读者与读者

    多个读者可以同时读取资源，但写者必须独占共享资源。

### 自测 2 { #self-2 }

标准读者—写者算法中的readcount、rmutex、wmutex初值分别为（ ）。

*来源：PPT第137页*

- A. 0，1，1
- B. 1，1，0
- C. 0，0，1
- D. 1，0，0

??? note "展开答案"

    **参考答案：** A · 0，1，1

    初始没有读者，两个互斥信号量所控制的访问权均处于空闲状态。

### 自测 3 { #self-3 }

标准算法中，rmutex主要用于（ ）。

*来源：PPT第137页*

- A. 限制同时读取文件的读者数量
- B. 保护写者之间的互斥访问
- C. 记录等待写入的进程数量
- D. 保护readcount的检查与修改

??? note "展开答案"

    **参考答案：** D · 保护readcount的检查与修改

    rmutex保护读者计数相关的临界区，wmutex才负责控制共享文件的排他访问。

### 自测 4 { #self-4 }

当前已有两个读者正在读取文件，第三个读者到来。在标准算法中，第三个读者是否需要执行P(wmutex)？

*来源：PPT第137页*

- A. 需要，每个读者都必须申请写互斥锁
- B. 不需要，只需在rmutex保护下增加readcount
- C. 需要，但应先释放wmutex
- D. 不需要，而且也不需要申请rmutex

??? note "展开答案"

    **参考答案：** B · 不需要，只需在rmutex保护下增加readcount

    只有第一个读者才申请wmutex，后续读者只需安全地增加读者计数即可加入读者群体。

### 自测 5 { #self-5 }

当前readcount=3，三个读者依次完成读取，应该由谁执行V(wmutex)？

*来源：PPT第137～138页*

- A. 最先进入的读者
- B. 第一个完成读取的读者
- C. 最后一个退出读者群体的读者
- D. 每个读者均执行一次

??? note "展开答案"

    **参考答案：** C · 最后一个退出读者群体的读者

    最后一个退出的读者将readcount减至0，然后释放wmutex。它不一定是最先进入的读者。

### 自测 6 { #self-6 }

在记录型信号量的读者—写者算法中，P(wmutex)与V(wmutex)必须由同一个进程执行。

*来源：PPT第138页思考题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    第一个读者执行P，最后一个读者执行V，它们可以是不同的进程。

### 自测 7 { #self-7 }

若将读者的read()操作放在P(rmutex)和V(rmutex)之间，且读取时始终持有rmutex，则最直接的问题是（ ）。

*来源：PPT第138页思考题*

- A. 读者之间不能充分并发
- B. 所有写者必然同时写入
- C. readcount必然小于0
- D. wmutex失去原子性

??? note "展开答案"

    **参考答案：** A · 读者之间不能充分并发

    读者会在读取期间占用计数互斥锁，使其他读者无法加入读者群体，降低并发度。

### 自测 8 { #self-8 }

当前有读者正在读取文件，标准算法中一个写者已经因P(wmutex)而阻塞。此时又有一个新读者申请读取，它通常可以（ ）。

*来源：读者优先算法分析*

- A. 直接执行V(wmutex)唤醒写者
- B. 强制结束所有已有读者
- C. 修改写者的优先级
- D. 加入现有读者群体继续读取

??? note "展开答案"

    **参考答案：** D · 加入现有读者群体继续读取

    标准算法属于读者优先，只要readcount不为0，新读者不需要再次申请wmutex。

### 自测 9 { #self-9 }

读者优先算法可能使等待中的写者长期无法获得资源，但读者仍然正常运行。这种现象称为（ ）。

*来源：标准算法性质补充*

- A. 死锁
- B. 饥饿
- C. 进程挂起
- D. 优先级倒置

??? note "展开答案"

    **参考答案：** B · 饥饿

    部分进程长期无法获得资源，而其他进程仍然可以推进，属于饥饿，不等同于死锁。

### 自测 10 { #self-10 }

【本校往年题变式】某进程需要先读取共享文件，再进行独立的写入操作，两次访问之间允许其他进程访问。为了避免因读锁升级而产生死锁，该进程应该（ ）。

*来源：2022年B卷 · 综合题第45题变式*

- A. 保持读者身份并直接P(wmutex)
- B. 读取后直接写入，不进行同步
- C. 完整退出读者群体，再P(wmutex)申请写权限
- D. 读取前后均不需要修改readcount

??? note "展开答案"

    **参考答案：** C · 完整退出读者群体，再P(wmutex)申请写权限

    应先通过正常退出步骤释放自己的读者资格，再申请写者访问权限，避免等待自己参与持有的资源。


下一节：[**哲学家进餐与睡眠理发师**](process-philosophers.md)

*讲解整理自《开始操作系统复习》“第二章第九节：经典进程同步问题——读者与写者问题”。课件页码沿用阅读版合订本。*
