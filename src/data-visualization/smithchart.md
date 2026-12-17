---
title: smithchart
description: Plots Smith chart.
keywords: smithchart,Data Visualization,数据可视化
businessId: Script-Commands_smithchart
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# smithchart

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Plots Smith chart.

**Syntax**
|Code|Function|
|:---|:---|
|`smithchart(Z);`|Plots a Smith chart according to the data *Z* .|
|`smithchart(Z, 'line_type');`|Plots a Smith chart with specified line style, marker and color designated by *'line_type'* according to the data *Z* . |
|`smithchart(Z, 'line_type', Z_norm);`|Plots a Smith chart with normalized impedance *Z_norm*. The default impedance used for normalization is 50 Ohms. |
|`smithchart(Z, 'line_type', Z_norm, equal_aspect_ratio);`|	Plots a Smith chart with normalized impedance *Z_norm* (The default impedance used for normalization is 50 Ohms) and equal aspect ratio *equal_aspect_ratio*. |

**Example**
Plots the Smith chart according to the Z data.
```msf
Z = 50*(3+1i*linspace(-50, 50, 101)); 

smithchart(Z, 'r');
```
Result:
![smithchart_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/smithchart_example.png)

**See also**
[`polar`](polar.md)
