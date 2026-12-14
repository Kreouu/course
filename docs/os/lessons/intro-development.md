---
title: 概念、目标与发展
course: 操作系统
kind: knowledge
---

# 概念、目标与发展

[返回本章速查](../intro.md) · [资料与覆盖](../sources.md)

## 什么是操作系统？

对应课件第 3～10 页。

操作系统（Operating System，OS）是一组管理和控制计算机软件与硬件资源、合理组织计算机系统工作流程，以及方便用户使用的软件集合。

不同设备上的操作系统功能差别很大，例如个人计算机、超级计算机、手机、嵌入式设备等，但它们具有共同的本质。

<figure class="lesson-visual lesson-flow">
<div class="lesson-flow-node">用户</div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↕</span></div>
<div class="lesson-flow-row"><div class="lesson-flow-node">应用程序 A</div><div class="lesson-flow-node">应用程序 B</div><div class="lesson-flow-node">应用程序 C</div></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↕</span>系统服务与接口</div>
<div class="lesson-flow-node lesson-flow-focus"><strong>操作系统</strong><small>资源管理与控制 · 提供运行平台</small></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↕</span>管理、分配、保护</div>
<div class="lesson-flow-row"><div class="lesson-flow-node">CPU</div><div class="lesson-flow-node">内存</div><div class="lesson-flow-node">磁盘</div><div class="lesson-flow-node">I/O 设备</div></div>
<figcaption>依据课件第 9 页的计算机系统层次结构重绘。</figcaption>
</figure>

理解操作系统定义的两个核心：

- **向下：**作为计算机的管理者和控制者，统一管理软硬件资源。
- **向上：**作为其他软件的运行平台，提供系统服务和用户使用接口。

### 为什么应用程序不能任意访问硬件？

老师在课堂上特别强调了两个原因。

| 原因 | 说明 |
|---|---|
| 安全性 | 防止程序破坏其他程序的数据或系统本身 |
| 高效性 | 由操作系统统一协调资源，提高整体利用率 |

应用程序可以访问操作系统授权的资源，但不能绕开权限限制任意访问硬件。

### 为什么 Windows 程序不能直接在 Linux 下运行？

即使两个系统使用相同的 x86 CPU，也不意味着可执行程序能够通用。

<figure class="lesson-visual lesson-flow">
<div class="lesson-flow-row"><div class="lesson-flow-node"><strong>Windows 环境</strong></div><div class="lesson-flow-node"><strong>Linux 环境</strong></div></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>同一个 test.exe，分别尝试运行</div>
<div class="lesson-flow-row"><div class="lesson-flow-node">Windows 系统接口</div><div class="lesson-flow-node">Linux 系统接口</div></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
<div class="lesson-flow-row"><div class="lesson-flow-node">x86 CPU</div><div class="lesson-flow-node">x86 CPU</div></div>
<figcaption>两个环境可以使用同一种 CPU。应用仍须按各自系统的接口和调用约定运行。</figcaption>
</figure>

按照老师的课堂讲解，主要原因是不同操作系统的系统服务接口及调用规则不同。POSIX 标准试图统一部分操作系统接口规范，提高程序的可移植性。

这一知识点在本校 2021—2022 学年 B 卷选择题第 15 题中直接考过。实际系统还存在可执行文件格式、ABI 等兼容性问题，期末按老师强调的系统调用接口差异掌握即可。

## 操作系统的目标和作用

对应课件第 11～13 页。

### 操作系统的设计目标

| 目标 | 含义 | 典型场景 |
|---|---|---|
| 方便性 | 使计算机更加容易使用 | 个人电脑、手机 |
| 有效性 | 提高系统运行效率和资源利用率 | 超级计算机 |
| 可扩充性 | 便于增加新功能 | 系统升级 |
| 开放性 | 遵循标准，提高兼容性 | 跨平台开发 |

老师 PPT 重点介绍前两个目标，后两个来自指定教材第 1～2 页，作为补充掌握。

### 操作系统的三个作用

| 作用 | 具体含义 |
|---|---|
| 用户与计算机硬件之间的接口 | 屏蔽复杂的硬件操作 |
| 计算机系统资源的管理者 | 分配、管理、回收各类资源 |
| 扩充机器 | 对底层资源进行逐层抽象 |

其中，扩充机器（Extended Machine）是需要理解的设计思想。

<figure class="lesson-visual">
  <svg viewBox="0 0 330 215" role="img" aria-label="依据课件第13页的逐层扩充思想绘制，层内名称为说明性示例。">
    <circle cx="115" cy="110" r="99" fill="#7296CC" stroke="#7296CC"/>
    <text x="115" y="21" text-anchor="middle" font-size="11" fill="#172D4D">文件系统</text>
    <circle cx="115" cy="110" r="77" fill="#93AED5" stroke="#7296CC"/>
    <text x="115" y="44" text-anchor="middle" font-size="11" fill="#172D4D">设备管理</text>
    <circle cx="115" cy="110" r="55" fill="#B5C9E3" stroke="#7296CC"/>
    <text x="115" y="66" text-anchor="middle" font-size="11" fill="#172D4D">底层操作</text>
    <circle cx="115" cy="110" r="31" fill="#D9E4F3" stroke="#7296CC"/>
    <text x="115" y="110" text-anchor="middle" font-size="11" fill="#172D4D">裸机硬件</text>
    <path d="M216 110 H238" stroke="currentColor" stroke-width="1.4" fill="none"/>
    <path d="M233 106 L239 110 L233 114" stroke="currentColor" fill="none"/>
    <text x="279" y="96" font-size="12" fill="currentColor" text-anchor="middle">功能增强</text>
    <text x="279" y="115" font-size="12" fill="currentColor" text-anchor="middle">使用简化</text>
    <text x="279" y="134" font-size="12" fill="currentColor" text-anchor="middle">资源抽象</text>
  </svg>
  <figcaption>依据课件第13页的逐层扩充思想绘制，层内名称为说明性示例。</figcaption>
