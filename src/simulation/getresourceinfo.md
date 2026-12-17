---
title: getresourceinfo
description: Gets the basic resource information of CPU and GPU.
keywords: getresourceinfo,Simulation,仿真
businessId: Script-Commands_getresourceinfo
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# getresourceinfo

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Gets the basic resource information of CPU and GPU.

**Syntax**
|Code|Function|
|:---|:---|
|`getresourceinfo` |Lists all the basic information of CPU and GPU.|

**Example**

List all the basic information of CPU and GPU.
```msf
getresourceinfo
```
Result:
```msf
val =
CPU:
    CPU id: 0
        name: CPU
        cores: 16
        memory: 31.9278 GB

NVIDIA GPU:
    GPU id: 0
        name: NVIDIA GeForce GTX TITAN X
        graphic memory: 11.9999 GB
        major: 5
        tcc: 0
```

**See also**
[`get`](../getting-data/get.md)
