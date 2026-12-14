---
title: 拓展作业 5 · Windows 和 Linux 的 PCB 集合构造
course: 操作系统
kind: homework
---

# 拓展作业 5 · Windows 和 Linux 的 PCB 集合构造

9 月 30 日

## 题目　简述 Windows/Linux 内核的进程控制块集合的构造方案

??? note "展开参考解"

    进程创建、查找、遍历、调度和回收需要不同的组织方式。教材中可用线性表保存全部 PCB，用链接字段把处于同类状态的 PCB 串成队列，也可建立索引表定位 PCB。实际内核会组合使用链表、标识索引和调度数据结构。

    | 用途 | Windows | Linux |
    |----|----|----|
    | 遍历与关系管理 | 活动进程通过内核内部的进程链表等关系组织，进程对象 EPROCESS 关联本进程的线程对象 ETHREAD。 | 通过进程链表遍历进程，通过线程组和父子链表管理其他关系。遍历进程组长与遍历组内任务是两种操作。 |
    | 依据 ID 查找 | 内核提供 PsLookupProcessByProcessId，按 PID 定位并引用 EPROCESS。通过句柄访问进程对象时，还要经过对象管理和访问权限检查。 | 以 v6.12 为例，PID 命名空间的 IDR 将编号定位到 struct pid，再通过关联找到相应任务。 |
    | 调度与等待 | 调度器按线程组织就绪集合，等待线程关联相应的同步对象或事件。 | 每个 CPU 有运行队列，按调度类管理可运行任务。阻塞任务依等待条件关联到等待机制。 |

    以读磁盘为例，任务等待 I/O 时退出可运行集合，但其进程标识和资源管理记录仍然保留。I/O 完成后，内核根据等待关系唤醒任务，再把它纳入可运行集合。创建时要建立进程或任务的对象与索引，准备好之后才允许调度。退出时停止调度，处理退出信息，在满足引用和生命周期条件后，才解除其余管理关系并回收对象。

    在多核系统里，遍历、唤醒、退出都可能同时发生。内核需要同步更新相应的索引和队列，并确保仍被访问的对象有效。Windows 的内部结构细节随版本变化，Linux 这里以 v6.12 的公开定义为例。

    资料　[Microsoft 按 PID 查找进程对象](https://learn.microsoft.com/en-us/windows-hardware/drivers/ddi/ntifs/nf-ntifs-pslookupprocessbyprocessid)　[Microsoft 活动进程与线程查看说明](https://learn.microsoft.com/en-us/windows-hardware/drivers/debuggercmds/-process)　[Linux v6.12 的 PID 索引实现](https://github.com/torvalds/linux/blob/v6.12/kernel/pid.c)
