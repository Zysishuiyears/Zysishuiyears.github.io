---
slug: npu-multicore-scheduling
date: 2026-09-27
title:
  zh: 面向 NPU 计算图的多核调度与存储优化
  en: Multicore Scheduling and Memory Optimization for NPU Computation Graphs
summary:
  zh: 将 2025 年的核内调度扩展到神经网络推理中的多核 NPU 调度，在片上 L1/UB 容量、共享 DDR 带宽和只读 L2 缓存约束下，协同优化计算图划分、核心分配与核内执行顺序。基于拓扑结构与收益评估设计启发式图划分算法，再结合动态规划局部重排、分层邻域搜索及分支定界下界剪枝减少执行周期与数据搬运。
  en: We extended the 2025 intra-core scheduling problem to multicore scheduling for neural network inference. Under on-chip L1 and UB capacity, shared DDR bandwidth, and read-only L2 cache constraints, we jointly optimized computation graph partitioning, core assignment, and execution order within each core. We used a graph partitioning heuristic guided by topology and estimated gains, together with dynamic programming for local reordering, layered neighborhood search, and lower-bound pruning in branch and bound.
highlight:
  zh: 在 5 核配置下取得最高 4.30× 的平均加速比，引入共享 L2 后达 4.68×，同时降低了额外数据搬运量。团队获 2026 年华为杯全国三等奖。
  en: On five cores, the best average speedup was 4.30×, reaching 4.68× with shared L2. The approach also reduced additional data movement. The team won a National Third Prize in the 2026 Huawei Cup.
problem:
  zh: 给定算子与张量构成的有向无环计算图，需要决定哪些算子放在同一个子图、在哪个核心执行以及按什么顺序执行。跨核并行可能缩短执行时间，也会增加张量通信与存储压力。三个赛题场景分别考察多任务调度、核内共享存储和共享 L2 缓存。
  en: Given a DAG of operations and tensors, the scheduler must decide which operations share a subgraph, where each subgraph runs, and in what order. Parallel execution can shorten runtime while increasing tensor communication and memory pressure. The three competition scenarios cover multiple-task scheduling, shared intra-core memory, and shared L2 cache.
method:
  zh: 使用启发式构造和局部搜索联合调整子图边界、核心分配和执行顺序，并用容量约束下的窗口动态规划调整核内顺序。针对共享 L2，进一步考虑张量复用窗口及其对执行周期与搬运量的影响。最终方案使用相应场景的官方模拟器独立复评。
  en: Heuristic construction and local search jointly adjust subgraph boundaries, core assignments, and execution order. Capacity-constrained window dynamic programming refines intra-core ordering. For shared L2, the scheduler also considers tensor reuse windows and their effects on execution cycles and traffic. Final schedules are re-evaluated independently with the official simulator for each scenario.
results:
  zh: 公开仓库提供三问的求解器、100 张原始计算图及分版本实验记录。已发布的 Q3 归档覆盖 100 张图与 1 至 5 核的 500 组组合，均通过官方复评。
  en: The public repository provides solvers for all three scenarios, the 100 original computation graphs, and versioned experiment records. The published Q3 archive covers 500 combinations across 100 graphs and one to five cores, all of which passed official re-evaluation.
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
media:
  - src: /figures/npu-scheduling-2026.webp
    alt:
      zh: 多核 NPU 的三种数据通信与多级缓存复用场景示意
      en: Three multicore NPU scenarios for data communication and multilevel cache reuse
---
