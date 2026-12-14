---
title: 第 3 章综合测试
course: 操作系统
kind: practice
---

# 第 3 章综合测试

[返回专项复习](../review.md)

## 综合自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

将已创建的挂起进程从外存调回内存，属于（ ）。

*来源：三级调度历史错题*

- A. 高级调度
- B. 低级调度
- C. 中级调度
- D. 作业调度

??? note "展开答案"

    **参考答案：** C · 中级调度

    已经创建的进程换入换出属于中级调度。

### 自测 2 { #self-2 }

下列属于面向系统的调度性能准则的是（ ）。

*来源：PPT第189～190页*

- A. 系统吞吐量高
- B. 周转时间短
- C. 响应时间快
- D. 截止时间得到保证

??? note "展开答案"

    **参考答案：** A · 系统吞吐量高

    系统关注吞吐量、资源利用率及资源利用均衡。

### 自测 3 { #self-3 }

分时系统中，常用的进程调度算法为（ ）。

*来源：2022—2023学年A卷 · 选择题5（选项重排）*

- A. 先来先服务
- B. 高优先权优先
- C. 短进程优先
- D. 时间片轮转

??? note "展开答案"

    **参考答案：** D · 时间片轮转

    RR能够为各就绪进程轮流分配CPU，适合分时系统。

### 自测 4 { #self-4 }

下面的调度算法中，（ ）综合考虑了作业/进程的执行时间和等待时间。

*来源：2021—2022学年B卷 · 选择题6（选项重排）*

- A. 先来先服务
- B. 高响应比优先
- C. 短作业/进程优先
- D. 时间片轮转

??? note "展开答案"

    **参考答案：** B · 高响应比优先

    HRRN的响应比为1+等待时间/服务时间。

### 自测 5 { #self-5 }

非抢占式SJF算法的缺点是（ ）。

*来源：原作业第12题变式*

- A. 有利于长作业而不利于短作业
- B. 不需要估计服务时间
- C. 长作业可能长期得不到调度
- D. 必须采用固定时间片

??? note "展开答案"

    **参考答案：** C · 长作业可能长期得不到调度

    不断到达的短作业可能使长作业饥饿。

### 自测 6 { #self-6 }

作业8:00到达系统，估计运行时间为1h。若从10:00开始执行该作业，其响应比为（ ）。

*来源：2022年B卷 · 选择题3*

- A. 2
- B. 1
- C. 3
- D. 0.5

??? note "展开答案"

    **参考答案：** C · 3

    响应比=(2+1)/1=3。

### 自测 7 { #self-7 }

三个作业同时到达，服务时间为2、4、6。采用单道SJF调度，其平均周转时间为（ ）。

*来源：2022年B卷 · 选择题5变式*

- A. 20/3
- B. 4
- C. 6
- D. 22/3

??? note "展开答案"

    **参考答案：** A · 20/3

    三个作业完成时间为2、6、12，平均为20/3。

### 自测 8 { #self-8 }

优先数越小表示优先级越高。为缓解饥饿，合理的动态优先数公式为（ ）。

*来源：2022年B卷 · 综合题43变式*

- A. nice+cpuTime+waitTime
- B. nice−cpuTime+waitTime
- C. nice+waitTime
- D. nice+cpuTime−waitTime

??? note "展开答案"

    **参考答案：** D · nice+cpuTime−waitTime

    等待时间增长时应降低优先数，从而提高优先级。

### 自测 9 { #self-9 }

在按时间片轮转的系统中，时间片未用完不会发生进程调度。

*来源：2021—2022学年B卷 · 判断题2原题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    进程完成或主动阻塞也会触发调度。

### 自测 10 { #self-10 }

三个进程A、B、C在0、1、3时刻到达，服务时间分别为4、3、1。RR时间片为2，则C的完成时间为（ ）。

*来源：RR计算变式*

- A. 5
- B. 6
- C. 7
- D. 8

