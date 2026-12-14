---
title: 进程通信 IPC
course: 操作系统
kind: knowledge
---

# 进程通信 IPC

[返回本章速查](../process.md) · [资料与覆盖](../sources.md)

## 进程通信的基本概念

对应课件第 154 页。

进程通信（Inter-Process Communication，IPC）是指进程之间的信息交换。

交换的信息既可以是一个简单的状态或数值，也可以是大量数据。

由于不同进程通常拥有相互独立的地址空间，一个进程不能像访问自己的变量一样直接访问其他进程的私有变量，因此需要操作系统提供通信机制。

课件主要介绍三种通信方式：

<figure class="lesson-visual lesson-layout">
<div class="lesson-flow-node">
<strong>共享存储器系统</strong>
<small>
Shared Memory
</small>
<div class="lesson-layout-row">
<div class="lesson-flow-node">
进程 A
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<span>
共享内存
</span>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
进程 B
</div>
</div>
<small>
通过读写同一片存储区域交换数据
</small>
</div>
<hr>
<div class="lesson-flow-node">
<strong>消息通信系统</strong>
<small>
Message Passing
</small>
<div class="lesson-layout-row">
<div class="lesson-flow-node">
进程 A
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<span>
消息
</span>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
进程 B
</div>
</div>
<small>
以格式化的消息为单位交换信息
</small>
</div>
<hr>
<div class="lesson-flow-node">
<strong>管道通信系统</strong>
<small>
Pipe
</small>
<div class="lesson-layout-row">
<div class="lesson-flow-node">
进程 A
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<span>
管道缓冲区
</span>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
进程 B
</div>
</div>
<small>
按顺序传输连续的字符流
</small>
</div>
</figure>

补充一个教材中常见的分类：信号量等机制主要用于传递简单的同步信息，通常称为低级通信；上述三种机制可以交换较多数据，通常称为高级通信。

## 共享存储器系统（Shared-Memory System）

对应课件第 155～156 页。

### 基本思想

相互通信的进程共享某个数据结构或者存储区域，通过读写共享数据实现信息交换。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 226" role="img" aria-label="两个进程仍拥有独立地址空间，但共享区域可以映射到同一片物理内存。此图为课件原理的现代地址空间示意。">
    <rect x="5" y="5" width="160" height="116" rx="5" fill="#4D85D4" fill-opacity=".06" stroke="#4D85D4" stroke-opacity=".6"/>
    <text x="85" y="22" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">进程 A 的地址空间</text>
    <rect x="16" y="33" width="138" height="39" rx="4" fill="#888888" fill-opacity=".1" stroke="#888888" stroke-opacity=".5"/>
    <text x="85" y="57" font-size="11" text-anchor="middle" fill="currentColor">私有数据</text>
    <rect x="16" y="81" width="138" height="30" rx="4" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="85" y="100" font-size="11" text-anchor="middle" fill="currentColor">共享区映射</text>
    <path d="M85 111 L125 161" stroke="#29966D" stroke-width="1.6" fill="none"/>
    <rect x="180" y="5" width="160" height="116" rx="5" fill="#4D85D4" fill-opacity=".06" stroke="#4D85D4" stroke-opacity=".6"/>
    <text x="260" y="22" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">进程 B 的地址空间</text>
    <rect x="191" y="33" width="138" height="39" rx="4" fill="#888888" fill-opacity=".1" stroke="#888888" stroke-opacity=".5"/>
    <text x="260" y="57" font-size="11" text-anchor="middle" fill="currentColor">私有数据</text>
    <rect x="191" y="81" width="138" height="30" rx="4" fill="#29966D" fill-opacity=".2" stroke="#29966D"/>
    <text x="260" y="100" font-size="11" text-anchor="middle" fill="currentColor">共享区映射</text>
    <path d="M260 111 L215 161" stroke="#29966D" stroke-width="1.6" fill="none"/>
    <rect x="74" y="161" width="192" height="56" rx="5" fill="#29966D" fill-opacity=".15" stroke="#29966D"/>
    <text x="170" y="181" font-size="12" text-anchor="middle" font-weight="bold" fill="currentColor">同一片物理存储区域</text>
    <text x="170" y="201" font-size="11" text-anchor="middle" fill="currentColor">共享变量 x、共享数据</text>
  </svg>
  <figcaption>两个进程仍拥有独立地址空间，但共享区域可以映射到同一片物理内存。此图为课件原理的现代地址空间示意。</figcaption>
</figure>

