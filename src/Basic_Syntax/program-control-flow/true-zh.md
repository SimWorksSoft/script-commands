---
title: true
description: 介绍程序控制流程中 `true` 命令的用途、语法和示例。
keywords: true,Program Control Flow,程序控制流程
businessId: Script-Commands_true
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# true

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**Description**

`true` is a Boolean constant representing the logical value "true". In the software, `true` is numerically represented as `1`.

**Syntax**

| Code | Function |
|:---|:---|
| `true` | Returns the Boolean value `true`, which is equivalent to `1` in numeric contexts. |

**Example**

```msf
flag = true;
flag
```

Result:

```msf
flag = 
1
```

**See also**
[`false`](false-zh.md)
