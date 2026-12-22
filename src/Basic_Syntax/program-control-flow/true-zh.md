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

**描述**

`true` 是一个布尔常量，表示逻辑值“真”。在软件中，`true` 在数值上表示为 `1`。

**语法**

| 代码 | 功能 |
|:---|:---|
| `true` | 返回布尔值 `true`，在数值上下文中等价于 `1`。 |

**示例**

```msf
flag = true;
flag
```

结果：

```msf
flag = 
1
```

**另见**
[`false`](false-zh.md)
