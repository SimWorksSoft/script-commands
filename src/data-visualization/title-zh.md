---
title: title
description: 介绍数据可视化中 `title` 命令的用途、语法和示例。
keywords: title,Data Visualization,数据可视化
businessId: Script-Commands_title
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# title

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Sets title for the figure.

**Syntax**
|Code| Description|
|:---|:---|
|`title('fig_title');`|Sets title for current figure.|
|`title(fig_id, 'fig_title')`|Sets the title for the figure designated by *fig_id* .|

**Example**

```msf
figure;
plot(rand(1, 10));
title('rand plot');
```
Result:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/title_example_rand_plot.png)

**See also**
[`xlabel`](xlabel-zh.md), [`ylabel`](ylabel-zh.md), [`legend`](legend-zh.md)
