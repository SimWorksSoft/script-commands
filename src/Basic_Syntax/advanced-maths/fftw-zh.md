---
title: fftw
description: 介绍高等数学中 `fftw` 命令的用途、语法和示例。
keywords: fftw,Advanced Maths,高等数学
businessId: Script-Commands_fftw
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# fftw

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
根据输入的时间向量转换得到频率向量。

**语法**
|代码|功能|
|:---|:---|
|`f = fftw(t, zero_pad);`|返回时间向量 *t* 对应的角频率向量。参数 *zeros_pad* 决定了频率向量中的元素个数。|

*注意：*
当时间向量的长度大于 `zero_pad` 时，`zero_pad` 会被替换为比时间向量长度更大的下一个 2 的幂次；当时间间隔不是等间距数据时，同样可以进行计算。

**示例**

```msf
t = [0.1, 1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.2, 8.1, 9.1];
zero_pad  = 2^4;
w  = fftw(t,zero_pad);
```
结果：
```msf
w =
 columns 1 through 8
             0   0.392699082   0.785398163    1.17809725    1.57079633    1.96349541    2.35619449    2.74889357

 columns 9 through 16
    3.14159265    3.53429174    3.92699082     4.3196899    4.71238898    5.10508806    5.49778714    5.89048623
```

**另见**
[`fft`](fft-zh.md)
