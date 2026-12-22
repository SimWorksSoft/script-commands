---
title: stackpurcell
description: 介绍函数中 `stackpurcell` 命令的用途、语法和示例。
keywords: stackpurcell,Functions,函数
businessId: Script-Commands_stackpurcell
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# stackpurcell

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

解析计算各向同性或 z 轴双折射平面多层膜堆中电偶极子的珀塞尔（Purcell）因子和远场发射功率密度。可使用该函数分别研究膜堆几何结构对量子效率和提取效率的影响；当需要亮度、辐射亮度和颜色（CIE 三刺激值）时，请使用 `stackdipole`。

`stackpurcell` 仅支持各向同性或 z 轴双折射材料（$n_x = n_y$）、相干传播以及无损非相干层，不支持有损非相干层。

**语法**

| 代码 | 功能 |
|:---|:---|
| `result = stackpurcell(n, d, f, z);` | 使用默认可选参数计算珀塞尔因子和功率密度。 |
| `result = stackpurcell(n, d, f, z, orientation, res);` | 使用所有位置可选参数进行计算。 |
| `result = stackpurcell(n, d, f, z, options);` | 使用通过结构体传入的可选参数进行计算。 |

上表中各参数的含义说明如下：

| 名称 | 类型 | 默认值 | 描述 |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array | | 各层折射率。各向同性非色散：Nlayers 向量 / Nlayers $\times$ 1。各向同性色散：Nlayers $\times$ Nfreqs。z 轴双折射非色散：Nlayers $\times$ 3，顺序为 $[n_x, n_y, n_z]$。z 轴双折射色散：Nlayers $\times$ Nfreqs $\times$ 3。仅支持对角 z 轴双折射，因此要求 $n_x = n_y$。无源损耗采用 $\mathrm{Im}(n) \geq 0$。 |
| `d` | vector | | 长度为 Nlayers 的非负实数层厚度向量，单位为米。 |
| `f` | vector | | 正实数频率向量，单位为 Hz。 |
| `z` | scalar or vector | | 从有限膜堆底部量起的偶极子位置，单位为米。偶极子必须严格位于正厚度层内部。 |
| `orientation` | string or cell | `"rand"` | `"rand"`/`"random"`、`"vert"`/`"vertical"` 或 `"horz"`/`"horizontal"`。标量字符串适用于所有偶极子；字符串元胞数组可为每个偶极子提供单独的方向。 |
| `res` | scalar | 1000 | 正标量输出分辨率。小数值向零截断。生成的网格为 $\theta = 90 \times (0:\mathrm{res}-1)/\mathrm{res}$ 度，因此不包含 90°。 |
| `options` | structure | | 支持的字段：`orientation`、`res`、`theta`、`incoherent_propagation`。`theta` 单位为度，且必须满足 $0 \leq \theta < 90$。`incoherent_propagation` 为每层指定一个 0/1 标志。支持无损非相干层，不支持有损非相干层。 |

输出 `result` 包含两个 `matrixdataset`：

| 输出 | 描述 |
|:---|:---|
| `result.power` | 包含参数 dipole/`z` 和 frequency/`lambda` 的 `matrixdataset`。属性：`purcell_factor`，维度为 Ndipoles $\times$ Nfreqs（偶极子功率与源功率之比；多层环境中的衰减率增强因子）。 |
| `result.density` | 包含参数 `theta`、dipole/`z` 和 frequency/`lambda` 的 `matrixdataset`。属性：`upward`、`downward`、`upward_into_air`、`downward_into_air`。每个属性的维度为 Ntheta $\times$ Ndipoles $\times$ Nfreqs，表示每球面度的归一化功率。 |

**示例**

```msf
clear;
clc;
c = 299792458;

n = [1; 1.7; 1.8; 1.7; 1];
d = [0; 100e-9; 50e-9; 100e-9; 0];

Nfreqs = 21;
f = matrix(Nfreqs, 1);
for i = 1:Nfreqs
    lambda_i = 450e-9 + (650e-9 - 450e-9) * (i - 1) / (Nfreqs - 1);
    f(i, 1) = c / lambda_i;
end

# dipoles swept through the middle (active) layer
z0 = d(2);
z1 = d(2) + d(3);
Nz = 11;
z = matrix(Nz, 1);
for i = 1:Nz
    z(i, 1) = z0 + (z1 - z0) * (i - 0.5) / Nz;
end

result = stackpurcell(n, d, f, z, "rand", 200);

# Purcell factor vs wavelength for the center dipole
i_center = ceil(Nz/2);
plot(result.power.lambda * 1e9, result.power.purcell_factor(i_center, :));
xlabel("wavelength (nm)");
ylabel("purcell factor");

# upward far-field power density at the first frequency
visualize(result.density);
```

**另见**

[`stackdipole`](stackdipole-zh.md)
