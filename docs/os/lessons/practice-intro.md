---
title: 第 1 章综合测试
course: 操作系统
kind: practice
---

# 第 1 章综合测试

[返回专项复习](../review.md)

## 综合自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

与宏（大）内核操作系统相比，下列特征中微内核操作系统具有的是（ ）。

*来源：2022—2023学年A卷 · 选择题第2题*

- A. 仅②④
- B. 仅①②④
- C. 仅①③④
- D. 仅②③④

??? note "展开答案"

    **参考答案：** D · 仅②③④

    微内核通过服务隔离提高可靠性、安全性和可扩展性，但IPC及状态切换会带来额外开销，因此①不属于其典型优势。

### 自测 2 { #self-2 }

计算机系统用户在使用鼠标选择菜单方式控制计算机运行时，用的是操作系统接口中的 ______ 接口。

*来源：2022—2023学年A卷 · 填空题第1题改编*

- A. 命令
- B. 程序
- C. 图形
- D. 硬件

??? note "展开答案"

    **参考答案：** C · 图形

    鼠标、窗口、图标和菜单属于图形用户接口（GUI）。

### 自测 3 { #self-3 }

操作系统的资源管理功能包括进程管理、________管理、设备管理和文件管理。

*来源：2014—2015学年A卷 · 填空题第1题*


??? note "展开答案"

    **参考答案：** 存储器

    操作系统的四大资源管理功能为处理机（进程）管理、存储器管理、设备管理和文件管理。

### 自测 4 { #self-4 }

在多进程并发的环境中，可以通过分时的方法在单个物理CPU上运行多个进程，宏观上每个进程都在执行，好像每个进程都拥有一个CPU一样，此即操作系统中广泛使用的所谓（ ）技术。

*来源：2021—2022学年B卷 · 选择题第7题*

- A. SPOOLing
- B. 虚拟
- C. 虚拟存储器
- D. 对换

??? note "展开答案"

    **参考答案：** B · 虚拟

    这是通过时分复用实现虚拟处理机，而不是虚拟存储器。

### 自测 5 { #self-5 }

在大型多道程序设计系统中，为充分利用外部设备，应使运行的若干程序都是I/O型的。

*来源：2022年B卷 · 判断题第29题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    计算型程序与I/O型程序合理搭配，可以使CPU和I/O设备的工作相互重叠，提高整体资源利用率。如果全部为I/O型程序，CPU可能经常空闲。

### 自测 6 { #self-6 }

响应时间要求最严格的操作系统是（ ）。

*来源：2014—2015学年A卷 · 选择题第1题*

- A. 批处理系统
- B. 分时系统
- C. 实时系统
- D. 三者一样

??? note "展开答案"

    **参考答案：** C · 实时系统

    实时操作系统要求任务在规定时限内完成，强调响应的及时性和确定性。

### 自测 7 { #self-7 }

推动分时操作系统形成和发展的主要动力是（ ）。

*来源：第一章原作业第6题变式*

- A. 提高磁盘存储容量
- B. 满足用户人机交互与共享主机的需求
- C. 解决所有进程的死锁问题
- D. 提高CPU的物理运行频率

??? note "展开答案"

    **参考答案：** B · 满足用户人机交互与共享主机的需求

    批处理系统缺乏交互能力，分时系统通过时间片技术满足多个用户共享主机及及时交互的需求。

### 自测 8 { #self-8 }

如果操作系统能够保证所有并发程序均得到正确的运行结果，那么该操作系统就不具有异步性。

*来源：第一章原作业第14题变式*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    异步性强调进程推进速度和执行时机不可预知，并不意味着程序结果必然错误。同步机制可以保证结果正确。

### 自测 9 { #self-9 }

关于模块化、分层式和微内核操作系统，下列说法正确的是（ ）。

*来源：第一章原作业第20题及PPT第40～47页变式*

- A. 模块化结构禁止模块之间直接调用
- B. 分层式结构允许低层模块任意调用高层模块
- C. 微内核将所有操作系统服务都放在内核态执行
- D. 分层结构通过限制调用方向降低耦合度，微内核进一步通过进程隔离限制故障传播

??? note "展开答案"

    **参考答案：** D · 分层结构通过限制调用方向降低耦合度，微内核进一步通过进程隔离限制故障传播

    模块化支持模块间直接调用；分层限制调用方向；微内核采用独立服务进程及IPC机制提高隔离性。