</figure>

例如磁盘硬件只能提供底层的数据块读写能力，操作系统在此基础上建立文件系统，用户便可以通过文件名、目录、路径访问数据，而不需要知道数据位于哪个磁道、哪个磁盘块。

这就是资源抽象：**将复杂的物理资源转换为更容易使用的逻辑资源。**

后面学习虚拟存储器、文件管理、虚拟设备时，还会反复用到这个思想。

## 操作系统发展的主要动力

对应课件第 14 页。

推动操作系统发展的因素有五个：

- 提高计算机资源利用率。
- 方便用户使用计算机。
- 器件的更新换代。
- 计算机体系结构的发展。
- 新的应用需求。

前两个分别对应操作系统的有效性和方便性，后三个则来自硬件发展与应用需求的变化。

## 操作系统的发展过程

<figure class="lesson-visual lesson-flow">
  <div class="lesson-flow-node"><strong>无操作系统时代</strong><small>人工操作、用户独占全机</small></div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>解决人机矛盾</div>
  <div class="lesson-flow-node"><strong>单道批处理</strong><small>作业自动连续处理</small></div>
  <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>减少 CPU 等待 I/O 的时间</div>
  <div class="lesson-flow-node"><strong>多道批处理</strong><small>提高资源利用率和吞吐量</small></div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>人机交互与主机共享</div>
    <div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>严格的任务时限</div>
  </div>
  <div class="lesson-flow-row">
    <div class="lesson-flow-node lesson-flow-focus"><strong>分时操作系统</strong><small>及时响应用户请求</small></div>
    <div class="lesson-flow-node lesson-flow-focus"><strong>实时操作系统</strong><small>在规定时间内完成任务</small></div>
  </div>
  <figcaption>箭头表示技术发展所回应的需求。几类系统在实际历史中可以并行发展。</figcaption>
</figure>

学习这一部分时，重点理解每种系统的产生背景、工作方式、特点和局限。

### 无操作系统时代

对应课件第 15～16 页。

早期计算机由程序员通过纸带、卡片和控制开关进行人工操作。

| 项目 | 特点 |
|---|---|
| 工作方式 | 人工装入、运行、调试程序 |
| 资源使用 | 用户独占全机 |
| 优点 | 交互性好 |
| 缺点 | 资源利用率极低 |

存在两个主要矛盾：

**人机矛盾：**人的操作速度远低于计算机运行速度。

**CPU 与 I/O 的速度矛盾：**CPU 处理速度远高于输入输出设备的工作速度。

两种矛盾都会导致昂贵的计算机硬件长时间处于空闲状态。

### 批处理操作系统（Batch Processing OS）

对应课件第 17～18 页。

首先认识一个专业术语：作业（Job）。

<figure class="lesson-visual lesson-flow">
<div class="lesson-flow-node lesson-flow-focus"><strong>作业（Job）</strong></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span></div>
<div class="lesson-flow-row"><div class="lesson-flow-node"><strong>程序</strong><small>执行什么操作</small></div><div class="lesson-flow-node"><strong>数据</strong><small>处理什么内容</small></div><div class="lesson-flow-node"><strong>作业控制说明书</strong><small>如何处理任务</small></div></div>
<figcaption>程序、数据和作业控制说明共同组成一个作业。</figcaption>
</figure>

作业的范围比程序更大。用户将作业提交给计算机，由常驻内存的监控程序自动控制各个作业的执行。

一个作业执行结束后，监控程序自动启动下一个作业，不再需要人工操作。

批处理系统的主要特点是吞吐量大、资源利用率高，但缺乏人机交互能力。

这里提前认识两个后续调度章节会使用的术语：

| 术语 | 含义 |
|---|---|
| 吞吐量 | 单位时间内系统完成的作业数量 |
| 周转时间 | 作业从提交到完成经历的总时间 |

课件第 17 页将平均周转时间短列为批处理的特点，可以理解为相对于早期人工操作的效率改善；但由于批处理作业可能需要长时间排队，其周转时间并不一定比分时系统短。

### 脱机输入/输出（Off-line I/O）

对应课件第 18 页。

为了缓解 CPU 与低速 I/O 设备之间的速度矛盾，早期计算机采用脱机 I/O 技术。

