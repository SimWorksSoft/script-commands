---
title: whos
description: 介绍基本操作中 `whos` 命令的用途、语法和示例。
keywords: whos,Basic Operations,基本操作
businessId: Script-Commands_whos
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# whos

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
打印结构体中变量的描述信息。

**语法**
|代码|功能|
|:---|:---|
|`whos( S )`|打印结构体 *S* 中变量的描述信息。`whos` 函数以表格形式（向标准输出）打印结构体或符号表 *S* 的内容。函数信息不会被输出。如果未提供参数，`whos` 将打印全局符号表中的信息。|

**另见** 
[`sizeof`](../basic-maths/sizeof-zh.md), [`who`](who-zh.md), [`what`](what-zh.md)
