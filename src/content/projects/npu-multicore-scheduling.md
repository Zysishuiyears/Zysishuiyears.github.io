---
slug: npu-multicore-scheduling
date: 2026-09-27
title:
  zh: 面向 NPU 计算图的多核调度与存储优化
  en: Multicore Scheduling and Memory Optimization for NPU Computation Graphs
summary:
  zh: 将 2025 年的核内调度问题扩展到多核 NPU，联合考虑子图划分、核心分配与执行顺序，在片上容量和共享带宽受限时减少执行周期与数据搬运。
  en: Extends the 2025 intra-core scheduling problem to multicore NPUs, jointly considering graph partitioning, core assignment, and execution order to reduce execution cycles and data movement under on-chip capacity and shared bandwidth constraints.
highlight:
  zh: 在 100 张图的官方五核模拟中，相对固定单核基线，Q1 V3 平均加速 4.30×，共享 L2 场景（Q3）平均加速 4.14×。团队获 2026 年华为杯全国三等奖。
  en: In official five-core simulations on 100 graphs, mean speedups over the fixed single-core baseline were 4.30× for Q1 V3 and 4.14× for the shared-L2 scenario (Q3). The team won a National Third Prize in the 2026 Huawei Cup.
problem:
  zh: 给定算子与张量构成的有向无环计算图，需要决定哪些算子放在同一个子图、在哪个核心执行以及按什么顺序执行。跨核并行可能缩短执行时间，也会增加张量通信与存储压力。三个赛题场景分别考察多任务调度、核内共享存储和共享 L2 缓存。
  en: Given a DAG of operations and tensors, the scheduler must decide which operations share a subgraph, where each subgraph runs, and in what order. Parallel execution can shorten runtime while increasing tensor communication and memory pressure. The three competition scenarios cover multiple-task scheduling, shared intra-core memory, and shared L2 cache.
method:
  zh: 使用启发式构造和局部搜索联合调整子图边界、核心分配和执行顺序，并用容量约束下的窗口动态规划调整核内顺序。针对共享 L2，进一步考虑张量复用窗口及其对执行周期与搬运量的影响。最终方案使用相应场景的官方模拟器独立复评。
  en: Heuristic construction and local search jointly adjust subgraph boundaries, core assignments, and execution order. Capacity-constrained window dynamic programming refines intra-core ordering. For shared L2, the scheduler also considers tensor reuse windows and their effects on execution cycles and traffic. Final schedules are re-evaluated independently with the official simulator for each scenario.
results:
  zh: 团队获得 2026 年华为杯全国三等奖，并公开了三问的求解器、100 张原始计算图和分版本实验记录。在 100 张图的五核模拟中，Q1 V3、Q2 v3 和共享 L2 场景（Q3）相对固定单核基线的平均加速比分别为 4.297×、4.185× 和 4.139×。在 Q3 中，相对同为五核且未启用 L2 的冻结 Q2 基线，平均加速比为 1.041×。已发布的 Q3 方案在 100 张图、1 至 5 核的 500 组组合上均通过官方复评。
  en: The team won a National Third Prize in the 2026 Huawei Cup and released solvers for all three scenarios, the 100 original computation graphs, and versioned experiment records. In five-core simulations on 100 graphs, Q1 V3, Q2 v3, and the shared-L2 scenario (Q3) achieved mean speedups of 4.297×, 4.185×, and 4.139× over the fixed single-core baseline. The Q3 mean speedup over its frozen five-core Q2 reference without L2 was 1.041×. The published Q3 schedules passed official re-evaluation on all 500 graph and core-count combinations spanning one to five cores.
role:
  zh: 作为团队协作者，参与 Q2 核内共享存储场景的联动划分与分核、容量窗口排序及求解器实现，组织官方复评，并实现 Q1 基座参数的灵敏度分析。
  en: As a team collaborator, I contributed to joint partitioning and core assignment, capacity-aware window ordering, and solver implementation for Q2. I also worked on official re-evaluation and implemented the sensitivity analysis for the Q1 baseline.
workflow:
  - title:
      zh: 多核划分与调度
      en: Multicore partitioning and scheduling
    description:
      zh: 划分计算图并安排核心与任务次序，同时考虑依赖等待和共享带宽竞争。
      en: Partition the graph and schedule tasks across cores, accounting for predecessor waits and shared bandwidth contention.
  - title:
      zh: 核内存储与换出
      en: Intra-core memory and spills
    description:
      zh: 在核内容量约束下调整执行顺序并管理中间张量的驻留与换出。
      en: Refine execution order and manage intermediate tensor residency and spills within per-core capacity limits.
  - title:
      zh: 共享 L2 复用
      en: Shared L2 reuse
    description:
      zh: 结合张量复用时机调整调度，使用官方模拟器比较执行周期与数据搬运量。
      en: Adjust schedules around tensor reuse opportunities and compare execution cycles and data movement with the official simulator.
tags:
  - Multicore NPU
  - DAG Scheduling
  - Graph Partitioning
  - Memory Optimization
  - Combinatorial Optimization
links:
  repo: https://github.com/Kk111777/HuaweiCup2026A
---
