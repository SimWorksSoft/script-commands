---
title: getresourceinfo
description: 介绍仿真中 `getresourceinfo` 命令的用途、语法和示例。
keywords: getresourceinfo,Simulation,仿真
businessId: Script-Commands_getresourceinfo
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# getresourceinfo

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

获取 CPU 和 GPU 的基本资源信息。

**语法**

|代码|功能|
|:---|:---|
|`getresourceinfo` |列出 CPU 和 GPU 的所有基本信息。|

**示例**

列出 CPU 和 GPU 的所有基本信息。
```msf
getresourceinfo
```
结果：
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

**另见**

[`get`](../getting-data/get-zh.md)
