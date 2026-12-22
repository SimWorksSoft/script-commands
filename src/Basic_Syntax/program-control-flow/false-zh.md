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

**描述**

`false` 是一个布尔常量，表示逻辑值“假”。在软件中，`false` 在数值上表示为 `0`。

**语法**

| 代码 | 功能 |
|:---|:---|
| `false` | 返回布尔值 `false`，在数值上下文中等价于 `0`。 |

**示例**

```msf
flag = false;
flag
```

结果：

```msf
flag = 
0
```

**另见**
[`true`](true-zh.md)
