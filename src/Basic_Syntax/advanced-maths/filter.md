---
title: filter
description: Calculates discrete time recursive filter.
keywords: filter,Advanced Maths,高等数学
businessId: Script-Commands_filter
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# filter

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Calculates discrete time recursive filter.

*principle:*
`filter` is an implementation of the standard difference equation:
$$y[n] = b(1)*x[n] + b(2)*x[n-1] + ... + b(z+1)*x[n-z] \\ - a(2)*y[n-1] - a(p+1)*y[n-p]$$

The `filter` is implemented using a method described as a 'Direct Form II Transposed' filter. For more information see Chapter 6 of 'Discrete-Time Signal Processing' by Oppenheim and Schafer.

**Syntax**
|Code| Function|
|:---|:---|
|`out = filter( B, A, X );`|Implements a discrete time recursive filter according to  parameters *B*, *A*, *X*.  The meanings of the parameters can be seen below.|
|`out = filter( B, A, X, Zi );`|Implements a discrete time recursive filter according to parameters *B*, *A*, *X*, *Zi*. The meanings of the parameters can be seen below.|

The inputs to `filter` are:
- B
The numerator coefficients, or zeros of the system transfer function. The coefficients are specified in a vector like:
  [ b(1) , b(2) , ... b(z) ] 
- A
The denominator coefficients, or the poles of the system transfer function. The coefficients are specified in a vector like:
  [ a(1) , a(2) , ... a(p) ]  
- X
A vector of the `filter` inputs.
- Zi
[Optional] The initial delays of the filter.
The `filter` outputs are in a struct with element names:
- y
The filter output. y is a vector of the same dimension as X.
- zf
A vector of the final values of the filter delays.

*Note:*
The a(1) coefficient must be non-zero, as the other coefficients are divided by a(1).

**Example**

Below is an implementation of a simple lowpass filter using the `filter` function. The lowpass filter depends on the following difference equation:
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
Result:
original signal:
![original_signal.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/original_signal.png)

total signal:
![total_signal.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/total_signal.png)

filtered signal:
![filtered_signal.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/filtered_signal.png)