### 自测 10 { #self-10 }

有三个程序共享同一个CPU。若采用分时技术交替执行，则三个程序在任意一个时刻都处于CPU执行状态。

*来源：PPT第33页综合辨析*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** B · 错误

    单核CPU在同一时刻只能执行一个进程的指令，但可以在同一时间段内实现多个进程的并发执行。

### 自测 11 { #self-11 }

关于操作系统资源共享方式，下列说法错误的是（ ）。

*来源：PPT第34页综合辨析*

- A. 打印机通常属于互斥共享资源
- B. 共享程序代码可以被多个进程访问
- C. 同时访问必须是物理上同一时刻访问
- D. 互斥共享和同时访问均属于资源共享

??? note "展开答案"

    **参考答案：** C · 同时访问必须是物理上同一时刻访问

    同时访问可以是宏观上的同时访问、微观上的交替访问，并不要求物理上真正同时。

### 自测 12 { #self-12 }

两个用户作业各需要CPU计算3ms、I/O操作4ms、再次CPU计算1ms。若采用单道批处理方式，忽略所有调度开销，则完成两个作业的总时间及CPU利用率分别为（ ）。

*来源：2022年宣城校区A卷 · 综合题第43题简化变式*

- A. 8ms，100%
- B. 16ms，50%
- C. 12ms，66.7%
- D. 16ms，75%

