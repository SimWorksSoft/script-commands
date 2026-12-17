---
title: getresultdata
description: Gets result data from the specified element. Unlike getresult, the result is converted to a matrix before it is returned.
keywords: getresultdata,Getting Data,数据获取
businessId: Script-Commands_getresultdata
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getresultdata

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Gets result data from the specified element. Unlike `getresult`, the result is converted to a matrix before it is returned.

**Syntax**
|Code|Function|
|:---|:---|
|`getresultdata`| Lists the names of all elements that contain results in the current group scope and its nested elements. The names are returned as strings. |
|`getresultdata("element_name")`| Lists all the results of the element named *element_name*. The hierarchy of each result is separated by "/". The names are returned as strings. |
|`getresultdata("element_name", "result_name")`| Gets the result named *result_name* of the element named *element_name*. The result is returned as a matrix. |

**Example 1**
List all elements that contain results.

```msf
getresultdata
```
Result:
```msf
val =
Optical Network Analyzer
```

**Example 2**
Gets the result named *input 1/mode 1/transmission* of the element named *Optical Network Analyzer*.

```msf
T = getresultdata("Optical Network Analyzer", "input 1/mode 1/transmission")
```
Result (not all results are listed here):
```msf
T =
  -0.0598284433 - 0.258910315i
  -0.0222852829 - 0.233997703i
  0.00774287155 - 0.205994552i
   0.0303836879 - 0.176525268i
...
```

**See also**
[`getresult`](getresult.md), [`getdata`](getdata.md)
