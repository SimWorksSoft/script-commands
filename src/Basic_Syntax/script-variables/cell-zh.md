---
title: cell
description: 介绍变量和常量中 `cell` 命令的用途、语法和示例。
keywords: cell,Script Variables,变量和常量
businessId: Script-Commands_cell
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# cell

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
`cell`（元胞数组）数据类型可以看作由称为元胞（cell）的数据容器组成的数组。每个元胞都有自己的索引，并可以存储任意类型的数据。

**语法**
|代码|功能|
|:---|:---|
|`cells = cell(r, cl);`|创建一个具有 *r* 行 *cl* 列的空元胞数组。|
|`cells = {c_data_11, ... , c_data_1n ; c_data_21, ... , c_data_2n ; ...};`|使用指定数据创建一个元胞数组。符号 *,* 用于分隔不同的列，符号 *;* 用于分隔不同的行。|
|`celem = cl(m1: m2, n1: n2);`|根据索引获取元胞数组 *cl* 中的一组元胞。*cl* 中的元胞 `cl(m, n)`（m = m1, m1+1, ..., m2；n = n1, n1+1, ..., n2）将用于构造一个名为 *celem* 的新元胞数组。|
|`celem = cl{m, n}`|获取元胞数组 *cl* 中指定索引位置元胞的内容。|

**示例**
示例 1：
```msf
C = {1, 2, 3; 'text', rand(5,10,2), {11; 22; 33} };
C  # to print cell named 'C'
```
结果：
```msf
C =
  2x3 cell array:
    {     1}    {          2}    {       3}
    {'text'}    {5x10x2 real}    {3x1 cell}
```

示例 2：

```msf
c2 = cell(2,3);

c2  # to print cell c2

```
结果：
```msf
c2 =
  2x3 cell array:
    {0x0 real}    {0x0 real}    {0x0 real}
    {0x0 real}    {0x0 real}    {0x0 real}
    
   
```
示例 3：
```msf
C = {1, 2, 3; 'text', rand(5,10,2), {11; 22; 33} };

c1 = C(2, 1)
c2 = C{2, 1}

```
结果：
```msf
c1 =
  1x1 cell array:
    {'text'}
    
c2 =
text  
```

示例 4：
使用现有的元胞数组构造新的元胞数组。

```msf
CellArray = {'first row', 'hello_1', 111; 'second row', 'hello_2', 222; 'third row', 'hello_3', 333}

# use CellArray(1, 1), CellArray(1, 2), CellArray(2, 1), CellArray(2, 2) to create a new cell array 
SubCellArray = CellArray(1: 2, 1: 2)
```

结果：
```msf
CellArray =
  3x3 cell array:
    { 'first row'}    {'hello_1'}    {111}
    {'second row'}    {'hello_2'}    {222}
    {'thired row'}    {'hello_3'}    {333}
SubCellArray =
  2x2 cell array:
    { 'first row'}    {'hello_1'}
    {'second row'}    {'hello_2'}
```

**另见**  
[`matrix`](matrix-zh.md), [`struct`](struct-zh.md)
