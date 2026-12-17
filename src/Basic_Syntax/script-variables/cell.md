---
title: cell
description: The cell data type can be seen as an array of data containers called cell. Each cell has its index and can store any type of data.
keywords: cell,Script Variables,变量和常量
businessId: Script-Commands_cell
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# cell

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
The `cell` data type can be seen as an array of data containers called cell. Each cell has its index and can store any type of data.

**Syntax**
|Code|Function|
|:---|:---|
|`cells = cell(r, cl);`|Creates an empty cell array with *r* rows and *cl* columns.|
|`cells = {c_data_11, ... , c_data_1n ; c_data_21, ... , c_data_2n ; ...};`|Creates a cell array with designated data. The *,* symbol means the separation of different columns, while the *;* means the separation of different rows.|
|`celem = cl(m1: m2, n1: n2);`|Gets the set of cells in cell array *cl* according to the indices. The cells  cl(m, n) (m = m1, m1+1, ..., m2; n = n1, n1+1, ..., n2 ) of *cl* will be used to construct a new cell array named *celem*.|
|`celem = cl{m, n}`|Gets the contents of the cell designated by indices in cell array *cl*.|

**Example**
Example 1:
```msf
C = {1, 2, 3; 'text', rand(5,10,2), {11; 22; 33} };
C  # to print cell named 'C'
```
Result:
```msf
C =
  2x3 cell array:
    {     1}    {          2}    {       3}
    {'text'}    {5x10x2 real}    {3x1 cell}
```

Example 2:

```msf
c2 = cell(2,3);

c2  # to print cell c2

```
Result:
```msf
c2 =
  2x3 cell array:
    {0x0 real}    {0x0 real}    {0x0 real}
    {0x0 real}    {0x0 real}    {0x0 real}
    
   
```
Example 3:
```msf
C = {1, 2, 3; 'text', rand(5,10,2), {11; 22; 33} };

c1 = C(2, 1)
c2 = C{2, 1}

```
Result:
```msf
c1 =
  1x1 cell array:
    {'text'}
    
c2 =
text  
```

Example 4:
Use the existing cell array to construct a new cell array.

```msf
CellArray = {'first row', 'hello_1', 111; 'second row', 'hello_2', 222; 'third row', 'hello_3', 333}

# use CellArray(1, 1), CellArray(1, 2), CellArray(2, 1), CellArray(2, 2) to create a new cell array 
SubCellArray = CellArray(1: 2, 1: 2)
```

Result:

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

**See also**  
[`matrix`](matrix.md), [`struct`](struct.md)
