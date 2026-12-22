---
title: str2num
description: 介绍变量和常量中 `str2num` 命令的用途、语法和示例。
keywords: str2num,Script Variables,变量和常量
businessId: Script-Commands_str2num
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# str2num

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将字符数组转换为数值数组。

**语法**
|代码|功能|
|:---|:---|
|`num_arr = str2num(chr_arr);`|将字符数组转换为数值数组。输入中可以包含空格、逗号和分号来分隔不同元素。如果 `str2num` 无法将输入解析为数值，将会输出错误提示。|

**示例**

```msf
chr_arr = '100 200 300';

num_arr = str2num(chr_arr)

```

结果：
```msf
num_arr =
           100           200           300
```
