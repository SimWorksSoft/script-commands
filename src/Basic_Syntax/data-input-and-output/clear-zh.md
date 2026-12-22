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
**描述**
清除所有或指定的工作区存储变量。

**语法**
|代码| 功能 |
|:---|:---|
|`clear;`| 清除所有工作区变量，并返回成功清除的变量数量。 |
|`clear('var_name_1', 'var_name_2', ...);`|清除工作区中名为 *'var_name_1'*、*'var_name_2'*、... 的指定变量，然后返回成功清除的变量数量。 |

**示例**
```msf
b = 1;
c = 2;
 
clear( 'b' );
```
