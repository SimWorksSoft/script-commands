---
title: czt
description: Computes the 1D or 2D chirped z-transform ( or inverse chirped z-transform ) for the defined signal.
keywords: czt,Advanced Maths,高等数学
businessId: Script-Commands_czt
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# czt

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Computes the 1D or 2D chirped z-transform ( or inverse chirped z-transform ) for the defined signal.

**Syntax**
|Code|Function|
|:---|:---|
|`z = czt(signal, pos, pos_trans, type );` |If *type* is 1, computes the 1D chirped z-transform of the defined signal *signal* . The input signal *signal* is a function of the independent variable *pos* ( usually time ) and *pos_trans* is the transform domain positions ( usually angular frequency in frequency domain ). If  *type* is not 1, iczt ( inverse chirped z-transform ) will be operated.|
|`z = czt(signal, xpos, ypos, xpos_trans, ypos_trans, type);` |If *type* is 1, computes the 2D chirped z-transform of the defined signal *signal* . The input signal *signal* is a function of the independent variables *xpos* and *ypos*. And *xpos_trans*, *ypos_trans* are the transform domain positions. If  *type* is not 1, iczt ( inverse chirped z-transform ) will be operated.|

**Example**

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
Result(amplitude spectrum):
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/czt_example_new.png)

**See also**
[`fft`](fft.md)