??? note "展开答案"

    **参考答案：** B · 16ms，50%

    单道运行时，每个作业总耗时3+4+1=8ms，两个作业共16ms。CPU有效工作时间为2×(3+1)=8ms，利用率为50%。

    <figure class="lesson-visual">
      <strong>单道批处理</strong>
      <svg viewBox="0 0 340 111" role="img" aria-label="单道批处理">
        <text x="35" y="30" font-size="11" text-anchor="end" fill="currentColor">CPU</text>
        <text x="35" y="62" font-size="11" text-anchor="end" fill="currentColor">I/O</text>
        <rect x="43" y="12" width="280" height="26" rx="3" fill="#888888" fill-opacity=".1"/>
        <rect x="43" y="12" width="51.5" height="26" rx="2" fill="#4D85D4"/>
        <text x="69.25" y="29" font-size="10" text-anchor="middle" fill="white">A</text>
        <rect x="165.5" y="12" width="16.5" height="26" rx="2" fill="#4D85D4"/>
        <text x="174.25" y="29" font-size="10" text-anchor="middle" fill="white">A</text>
        <rect x="183" y="12" width="51.5" height="26" rx="2" fill="#29966D"/>
        <text x="209.25" y="29" font-size="10" text-anchor="middle" fill="white">B</text>
        <rect x="305.5" y="12" width="16.5" height="26" rx="2" fill="#29966D"/>
        <text x="314.25" y="29" font-size="10" text-anchor="middle" fill="white">B</text>
        <rect x="43" y="44" width="280" height="26" rx="3" fill="#888888" fill-opacity=".1"/>
        <rect x="95.5" y="44" width="69" height="26" rx="2" fill="#4D85D4"/>
        <text x="130.5" y="61" font-size="10" text-anchor="middle" fill="white">A</text>
        <rect x="235.5" y="44" width="69" height="26" rx="2" fill="#29966D"/>
        <text x="270.5" y="61" font-size="10" text-anchor="middle" fill="white">B</text>
        <line x1="43" y1="80" x2="323" y2="80" stroke="currentColor" opacity=".4"/>
        <text x="43" y="94" text-anchor="middle" font-size="9" fill="currentColor">0</text>
        <text x="78" y="94" text-anchor="middle" font-size="9" fill="currentColor">2</text>
        <text x="113" y="94" text-anchor="middle" font-size="9" fill="currentColor">4</text>
        <text x="148" y="94" text-anchor="middle" font-size="9" fill="currentColor">6</text>
        <text x="183" y="94" text-anchor="middle" font-size="9" fill="currentColor">8</text>
        <text x="218" y="94" text-anchor="middle" font-size="9" fill="currentColor">10</text>
        <text x="253" y="94" text-anchor="middle" font-size="9" fill="currentColor">12</text>
        <text x="288" y="94" text-anchor="middle" font-size="9" fill="currentColor">14</text>
        <text x="323" y="94" text-anchor="middle" font-size="9" fill="currentColor">16</text>
        <text x="323" y="108" text-anchor="end" font-size="9" fill="currentColor">t/ms</text>
      </svg>
      <figcaption>两个作业各计算 3 ms、I/O 4 ms、再计算 1 ms 时的调度时间线。</figcaption>
    </figure>

    <figure class="lesson-visual">
      <strong>多道程序运行（对照）</strong>
      <svg viewBox="0 0 340 111" role="img" aria-label="多道程序运行（对照）">
        <text x="35" y="30" font-size="11" text-anchor="end" fill="currentColor">CPU</text>
        <text x="35" y="62" font-size="11" text-anchor="end" fill="currentColor">I/O</text>
        <rect x="43" y="12" width="210" height="26" rx="3" fill="#888888" fill-opacity=".1"/>
        <rect x="43" y="12" width="51.5" height="26" rx="2" fill="#4D85D4"/>
        <text x="69.25" y="29" font-size="10" text-anchor="middle" fill="white">A</text>
        <rect x="95.5" y="12" width="51.5" height="26" rx="2" fill="#29966D"/>
        <text x="121.75" y="29" font-size="10" text-anchor="middle" fill="white">B</text>
        <rect x="165.5" y="12" width="16.5" height="26" rx="2" fill="#4D85D4"/>
        <text x="174.25" y="29" font-size="10" text-anchor="middle" fill="white">A</text>
        <rect x="235.5" y="12" width="16.5" height="26" rx="2" fill="#29966D"/>
        <text x="244.25" y="29" font-size="10" text-anchor="middle" fill="white">B</text>
        <rect x="43" y="44" width="210" height="26" rx="3" fill="#888888" fill-opacity=".1"/>
        <rect x="95.5" y="44" width="69" height="26" rx="2" fill="#4D85D4"/>
        <text x="130.5" y="61" font-size="10" text-anchor="middle" fill="white">A</text>
        <rect x="165.5" y="44" width="69" height="26" rx="2" fill="#29966D"/>
        <text x="200.5" y="61" font-size="10" text-anchor="middle" fill="white">B</text>
        <line x1="43" y1="80" x2="323" y2="80" stroke="currentColor" opacity=".4"/>
        <text x="43" y="94" text-anchor="middle" font-size="9" fill="currentColor">0</text>
        <text x="78" y="94" text-anchor="middle" font-size="9" fill="currentColor">2</text>
        <text x="113" y="94" text-anchor="middle" font-size="9" fill="currentColor">4</text>
        <text x="148" y="94" text-anchor="middle" font-size="9" fill="currentColor">6</text>
        <text x="183" y="94" text-anchor="middle" font-size="9" fill="currentColor">8</text>
        <text x="218" y="94" text-anchor="middle" font-size="9" fill="currentColor">10</text>
        <text x="253" y="94" text-anchor="middle" font-size="9" fill="currentColor">12</text>
        <text x="288" y="94" text-anchor="middle" font-size="9" fill="currentColor">14</text>
        <text x="323" y="94" text-anchor="middle" font-size="9" fill="currentColor">16</text>
        <text x="323" y="108" text-anchor="end" font-size="9" fill="currentColor">t/ms</text>
      </svg>
      <figcaption>两个作业各计算 3 ms、I/O 4 ms、再计算 1 ms 时的调度时间线。</figcaption>
    </figure>

## 往年题图解：三道程序的单道与多道运行

2022 年宣城校区 A 卷第 43 题。程序按 A、B、C 的优先次序执行，共用同一台 I/O 设备。多道方式允许抢占，忽略调度开销。

| 操作 | A | B | C |
|---|---:|---:|---:|
| 第一次计算 | 30 ms | 50 ms | 20 ms |
| I/O | 40 ms | 30 ms | 40 ms |
| 第二次计算 | 10 ms | 10 ms | 20 ms |

