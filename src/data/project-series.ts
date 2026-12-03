export const npuSchedulingSeries = {
	slugs: ['npu-cache-aware-scheduling', 'npu-multicore-scheduling'],
	title: {
		zh: '面向 NPU 计算图的缓存感知调度与数据搬运优化',
		en: 'Cache-Aware Scheduling and Data Movement Optimization for NPU Computation Graphs',
	},
	role: {
		zh: '项目负责人',
		en: 'Project Lead',
	},
	summary: {
		zh: '在 NPU 上执行 FlashAttention、矩阵乘法等工作负载时，算子必须满足先后依赖，中间张量则占用有限的片上存储。为减少执行周期与数据搬运，2025 年项目研究核内调度与张量驻留，2026 年将问题扩展到跨核任务划分、共享带宽竞争和 L2 缓存复用。',
		en: 'When an NPU runs workloads such as FlashAttention and matrix multiplication, operators must respect dependencies while intermediate tensors compete for limited on-chip memory. To reduce execution cycles and data movement, the 2025 project studies scheduling and tensor residency within a core. The 2026 project extends this work to partitioning tasks across cores, shared bandwidth contention, and L2 cache reuse.',
	},
	contestLabel: {
		zh: '华为杯 A 题',
		en: 'Huawei Cup Problem A',
	},
};
