---
slug: npu-cache-aware-scheduling
date: 2025-09-01
title:
  zh: 面向 NPU 的缓存感知 DAG 调度与流水优化
  en: Cache-aware DAG Scheduling for NPUs
summary:
  zh: 针对 NPU 核内调度问题，将华为 SIMD 架构上 Conv、Attention 等神经网络算子的执行依赖建模为有向无环计算图。设计 Weighted-Cost-Benefit（WCB）调度策略，结合多池内存分配、SPILL 管理与流水压缩，在有限的片上存储下优化算子执行顺序与数据搬运。
  en: For scheduling within a single NPU core, we modeled the execution dependencies of neural network operators such as convolution and attention on Huawei’s SIMD architecture as a directed acyclic graph. We designed a Weighted-Cost-Benefit (WCB) scheduling strategy and combined it with memory allocation across multiple pools, spill management, and pipeline compression to optimize execution order and data movement under limited on-chip memory.
highlight:
  zh: 完成 6 个官方算例的最终调度，并归档三问的提交结果，包括执行序列、内存分配方案与 SPILL 记录。团队获 2025 年“华为杯”中国研究生数学建模竞赛全国三等奖。
  en: We completed the final schedules for all six official cases and archived the submissions for all three tasks, including execution schedules, memory layouts, and spill logs. The team won a National Third Prize in the 2025 Huawei Cup China Postgraduate Mathematical Contest in Modeling.
problem:
  zh: 面向 SIMD/NPU 架构，计算图调度既要满足算子的拓扑依赖与执行单元约束，也要处理片上缓存容量、数据驻留和 DMA 搬运开销；缓存受限时，简单的就绪队列策略容易产生重复换入换出和流水空隙。
  en: On SIMD/NPU architectures, compute-graph scheduling must satisfy operator dependencies and execution-unit constraints while managing limited on-chip capacity, data residency, and DMA movement. Under cache pressure, a readiness-only policy can trigger repeated swaps and avoidable pipeline gaps.
method:
  zh: 将算子依赖建模为 DAG，在拓扑约束和缓存驻留条件下使用 WCB 类评分确定调度顺序；结合连续多池内存分配、SPILL 受害者选择与换入换出节点插入，并通过 ASAP 风格流水压缩在执行单元约束下前移任务。
  en: The method represents operator dependencies as a DAG and uses WCB-style scores to choose a schedule under topological and residency constraints. It combines contiguous multi-pool allocation, spill-victim selection, explicit swap-in/swap-out insertion, and ASAP-style compression that shifts tasks earlier while respecting execution-unit availability.
results:
  zh: 公开代码库提供统一的命令行入口、冒烟测试及中英文说明，可复现求解流程并查阅原始提交。
  en: The public repository provides consistent command-line interfaces, smoke tests, and bilingual documentation for reproducing the solution workflow and inspecting the original submissions.
role:
  zh: 参与问题抽象、算法设计、实验验证和代码库整理，重点关注图调度与缓存管理之间的耦合。
  en: Contributed to problem abstraction, algorithm design, experimental verification, and codebase organization, with emphasis on the coupling between graph scheduling and cache management.
workflow:
  - title:
      zh: 图调度
      en: Graph scheduling
    description:
      zh: 在拓扑依赖、数据驻留和执行单元约束下，以 WCB 类评分选择就绪算子。
      en: Select ready operators with WCB-style scores under dependency, residency, and execution-unit constraints.
  - title:
      zh: 内存与 SPILL
      en: Memory and spills
    description:
      zh: 在多缓存池中分配连续地址，容量不足时选择 SPILL 对象并插入换入换出过程。
      en: Allocate contiguous regions across cache pools, select spill victims under pressure, and insert swap operations.
  - title:
      zh: 流水压缩
      en: Pipeline compression
    description:
      zh: 在执行单元约束下左移任务，减少可消除的流水空隙。
      en: Shift tasks left under execution-unit constraints to remove avoidable slack.
tags:
  - DAG Scheduling
  - NPU
  - Combinatorial Optimization
  - Memory Allocation
  - Python
links:
  repo: https://github.com/Zysishuiyears/2025Huaweicup_Cachenpuscheduling
media:
  - src: /figures/npu-scheduling-2025.webp
    alt:
      zh: 单核 NPU 计算图中的算子和内存操作依赖
      en: Operator and memory-operation dependencies in a single-core NPU computation graph
---
