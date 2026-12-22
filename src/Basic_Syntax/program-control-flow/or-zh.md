---
title: or
description: 介绍程序控制流程中 `or` 命令的用途、语法和示例。
keywords: or,Program Control Flow,程序控制流程
businessId: Script-Commands_or
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# or

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

`or` 是逻辑运算符，当至少有一个操作数为 `true` 时返回 `true`，仅当两个操作数均为 `false` 时返回 `false`。在软件中，`true` 表示为 `1`，`false` 表示为 `0`。

**语法**

| 代码 | 功能 |
|:---|:---|
| `expr1 or expr2` | 逻辑或。当 `expr1` 或 `expr2` 至少有一个为 `true` 时返回 `1`，仅当两者均为 `false` 时返回 `0`。等价于 `expr1 \| expr2`。 |

**示例**

```msf
a = 0;
b = 2;
c = (a == 1 or b == 2);
d = (a == 1 or b == 0);
c
d
```

结果：

```msf
c = 
1
d = 
0
```

**另见**
[`and`](and-zh.md)