<figure class="lesson-visual">
  <svg viewBox="0 0 340 215" role="img" aria-label="依据课件第18页 IBM 7094 批处理系统简化绘制。">
    <rect x="9" y="2" width="92" height="25" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".7"/>
    <text x="55" y="18" font-size="11" text-anchor="middle" fill="currentColor">卡片阅读机</text>
    <rect x="9" y="49" width="92" height="25" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".7"/>
    <text x="55" y="65" font-size="11" text-anchor="middle" fill="currentColor">外围输入机</text>
    <rect x="9" y="96" width="92" height="25" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".7"/>
    <text x="55" y="112" font-size="11" text-anchor="middle" fill="currentColor">输入磁带</text>
    <rect x="124" y="96" width="92" height="25" rx="4" fill="#7296CC" fill-opacity=".35" stroke="#7296CC" stroke-opacity=".7"/>
    <text x="170" y="112" font-size="11" text-anchor="middle" fill="currentColor">主机 CPU</text>
    <rect x="239" y="96" width="92" height="25" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".7"/>
    <text x="285" y="112" font-size="11" text-anchor="middle" fill="currentColor">输出磁带</text>
    <rect x="239" y="143" width="92" height="25" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".7"/>
    <text x="285" y="159" font-size="11" text-anchor="middle" fill="currentColor">外围输出机</text>
    <rect x="239" y="190" width="92" height="25" rx="4" fill="#888888" fill-opacity=".12" stroke="#888888" stroke-opacity=".7"/>
    <text x="285" y="206" font-size="11" text-anchor="middle" fill="currentColor">输出设备</text>
    <path d="M55 27 L55 49" stroke="currentColor" opacity=".65" stroke-width="1.5"/>
    <path d="M51 43 L55 49 L59 43" stroke="currentColor" fill="none" opacity=".65"/>
    <path d="M55 74 L55 96" stroke="currentColor" opacity=".65" stroke-width="1.5"/>
    <path d="M51 90 L55 96 L59 90" stroke="currentColor" fill="none" opacity=".65"/>
    <path d="M101 108 L124 108" stroke="currentColor" opacity=".65" stroke-width="1.5"/>
    <path d="M118 104 L124 108 L118 112" stroke="currentColor" fill="none" opacity=".65"/>
    <path d="M216 108 L239 108" stroke="currentColor" opacity=".65" stroke-width="1.5"/>
    <path d="M233 104 L239 108 L233 112" stroke="currentColor" fill="none" opacity=".65"/>
    <path d="M285 121 L285 143" stroke="currentColor" opacity=".65" stroke-width="1.5"/>
    <path d="M281 137 L285 143 L289 137" stroke="currentColor" fill="none" opacity=".65"/>
    <path d="M285 168 L285 190" stroke="currentColor" opacity=".65" stroke-width="1.5"/>
    <path d="M281 184 L285 190 L289 184" stroke="currentColor" fill="none" opacity=".65"/>
    <text x="170" y="66" font-size="11" text-anchor="middle" fill="currentColor">主机不直接对接</text>
    <text x="170" y="81" font-size="11" text-anchor="middle" fill="currentColor">低速外围设备</text>
  </svg>
  <figcaption>依据课件第18页 IBM 7094 批处理系统简化绘制。</figcaption>
</figure>

外围机负责低速输入输出，主机通过速度相对较高的磁带设备完成数据交换。

称为脱机 I/O，是因为低速输入输出工作脱离了主机的直接控制。

其主要优点是减少主机 CPU 等待 I/O 的时间，提高系统效率。

## 单道与多道批处理系统

对应课件第 19～23 页。

### 单道批处理系统

内存中每次只调入一个用户作业，作业完成后再调入下一个。

三个基本特点：

| 特点 | 含义 |
|---|---|
| 自动性 | 作业之间自动切换 |
| 顺序性 | 作业按照规定的顺序依次执行 |
| 单道性 | 内存中一次只有一道用户作业 |

优点是实现了计算机系统自动连续运转。

缺点是没有交互性，并且 CPU 与 I/O 设备的速度矛盾依然严重。

### 多道程序设计技术

课件第 20～22 页使用了 CPU 与 I/O 工作时序图，以及汽车流水线的例子。

核心思想是：**在内存中同时驻留多道程序，使多个程序能够交替使用 CPU，并充分利用不同的硬件资源。**

当程序 A 等待 I/O 时，CPU 不必空闲，可以执行程序 B。

下面通过一个简化例题理解。

假设有 A、B 两个作业，每个作业均需要：

- CPU 计算 2 个时间单位。
- I/O 操作 2 个时间单位。
- CPU 继续计算 2 个时间单位。

| 时间段 | 单道 CPU | 单道 I/O | 多道 CPU | 多道 I/O |
| --- | --- | --- | --- | --- |
| 0–2 | A | 空闲 | A | 空闲 |
| 2–4 | 空闲 | A | B | A |
| 4–6 | A | 空闲 | A | B |
| 6–8 | B | 空闲 | B | 空闲 |
| 8–10 | 空闲 | B | 完成 | 完成 |
| 10–12 | B | 空闲 | 完成 | 完成 |

CPU 分别为 A、B 各工作 4 个单位。单道总耗时 12，多道总耗时 8，CPU 利用率分别为 8/12 和 8/8。

