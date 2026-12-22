---
title: and
description: 介绍程序控制流程中 `and` 命令的用途、语法和示例。
keywords: and,Program Control Flow,程序控制流程
businessId: Script-Commands_and
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# and

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

`and` 是逻辑运算符，当两个操作数均为 `true` 时返回 `true`，否则返回 `false`。在软件中，`true` 表示为 `1`，`false` 表示为 `0`。

**语法**

| 代码 | 功能 |
|:---|:---|
| `expr1 and expr2` | 逻辑与。当 `expr1` 和 `expr2` 均为 `true` 时返回 `1`，否则返回 `0`。等价于 `expr1 & expr2`。 |

**示例**

```msf
a = 1;
b = 2;
c = (a == 1 and b == 2);
d = (a == 0 and b == 2);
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
[`or`](or-zh.md)
