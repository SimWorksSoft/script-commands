---
title: filter
description: 介绍高等数学中 `filter` 命令的用途、语法和示例。
keywords: filter,Advanced Maths,高等数学
businessId: Script-Commands_filter
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# filter

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算离散时间递归滤波器。

*原理：*
`filter` 实现了标准差分方程：
$$y[n] = b(1)*x[n] + b(2)*x[n-1] + ... + b(z+1)*x[n-z] \\ - a(2)*y[n-1] - a(p+1)*y[n-p]$$

`filter` 采用“直接 II 型转置（Direct Form II Transposed）”滤波器方法实现。更多信息请参阅 Oppenheim 与 Schafer 所著《离散时间信号处理》（*Discrete-Time Signal Processing*）第 6 章。

**语法**
|代码| 功能|
|:---|:---|
|`out = filter( B, A, X );`|根据参数 *B*、*A*、*X* 实现离散时间递归滤波器。各参数的含义见下文。|
|`out = filter( B, A, X, Zi );`|根据参数 *B*、*A*、*X*、*Zi* 实现离散时间递归滤波器。各参数的含义见下文。|

`filter` 的输入参数如下：
- B
系统传递函数的分子系数（即零点）。系数通过如下形式的向量指定：
  [ b(1) , b(2) , ... b(z) ] 
- A
系统传递函数的分母系数（即极点）。系数通过如下形式的向量指定：
  [ a(1) , a(2) , ... a(p) ]  
- X
`filter` 的输入向量。
- Zi
[可选] 滤波器的初始延迟。
`filter` 的输出为一个结构体，包含以下字段：
- y
滤波器的输出。y 是与 X 维度相同的向量。
- zf
滤波器最终延迟值的向量。

*注意：*
系数 a(1) 必须非零，因为其余系数都会除以 a(1)。

**示例**

下面展示了使用 `filter` 函数实现一个简单低通滤波器的示例。该低通滤波器基于以下差分方程：
$$y[n] = \frac{1}{1+ T_{s}\omega_{c}}y[n-1] + \frac{T_{s}\omega_{c}}{1+ T_{s}\omega_{c}}x[n]$$

```msf
clear;
clc;

fs = 1000;      # sample frequency
Ts = 1/fs;      # sample period
w1 = 2*pi;
w2 = 100*2*pi;
wc = 100;


t = -1:Ts:1;

s1 = 100*sin(w1*t); # original signal
sn = 10*sin(w2*t);  # high frequency noise
s_total = s1 + sn;

cf = 1/(1 + Ts*wc);
a = [1, -cf];
b = 1 - cf;

sf = filter(b, a, s_total);



figure;
plot(t, s1);
xlabel('t');
ylabel('s_total');
title('original signal')


figure;
plot(t, s_total);
xlabel('t');
ylabel('s_total');
title('total signal')

figure;
plot(t, sf.y);
xlabel('t');
ylabel('sf');
title('filtered signal');

```
结果：
原始信号：
![original_signal.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/original_signal.png)

合成信号：
![total_signal.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/total_signal.png)

滤波后信号：
![filtered_signal.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/filtered_signal.png)
