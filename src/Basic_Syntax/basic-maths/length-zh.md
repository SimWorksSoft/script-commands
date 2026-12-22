---
title: length
description: 介绍基础数学中 `length` 命令的用途、语法和示例。
keywords: length,Basic Maths,基础数学
businessId: Script-Commands_length
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# length

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回对象的长度。

**语法**
|代码|功能|
|:---|:---|
|`out = length ( A );`|返回对象 *A* 的长度。参数 *A* 可以是向量、矩阵（返回 `max (size ( A ))`）、结构体（返回元素个数）或元胞数组。|

对于不同的对象，`length` 函数返回不同的结果：
- 数值型（numeric）
对于矩阵等数值型输入，`length` 返回 `max( size(A) )`。

- 结构体（struct）
对于结构体输入，`length` 返回结构体的元素个数。

- 元胞数组（cell）
对于元胞数组输入，`length` 返回 `max( size(A) )`。

**示例**

```msf
b = rand(2,3);
out = length(b) # return max( size(b) )
```
结果：

```msf
out = 
        3
```

**另见**
[`size`](size-zh.md)
