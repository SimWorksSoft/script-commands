---
title: czt
description: 介绍高等数学中 `czt` 命令的用途、语法和示例。
keywords: czt,Advanced Maths,高等数学
businessId: Script-Commands_czt
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# czt

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
计算指定信号的一维或二维线性调频 Z 变换（或逆线性调频 Z 变换）。

**语法**
|代码|功能|
|:---|:---|
|`z = czt(signal, pos, pos_trans, type );` |若 *type* 为 1，则计算指定信号 *signal* 的一维线性调频 Z 变换。输入信号 *signal* 是自变量 *pos*（通常为时间）的函数，*pos_trans* 是变换域位置（通常为频域中的角频率）。若 *type* 不为 1，则执行逆线性调频 Z 变换（iczt）。|
|`z = czt(signal, xpos, ypos, xpos_trans, ypos_trans, type);` |若 *type* 为 1，则计算指定信号 *signal* 的二维线性调频 Z 变换。输入信号 *signal* 是自变量 *xpos* 和 *ypos* 的函数，*xpos_trans*、*ypos_trans* 是变换域位置。若 *type* 不为 1，则执行逆线性调频 Z 变换（iczt）。|

**示例**

```msf
clear;
clc;

f0 = 10;     # frequency in Hz
fs = 120;    # sampling frequency in Hz
Ts = 1/fs;   # sampling period
t = -5:Ts:5;


# time signal
x_t = cos(2*pi*f0*t);

# frequency 
f = linspace(-15, 15, 1000);
w = f*2*pi;

# frequency spectrum
x_f = czt(x_t, t, w);

# plot amplitude spectrum
figure;
plot(f, abs(x_f));
xlabel('f (Hz)');
ylabel('abs(x_f)');
title('amplitude spectrum');
```
结果（幅度谱）：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/czt_example_new.png)

**另见**
[`fft`](fft-zh.md)
