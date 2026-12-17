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
**Description**
Closes the specified figure window.

**Syntax**
|Code| Function |
|:---|:---|
|`close;`|Closes the current figure window.|
|`close(id);`|Closes the figure window designated by *id* .|

**Example**

```msf
figure;
plot(rand(1, 3));
close; # close current figure window
```

**See also**
[`closeall`](closeall-zh.md)
