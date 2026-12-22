---
title: rand
description: 介绍基础数学中 `rand` 命令的用途、语法和示例。
keywords: rand,Basic Maths,基础数学
businessId: Script-Commands_rand
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# rand

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
随机数生成器。

**语法**
|代码|功能|
|:---|:---|
|`out = rand ( )`|生成一个随机数。|
|`out = rand ( M, N )`|生成一个 M 行 N 列的随机矩阵。|
|`out = rand ( DTYPE, ... )`|更改生成随机数时使用的分布类型。|

如果 `rand()` 函数的第一个输入参数为 *DTYPE*，则 *DTYPE* 的值决定后续参数，详情如下：

- `rand ( 'beta', a, b )`
将生成器设置为返回参数为 a 和 b 的 Beta 分布随机变量。Beta 分布的概率密度函数为
 $$\frac{x^{(a-1)} * (1-x)^{(b-1)}} {B(a, b)} , for 0< x < 1$$

- `rand ( 'chi', DF )`
将生成器设置为返回自由度为 DF 的卡方分布（chi-square）随机变量。
- `rand ( 'exp', AV )`
将生成器设置为返回均值为 AV 的指数分布（exponential）随机变量。
- `rand ( 'f', DFN, DFD )`
将生成器设置为返回分子自由度为 DFN、分母自由度为 DFD 的 F 分布（方差比分布）随机变量。
- `rand ( 'gamma', A, R )`
将生成器设置为返回 Gamma 分布随机变量，其概率密度函数为：

$$\frac{A^{R}}{\Gamma(R)} x^{R-1} e^{-Ax}$$

- `rand ( 'nchi', DF, XNONC )`
将生成器设置为返回自由度为 DF、非中心参数为 XNONC 的非中心卡方分布随机变量。
- `rand ( 'nf', DFN, DFD, XNONC )`
将生成器设置为返回分子自由度为 DFN、分母自由度为 DFD、非中心参数为 XNONC 的非中心 F 分布（方差比分布）随机变量。
- `rand ( 'normal', AV, SD )`
将生成器设置为返回均值为 AV、标准差为 SD 的正态分布（normal）随机变量。
- `rand ( 'uniform', LOW, HIGH )`
将生成器设置为返回位于 LOW 和 HIGH 之间的均匀分布双精度浮点数。
- `rand ( 'bin', N, P )`
返回来自二项分布（binomial）的单个随机变量，其中试验次数为 N，每次试验中事件发生的概率为 P。
- `rand ( 'poisson', AV )`
将生成器设置为返回均值为 AV 的泊松分布（Poisson）随机变量。
- `rand ( 'default' )`
将随机数生成器重置为默认生成器，生成区间 (0, 1) 内均匀分布的随机变量（不包含区间端点）。

**示例**

```msf
rand()

rand(1, 5)

rand('normal', 0, 1);

rand(1, 5)
```   
结果：

```msf
val =
   0.999999702
val =
    0.97451961   0.647483885   0.333085597  0.0369445458   0.161711872
val =
  -0.382442355   0.173820451   0.490691006   0.389735132  -0.356648415

```

`rand` 使用由 B. W. Brown 和 J. Lovato 在美国国家癌症研究所（National Cancer Institute）基金 CA-16672 资助下编写的 RANLIB 库。

**另见**
[`srand`](srand-zh.md)
