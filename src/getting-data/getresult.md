---
title: getresult
description: Gets result data from the specified element. Called without any argument, it lists the elements that contain results; called with an element name, it lists the...
keywords: getresult,Getting Data,数据获取
businessId: Script-Commands_getresult
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getresult

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Gets result data from the specified element. Called without any argument, it lists the elements that contain results; called with an element name, it lists the results of that element. When a result name is also given, the result itself is returned in its original structure: a dataset remains a dataset, and a matrix remains a matrix.

**Syntax**
|Code|Function|
|:---|:---|
|`getresult`|Lists the names of all elements that contain results in the current group scope and its nested elements. The names are returned as strings.|
|`getresult("element_name")`|Lists all the results of the element named *element_name*. The hierarchy of each result is separated by "/". The names are returned as strings. |
|`getresult("element_name", "result_name")`|Gets the result named *result_name* of the element named *element_name*. The result is returned in its original structure: a dataset remains a dataset, and a matrix remains a matrix.|

**Example 1**
List all elements that contain results.

```msf
getresult
```
Result:
```msf
val =
Optical Network Analyzer
```

**Example 2**
Gets the result named *input 1/mode 1/transmission* of the element named *Optical Network Analyzer*.

```msf
T = getresult("Optical Network Analyzer", "input 1/mode 1/transmission")
```
Result:
```msf
T =
TE transmission vs frequency/wavelength
```

**See also**
[`getdata`](getdata.md), [`getresultdata`](getresultdata.md)
