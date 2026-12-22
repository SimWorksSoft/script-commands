---
title: disconnect
description: 介绍对象设置中 `disconnect` 命令的用途、语法和示例。
keywords: disconnect,Setting Objects,对象设置
businessId: Script-Commands_disconnect
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# disconnect

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
断开指定元件的两个端口之间的连接，或断开指定元件的所有连接。

**语法**
|代码|功能|
|:---|:---|
|`disconnect("element");`|断开名为 *element* 的元件的所有连接。|
|`disconnect("element1", "port1", "element2", "port2");`|断开 *element1* 的 *port1* 与 *element2* 的 *port2* 之间的连接。|

**示例**
断开 *straight waveguide_1* 的 port 1 与 *coupler_1* 的 port 2 之间的连接。

```msf
disconnect("straight waveguide_1", "port 1", "coupler_1", "port 2");
```

**另见**
[`connect`](connect-zh.md)