<figure class="lesson-visual">
  <strong>单道程序运行</strong>
  <svg viewBox="0 0 340 153" role="img" aria-label="单道程序运行">
    <text x="40" y="37" text-anchor="end" font-size="11" fill="currentColor">CPU</text>
    <text x="40" y="77" text-anchor="end" font-size="11" fill="currentColor">I/O</text>
    <line x1="48" y1="16" x2="48" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="71" y1="16" x2="71" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="94" y1="16" x2="94" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="117" y1="16" x2="117" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="140" y1="16" x2="140" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="163" y1="16" x2="163" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="186" y1="16" x2="186" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="209" y1="16" x2="209" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="232" y1="16" x2="232" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="255" y1="16" x2="255" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="278" y1="16" x2="278" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="301" y1="16" x2="301" y2="103" stroke="currentColor" opacity=".08"/>
    <rect x="48" y="20" width="45" height="28" rx="3" fill="#4D85D4" fill-opacity="1"/>
    <text x="71" y="38" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="94" y="20" width="45" height="28" rx="3" fill="#888888" fill-opacity="0.12"/>
    <text x="117" y="38" font-size="11" text-anchor="middle" fill="currentColor">空闲</text>
    <rect x="140" y="20" width="45" height="28" rx="3" fill="#4D85D4" fill-opacity="1"/>
    <text x="163" y="38" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="186" y="20" width="45" height="28" rx="3" fill="#29966D" fill-opacity="1"/>
    <text x="209" y="38" font-size="11" text-anchor="middle" fill="white">B</text>
    <rect x="232" y="20" width="45" height="28" rx="3" fill="#888888" fill-opacity="0.12"/>
    <text x="255" y="38" font-size="11" text-anchor="middle" fill="currentColor">空闲</text>
    <rect x="278" y="20" width="45" height="28" rx="3" fill="#29966D" fill-opacity="1"/>
    <text x="301" y="38" font-size="11" text-anchor="middle" fill="white">B</text>
    <rect x="94" y="60" width="45" height="28" rx="3" fill="#4D85D4"/>
    <text x="117" y="78" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="232" y="60" width="45" height="28" rx="3" fill="#29966D"/>
    <text x="255" y="78" font-size="11" text-anchor="middle" fill="white">B</text>
    <line x1="48" y1="103" x2="324" y2="103" stroke="currentColor" opacity=".5"/>
    <text x="48" y="119" text-anchor="middle" font-size="10" fill="currentColor">0</text>
    <text x="94" y="119" text-anchor="middle" font-size="10" fill="currentColor">2</text>
    <text x="140" y="119" text-anchor="middle" font-size="10" fill="currentColor">4</text>
    <text x="186" y="119" text-anchor="middle" font-size="10" fill="currentColor">6</text>
    <text x="232" y="119" text-anchor="middle" font-size="10" fill="currentColor">8</text>
    <text x="278" y="119" text-anchor="middle" font-size="10" fill="currentColor">10</text>
    <text x="324" y="119" text-anchor="middle" font-size="10" fill="currentColor">12</text>
    <line x1="324" y1="13" x2="324" y2="103" stroke="#29966D" stroke-dasharray="4 3"/>
    <text x="185" y="142" text-anchor="middle" font-size="10" fill="currentColor">时间单位</text>
  </svg>
  <figcaption>CPU 与 I/O 分别占用的时间段。</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>多道程序运行</strong>
  <svg viewBox="0 0 340 153" role="img" aria-label="多道程序运行">
    <text x="40" y="37" text-anchor="end" font-size="11" fill="currentColor">CPU</text>
    <text x="40" y="77" text-anchor="end" font-size="11" fill="currentColor">I/O</text>
    <line x1="48" y1="16" x2="48" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="71" y1="16" x2="71" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="94" y1="16" x2="94" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="117" y1="16" x2="117" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="140" y1="16" x2="140" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="163" y1="16" x2="163" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="186" y1="16" x2="186" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="209" y1="16" x2="209" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="232" y1="16" x2="232" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="255" y1="16" x2="255" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="278" y1="16" x2="278" y2="103" stroke="currentColor" opacity=".08"/>
    <line x1="301" y1="16" x2="301" y2="103" stroke="currentColor" opacity=".08"/>
    <rect x="48" y="20" width="45" height="28" rx="3" fill="#4D85D4" fill-opacity="1"/>
    <text x="71" y="38" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="94" y="20" width="45" height="28" rx="3" fill="#29966D" fill-opacity="1"/>
    <text x="117" y="38" font-size="11" text-anchor="middle" fill="white">B</text>
    <rect x="140" y="20" width="45" height="28" rx="3" fill="#4D85D4" fill-opacity="1"/>
    <text x="163" y="38" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="186" y="20" width="45" height="28" rx="3" fill="#29966D" fill-opacity="1"/>
    <text x="209" y="38" font-size="11" text-anchor="middle" fill="white">B</text>
    <rect x="94" y="60" width="45" height="28" rx="3" fill="#4D85D4"/>
    <text x="117" y="78" font-size="11" text-anchor="middle" fill="white">A</text>
    <rect x="140" y="60" width="45" height="28" rx="3" fill="#29966D"/>
    <text x="163" y="78" font-size="11" text-anchor="middle" fill="white">B</text>
    <line x1="48" y1="103" x2="324" y2="103" stroke="currentColor" opacity=".5"/>
    <text x="48" y="119" text-anchor="middle" font-size="10" fill="currentColor">0</text>
    <text x="94" y="119" text-anchor="middle" font-size="10" fill="currentColor">2</text>
    <text x="140" y="119" text-anchor="middle" font-size="10" fill="currentColor">4</text>
    <text x="186" y="119" text-anchor="middle" font-size="10" fill="currentColor">6</text>
    <text x="232" y="119" text-anchor="middle" font-size="10" fill="currentColor">8</text>
    <text x="278" y="119" text-anchor="middle" font-size="10" fill="currentColor">10</text>
    <text x="324" y="119" text-anchor="middle" font-size="10" fill="currentColor">12</text>
    <line x1="232" y1="13" x2="232" y2="103" stroke="#29966D" stroke-dasharray="4 3"/>
    <text x="185" y="142" text-anchor="middle" font-size="10" fill="currentColor">时间单位</text>
  </svg>
  <figcaption>CPU 与 I/O 分别占用的时间段。</figcaption>
