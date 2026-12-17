---
title: show
description: 介绍基本操作中 `show` 命令的用途、语法和示例。
keywords: show,Basic Operations,基本操作
businessId: Script-Commands_show
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# show

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Shows information about a variable.

**Syntax**
|Code|Function|
|:---|:---|
|`show( A );`|`show` takes a single argument and returns a brief description of the argument, it's class, name, and any other pertinent characteristics. Note that all the information provided by `show()` can be obtained by other means: `class()`, `type()`, and `size()`. Additionally, direct member reference will provide the same information as `show`.|

**See also**
[`class`](class-zh.md), [`size`](../basic-maths/size-zh.md), [`type`](type-zh.md)
