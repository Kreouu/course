---
title: 拓展作业 4 · Windows 和 Linux 的进程控制块
course: 操作系统
kind: homework
---

# 拓展作业 4 · Windows 和 Linux 的进程控制块

9 月 30 日

## 题目　简述 Windows/Linux 的进程控制块包含的内容

??? note "展开参考解"

    PCB 是教材中用来描述和管理进程的内核数据结构。基本内容包括进程标识、处理机执行现场、调度信息和资源控制信息。现代多线程系统将这些职责分给进程对象、线程对象及它们关联的数据结构。

    | 内容 | Windows | Linux |
    |----|----|----|
    | 标识与关系 | EPROCESS 表示进程对象，记录进程身份并关联线程。ETHREAD 表示线程对象，记录线程身份及所属进程。 | 每个任务都有 task_struct，记录或关联任务标识、线程组标识、父子关系和线程组关系。 |
    | 地址空间及资源 | EPROCESS 及关联结构管理虚拟地址空间、句柄表、安全令牌等进程级资源。 | task_struct 关联 mm_struct、files_struct、cred 等结构，分别描述地址空间、打开文件表和身份权限。 |
    | 调度与等待 | 线程的调度状态、优先级、等待信息主要由 ETHREAD 中的 KTHREAD 等结构维护。 | task_struct 中记录状态、优先级、调度策略和相应调度实体，也关联信号和等待机制。 |
    | 处理机现场 | 按线程保存，与线程内核栈、上下文等结构关联。 | 按任务保存，涉及内核栈和体系结构相关的 thread_struct 等信息。 |
    | 运行统计与退出 | 进程和线程对象及其关联结构保存计时或退出信息，供管理和回收。 | 任务及线程组相关结构保存调度统计、退出状态等信息。 |

    同一进程中的多个线程可以共用地址空间。一个线程在磁盘 I/O 中睡眠时，另一个线程仍可能运行，因此等待状态和执行上下文需要按线程记录。切换时，调度器挑选下一个可运行线程，内核保存原线程的必要现场并恢复下一线程的现场。跨进程切换时，还可能需要切换地址空间。

    资料　[Microsoft 的 EPROCESS、ETHREAD 等内核结构说明](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/eprocess)　[Linux v6.12 的 task_struct](https://github.com/torvalds/linux/blob/v6.12/include/linux/sched.h)