</figure>

忽略调度开销时：

$$
\boxed{\text{CPU利用率}=\frac{\text{CPU有效工作时间}}{\text{总时间}}}
$$

多道程序设计技术提高的是整个系统的资源利用率和吞吐量，不一定缩短每个作业自身的周转时间。

### 多道批处理系统

在单道批处理系统中引入多道程序设计技术，就形成了多道批处理系统。

| 特点 | 含义 |
|---|---|
| 多道性 | 内存中同时驻留多个作业 |
| 无序性 | 作业提交顺序与完成顺序不一定相同 |
| 调度性 | 系统需要选择作业及分配 CPU 等资源 |

代表系统：IBM OS/360。

多道程序技术是现代操作系统的重要基础，但多道批处理系统依然不具备良好的人机交互能力。

### 单道与多道批处理比较

| 比较项 | 单道批处理 | 多道批处理 |
|---|---|---|
| 内存驻留作业数 | 一个 | 多个 |
| 作业自动处理 | 支持 | 支持 |
| CPU 与 I/O 重叠工作 | 受限 | 可以 |
| 资源利用率 | 较低 | 较高 |
| 系统吞吐量 | 较低 | 较高 |
| 作业完成顺序 | 顺序执行 | 不一定有序 |
| 人机交互能力 | 无 | 无 |

## 分时操作系统

对应课件第 24～25 页。

### 产生背景

批处理系统解决了计算机运行效率的问题，却不能满足用户频繁调试程序、人机交互的需求。

同时，随着计算机性能提升，多个用户共享一台主机成为可能。

由此产生了分时操作系统（Time-Sharing OS）。

### 分时技术

将 CPU 的运行时间划分为若干时间片（Time Slice），多个用户的任务轮流获得时间片。

<figure class="lesson-visual lesson-flow">
<div class="lesson-flow-row"><div class="lesson-flow-node">用户 A</div><div class="lesson-flow-node">用户 B</div><div class="lesson-flow-node">用户 C</div></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>轮流使用</div>
<div class="lesson-flow-node lesson-flow-focus"><strong>共享主机（CPU）</strong></div>
<div class="lesson-flow-arrow"><span aria-hidden="true">↓</span>每格一个时间片</div>
<div class="lesson-flow-row"><div class="lesson-flow-node">A</div><div class="lesson-flow-node">B</div><div class="lesson-flow-node">C</div><div class="lesson-flow-node">A</div><div class="lesson-flow-node">B</div><div class="lesson-flow-node">C</div></div>
<figcaption>共享主机的 CPU 按时间片轮流运行各用户的任务，时间从左向右。</figcaption>
</figure>

用户 A 的时间片用完后，系统可以暂停 A，转去执行 B，再执行 C，随后重新恢复 A。

如果切换足够快，每个用户都会感觉自己在独占整台计算机。

分时系统需要解决两个关键问题：

- 及时接收用户输入。
- 及时处理用户请求。

### 分时系统的四大特点

| 特点 | 含义 |
|---|---|
| 多路性 | 多个用户可以同时使用一台计算机 |
| 独立性 | 各用户感觉自己独占计算机，互不干扰 |
| 及时性 | 用户请求能在较短时间内得到响应 |
| 交互性 | 用户能够与计算机进行人机对话 |

代表系统：CTSS、Multics。

注意独立性是用户在逻辑上感觉自己独占计算机，并不是真的独占 CPU 或全部物理资源。

### 老师原作业第 6 题

教材第31页 · 第一章课后作业
**试说明推动分时系统形成和发展的主要动力是什么。**

??? note "展开讲解或参考解"

    **考试参考答案**

    用户对人机交互和共享计算机的需求是推动分时系统形成和发展的主要动力。通过分时技术，使多个用户能够同时共享计算机资源，并及时获得系统响应。

    依据课程作业汇编第1页压缩整理。

## 实时操作系统

对应课件第 26～27 页。

