---
title: strsplt
description: 介绍基本操作中 `strsplt` 命令的用途、语法和示例。
keywords: strsplt,Basic Operations,基本操作
businessId: Script-Commands_strsplt
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# strsplt

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
拆分字符串。
`strsplt` 返回一个行矩阵，其中每个元素都是一个单字符字符串。结果矩阵的列数与输入参数的字符数相同。

**语法**
|代码|功能|
|:---|:---|
|`out = strsplt( STR );`|返回一个行矩阵，其中每个元素都是一个单字符字符串。|
|`out = strsplt( STR, FW );`|返回一个行矩阵，其中每个元素都是拆分后的字符串。`strsplt` 的第二个可选参数 FW 会强制 `strsplt` 将 STR 拆分为长度为 FW 的字符串。FW 也可以是字符串或字符串矩阵，用于指定 `strsplt` 使用的字段分隔符。|

**示例**
```msf
smat = strsplt( 'string' )
show(smat)
```

结果：
```msf
smat =
s  t  r  i  n  g  
	nr                  :	1
	nc                  :	6
	n                   :	6
	class               :	string
	type                :	string
	storage             :	dense
```
`strsplt` 的第二个可选参数 FW 会强制 `strsplt` 将 STR 拆分为长度为 FW 的字符串。FW 也可以是字符串或字符串矩阵，用于指定 `strsplt` 使用的字段分隔符：
```msf
str = 'this;is;a;sem-colon;separated string;with numbers;1.234'

strsplt(str,';')
```

结果：

```msf
str =
this;is;a;sem-colon;separated string;with numbers;1.234  
val =
this  is  a  sem-colon  separated string  with numbers  1.234        
```

**另见**
[`getline`](getline-zh.md)
