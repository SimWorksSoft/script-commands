---
title: balance
description: 介绍矩阵运算中 `balance` 命令的用途、语法和示例。
keywords: balance,Matrix Calculations,矩阵运算
businessId: Script-Commands_balance
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# balance

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
平衡矩阵以使行范数和列范数近似相等。

`balance` 使用 LAPACK 子程序 DGEBAL 和 ZGEBAL 对输入矩阵进行平衡处理，使其行范数和列范数近似相等。`balance` 返回 t 和 ab。

**语法**
|代码|功能|
|:---|:---|
|`[t,ab]=balance(A);` |平衡矩阵以使行范数和列范数近似相等。|

**示例**
```msf
a =[ 0,  0, 1, 0;0,0,0,1;11,10,0,0;10,11,0,0]
   

[t,ab] = balance(a)

inv(t)*a*t - ab
```

结果：
```msf
a =
             0             0             1             0
             0             0             0             1
            11            10             0             0
            10            11             0             0
t =
             1             0             0             0
             0             1             0             0
             0             0             1             0
             0             0             0             1

ab =
             0             0             1             0
             0             0             0             1
            11            10             0             0
            10            11             0             0
            
val =
             0             0             0             0
             0             0             0             0
             0             0             0             0
             0             0             0             0            
```

仅支持方阵。