实时操作系统（Real-Time OS，RTOS）要求系统能够在规定的时间内对外部请求完成处理。

其主要特点：

| 特点 | 含义 |
|---|---|
| 实时性 | 满足任务规定的时间限制 |
| 高可靠性和安全性 | 保障任务正确、稳定地完成 |
| 整体性强 | 通常针对特定应用进行系统设计 |
| 交互要求不高 | 不以频繁的人机交互为主要目标 |

课件中的代表系统包括 WinCE、μC/OS-II、VxWorks 等。

实时系统最容易误解的地方是：**实时不等于速度最快，而是能够满足规定的时间限制。**

例如要求无人机姿态控制任务每 10 ms 完成一次计算。

<figure class="lesson-visual">
  <strong>系统 A · 截止时间 10 ms</strong>
  <svg viewBox="0 0 320 105" role="img" aria-label="系统 A · 截止时间 10 ms">
    <text x="32" y="16" text-anchor="end" font-size="10" fill="currentColor">T1</text>
    <rect x="42" y="3" width="60" height="16" rx="3" fill="#29966D"/>
    <text x="107" y="15" font-size="10" fill="currentColor">3ms</text>
    <text x="32" y="38" text-anchor="end" font-size="10" fill="currentColor">T2</text>
    <rect x="42" y="25" width="40" height="16" rx="3" fill="#29966D"/>
    <text x="87" y="37" font-size="10" fill="currentColor">2ms</text>
    <text x="32" y="60" text-anchor="end" font-size="10" fill="currentColor">T3</text>
    <rect x="42" y="47" width="240" height="16" rx="3" fill="#C84646"/>
    <text x="287" y="59" font-size="10" fill="currentColor">12ms</text>
    <text x="32" y="82" text-anchor="end" font-size="10" fill="currentColor">T4</text>
    <rect x="42" y="69" width="60" height="16" rx="3" fill="#29966D"/>
    <text x="107" y="81" font-size="10" fill="currentColor">3ms</text>
    <line x1="242" y1="0" x2="242" y2="90" stroke="#C84646" stroke-dasharray="4 3" stroke-width="1.5"/>
    <text x="242" y="101" font-size="10" text-anchor="middle" fill="#C84646">Deadline</text>
  </svg>
  <figcaption>平均耗时较短，但存在超时</figcaption>
</figure>

<figure class="lesson-visual">
  <strong>系统 B · 截止时间 10 ms</strong>
  <svg viewBox="0 0 320 105" role="img" aria-label="系统 B · 截止时间 10 ms">
    <text x="32" y="16" text-anchor="end" font-size="10" fill="currentColor">T1</text>
    <rect x="42" y="3" width="160" height="16" rx="3" fill="#29966D"/>
    <text x="207" y="15" font-size="10" fill="currentColor">8ms</text>
    <text x="32" y="38" text-anchor="end" font-size="10" fill="currentColor">T2</text>
    <rect x="42" y="25" width="160" height="16" rx="3" fill="#29966D"/>
    <text x="207" y="37" font-size="10" fill="currentColor">8ms</text>
    <text x="32" y="60" text-anchor="end" font-size="10" fill="currentColor">T3</text>
    <rect x="42" y="47" width="160" height="16" rx="3" fill="#29966D"/>
    <text x="207" y="59" font-size="10" fill="currentColor">8ms</text>
    <text x="32" y="82" text-anchor="end" font-size="10" fill="currentColor">T4</text>
    <rect x="42" y="69" width="160" height="16" rx="3" fill="#29966D"/>
    <text x="207" y="81" font-size="10" fill="currentColor">8ms</text>
    <line x1="242" y1="0" x2="242" y2="90" stroke="#C84646" stroke-dasharray="4 3" stroke-width="1.5"/>
    <text x="242" y="101" font-size="10" text-anchor="middle" fill="#C84646">Deadline</text>
  </svg>
  <figcaption>每次均能在规定时限内完成</figcaption>
</figure>

系统 A 平均耗时为 5 ms，系统 B 平均耗时为 8 ms，但就这个例子而言，系统 B 更符合任务的实时性要求。

教材第 10 页还介绍了两类实时任务：

| 类型 | 含义 | 典型应用 |
|---|---|---|
| 硬实时任务（HRT） | 必须满足截止时间，超时可能造成严重后果 | 飞行控制 |
| 软实时任务（SRT） | 允许偶尔超时，但可能降低服务质量 | 多媒体播放 |

这是教材补充内容，理解区别即可。

## 三种经典操作系统比较

这是本节最重要的总结表格。

| 比较项 | 批处理系统 | 分时系统 | 实时系统 |
|---|---|---|---|
| 主要目标 | 提高系统效率 | 满足人机交互 | 满足规定时限 |
| 交互性 | 差 | 强 | 要求不高 |
| 响应时间要求 | 较低 | 较高 | 最严格 |
| 核心关注 | 吞吐量与资源利用率 | 响应时间 | 实时性与可靠性 |
| 代表系统 | OS/360 | CTSS、Multics | VxWorks、μC/OS-II |
| 典型应用 | 批量数据处理 | 多用户交互 | 工业控制、飞行控制 |

