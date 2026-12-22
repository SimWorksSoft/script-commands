---
title: getports
description: 介绍数据获取中 `getports` 命令的用途、语法和示例。
keywords: getports,Getting Data,数据获取
businessId: Script-Commands_getports
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getports

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回指定元件的端口。

**语法**
|代码|功能|
|:---|:---|
|`getports("element_name")`|返回名为 *element_name* 的元件的所有端口。|
|`getports("element_name", "data")`|返回指定数据类型的端口。|
|`getports("element_name", "", "type")`|返回指定端口类型的端口。|
|`getports("element_name", "data", "type")`|返回指定数据类型和端口类型的端口。|

上表中各参数的含义说明如下：

| 名称 | 类型 | 说明 |
|:---|:---|:---|
| element_name | string | 元件名称。 |
| data | string | 筛选端口的数据类型；空字符串表示不限制。可选项为 *Optical signal*（可简写为 *optical*）、*Electrical signal*（*electrical*）、*Digital signal*（*digital*）和 *Electrical node*。 |
| type | string | 筛选端口类型。可选项为 *Input*、*Output*、*Analyzer Input* 和 *Bidirectional*。 |

**示例**

```msf
getports("coupler_1")   # List all ports of an element.
```

结果：
```msf
val =
port 1
port 2
port 3
port 4
```

**另见**
[`addport`](../setting-objects/addport-interconnect-zh.md)