??? note "展开答案"

    **参考答案：** C · 7

    执行过程为A(0～2)、B(2～4)、A(4～6)、C(6～7)、B(7～8)。

    <figure class="lesson-visual">
      <svg viewBox="0 0 340 80" role="img" aria-label="RR 调度甘特图：C 在时刻7完成，B 在时刻8完成。">
        <rect x="14" y="8" width="78" height="35" rx="2" fill="#4D85D4"/>
        <text x="53" y="30" font-size="13" text-anchor="middle" fill="white">A</text>
        <text x="14" y="60" font-size="11" text-anchor="middle" fill="currentColor">0</text>
        <rect x="92" y="8" width="78" height="35" rx="2" fill="#8191A3"/>
        <text x="131" y="30" font-size="13" text-anchor="middle" fill="white">B</text>
        <text x="92" y="60" font-size="11" text-anchor="middle" fill="currentColor">2</text>
        <rect x="170" y="8" width="78" height="35" rx="2" fill="#4D85D4"/>
        <text x="209" y="30" font-size="13" text-anchor="middle" fill="white">A</text>
        <text x="170" y="60" font-size="11" text-anchor="middle" fill="currentColor">4</text>
        <rect x="248" y="8" width="39" height="35" rx="2" fill="#29966D"/>
        <text x="267.5" y="30" font-size="13" text-anchor="middle" fill="white">C</text>
        <text x="248" y="60" font-size="11" text-anchor="middle" fill="currentColor">6</text>
        <rect x="287" y="8" width="39" height="35" rx="2" fill="#8191A3"/>
        <text x="306.5" y="30" font-size="13" text-anchor="middle" fill="white">B</text>
        <text x="287" y="60" font-size="11" text-anchor="middle" fill="currentColor">7</text>
        <text x="326" y="60" font-size="11" text-anchor="middle" fill="currentColor">8</text>
      </svg>
      <figcaption>RR 调度甘特图：C 在时刻7完成，B 在时刻8完成。</figcaption>
    </figure>

### 自测 11 { #self-11 }

多级反馈队列调度算法中通常作业/进程的优先级越高分到的时间片越小。

*来源：2022—2023学年A卷 · 判断题3原题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    高优先级队列采用较小时间片，保证交互响应速度。

### 自测 12 { #self-12 }

在课件MFQ模型中，第二级队列的运行进程尚未用完时间片，被第一级队列的新进程抢占，应当（ ）。

*来源：PPT第208页*

- A. 进入第三级队列
- B. 返回第二级队列末尾
- C. 进入第一级队列
- D. 进入阻塞态

??? note "展开答案"

    **参考答案：** B · 返回第二级队列末尾

    被抢占不等于用完时间片，课件规定返回原队列末尾。

### 自测 13 { #self-13 }

两个独立周期性实时任务的周期分别为20ms和40ms，执行时间分别为10ms和16ms。按课件公式计算CPU利用率为（ ）。

*来源：PPT第212页*

- A. 50%
- B. 65%
- C. 130%
- D. 90%

??? note "展开答案"

    **参考答案：** D · 90%

    U=10/20+16/40=0.9。

### 自测 14 { #self-14 }

当前时刻为10，任务A截止时间为30、剩余执行时间为5；任务B截止时间为35、剩余执行时间为20。分别采用EDF和LLF时，应优先选择（ ）。

*来源：实时调度综合计算*

- A. A，B
- B. A，A
- C. B，A
- D. B，B

??? note "展开答案"

    **参考答案：** A · A，B

    EDF选择截止时间更早的A；A松弛度15，B松弛度5，LLF选择B。

### 自测 15 { #self-15 }

采用为系统中的所有资源编号，并在分配资源时严格按编号从小到大进行分配的方法，破坏了产生死锁的（ ）条件。

*来源：2014—2015学年A卷 · 选择题3原题*

- A. 互斥条件
- B. 请求和保持条件
- C. 不剥夺条件
- D. 环路等待条件

??? note "展开答案"

    **参考答案：** D · 环路等待条件

    统一的递增资源申请顺序使循环等待无法形成。

### 自测 16 { #self-16 }

系统只要进入不安全状态就会进入死锁状态。

*来源：2021—2022学年B卷 · 判断题3原题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    不安全状态不一定已经发生死锁。

### 自测 17 { #self-17 }

四个进程共享同一种资源，每个进程最多需要5个单位。在经典单类资源模型下，保证不发生死锁的最少资源数为（ ）。

*来源：PPT第251页及2014—2015学年A卷填空题变式*

- A. 16
- B. 20
- C. 17
- D. 21

??? note "展开答案"

    **参考答案：** C · 17

    Rmin=4×(5−1)+1=17。

### 自测 18 { #self-18 }

银行家算法需要提前知道各进程的最大资源需求。

*来源：银行家算法历史错题复测*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    这是银行家算法的重要局限性，而不是优点。