现代操作系统通常融合了多种操作系统的设计思想，并不一定只具备某一种系统的特性。

例如 Linux 具有多用户交互、批量任务执行等能力，也可以通过专门的实时机制支持实时应用。

## UNIX 与 Windows 操作系统家族

对应课件第 28～31 页及 9 月 10 日课堂笔记。

这部分主要了解发展脉络，不需要背诵具体版本的发布时间。

UNIX 家族及类 UNIX 系统

<figure class="lesson-visual">
  <svg viewBox="0 0 340 214" role="img" aria-label="简化关系图，不表示完整的源代码继承关系。Linux是独立开发的类UNIX内核。">
    <rect x="125" y="5" width="90" height="29" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="170.0" y="23" font-size="10.5" text-anchor="middle" fill="currentColor">早期 UNIX</text>
    <rect x="39" y="60" width="90" height="29" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="84.0" y="78" font-size="10.5" text-anchor="middle" fill="currentColor">BSD</text>
    <rect x="210" y="60" width="90" height="29" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="255.0" y="78" font-size="10.5" text-anchor="middle" fill="currentColor">System V</text>
    <rect x="2" y="118" width="78" height="29" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="41.0" y="136" font-size="10.5" text-anchor="middle" fill="currentColor">FreeBSD</text>
    <rect x="88" y="118" width="78" height="29" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="127.0" y="136" font-size="10.5" text-anchor="middle" fill="currentColor">macOS</text>
    <rect x="184" y="118" width="150" height="29" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="259.0" y="136" font-size="10.5" text-anchor="middle" fill="currentColor">商用 UNIX 系统</text>
    <rect x="9" y="176" width="100" height="29" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="59.0" y="194" font-size="10.5" text-anchor="middle" fill="currentColor">MINIX（教学）</text>
    <rect x="230" y="176" width="100" height="29" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="280.0" y="194" font-size="10.5" text-anchor="middle" fill="currentColor">Linux</text>
    <g stroke="currentColor" opacity=".5" stroke-width="1.2" fill="none">
      <path d="M170 34 V47 H84 V60 M170 47 H255 V60"/>
      <path d="M84 89 V103 H41 V118 M84 103 H127 V118 M255 89 V118"/>
      <path d="M170 34 V103 H259 V118" stroke-dasharray="3 4"/>
      <path d="M109 190 H230" stroke-dasharray="4 4"/>
    </g>
    <text x="170" y="184" font-size="10" fill="currentColor" text-anchor="middle">学习参考</text>
  </svg>
  <figcaption>简化关系图，不表示完整的源代码继承关系。Linux是独立开发的类UNIX内核。</figcaption>
</figure>

Windows 家族

<figure class="lesson-visual">
  <svg viewBox="0 0 340 180" role="img" aria-label="依据课件第29、30页的家族图简化绘制。">
    <rect x="5" y="5" width="112" height="30" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="61.0" y="24" font-size="11" text-anchor="middle" fill="currentColor">DOS 上的 Windows</text>
    <rect x="5" y="62" width="112" height="30" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="61.0" y="81" font-size="11" text-anchor="middle" fill="currentColor">Windows 9x</text>
    <rect x="5" y="120" width="112" height="30" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="61.0" y="139" font-size="11" text-anchor="middle" fill="currentColor">Windows Me</text>
    <rect x="177" y="5" width="158" height="30" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="256.0" y="24" font-size="11" text-anchor="middle" fill="currentColor">Windows NT</text>
    <rect x="177" y="62" width="158" height="30" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="256.0" y="81" font-size="11" text-anchor="middle" fill="currentColor">Windows 2000</text>
    <rect x="177" y="120" width="158" height="30" rx="4" fill="#7296CC" fill-opacity=".16" stroke="#7296CC"/>
    <text x="256.0" y="139" font-size="11" text-anchor="middle" fill="currentColor">XP / Vista / 7 / 8 等</text>
    <g stroke="currentColor" opacity=".5" stroke-width="1.3" fill="none">
      <path d="M61 35 V62 M61 92 V120 M256 35 V62 M256 92 V120 M117 135 H177" stroke-dasharray="4 3"/>
    </g>
    <text x="147" y="127" font-size="9" text-anchor="middle" fill="currentColor">产品线统一</text>
    <text x="61" y="170" font-size="10" text-anchor="middle" fill="currentColor">早期消费级系列</text>
    <text x="256" y="170" font-size="10" text-anchor="middle" fill="currentColor">NT 内核系列</text>
  </svg>
  <figcaption>依据课件第29、30页的家族图简化绘制。</figcaption>
</figure>

需要了解的历史知识：

| 系统 | 主要知识点 |
|---|---|
| Multics | 早期重要的多用户分时系统 |
| UNIX | 受 Multics 项目影响，采用 C 语言重写后大幅提高了可移植性 |
| BSD | UNIX 的重要发展分支 |
| System V | UNIX 的另一重要分支 |
| MINIX | 面向教学的类 UNIX 操作系统 |
| Linux | 1991 年诞生，采用开源开发模式 |
| Windows | 从早期 DOS 上的 Windows 发展至 9x、NT 等系列 |

