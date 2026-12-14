---
title: 资料来源与覆盖
course: 操作系统
---

# 资料来源与覆盖

讲解正文以《开始操作系统复习》导出记录为主，保留主要解释、公式、伪代码、例题和可转写的客观题。课堂笔记用于核实老师提到的重点。站内速查、纠错与部分示例属于补充整理。

## 范围与课堂重点

依据《操作系统课程期末复习、课程设计安排及考试说明》课堂摘录，2026 年 11 月 26 日约 14:28–16:33。复习覆盖各章，强调进程管理、内存管理、文件系统，要求理解结构和算法过程。记录型信号量同步设计有一道 10 分计算题。往年题用于了解题型与练习。

实验、课程设计和额外系统介绍属于配套资料。引论和课件案例涉及的知识保留在相应章节，实验教程和课程设计步骤在课程原资料中查阅。

## 阅读版课件对应表

合订本与 14 份分册共 494 个 PDF 页面，逐页核对了可提取文字和顺序。详细页的「课件第 N 页」按合订本 PDF 页码理解。封面、章节过渡、重复图示随邻近知识点合并。

| 分册 | 合订本页码 | 站内对应位置 |
|---|---|---|
| 01 操作系统引论 | 1–47 | [概念与发展（1–31）](lessons/intro-development.md) · [特征与结构（32–47）](lessons/intro-features.md) |
| 02 用户态、系统态与陷入（选读） | 48–57 | [处理机状态与应用执行](lessons/process-modes.md) |
| 03 进程的基本概念与进程控制 | 58–87 | [前趋图（58–68）](lessons/process-concurrency.md) · [进程与状态（69–76）](lessons/process-states.md) · [PCB（77–81）](lessons/process-pcb.md) · [控制与原语（82–87）](lessons/process-primitives.md) |
| 04 进程同步与信号量 | 88–112 | [早期机制（88–100）](lessons/process-mutual-exclusion.md) · [信号量（101–112）](lessons/process-semaphores.md) |
| 05 经典进程同步问题 | 113–151 | [生产者与消费者（113–132）](lessons/process-producer.md) · [读写者（133–138）](lessons/process-readers.md) · [哲学家（139–144）](lessons/process-philosophers.md) · [信号量集（145–151）](lessons/process-and-semaphore.md) |
| 06 进程通信与线程 | 152–175 | [IPC（152–163）](lessons/process-ipc.md) · [线程（164–175）](lessons/process-threads.md) |
| 07 处理机调度 | 176–223 | [三级调度（176–190）](lessons/schedule-basics.md) · [FCFS、SJF、HRRN（191–198、203–204）](lessons/schedule-fcfs-sjf-hrrn.md) · [优先级（199–202、221–223）](lessons/schedule-priority.md) · [RR、MFQ（205–210）](lessons/schedule-rr-mfq.md) · [实时调度（211–220）](lessons/schedule-real-time.md) |
| 08 死锁 | 224–260 | [概念（224–233）](lessons/deadlock-basics.md) · [预防（234–238）](lessons/deadlock-prevention.md) · [避免（239–251）](lessons/deadlock-banker.md) · [检测与解除（252–260）](lessons/deadlock-detection.md) |
| 09 装入、链接与连续分配 | 261–296 | [装入与链接（261–276）](lessons/memory-loading.md) · [连续分配（277–296）](lessons/memory-contiguous.md) |
| 10 分页、分段与段页式 | 297–335 | [分页（297–316）](lessons/memory-paging.md) · [分段与段页式（317–335）](lessons/memory-segmentation.md) |
| 11 虚拟存储器 | 336–369 | [请求分页（336–354）](lessons/memory-virtual.md) · [置换（355–362）](lessons/memory-replacement.md) · [请求分段（363–369）](lessons/memory-demand-segments.md) |
| 12 设备管理 | 370–411 | [I/O 与缓冲（370–389）](lessons/io-controls.md) · [设备分配（390–399）](lessons/io-spooling.md) · [磁盘（400–411）](lessons/io-disk.md) |
| 13 文件管理 | 412–479 | [逻辑结构（412–432）](lessons/files-logical.md) · [文件分配（433–449）](lessons/files-allocation.md) · [目录（450–464）](lessons/files-directory.md) · [空闲盘块、共享、事务（465–479）](lessons/files-space.md) |
| 14 操作系统接口 | 480–494 | [操作系统接口](lessons/interfaces-calls.md) |

## 作业、往年卷与补充

- [作业](homework/index.md)来自《操作系统课程作业与拓展作业汇编》，采用汤小丹等《计算机操作系统》第 4 版的书页与题号。保留课后 41 道及拓展 6 项。
- [往年题](exams/index.md)来自《操作系统往年题汇编》。原件有手写、水印或答案冲突时，题旁保留整理说明。扫描卷部分重点题的讲解在[专项复习](review.md)。
- [第 2 章](process.md)中的 Bernstein 并发条件、睡眠理发师等可用于补充理解和做题。
- 课堂材料可回到本地《操作系统课堂笔记整理》和 11 月 26 日的课堂摘录。讲解涉及历史平台实例时，按例子里的教学模型答题。
