---
title: clear
description: 介绍数据的导入和导出中 `clear` 命令的用途、语法和示例。
keywords: clear,Data Input and Output,数据的导入和导出
businessId: Script-Commands_clear
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# clear

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Clears all or specified stored workspace variables.

**Syntax**
|Code| Function |
|:---|:---|
|`clear;`| Clears all workspace variables and returns the number of variables cleared successfully. |
|`clear('var_name_1', 'var_name_2', ...);`|Clears the designated variables named *'var_name_1'*, *'var_name_2'*, ... in workspace. Then returns the number of variables cleared successfully. |

**Example**
```msf
b = 1;
c = 2;
 
clear( 'b' );
```
