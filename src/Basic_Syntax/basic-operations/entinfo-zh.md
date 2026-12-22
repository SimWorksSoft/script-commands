---
title: entinfo
description: 介绍基本操作中 `entinfo` 命令的用途、语法和示例。
keywords: entinfo,Basic Operations,基本操作
businessId: Script-Commands_entinfo
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# entinfo

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回实体信息。

**语法**
|代码|功能|
|:---|:---|
|`out = entinfo(VAR);`|返回 *VAR* 的内部地址和引用计数。|

此函数不适用于常规用途，因此不对其用途做进一步说明，也不保证其未来的可用性。

**另见**
[`class`](class-zh.md)
