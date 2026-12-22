---
title: stackdipole
description: 介绍函数中 `stackdipole` 命令的用途、语法和示例。
keywords: stackdipole,Functions,函数
businessId: Script-Commands_stackdipole
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# stackdipole

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

解析计算各向同性或 z 轴双折射平面多层膜堆中电偶极子的角辐射亮度、亮度和 CIE 1931 三刺激值。对于无图形化的一维膜堆，该方法比全矢量 FDTD 仿真高效得多。

**语法**

| 代码 | 功能 |
|:---|:---|
| `result = stackdipole(n, d, f, z, dipole_spec);` | 使用默认可选参数计算偶极子发射。 |
| `result = stackdipole(n, d, f, z, dipole_spec, orientation, res, direction, ef, st, rd);` | 使用所有位置可选参数计算偶极子发射。 |
| `result = stackdipole(n, d, f, z, dipole_spec, options);` | 使用通过结构体传入的可选参数计算偶极子发射。 |

上表中各参数的含义说明如下：

| 名称 | 类型 | 默认值 | 描述 |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array | | 各层折射率。各向同性非色散：Nlayers $\times$ 1（当 Nlayers $= 1$ 时可为标量）。各向同性色散：Nlayers $\times$ Nfreqs。z 轴双折射非色散：Nlayers $\times$ 3，分量为 $[n_x, n_y, n_z]$。z 轴双折射色散：Nlayers $\times$ Nfreqs $\times$ 3。仅支持 z 轴双折射，因此要求 $n_x = n_y$。兼容性说明：当 Nfreqs $= 3$ 时，Nlayers $\times$ 3 输入与各向同性色散数据存在形状歧义；采用与 `stackfield` 相同的内容辅助规则——若每一层都在各向异性容差内满足 $n_x \approx n_y$，则按静态 z 轴双折射 $\times$3 解释；否则按三个频率点的旧版各向同性色散数据解释。 |
| `d` | vector or scalar | | 各层厚度，单位为米（Nlayers 列向量）。标量 `d` 会广播到由有效 `n` 布局定义的所有层。 |
| `f` | vector | | 正的严格单调频率向量，单位为 Hz。 |
| `z` | scalar or vector | | 从膜堆底部量起的偶极子位置，单位为米。 |
| `dipole_spec` | vector or matrix | | 作为功率强度分布处理的偶极子光谱。单个偶极子：长度为 Nfreqs；多个偶极子：Ndipoles $\times$ Nfreqs。 |
| `orientation` | string or cell | `"rand"` | `"rand"`/`"random"`、`"vert"`/`"vertical"` 或 `"horz"`/`"horizontal"`。也支持为每个偶极子提供一个方向字符串的元胞数组（cell）。 |
| `res` | scalar | 1000 | 远场角度采样点数。小数值向下取整，最小允许值为 1。默认网格为 $\theta = 90 \times (0:\mathrm{res}-1)/\mathrm{res}$ 度（不包含 90°）。 |
| `direction` | scalar | 1 | 远场半空间：`1` 表示向上输出，`-1` 表示向下输出。 |
| `ef` | scalar or vector | 1 | 激子形成比例。标量或长度为 Ndipoles 的向量。 |
| `st` | scalar or vector | 0.25 | 单重态比例。标量或长度为 Ndipoles 的向量。 |
| `rd` | scalar or vector | 1 | 相对辐射衰减。标量或长度为 Ndipoles 的向量。 |
| `options` | structure | | 可选字段：`orientation`、`res`、`theta`、`direction`、`ef`、`st`、`rd`、`incoherent_propagation`。若提供 `theta`，则指定输出角度采样点（单位：度），且至少包含两个角度，每个角度均需位于 $[0, 90)$ 内。`incoherent_propagation` 为长度为 Nlayers 的 0/1 数值向量。支持无损各向同性和 z 轴双折射非相干层；偶极子不能位于非相干层内部；不支持有损非相干层。 |

输出 `result` 是一个名为 `"Dipole emission"` 的 `matrixdataset`，包含以下结果：

| 输出 | 描述 |
|:---|:---|
| `result.theta` | 发射角参数，单位为度。 |
| `result.radiance` | 角辐射亮度（W/steradian/m²）。 |
| `result.luminance` | 角亮度（cd/m²）。 |
| `result.xtristimulus` | CIE 1931 X 三刺激值。 |
| `result.ytristimulus` | CIE 1931 Y 三刺激值。 |
| `result.ztristimulus` | CIE 1931 Z 三刺激值。 |

**示例**

```msf
clear;
clc;
c = 299792458;

# air / dielectric half-space
n = [1; 1.5];
d = [0; 1e-6];
f = c / 550e-9;
z = 0.5e-6;
spectrum = 1.0;
angular_res = 200;

result_rand = stackdipole(n, d, f, z, spectrum, "rand", angular_res);
result_vert = stackdipole(n, d, f, z, spectrum, "vert", angular_res);
result_horz = stackdipole(n, d, f, z, spectrum, "horz", angular_res);

plot(result_rand.theta, result_rand.radiance, "r-", ...
     result_vert.theta, result_vert.radiance, "g-", ...
     result_horz.theta, result_horz.radiance, "b-");
legend("rand", "vert", "horz");
xlabel("emission angle (degrees)");
ylabel("radiance (W/steradian/m^2)");

# options-struct form with custom angles
options.orientation = "rand";
options.theta = linspace(0, 30, 100);
result = stackdipole(n, d, f, z, spectrum, options);
```

**另见**

[`stackpurcell`](stackpurcell-zh.md)
