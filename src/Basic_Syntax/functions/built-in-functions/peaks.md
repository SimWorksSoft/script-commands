---
title: peaks
description: Generates a topographic map.
keywords: peaks,Functions,函数
businessId: Script-Commands_peaks
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# peaks

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**	 
Generates a topographic map.

**Syntax**
|Code|Function|
|:---|:---|
|`peaks(num);`|Returns a *num*  \* *num* result matrix according to the designated function.|
|`peaks(num_1, num_2);`|Returns a *num_1*  \* *num_2* result matrix according to the designated function.|

**Example**

```msf
maps = peaks(200,300);

figure;
image(maps);
title('maps');
```
Result:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/peaks_example.png)
