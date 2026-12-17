---
title: almostequal
description: Executes an almost-equal comparison.
keywords: almostequal,Basic Operations,基本操作
businessId: Script-Commands_almostequal
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# almostequal

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Executes an almost-equal comparison.

**Syntax**
|Code|Function|
|:---|:---|
|`[logic_num, delta_data] = almostequal(data, standard_data, re_delta);`|Returns 1 when \|data - standard_data\|  is less than or equal to \|data + standard_data\|/2 * re_delta, otherwise returns 0. The relative difference *re_delta* is defaulted to 1e-15. |
|`[logic_num, delta_data] = almostequal(data, standard_data, re_delta, abs_delta);`|Returns 1 when \|data - standard_data\| <= \|data + standard_data\| /2 * re_delta or \|data - standard_data\| <= abs_delta, otherwise returns 0. The relative difference *re_delta* and absolute difference *abs_delta* are all defaulted to 1e-15.|
|`[logic_num, delta_data] = almostequal(data, standard_data, re_delta, abs_delta, number);`|Executes an almost-equal comparison according to the mode designated by input *number*. The absolute difference *abs_delta* is defaulted to 1e-15. The meanings of the input parameters can be seen as follows.|

The meanings of the input parameters can be seen as follows:

|input parameter|meaning|default|
|:---|:---|:---|
|data|the data to be compared with standard data |--|
|standard_data|standard data used to compare with input data |--|
|re_delta|relative difference, returns 1 when \|data - standard_data\| is less than or equal to \| data + standard_data \| /2 \* re_delta, otherwise returns 0. |1e-15|
|abs_delta|absolute difference, returns 1 when \| data - standard_data\| is less than or equal to abs_delta, otherwise returns 0. |1e-15|
|number|comparation mode control, when number==0, re_delta is valid. |0(fewer than four inputs) or 2(four inputs)|

*Note:*
When number is 0, re_delta is valid(default); 
When number is 1, re_delta and abs_delta are valid, and the logical relationship is \& ; 
When number is 2, re_delta and abs_delta are valid, and the logical relationship is \|;
When number is 3, abs_delta is valid.

**Example**
```msf
# |0.9 - 1.1| < (1.1 + 0.9 ) *0.5 * 0.6 
almostequal(0.9, 1.1, 0.6)

# |0.9 - 1.1 | > (1.1 + 0.9) * 0.5 * 0.1
almostequal(0.9, 1.1, 0.1)

```
Result:
```msf
val =
             1
val =
             0
```
