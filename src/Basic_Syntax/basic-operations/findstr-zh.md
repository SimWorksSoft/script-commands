---
title: findstr
description: 介绍基本操作中 `findstr` 命令的用途、语法和示例。
keywords: findstr,Basic Operations,基本操作
businessId: Script-Commands_findstr
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# findstr

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
在输入字符串中查找指定的子字符串，并返回相应的信息。

**语法**
|代码|功能|
|:---|:---|
|`findstr('sub_str', 'total_str');`|在输入字符串中查找指定的子字符串，并返回一个包含所有满足条件的子字符串首字符位置序号的向量。|

**示例**

```msf
total_str = 'This is a string.'

findstr('string', total_str)
```

结果：

```msf
total_str =
This is a string.  
val =
            11
```
**另见**
[`find`](find-zh.md)