??? note "展开时间图与结果"

    单道共用 250 ms。多道执行时，CPU 计算和 I/O 可以重叠。

    <figure class="lesson-visual">
      <strong>（1）单道程序运行</strong>
      <svg viewBox="0 0 350 155" role="img" aria-label="（1）单道程序运行">
        <text x="34" y="43" text-anchor="end" font-size="11" fill="currentColor">CPU</text>
        <text x="34" y="82" text-anchor="end" font-size="11" fill="currentColor">I/O</text>
        <rect x="42" y="25" width="34.4" height="26" rx="2" fill="#4D85D4"/>
        <text x="59.7" y="42" text-anchor="middle" font-size="10" fill="white">A</text>
        <rect x="124.6" y="25" width="10.799999999999999" height="26" rx="2" fill="#4D85D4"/>
        <text x="130.5" y="42" text-anchor="middle" font-size="10" fill="white">A</text>
        <rect x="136.39999999999998" y="25" width="58" height="26" rx="2" fill="#29966D"/>
        <text x="165.89999999999998" y="42" text-anchor="middle" font-size="10" fill="white">B</text>
        <rect x="230.79999999999998" y="25" width="10.799999999999999" height="26" rx="2" fill="#29966D"/>
        <text x="236.7" y="42" text-anchor="middle" font-size="10" fill="white">B</text>
        <rect x="242.6" y="25" width="22.599999999999998" height="26" rx="2" fill="#9270C2"/>
        <text x="254.39999999999998" y="42" text-anchor="middle" font-size="10" fill="white">C</text>
        <rect x="313.4" y="25" width="22.599999999999998" height="26" rx="2" fill="#9270C2"/>
        <text x="325.2" y="42" text-anchor="middle" font-size="10" fill="white">C</text>
        <rect x="77.4" y="64" width="46.199999999999996" height="26" rx="2" fill="#4D85D4"/>
        <text x="101" y="81" text-anchor="middle" font-size="10" fill="white">A</text>
        <rect x="195.4" y="64" width="34.4" height="26" rx="2" fill="#29966D"/>
        <text x="213.1" y="81" text-anchor="middle" font-size="10" fill="white">B</text>
        <rect x="266.2" y="64" width="46.199999999999996" height="26" rx="2" fill="#9270C2"/>
        <text x="289.79999999999995" y="81" text-anchor="middle" font-size="10" fill="white">C</text>
        <line x1="42" y1="105" x2="337" y2="105" stroke="currentColor" opacity=".5"/>
        <line x1="42" y1="18" x2="42" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="42" y="120" text-anchor="middle" font-size="9" fill="currentColor">0</text>
        <line x1="77.4" y1="18" x2="77.4" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="77.4" y="132" text-anchor="middle" font-size="9" fill="currentColor">30</text>
        <line x1="124.6" y1="18" x2="124.6" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="124.6" y="120" text-anchor="middle" font-size="9" fill="currentColor">70</text>
        <line x1="136.39999999999998" y1="18" x2="136.39999999999998" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="136.39999999999998" y="132" text-anchor="middle" font-size="9" fill="currentColor">80</text>
        <line x1="195.4" y1="18" x2="195.4" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="195.4" y="120" text-anchor="middle" font-size="9" fill="currentColor">130</text>
        <line x1="230.79999999999998" y1="18" x2="230.79999999999998" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="230.79999999999998" y="132" text-anchor="middle" font-size="9" fill="currentColor">160</text>
        <line x1="242.6" y1="18" x2="242.6" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="242.6" y="120" text-anchor="middle" font-size="9" fill="currentColor">170</text>
        <line x1="266.2" y1="18" x2="266.2" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="266.2" y="132" text-anchor="middle" font-size="9" fill="currentColor">190</text>
        <line x1="313.4" y1="18" x2="313.4" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="313.4" y="120" text-anchor="middle" font-size="9" fill="currentColor">230</text>
        <line x1="337" y1="18" x2="337" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="337" y="132" text-anchor="middle" font-size="9" fill="currentColor">250</text>
        <text x="337" y="149" text-anchor="end" font-size="10" fill="currentColor">t/ms</text>
      </svg>
      <figcaption>单道共用 250 ms，CPU 忙碌 140 ms，利用率为 56%。</figcaption>
    </figure>

    <figure class="lesson-visual">
      <strong>（2）多道程序运行</strong>
      <svg viewBox="0 0 350 155" role="img" aria-label="（2）多道程序运行">
        <text x="34" y="43" text-anchor="end" font-size="11" fill="currentColor">CPU</text>
        <text x="34" y="82" text-anchor="end" font-size="11" fill="currentColor">I/O</text>
        <rect x="42" y="25" width="47.9" height="26" rx="2" fill="#4D85D4"/>
        <text x="66.45" y="42" text-anchor="middle" font-size="10" fill="white">A</text>
        <rect x="90.9" y="25" width="64.19999999999999" height="26" rx="2" fill="#29966D"/>
        <text x="123.5" y="42" text-anchor="middle" font-size="10" fill="white">B</text>
        <rect x="156.1" y="25" width="15.299999999999997" height="26" rx="2" fill="#4D85D4"/>
        <text x="164.25" y="42" text-anchor="middle" font-size="10" fill="white">A</text>
        <rect x="172.39999999999998" y="25" width="15.299999999999997" height="26" rx="2" fill="#29966D"/>
        <text x="180.54999999999998" y="42" text-anchor="middle" font-size="10" fill="white">B</text>
        <rect x="188.7" y="25" width="31.599999999999994" height="26" rx="2" fill="#9270C2"/>
        <text x="205" y="42" text-anchor="middle" font-size="10" fill="white">C</text>
        <rect x="237.6" y="25" width="15.299999999999997" height="26" rx="2" fill="#29966D"/>
        <text x="245.75" y="42" text-anchor="middle" font-size="10" fill="white">B</text>
        <rect x="302.79999999999995" y="25" width="31.599999999999994" height="26" rx="2" fill="#9270C2"/>
        <text x="319.09999999999997" y="42" text-anchor="middle" font-size="10" fill="white">C</text>
        <rect x="90.9" y="64" width="64.19999999999999" height="26" rx="2" fill="#4D85D4"/>
        <text x="123.5" y="81" text-anchor="middle" font-size="10" fill="white">A</text>
        <rect x="188.7" y="64" width="47.9" height="26" rx="2" fill="#29966D"/>
        <text x="213.14999999999998" y="81" text-anchor="middle" font-size="10" fill="white">B</text>
        <rect x="237.6" y="64" width="64.19999999999999" height="26" rx="2" fill="#9270C2"/>
        <text x="270.2" y="81" text-anchor="middle" font-size="10" fill="white">C</text>
        <line x1="42" y1="105" x2="336" y2="105" stroke="currentColor" opacity=".5"/>
        <line x1="42" y1="18" x2="42" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="42" y="120" text-anchor="middle" font-size="9" fill="currentColor">0</text>
        <line x1="90.9" y1="18" x2="90.9" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="90.9" y="132" text-anchor="middle" font-size="9" fill="currentColor">30</text>
        <line x1="156.1" y1="18" x2="156.1" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="156.1" y="120" text-anchor="middle" font-size="9" fill="currentColor">70</text>
        <line x1="172.39999999999998" y1="18" x2="172.39999999999998" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="172.39999999999998" y="132" text-anchor="middle" font-size="9" fill="currentColor">80</text>
        <line x1="188.7" y1="18" x2="188.7" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="188.7" y="120" text-anchor="middle" font-size="9" fill="currentColor">90</text>
        <line x1="221.29999999999998" y1="18" x2="221.29999999999998" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="221.29999999999998" y="132" text-anchor="middle" font-size="9" fill="currentColor">110</text>
        <line x1="237.6" y1="18" x2="237.6" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="237.6" y="120" text-anchor="middle" font-size="9" fill="currentColor">120</text>
        <line x1="253.89999999999998" y1="18" x2="253.89999999999998" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="253.89999999999998" y="132" text-anchor="middle" font-size="9" fill="currentColor">130</text>
        <line x1="302.79999999999995" y1="18" x2="302.79999999999995" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="302.79999999999995" y="120" text-anchor="middle" font-size="9" fill="currentColor">160</text>
        <line x1="335.4" y1="18" x2="335.4" y2="108" stroke="currentColor" opacity=".12" stroke-dasharray="3 3"/>
        <text x="335.4" y="132" text-anchor="middle" font-size="9" fill="currentColor">180</text>
        <text x="336" y="149" text-anchor="end" font-size="10" fill="currentColor">t/ms</text>
      </svg>
      <figcaption>多道方式下，总耗时 180 ms，CPU 忙于计算的时间合计 140 ms，利用率约 77.78%。</figcaption>
    </figure>