例如进程 A 将一个数值写入共享变量 x，进程 B 就可以从共享区读取 x。

两个进程中的共享区虚拟地址可以不同，但访问的是相同的底层数据。

### 共享存储区的建立过程

课件给出的实现步骤为：

1. 申请一片内存，取得内存描述符。
2. 如果共享内存已经分配，直接取得对应的描述符。
3. 利用描述符将共享内存连接到本进程。
4. 对共享区域进行读写。

操作系统负责建立共享区域及访问关系，应用程序则可以通过普通的内存读写操作交换数据。

### 共享存储器的两种分类

| 类型 | 基本思想 | 示例 |
|---|---|---|
| 基于共享数据结构 | 共享特定的数据结构 | 共享缓冲区、共享队列 |
| 基于共享存储区 | 共享一片存储区域，自行组织其中的数据 | 共享内存段 |

之前学习的生产者—消费者问题，就是基于共享数据结构通信的典型例子。

### 优缺点

| 优点 | 缺点 |
|---|---|
| 适合大量数据快速交换 | 程序员需要承担更多同步工作 |
| 建立映射后可直接读写共享数据 | 需要处理数据一致性及互斥问题 |
| 通常可以减少数据复制开销 | 通信程序的设计相对复杂 |

**共享内存本身并不自动保证同步与互斥。**

例如两个进程共同修改共享变量 x，仍然可能发生竞态条件。因此需要根据访问关系使用信号量、锁等机制。

## 消息通信系统（Message Passing System）

对应课件第 157～161 页。

消息通信是以格式化的消息（Message）为单位，在进程之间交换信息。

操作系统负责处理消息的传递、存储及相关同步操作，从而减轻应用程序开发者的负担。

消息通信分为直接通信和间接通信两种方式。

### 直接通信

对应课件第 158 页。

发送进程直接指定接收进程的标识，操作系统负责将消息传递给指定进程。

课件提供两个通信原语：

```c
Send(receiver, msg);
Receive(sender, msg);
```

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-row">
<div class="lesson-flow-node">
<strong>进程 X</strong>
<small>
Send(Y, a)
</small>
</div>
<div class="lesson-flow-node">
<div class="lesson-flow-node">
<span>
消息 a
</span>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
</div>
<div class="lesson-flow-node">
<strong>进程 Y</strong>
<small>
Receive(X, a)
</small>
</div>
</div>
<small>
发送进程直接指定接收者 Y，接收进程获得消息 a。操作系统负责实际传递。
</small>
</figure>

课件还介绍了直接通信的扩展形式：

- 发送时可以指定一个接收者、多个接收者或者广播地址。
- 接收时可以允许接收任意发送者的消息，并同时获得发送者的标识。

注意，直接通信中的“直接”，是指通信双方通过进程标识建立逻辑联系，并不意味着消息传递不需要操作系统参与。

### 消息的基本结构

对应课件第 159 页。

老师 PPT 中的消息缓冲区包含四个字段。

| 消息缓冲区字段 | 含义 |
| --- | --- |
| `sender` | 发送者进程标识符 |
| `size` | 消息长度 |
| `text` | 消息正文 |
| `next` | 指向下一个消息缓冲区的指针 |

其中 next 指针可以将多个消息缓冲区组织成链表，形成消息队列。

## 间接通信——信箱通信

对应课件第 160～161 页。

间接通信不直接指定接收进程，而是利用独立于通信双方的共享数据结构作为中转，例如信箱或者消息队列。

```c
Send(mailbox, msg);
Receive(mailbox, msg);
```

