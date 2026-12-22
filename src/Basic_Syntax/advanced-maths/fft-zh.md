---
title: fft
description: 介绍高等数学中 `fft` 命令的用途、语法和示例。
keywords: fft,Advanced Maths,高等数学
businessId: Script-Commands_fft
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# fft

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
快速傅里叶变换算法。

**语法**
|代码|功能|
|:---|:---|
|` v = fft(D);`|使用快速傅里叶变换（FFT）算法计算 D 的离散傅里叶变换（DFT）。|
|` v = fft(D, N, dim);`|使用快速傅里叶变换（FFT）算法计算 D 的 *N* 点离散傅里叶变换（DFT）。|
|` v = fft(D, N, dim);`|使用快速傅里叶变换（FFT）算法沿指定维度 *dim* 计算 D 的 *N* 点离散傅里叶变换（DFT）。|

**示例**
```msf
f1 = 10;     # frequency in Hz
f2 = 15;
fs = 120;    # sampling frequency in Hz
Ts = 1/fs;   # sampling period
t = -5:Ts:5;
L = length(t);

# time signal
x_t = cos(2*pi*f1*t) + sin(2*pi*f2*t);

# frequency spectrum
x_f = fft(x_t);

# frequency vector
f = 0:1:(L-1);
f = f*(fs/L); 

# plot amplitude spectrum
figure;
plot(f, abs(x_f));
xlabel('f (Hz)');
ylabel('abs(x_f)');
title('amplitude spectrum');
```

结果（幅度谱）：
![fft_example_modified.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/fft_example_modified.png)

**另见**
[`fftshift`](fftshift-zh.md)
