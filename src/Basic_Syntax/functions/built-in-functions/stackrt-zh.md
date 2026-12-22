---
title: stackrt
description: 介绍函数中 `stackrt` 命令的用途、语法和示例。
keywords: stackrt,Functions,函数
businessId: Script-Commands_stackrt
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# stackrt

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

计算平面波入射到多层薄膜结构上的反射率和透射率。  
该函数返回 S 偏振和 P 偏振的透射与反射功率比例（`Ts`、`Tp`、`Rs`、`Rp`），以及复反射系数和复透射系数（`ts`、`tp`、`rs`、`rp`）。

**语法**

| 代码 | 功能 |
|:---|:---|
| `RT = stackrt(n, d, f);` | 使用默认入射角 0° 计算反射率和透射率。 |
| `RT = stackrt(n, d, f, theta);` | 使用指定入射角计算反射率和透射率。 |

上表中各参数的含义说明如下：

| 名称 | 类型 | 默认值 | 描述 |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array |  | 各层折射率。对于各向同性非色散材料，`n` 为 Nlayers $\times$ 1 向量。对于各向同性色散材料，`n` 为 Nlayers $\times$ Nfreqs 矩阵，其中行对应膜层，列对应频率点。对于对角各向异性材料：`n` 可以是 Nlayers $\times$ 3（非色散）或 Nlayers $\times$ Nfreqs $\times$ 3（色散），其中大小为 3 的第三维包含对角分量 $[n_x, n_y, n_z]$（约束条件为 $n_x = n_y$）；或者为 Nlayers $\times$ 9（非色散）或 Nlayers $\times$ Nfreqs $\times$ 9（色散），其中大小为 9 的第三维按行优先顺序包含展平的对角张量：$n_{11}, n_{21}, n_{31}, n_{12}, n_{22}, n_{32}, n_{13}, n_{23}, n_{33}$，要求所有非对角分量均为零。 |
| `d` | vector |  | 各层厚度，单位为米。第一个和最后一个元素应为 0，表示半无限入射介质和基底介质。 |
| `f` | vector |  | 频率向量，单位为 Hz。可定义为 $f = c / lambda$。 |
| `theta` | vector or scalar | 0 | 入射角，单位为度。 |

输出 `RT` 是一个数据集，包含以下结果：

| 输出 | 描述 |
|:---|:---|
| `RT.Rs`, `RT.Rp`, `RT.Ts`, `RT.Tp` | S/P 偏振反射率和透射率（功率比） |
| `RT.rs`, `RT.rp`, `RT.ts`, `RT.tp` | S/P 偏振复反射系数和复透射系数——适用于各向同性和单轴各向异性输入（光轴沿 z 轴，$n_x = n_y$） |
| `RT.Rss`, `RT.Rpp`, `RT.Rsp`, `RT.Rps`, `RT.Tss`, `RT.Tpp`, `RT.Tsp`, `RT.Tps` | 交叉偏振功率系数——为对角各向异性输入额外提供 |
| `RT.rss`, `RT.rpp`, `RT.rsp`, `RT.rps`, `RT.tss`, `RT.tpp`, `RT.tsp`, `RT.tps` | 交叉偏振复系数——为对角各向异性输入额外提供 |
| `RT.f` | 频率向量 |
| `RT.lambda` | 波长向量，单位为米 |
| `RT.theta` | 角度向量，单位为度 |

**示例**

**1** 本示例演示在 400 nm 至 1000 nm 波长范围内，对 3 层薄膜结构（空气 / SiO₂ / Si / 基底）进行正入射频率扫描。

```msf
c = 299792458;

Nfreqs = 100;
f = matrix(Nfreqs,1);
lambda_plot = matrix(Nfreqs,1);

for i = 1:Nfreqs
    lambda_i = 400e-9 + (1000e-9 - 400e-9)*(i-1)/(Nfreqs-1);
    f(i,1) = c/lambda_i;
    lambda_plot(i,1) = lambda_i*1e6;
end

n = [1; 1.5; 2.5; 1.5];
d = [0; 2.5e-6; 2.5e-6; 0];

RT = stackrt(n,d,f);
plot(lambda_plot, RT.Rs, 'r-', lambda_plot, RT.Rp, 'g-', lambda_plot, RT.Ts, 'b-', lambda_plot, RT.Tp, 'k-');
legend('Rs','Rp','Ts','Tp');
```

**2** 本示例演示使用 9 分量对角张量格式对单个单轴各向异性层（光轴沿 z 轴）进行频率扫描。

```msf
clear;
clc;

c = 299792458;

N_layers = 3;
Nfreqs = 5;
f = matrix(Nfreqs,1);
lambda_plot = matrix(Nfreqs,1);
for i = 1:Nfreqs
    lambda_i = 400e-9 + (1000e-9 - 400e-9)*(i-1)/(Nfreqs-1);
    f(i,1) = c/lambda_i;
    lambda_plot(i,1) = lambda_i*1e6;
end

d = [0; 50e-7; 0]; # air / anisotropic slab / air

# 9-component diagonal tensor format (row-major order)
n = matrix(N_layers, Nfreqs, 9);

# Incidence medium
n(1, :, 1) = 1;
n(1, :, 5) = 1;
n(1, :, 9) = 1;

# Anisotropic layer
n(2, :, 1) = 2.1;   # n11 (nx)
n(2, :, 5) = 2.1;   # n22 (ny)
n(2, :, 9) = 2.5;   # n33 (nz)
# Off-diagonal components are zero by default

# Substrate medium
n(3, :, 1) = 1;
n(3, :, 5) = 1;
n(3, :, 9) = 1;

# For uniaxial (nx=ny), 3-component format [nx, ny, nz] can also be used:
# n = matrix(N_layers, Nfreqs, 3);
# n(1, :, :) = [1, 1, 1];
# n(2, :, :) = [2.1, 2.1, 2.5];
# n(3, :, :) = [1, 1, 1];

RT = stackrt(n, d, f);

figure;
plot(lambda_plot, RT.Rs, 'r-', lambda_plot, RT.Rp, 'g-', lambda_plot, RT.Ts, 'b-', lambda_plot, RT.Tp, 'k-');
legend('Rs','Rp','Ts','Tp');
```

**另见**

[`stackfield`](stackfield-zh.md)
