---
title: connect
description: 介绍对象设置中 `connect` 命令的用途、语法和示例。
keywords: connect,Setting Objects,对象设置
businessId: Script-Commands_connect
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# connect

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
通过指定端口将一个元件连接到另一个元件。

**语法**
|代码|功能|
|:---|:---|
|`connect("element1", "port1", "element2", "port2");`|将 *element1* 的 *port1* 连接到 *element2* 的 *port2*。|

**示例**
将 *straight waveguide_1* 的 port 1 连接到 *coupler_1* 的 port 2。

```msf
connect("straight waveguide_1", "port 1", "coupler_1", "port 2");
```

**另见**
[`disconnect`](disconnect-zh.md)