### 自测 19 { #self-19 }

某系统Available=(1,1)，三个进程P0、P1、P2的Allocation分别为(1,0)、(0,1)、(1,1)，Need分别为(1,2)、(2,1)、(1,1)。一个正确的安全序列是（ ）。

*来源：安全序列历史错题复测*

- A. P0→P1→P2
- B. P1→P0→P2
- C. P0→P2→P1
- D. P2→P0→P1

??? note "展开答案"

    **参考答案：** D · P2→P0→P1

    P2先完成使Work=(2,2)，P0完成使Work=(3,2)，最后P1完成。必须验证所有进程。

### 自测 20 { #self-20 }

死锁检测算法与银行家安全性算法进行向量比较时，分别使用（ ）。

*来源：PPT第248、254～258页*

- A. Need和Need
- B. Request和Need
- C. Need和Request
- D. Request和Request

??? note "展开答案"

    **参考答案：** B · Request和Need

    死锁检测关注当前请求，银行家安全性检查关注最大剩余需求。

## 往年题图解：同一组进程采用四种调度

四个进程 P1、P2、P3、P4 的到达时刻分别为 0、1、2、3，服务时间分别为 5、3、6、4。RR 时间片为 2，新进程若恰好在时间片结束时到达，先于被抢占进程入队。

