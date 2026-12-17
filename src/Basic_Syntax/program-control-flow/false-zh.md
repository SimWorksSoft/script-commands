---
title: false
description: 介绍程序控制流程中 `false` 命令的用途、语法和示例。
keywords: false,Program Control Flow,程序控制流程
businessId: Script-Commands_false
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# false

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**Description**

`false` is a Boolean constant representing the logical value "false". In the software, `false` is numerically represented as `0`.

**Syntax**

| Code | Function |
|:---|:---|
| `false` | Returns the Boolean value `false`, which is equivalent to `0` in numeric contexts. |

**Example**

```msf
flag = false;
flag
```

Result:

```msf
flag = 
0
```

**See also**
[`true`](true-zh.md)
