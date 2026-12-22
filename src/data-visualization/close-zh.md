---
title: close
description: 介绍数据可视化中 `close` 命令的用途、语法和示例。
keywords: close,Data Visualization,数据可视化
businessId: Script-Commands_close
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# close

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
关闭指定的图形窗口。

**语法**
|代码| 功能 |
|:---|:---|
|`close;`|关闭当前图形窗口。|
|`close(id);`|关闭由 *id* 指定的图形窗口。|

**示例**

```msf
figure;
plot(rand(1,3));
close; # close current figure window
```

**另见**
[`closeall`](closeall-zh.md)
