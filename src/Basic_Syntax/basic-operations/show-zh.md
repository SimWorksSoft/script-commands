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
**描述**
显示变量的相关信息。

**语法**
|代码|功能|
|:---|:---|
|`show( A );`|`show` 接受单个参数并返回该参数的简要描述，包括其类别、名称及其他相关特征。请注意，`show()` 提供的所有信息也可以通过其他方式获取：`class()`、`type()` 和 `size()`。此外，直接引用成员也可以获得与 `show` 相同的信息。|

**另见**
[`class`](class-zh.md), [`size`](../basic-maths/size-zh.md), [`type`](type-zh.md)
