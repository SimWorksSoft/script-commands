---
title: srand
description: 介绍基础数学中 `srand` 命令的用途、语法和示例。
keywords: srand,Basic Maths,基础数学
businessId: Script-Commands_srand
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# srand

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
设置随机数生成器的种子。

**语法**
|代码|功能|
|:---|:---|
|`srand()`|将种子设置为原始值（上次传递给 srand 的值，或默认值 1）。|
|`srand(seed)`|将随机数种子设置为指定的值 *seed*。|
|`srand("clock")`|根据机器时钟值设置种子。这为用户提供了一种每次选取唯一种子的方法。|

>注意：
>`srand` 使用 RANLIB 子程序 SETALL。

**示例**

```msf
# Case 1: use different random number seed
# The matrix rand_num will be different from matrix rand_num_new.
srand(123);
rand_num = rand(1, 2) # generate a random number matrix
srand(345); 
rand_num_new = rand(1, 2)

printf( "\n");

# Case 2: use the same random number seed
# The matrix rand_num will be same as matrix rand_num_new.
srand(123);
rand_num = rand(1, 2)
srand(123);
rand_num_new = rand(1, 2)

```

结果：

```msf
rand_num =
 0.00227290671   0.935245633
rand_num_new =
 0.00640942669     0.4539437

rand_num =
 0.00227290671   0.935245633
rand_num_new =
 0.00227290671   0.935245633
```

**另见**
[`rand`](rand-zh.md)