??? note "展开甘特图"

    HRRN 和 SPF 在这组数据中都按 P1 → P2 → P4 → P3 执行。

    <figure class="lesson-visual">
      <svg viewBox="0 0 350 235" role="img" aria-label="同一组进程在 FCFS、SPF、HRRN、RR 下的甘特图。">
        <text x="5" y="12" font-size="11" font-weight="bold" fill="currentColor">FCFS</text>
        <rect x="12" y="18" width="90" height="25" rx="1" fill="#4D85D4"/>
        <text x="57" y="34" font-size="9" fill="white" text-anchor="middle">P1</text>
        <text x="12" y="55" font-size="9" fill="currentColor" text-anchor="middle">0</text>
        <rect x="102" y="18" width="54" height="25" rx="1" fill="#29966D"/>
        <text x="129" y="34" font-size="9" fill="white" text-anchor="middle">P2</text>
        <text x="102" y="55" font-size="9" fill="currentColor" text-anchor="middle">5</text>
        <rect x="156" y="18" width="108" height="25" rx="1" fill="#9270C2"/>
        <text x="210" y="34" font-size="9" fill="white" text-anchor="middle">P3</text>
        <text x="156" y="55" font-size="9" fill="currentColor" text-anchor="middle">8</text>
        <rect x="264" y="18" width="72" height="25" rx="1" fill="#C18845"/>
        <text x="300" y="34" font-size="9" fill="white" text-anchor="middle">P4</text>
        <text x="264" y="55" font-size="9" fill="currentColor" text-anchor="middle">14</text>
        <text x="336" y="55" font-size="9" text-anchor="middle" fill="currentColor">18</text>
        <text x="5" y="70" font-size="11" font-weight="bold" fill="currentColor">SPF</text>
        <rect x="12" y="76" width="90" height="25" rx="1" fill="#4D85D4"/>
        <text x="57" y="92" font-size="9" fill="white" text-anchor="middle">P1</text>
        <text x="12" y="113" font-size="9" fill="currentColor" text-anchor="middle">0</text>
        <rect x="102" y="76" width="54" height="25" rx="1" fill="#29966D"/>
        <text x="129" y="92" font-size="9" fill="white" text-anchor="middle">P2</text>
        <text x="102" y="113" font-size="9" fill="currentColor" text-anchor="middle">5</text>
        <rect x="156" y="76" width="72" height="25" rx="1" fill="#C18845"/>
        <text x="192" y="92" font-size="9" fill="white" text-anchor="middle">P4</text>
        <text x="156" y="113" font-size="9" fill="currentColor" text-anchor="middle">8</text>
        <rect x="228" y="76" width="108" height="25" rx="1" fill="#9270C2"/>
        <text x="282" y="92" font-size="9" fill="white" text-anchor="middle">P3</text>
        <text x="228" y="113" font-size="9" fill="currentColor" text-anchor="middle">12</text>
        <text x="336" y="113" font-size="9" text-anchor="middle" fill="currentColor">18</text>
        <text x="5" y="128" font-size="11" font-weight="bold" fill="currentColor">HRRN</text>
        <rect x="12" y="134" width="90" height="25" rx="1" fill="#4D85D4"/>
        <text x="57" y="150" font-size="9" fill="white" text-anchor="middle">P1</text>
        <text x="12" y="171" font-size="9" fill="currentColor" text-anchor="middle">0</text>
        <rect x="102" y="134" width="54" height="25" rx="1" fill="#29966D"/>
        <text x="129" y="150" font-size="9" fill="white" text-anchor="middle">P2</text>
        <text x="102" y="171" font-size="9" fill="currentColor" text-anchor="middle">5</text>
        <rect x="156" y="134" width="72" height="25" rx="1" fill="#C18845"/>
        <text x="192" y="150" font-size="9" fill="white" text-anchor="middle">P4</text>
        <text x="156" y="171" font-size="9" fill="currentColor" text-anchor="middle">8</text>
        <rect x="228" y="134" width="108" height="25" rx="1" fill="#9270C2"/>
        <text x="282" y="150" font-size="9" fill="white" text-anchor="middle">P3</text>
        <text x="228" y="171" font-size="9" fill="currentColor" text-anchor="middle">12</text>
        <text x="336" y="171" font-size="9" text-anchor="middle" fill="currentColor">18</text>
        <text x="5" y="186" font-size="11" font-weight="bold" fill="currentColor">RR</text>
        <rect x="12" y="192" width="36" height="25" rx="1" fill="#4D85D4"/>
        <text x="30" y="208" font-size="9" fill="white" text-anchor="middle">P1</text>
        <text x="12" y="229" font-size="9" fill="currentColor" text-anchor="middle">0</text>
        <rect x="48" y="192" width="36" height="25" rx="1" fill="#29966D"/>
        <text x="66" y="208" font-size="9" fill="white" text-anchor="middle">P2</text>
        <text x="48" y="229" font-size="9" fill="currentColor" text-anchor="middle">2</text>
        <rect x="84" y="192" width="36" height="25" rx="1" fill="#9270C2"/>
        <text x="102" y="208" font-size="9" fill="white" text-anchor="middle">P3</text>
        <text x="84" y="229" font-size="9" fill="currentColor" text-anchor="middle">4</text>
        <rect x="120" y="192" width="36" height="25" rx="1" fill="#4D85D4"/>
        <text x="138" y="208" font-size="9" fill="white" text-anchor="middle">P1</text>
        <text x="120" y="229" font-size="9" fill="currentColor" text-anchor="middle">6</text>
        <rect x="156" y="192" width="36" height="25" rx="1" fill="#C18845"/>
        <text x="174" y="208" font-size="9" fill="white" text-anchor="middle">P4</text>
        <text x="156" y="229" font-size="9" fill="currentColor" text-anchor="middle">8</text>
        <rect x="192" y="192" width="18" height="25" rx="1" fill="#29966D"/>
        <text x="201" y="208" font-size="9" fill="white" text-anchor="middle">P2</text>
        <text x="192" y="229" font-size="9" fill="currentColor" text-anchor="middle">10</text>
        <rect x="210" y="192" width="36" height="25" rx="1" fill="#9270C2"/>
        <text x="228" y="208" font-size="9" fill="white" text-anchor="middle">P3</text>
        <text x="210" y="229" font-size="9" fill="currentColor" text-anchor="middle">11</text>
        <rect x="246" y="192" width="18" height="25" rx="1" fill="#4D85D4"/>
        <text x="255" y="208" font-size="9" fill="white" text-anchor="middle">P1</text>
        <text x="246" y="229" font-size="9" fill="currentColor" text-anchor="middle">13</text>
        <rect x="264" y="192" width="36" height="25" rx="1" fill="#C18845"/>
        <text x="282" y="208" font-size="9" fill="white" text-anchor="middle">P4</text>
        <text x="264" y="229" font-size="9" fill="currentColor" text-anchor="middle">14</text>
        <rect x="300" y="192" width="36" height="25" rx="1" fill="#9270C2"/>
        <text x="318" y="208" font-size="9" fill="white" text-anchor="middle">P3</text>
        <text x="300" y="229" font-size="9" fill="currentColor" text-anchor="middle">16</text>
        <text x="336" y="229" font-size="9" text-anchor="middle" fill="currentColor">18</text>
      </svg>
      <figcaption>同一组进程在 FCFS、SPF、HRRN、RR 下的甘特图。</figcaption>
    </figure>
