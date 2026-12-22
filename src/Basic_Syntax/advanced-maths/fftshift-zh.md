---
title: fftshift
description: 介绍高等数学中 `fftshift` 命令的用途、语法和示例。
keywords: fftshift,Advanced Maths,高等数学
businessId: Script-Commands_fftshift
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# fftshift

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将零频分量移到频谱中心。

**语法**
|代码|功能|
|:---|:---|
|` v = fftshift(D);`|将 *D* 的零频分量移到频谱中心。|
|`v = fftshift(D, dim);`|沿指定维度 *dim* 将 *D* 的零频分量移到频谱中心。|

**示例**

```msf
f0 = 20;     # frequency in Hz
fs = 120;    # sampling frequency in Hz
Ts = 1/fs;   # sampling period
t = 0:Ts:20;
L = length(t);

# time signal
x_t = sin(2*pi*f0*t) ;

# frequency spectrum  
x_f = fftshift( fft(x_t) );
L_h = (L-1)./2;

# frequency vector 
f = -L_h:1:L_h;
f = f * fs /L;

# plot amplitude spectrum
figure;
plot(f, abs(x_f));
xlabel('f (Hz)');
ylabel('abs(x_f)');
title('amplitude spectrum');
```

结果（幅度谱）：
![fftshift_example_modified.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/fftshift_example_modified.png)

**另见**
[`fft`](fft-zh.md)