<figure class="lesson-visual">
  <svg viewBox="0 0 340 192" role="img" aria-label="信箱作为通信中转，发送者与接收者的数量可以是多个。">
    <rect x="6" y="14" width="99" height="36" rx="4" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="55.5" y="36" text-anchor="middle" font-size="11" fill="currentColor">发送进程 A</text>
    <path d="M105 32 L123 72" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="6" y="135" width="99" height="36" rx="4" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="55.5" y="157" text-anchor="middle" font-size="11" fill="currentColor">发送进程 B</text>
    <path d="M105 153 L123 114" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="235" y="14" width="99" height="36" rx="4" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="284.5" y="36" text-anchor="middle" font-size="11" fill="currentColor">接收进程 C</text>
    <path d="M217 72 L235 32" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="235" y="135" width="99" height="36" rx="4" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="284.5" y="157" text-anchor="middle" font-size="11" fill="currentColor">接收进程 D</text>
    <path d="M217 114 L235 153" stroke="#8191A3" stroke-width="1.5" fill="none"/>
    <rect x="123" y="25" width="94" height="142" rx="5" fill="#29966D" fill-opacity=".07" stroke="#29966D"/>
    <text x="170" y="43" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">信箱 M</text>
    <rect x="130" y="51" width="80" height="23" rx="3" fill="#29966D" fill-opacity=".18" stroke="#29966D" stroke-opacity=".6"/>
    <text x="170" y="66" font-size="10" text-anchor="middle" fill="currentColor">消息 1</text>
    <rect x="130" y="77" width="80" height="23" rx="3" fill="#29966D" fill-opacity=".18" stroke="#29966D" stroke-opacity=".6"/>
    <text x="170" y="92" font-size="10" text-anchor="middle" fill="currentColor">消息 2</text>
    <rect x="130" y="103" width="80" height="23" rx="3" fill="#29966D" fill-opacity=".18" stroke="#29966D" stroke-opacity=".6"/>
    <text x="170" y="118" font-size="10" text-anchor="middle" fill="currentColor">消息 3</text>
    <rect x="130" y="129" width="80" height="23" rx="3" fill="#29966D" fill-opacity=".04" stroke="#29966D" stroke-opacity=".6"/>
    <text x="170" y="144" font-size="10" text-anchor="middle" fill="currentColor">空闲</text>
    <text x="58" y="98" font-size="10" text-anchor="middle" fill="currentColor">Send(M,msg)</text>
    <text x="282" y="98" font-size="10" text-anchor="middle" fill="currentColor">Receive(M,msg)</text>
  </svg>
  <figcaption>信箱作为通信中转，发送者与接收者的数量可以是多个。</figcaption>
</figure>

例如进程 A 向信箱 M 发送消息，进程 B 从 M 中读取消息。A 不需要直接知道 B 的身份。

这降低了通信双方之间的耦合程度。

### 信箱的组成（往年填空题）

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>信箱说明（HEAD）</strong><small>信箱标识、容量及管理信息</small></div>
  </div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>信箱体（BODY）</strong></div>
  </div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node"><strong>消息单元 0</strong></div>
    <div class="lesson-flow-node"><strong>消息单元 1</strong></div>
    <div class="lesson-flow-node"><strong>…</strong></div>
    <div class="lesson-flow-node"><strong>消息单元 n</strong></div>
  </div>
</figure>

信箱由**信箱说明和信箱体**两部分组成。

这一知识点曾在 2022 年宣城校区 A 卷填空题第 20 题中直接考查。

### 信箱的分类

课件第 161 页列出了三种信箱。下面是对应概念的解释性补充。

| 类型 | 基本含义 |
|---|---|
| 私有信箱 | 通常由所属进程接收消息，其他进程可以按权限发送 |
| 公有信箱 | 系统提供，符合使用条件的进程均可使用 |
| 共享信箱 | 由多个指定进程共同使用 |

主要区别在于信箱的归属和使用权限。

### 直接通信与间接通信比较

| 比较项 | 直接通信 | 间接通信 |
|---|---|---|
| 通信对象 | 进程 | 信箱 |
| Send 参数 | 接收者标识、消息 | 信箱标识、消息 |
| Receive 参数 | 发送者标识、消息等 | 信箱标识、消息 |
| 通信双方耦合 | 相对较强 | 相对较弱 |
| 典型形式 | 进程间直接发送消息 | 信箱、消息队列 |

选择题最常考的是 Send 原语中应该指定谁。

直接通信指定接收者，间接通信指定信箱。

## 消息通信中的进程同步

对应课件第 161 页。

消息发送和接收可以采用阻塞或者非阻塞方式。

阻塞意味着当前操作暂时不能完成时，进程进入等待状态；非阻塞意味着操作不需要一直等待相应条件满足才返回。

课件列出了三种组合。

发送阻塞、接收阻塞
发送不阻塞、接收阻塞
发送不阻塞、接收不阻塞

**发送进程**
执行 Send()

**接收进程**
执行 Receive()

具体发送完成条件取决于系统接口，可能是消息已进入缓冲区，也可能是接收者已经接收消息。

非阻塞不代表操作一定成功，也不代表进程必然能够获得数据。

老师课件只列举上述三种组合，本轮按照课件范围掌握即可。

---

## 管道通信系统（Pipe）

对应课件第 162 页。

