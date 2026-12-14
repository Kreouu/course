---
title: 拓展作业 3 · Windows 和 Linux 的进程状态及转换
course: 操作系统
kind: homework
---

# 拓展作业 3 · Windows 和 Linux 的进程状态及转换

9 月 30 日

## 题目　综述 Windows/Linux 的进程状态及其转换关系图

??? note "展开参考解"

    ### Windows

    Windows 按线程分配 CPU 时间。常见调度状态有 Ready（就绪）、Running（运行）和 Waiting（等待）。新线程完成初始化后可进入就绪，调度后开始运行。时间片结束或被抢占时回到就绪，必须等待 I/O 或同步对象时进入等待，事件发生后重新成为可运行线程。线程完成执行后进入终止流程。内核还可能使用 Standby 等中间状态。一个进程含多个线程时，线程可同时处于不同状态。

    | 事件 | Windows 常见线程状态转换 |
    |---|---|
    | 调度运行 | Ready → Standby → Running |
    | 时间片结束或被抢占 | Running → Ready |
    | 等待 I/O 或同步对象 | Running → Waiting |
    | 等待条件满足 | Waiting → Ready |
    | 执行完成 | Running → Terminated |

    ### Linux

    Linux 用 task_struct 描述每个可调度任务。TASK_RUNNING 同时包含正在 CPU 上运行和已就绪等待 CPU 两种情况，因此抢占前后都可能是 TASK_RUNNING。TASK_INTERRUPTIBLE 表示可因条件满足或信号而唤醒的睡眠，TASK_UNINTERRUPTIBLE 通常要等相应条件满足。任务还可能因停止信号或调试控制进入停止、跟踪状态。退出信息与可运行状态分别记录。任务结束后可保留为 EXIT_ZOMBIE，等待父进程回收退出信息。

    | 事件 | Linux 常见状态转换 |
    |---|---|
    | 开始等待 | TASK_RUNNING → 可中断或不可中断睡眠 |
    | 条件满足并被唤醒 | 相应睡眠状态 → TASK_RUNNING |
    | 调度、时间片耗尽或被抢占 | 仍在 TASK_RUNNING 所涵盖的运行或就绪状态 |
    | 退出并等待回收 | 结束执行 → EXIT_ZOMBIE → 父进程回收 |

    例如读文件时，发起读请求的线程可能在等待期间让出 CPU。磁盘 I/O 完成后线程被唤醒，何时继续执行取决于调度。在 Windows 中常见的变化是 Running → Waiting → Ready，在 Linux 中则是 TASK_RUNNING → 相应睡眠状态 → TASK_RUNNING。

    资料　[Microsoft 线程状态说明](https://learn.microsoft.com/en-us/dotnet/api/system.diagnostics.threadstate)　[Linux v6.12 的任务状态定义](https://github.com/torvalds/linux/blob/v6.12/include/linux/sched.h)
