---
title: tic
description: 介绍基本操作中 `tic` 命令的用途、语法和示例。
keywords: tic,Basic Operations,基本操作
businessId: Script-Commands_tic
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# tic

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
启动计时器。

**语法**
|代码| 功能|
|:---|:---|
|`tic( )`|在内部记录被调用的时刻。如需测量经过的时间，请将 `tic` 与 `toc` 配合使用。|

**示例**

```msf
tic();
a = rand(100,100);
eig(a);
toc()
```

上述代码将测量生成 100x100 随机矩阵以及计算其特征向量和特征值所花费的时间。

**另见**
[`toc`](toc-zh.md)