老师课堂上尤其提到了 UNIX 使用 C 语言重写内核的重要意义：减少对特定机器汇编语言的依赖，从而增强系统的可移植性。

本节不要求记忆整个操作系统家族的演化图，也不展开课堂笔记中未经核实的历史轶事。

---

## 专项自测

题目来自一轮复习对话。先选答案，再展开核对。

### 自测 1 { #self-1 }

下列哪一项最能概括操作系统的本质？

*来源：课件第9页*

- A. 一种用于执行数学计算的应用软件
- B. 计算机资源的管理者和其他软件的运行平台
- C. 用于将高级语言翻译为机器语言的软件
- D. 计算机硬件的一部分

??? note "展开答案"

    **参考答案：** B · 计算机资源的管理者和其他软件的运行平台

    操作系统向下管理软硬件资源，向上提供运行环境及系统服务。

### 自测 2 { #self-2 }

操作系统提供文件名和目录，使用户不需要知道文件的具体物理存储位置，主要体现了操作系统的哪一种作用？

*来源：课件第12～13页*

- A. 编译程序
- B. 提高CPU主频
- C. 扩充机器
- D. 增加物理磁盘容量

??? note "展开答案"

    **参考答案：** C · 扩充机器

    扩充机器的核心是资源抽象，通过软件层将复杂的物理资源封装为更方便使用的逻辑资源。

### 自测 3 { #self-3 }

早期引入批处理系统，使用监控程序自动启动下一个作业，主要解决了什么问题？

*来源：课件第15～17页*

- A. 人机操作速度矛盾
- B. 多核CPU通信问题
- C. 内存地址越界问题
- D. 用户之间的人机交互问题

??? note "展开答案"

    **参考答案：** A · 人机操作速度矛盾

    监控程序替代人工控制作业切换，减少计算机等待人工操作的时间。

### 自测 4 { #self-4 }

脱机输入/输出技术的主要目的是（ ）。

*来源：课件第18页*

- A. 允许多个用户同时操作主机
- B. 消除内存碎片
- C. 提高CPU的物理时钟频率
- D. 减少主机等待低速I/O设备的时间

??? note "展开答案"

    **参考答案：** D · 减少主机等待低速I/O设备的时间

    由外围机承担低速输入输出，主机通过相对高速的磁带设备交换数据。

### 自测 5 { #self-5 }

下列哪一项不属于单道批处理系统的基本特征？

*来源：课件第19、23页*

- A. 自动性
- B. 多道性
- C. 顺序性
- D. 单道性

??? note "展开答案"

    **参考答案：** B · 多道性

    单道批处理具有自动性、顺序性和单道性；多道性属于多道批处理系统。

### 自测 6 { #self-6 }

引入多道程序设计技术的主要目的是（ ）。

*来源：课件第20～23页*

- A. 保证每个作业立即完成
- B. 消除所有作业的等待时间
- C. 提高系统资源利用率和吞吐量
- D. 使单核CPU能够同时执行多个程序的指令

??? note "展开答案"

    **参考答案：** C · 提高系统资源利用率和吞吐量

    通过多个程序驻留内存，使CPU与I/O设备可以为不同程序重叠工作，减少硬件空闲。

### 自测 7 { #self-7 }

比之批处理操作系统，分时系统的交互能力更强。

*来源：2021—2022学年B卷 · 判断题第1题*

- A. 正确
- B. 错误

??? note "展开答案"

    **参考答案：** A · 正确

    分时系统正是为满足人机交互与主机共享需求而产生的。

### 自测 8 { #self-8 }

多个终端用户共享一台主机，每个用户感觉自己独占计算机，这主要体现了分时系统的什么特点？

*来源：课件第25页*

- A. 多路性
- B. 及时性
- C. 交互性
- D. 独立性

??? note "展开答案"

    **参考答案：** D · 独立性

    多路性强调多个用户同时使用主机；独立性强调各用户在逻辑上感觉独占计算机。

### 自测 9 { #self-9 }

响应时间要求最严格的操作系统是（ ）。

*来源：2014—2015学年A卷 · 选择题第1题*

- A. 批处理系统
- B. 分时系统
- C. 实时系统
- D. 三者一样

??? note "展开答案"

    **参考答案：** C · 实时系统

    实时系统强调在规定的时间限制内完成任务，对响应时间的要求最严格。

### 自测 10 { #self-10 }

在相同的Intel x86平台上，Windows下的装入模块.exe文件通常无法在UNIX下运行，主要原因在于（ ）。

*来源：2021—2022学年B卷 · 选择题第15题*

- A. 两者使用的处理器指令集不同
- B. 两者的逻辑地址结构不同
- C. 两者调用的系统调用接口不一样
- D. 两者发出系统调用的指令不同

??? note "展开答案"

    **参考答案：** C · 两者调用的系统调用接口不一样

    按本校原题和老师讲解，主要原因是操作系统提供的系统调用接口不同。实际还涉及ABI及文件格式等。


下一节：[**基本特征、功能与体系结构**](intro-features.md)

*讲解整理自《开始操作系统复习》“第一章第一节：操作系统的概念、目标、作用及发展过程”。课件页码沿用阅读版合订本。*
