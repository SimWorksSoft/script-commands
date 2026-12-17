---
title: close
description: Closes the specified figure window.
keywords: close,Data Visualization,数据可视化
businessId: Script-Commands_close
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# close

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Closes the specified figure window.

**Syntax**
|Code| Function |
|:---|:---|
|`close;`|Closes  the current figure window.|
|`close(id);`|Closes the figure window designated by *id* .|

**Example**

```msf
figure;
plot(rand(1,3));
close; # close current figure window
```

**See also**
[`closeall`](closeall.md)
