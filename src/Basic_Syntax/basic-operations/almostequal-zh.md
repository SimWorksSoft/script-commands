---
title: almostequal
description: 介绍基本操作中 `almostequal` 命令的用途、语法和示例。
keywords: almostequal,Basic Operations,基本操作
businessId: Script-Commands_almostequal
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# almostequal

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
执行近似相等比较。

**语法**
|代码|功能|
|:---|:---|
|`[logic_num, delta_data] = almostequal(data, standard_data, re_delta);`|当 \|data - standard_data\| 小于或等于 \|data + standard_data\|/2 * re_delta 时返回 1，否则返回 0。相对差值 *re_delta* 默认为 1e-15。|
|`[logic_num, delta_data] = almostequal(data, standard_data, re_delta, abs_delta);`|当 \|data - standard_data\| <= \|data + standard_data\| /2 * re_delta 或 \|data - standard_data\| <= abs_delta 时返回 1，否则返回 0。相对差值 *re_delta* 和绝对差值 *abs_delta* 均默认为 1e-15。|
|`[logic_num, delta_data] = almostequal(data, standard_data, re_delta, abs_delta, number);`|根据输入参数 *number* 指定的模式执行近似相等比较。绝对差值 *abs_delta* 默认为 1e-15。输入参数的含义见下表。|

输入参数的含义如下：

|输入参数|含义|默认值|
|:---|:---|:---|
|data|待与标准数据进行比较的数据|--|
|standard_data|用于与输入数据进行比较的标准数据|--|
|re_delta|相对差值，当 \|data - standard_data\| 小于或等于 \| data + standard_data \| /2 \* re_delta 时返回 1，否则返回 0。|1e-15|
|abs_delta|绝对差值，当 \| data - standard_data\| 小于或等于 abs_delta 时返回 1，否则返回 0。|1e-15|
|number|比较模式控制，当 number==0 时，re_delta 有效。|0（少于四个输入参数）或 2（四个输入参数）|

*注意：*
当 number 为 0 时，re_delta 有效（默认）；
当 number 为 1 时，re_delta 和 abs_delta 均有效，逻辑关系为 \&；
当 number 为 2 时，re_delta 和 abs_delta 均有效，逻辑关系为 \|；
当 number 为 3 时，abs_delta 有效。

**示例**
```msf
# |0.9 - 1.1| < (1.1 + 0.9 ) *0.5 * 0.6 
almostequal(0.9, 1.1, 0.6)

# |0.9 - 1.1 | > (1.1 + 0.9) * 0.5 * 0.1
almostequal(0.9, 1.1, 0.1)

```
结果：
```msf
val =
             1
val =
             0
```