管道是由 UNIX 首创的一种进程通信机制。发送进程将连续的字符流写入管道，接收进程按照顺序读取这些字符。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 130" role="img" aria-label="进程 A 按 A、B、C、D 的顺序写入，进程 B 也按照相同顺序读取。">
    <rect x="4" y="39" width="80" height="50" rx="5" fill="#4D85D4" fill-opacity=".14" stroke="#4D85D4"/>
    <text x="44" y="60" font-size="12" text-anchor="middle" fill="currentColor">进程 A</text>
    <text x="44" y="76" font-size="10" text-anchor="middle" fill="currentColor">write()</text>
    <rect x="256" y="39" width="80" height="50" rx="5" fill="#29966D" fill-opacity=".14" stroke="#29966D"/>
    <text x="296" y="60" font-size="12" text-anchor="middle" fill="currentColor">进程 B</text>
    <text x="296" y="76" font-size="10" text-anchor="middle" fill="currentColor">read()</text>
    <rect x="101" y="45" width="138" height="38" rx="5" fill="#888888" fill-opacity=".06" stroke="#888888"/>
    <rect x="107" y="51" width="30" height="26" rx="2" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="122" y="68" font-size="12" text-anchor="middle" fill="currentColor">D</text>
    <rect x="139" y="51" width="30" height="26" rx="2" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="154" y="68" font-size="12" text-anchor="middle" fill="currentColor">C</text>
    <rect x="171" y="51" width="30" height="26" rx="2" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="186" y="68" font-size="12" text-anchor="middle" fill="currentColor">B</text>
    <rect x="203" y="51" width="30" height="26" rx="2" fill="#4D85D4" fill-opacity=".2" stroke="#4D85D4"/>
    <text x="218" y="68" font-size="12" text-anchor="middle" fill="currentColor">A</text>
    <path d="M84 64 H101 m-5 -4 l5 4 l-5 4 M239 64 H256 m-5 -4 l5 4 l-5 4" stroke="#8191A3" fill="none" stroke-width="1.5"/>
    <text x="170" y="29" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Pipe</text>
    <text x="170" y="105" text-anchor="middle" font-size="10" fill="currentColor">先进先出（FIFO）</text>
  </svg>
  <figcaption>进程 A 按 A、B、C、D 的顺序写入，进程 B 也按照相同顺序读取。</figcaption>
</figure>

课件采用固定大小的管道文件模型，例如 4KB，并强调对管道文件的访问需要进行同步与互斥控制。

**课件与实际实现的区别：**PPT 中描述的是磁盘上的管道文件。现代 Linux 中，普通管道传输的数据通常存放在内核内存缓冲区，而不是写入普通磁盘文件。考试需要理解课件的管道文件抽象，但不要将磁盘存储理解为所有管道的必要条件。

### 管道通信的同步与互斥

管道具有有限容量，因此与之前学习的生产者—消费者问题非常相似。

| 管道状态 | 写进程 | 读进程 |
|---|---|---|
| 空 | 可以写入 | 等待数据 |
| 未满且非空 | 可以写入 | 可以读取 |
| 满 | 等待空闲空间 | 可以读取 |

上表采用阻塞式通信模型，且假设管道两端正常打开。

### 用字节流理解读写

发送方依次写入 A、B、C。接收方若每次请求读取两个字节，可以先得到 A、B，再读取 C。一次读到多少随缓冲和读写 API 的语义变化。若协议需要保留原消息边界，应自行编码长度或分隔信息。

### 管道与消息队列的区别

管道通常按照字节流传输数据，不保留应用层消息的边界；消息队列则以一条条消息为单位进行通信。

例如连续向字节流管道写入 `"ABC"` 和 `"DEF"`，接收进程可能一次读到 `"ABCDEF"`，也可能分多次读到这些数据。

读取操作的边界不一定与写入操作的边界一致。

### Linux 管道实例（辅助理解）

你在 Linux 或 macOS 终端中使用的 `|` 就是典型的管道操作。

```bash
ps aux | grep python
```

<figure class="lesson-visual lesson-layout">
<div class="lesson-layout-row">
<div class="lesson-flow-node">
<strong>ps aux</strong>
<small>
输出进程信息
</small>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<strong>|</strong>
<small>
Pipe
</small>
</div>
<span class="lesson-layout-arrow" aria-hidden="true">→</span>
<div class="lesson-flow-node">
<strong>grep python</strong>
<small>
筛选输入信息
</small>
</div>
</div>
</figure>

Shell 将前一个进程的标准输出与后一个进程的标准输入通过管道连接起来。

这是课件之外的实际应用示例。

## Windows 的管道通信

对应课件第 163 页。

