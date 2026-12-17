---
title: strsplt
description: Splits a string. strsplt returns a row matrix that contains a single character string as each element. The resulting matrix has as many columns as the input...
keywords: strsplt,Basic Operations,基本操作
businessId: Script-Commands_strsplt
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# strsplt

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Splits a string.
`strsplt` returns a row matrix that contains a single character string as each element. The resulting matrix has as many columns as the input argument had characters.

**Syntax**
|Code|Function|
|:---|:---|
|`out = strsplt( STR );`|Returns a row matrix that contains a single character string as each element.|
|`out = strsplt( STR, FW );`|Returns a row matrix that contains a single character string as each element. The second, and optional, argument to `strsplt`, FW forces `strsplt` to split STR into FW length strings. FW can also be a string, or a string matrix, specifying the field separators that `strsplt` will use. |

**Example**
```msf
smat = strsplt( 'string' )
show(smat)
```

Result:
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
The second, and optional, argument to `strsplt`, FW forces `strsplt` to split STR into FW length strings. FW can also be a string, or a string matrix, specifying the field separators that `strsplt` will use:
```msf
str = 'this;is;a;sem-colon;separated string;with numbers;1.234'

strsplt(str,';')
```

Result: 

```msf
str =
this;is;a;sem-colon;separated string;with numbers;1.234  
val =
this  is  a  sem-colon  separated string  with numbers  1.234        
```

**See also**
[`getline`](getline.md)