Windows 提供无名管道和命名管道两种机制。

| 比较项 | 无名管道 | 命名管道 |
|---|---|---|
| 标识方式 | 读写句柄 | 管道名称 |
| 典型用途 | 父子进程等具有句柄传递关系的进程通信 | 相互独立的进程通信 |
| 访问方式 | 获得管道句柄 | 通过名称建立连接 |

课件中的三个 Windows API：

| API | 功能 |
|---|---|
| `CreatePipe()` | 创建无名管道 |
| `ReadFile()` | 从管道读取数据 |
| `WriteFile()` | 向管道写入数据 |

PPT 第 163 页给出的函数形式：

```c
BOOL CreatePipe(
    PHANDLE hReadPipe,
    PHANDLE hWritePipe,
    LPSECURITY_ATTRIBUTES lpPipeAttributes,
    DWORD nSize
);
```

四个参数分别对应读句柄、写句柄、安全属性和管道缓冲区大小参数。

不需要背诵完整函数声明，认识函数名称和基本功能即可。

## 三种 IPC 机制总结

| 比较项 | 共享存储器 | 消息通信 | 管道通信 |
|---|---|---|---|
| 数据交换单位 | 共享数据 | 格式化消息 | 连续字符流 |
| 实现方式 | 读写共享区域 | Send / Receive | 管道读写 |
| 通信中转 | 共享内存 | 消息缓冲区、信箱等 | 管道缓冲区 |
| 程序员负担 | 较重 | 较轻 | 相对较轻 |
| 主要优势 | 大量数据快速交换 | 灵活、隐藏通信细节 | 顺序传输方便 |
| 典型应用 | 共享缓冲池 | 消息队列 | Shell 的管道符 |

课件特别强调消息通信的四个特点：操作系统隐藏通信细节、通信程序简单、可以跨网络传输、灵活。

共享存储器则主要强调大量数据的快速交换，以及程序员需要自行处理同步问题。

---

## 本校往年题

2022—2023学年 A 卷 · 选择题第6题
**进程间采用间接通信方式时，在调用通信原语 Send() 时必须给出（ ）。**
A. 信件名　B. 信箱名　C. 接收者名　D. 发送者名

??? note "展开讲解或参考解"

    答案：B。间接通信通过信箱中转，因此需要指定信箱标识。直接通信才需要指定接收进程。

2022年宣城校区 A 卷 · 填空题第20题
**间接通信中的信箱可以由________和________两大部分组成。**

??? note "展开讲解或参考解"

    答案：信箱说明、信箱体。分别对应课件中的 HEAD 和 BODY。

2022年 B 卷 · 填空题第19题
**把进程间用信件来交换信息的方式称为________。**

??? note "展开讲解或参考解"

    原卷参考答案：信箱通信。

课件第155～163页 · 自编简答题
**进程间通信有哪些主要方式？简述各自的基本思想。**

??? note "展开讲解或参考解"

    （1）共享存储器通信：进程共享数据结构或存储区域，通过读写共享数据进行通信。（2）消息通信：以格式化消息为单位，通过直接或间接方式交换信息。（3）管道通信：发送进程向管道写入字符流，接收进程按顺序读取字符流。

另外，2014—2015 学年 A 卷选择题第 6 题还考查过 Windows 剪贴板属于哪种高级通信技术。按传统教材的简化分类，可以从共享存储器通信的角度理解剪贴板中的共享数据交换。但现有扫描卷汇编未提供可靠的官方答案，且实际剪贴板实现并非单一共享内存机制，因此不将这道题纳入本节计分测试。

经核对课程作业汇编，第二章原作业只有第 2、6、9、11、19、20、23 题，其中前三道尚未讲解的作业均属于下一节线程知识。本节没有新增独立原作业。

---

## 本节考前速记

| 知识点 | 核心结论 |
|---|---|
| IPC | 进程之间的信息交换 |
| 共享存储器通信 | 适合大量数据快速交换 |
| 共享内存缺点 | 程序员承担同步与互斥控制 |
| 消息通信 | 以格式化消息为单位 |
| 直接通信 | Send 指定接收者 |
| 间接通信 | Send 指定信箱 |
| 信箱组成 | 信箱说明、信箱体 |
| 管道通信 | FIFO 字符流 |
| 管道满 | 阻塞式写入等待 |
| 管道空 | 写端正常打开时，阻塞式读取等待 |
| Windows 管道 | 无名管道、命名管道 |
| CreatePipe | 创建无名管道 |

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

若两个进程需要快速交换大量数据，且应用程序能够自行处理同步与互斥，通常适合采用（ ）。

*来源：PPT第155～156页*

- A. 进程挂起
- B. 共享存储器通信
- C. 进程撤销
- D. 单纯的信号量状态通知

??? note "展开答案"

    **参考答案：** B · 共享存储器通信

    共享存储器系统适合大量数据快速交换，但程序员需要承担同步与互斥控制的责任。

### 自测 2 { #self-2 }

两个进程建立共享内存区域之后，操作系统会自动保证应用程序对所有共享变量的读写互斥。

*来源：PPT第155页*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    共享内存提供数据共享机制，但不自动解决所有应用层竞态问题。

### 自测 3 { #self-3 }

进程间采用间接通信方式时，在调用通信原语Send()时必须给出（ ）。

*来源：2022—2023学年A卷 · 选择题第6题*

- A. 信件名
- B. 信箱名
- C. 接收者名
- D. 发送者名

??? note "展开答案"

    **参考答案：** B · 信箱名

    间接通信通过信箱中转，Send的目标是信箱，而不是特定接收进程。

### 自测 4 { #self-4 }

间接通信中的信箱由哪两大部分组成？

*来源：2022年宣城校区A卷 · 填空题第20题改编*

- A. 程序段和数据段
- B. 发送区和接收区
- C. 信箱说明和信箱体
- D. 进入区和退出区

??? note "展开答案"

    **参考答案：** C · 信箱说明和信箱体

    HEAD为信箱说明，BODY为信箱体。

### 自测 5 { #self-5 }

按照课件中的消息缓冲区结构，用于指向下一个消息缓冲区的字段是（ ）。

*来源：PPT第159页*

- A. sender
- B. size
- C. text
- D. next

??? note "展开答案"

    **参考答案：** D · next

    next用于链接下一个消息缓冲区，sender、size、text分别表示发送者标识、消息长度和正文。

### 自测 6 { #self-6 }

某进程采用阻塞式Receive操作接收消息，但当前没有任何可接收的消息。通常该进程将（ ）。

*来源：PPT第161页*

- A. 进入阻塞态
- B. 立即终止
- C. 自动创建一个消息
- D. 不断占用CPU进行忙等待

??? note "展开答案"

    **参考答案：** A · 进入阻塞态

    阻塞式接收在没有消息时等待相应事件发生，进程暂时让出CPU。

### 自测 7 { #self-7 }

按照课件介绍，普通管道通信的基本数据传输方式是（ ）。

*来源：PPT第162页*

- A. 随机读取固定编号的消息
- B. 按照优先级读取文件
- C. 按照先进先出的顺序读写连续字符流
- D. 只能交换单个整数

??? note "展开答案"

    **参考答案：** C · 按照先进先出的顺序读写连续字符流

    管道按照字符流进行顺序通信，读取次序与写入次序一致。

### 自测 8 { #self-8 }

Windows系统中，用于创建无名管道并获得读、写句柄的API是（ ）。

*来源：PPT第163页*

- A. CreateProcess()
- B. CreatePipe()
- C. ReadFile()
- D. WriteFile()

??? note "展开答案"

    **参考答案：** B · CreatePipe()

    CreatePipe创建无名管道，ReadFile和WriteFile用于后续的读写操作。

### 自测 9 { #self-9 }

【错题复测1】普通记录型信号量S初值为2。P1、P2、P3依次执行P(S)，三次减1操作均已执行，期间没有V操作。此时S的值及阻塞进程数量分别为（ ）。

*来源：历史错题 · 改变信号量初值*

- A. 0，1
- B. -1，1
- C. 0，0
- D. -3，3

??? note "展开答案"

    **参考答案：** B · -1，1

    逐次计算：2→1→0→-1。第三次P也必须减1，因此最终为-1，有一个进程阻塞。

### 自测 10 { #self-10 }

【错题复测2】某记录型互斥信号量初值为1，三个进程先后执行P操作，均完成减1，随后持有资源的进程执行一次V。此时信号量的值为（ ）。

*来源：历史错题 · 增加V操作*

- A. 0
- B. 1
- C. -2
- D. -1

??? note "展开答案"

    **参考答案：** D · -1

    完整计算为1→0→-1→-2→-1。最后一次V唤醒一个进程，还有一个等待者，因此S=-1。


下一节：[**线程与线程实现**](process-threads.md)

*讲解整理自《开始操作系统复习》“第二章第十二节：进程通信（IPC）”。课件页码沿用阅读版合订本。*
