---
title: getsourcelist
description: 介绍数据获取中 `getsourcelist` 命令的用途、语法和示例。
keywords: getsourcelist,Getting Data,数据获取
businessId: Script-Commands_getsourcelist
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsourcelist

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`EME`](https://simworks.net/solver/EME)

**描述**

获取当前仿真项目中光源的信息。

**语法**

|代码|功能|
|:---|:---|
|`ids = getsourcelist( 'id' );`|返回一个名为 *ids* 的 1 × N 矩阵，包含当前仿真项目中所有光源的 id。N 为光源数量。|
|`names = getsourcelist( 'name' );`|返回一个名为 *names* 的 1 × N 矩阵，包含当前仿真项目中所有光源的名称。N 为光源数量。|
|`sourceInfo = getsourcelist();`|返回一个由结构体组成的 1 × N 元胞数组 *sourceInfo*。每个光源的信息（id、name、visibility）将存储在独立的结构体中作为元胞数组 *sourceInfo* 的元素。N 为光源数量。对于特定光源，若已启用则其 visibility 为 1，否则为 0。|

**示例**

示例 1：

获取当前仿真项目中光源的所有信息。

```msf
sourceInfo = getsourcelist();

# display name, id, and visibility of specific source
printf( "source_name:%s\n", sourceInfo{1}.name );
printf( "source_id:%d\n", sourceInfo{1}.id );
printf( "source_visibility:%d\n", sourceInfo{1}.visibility );
```

结果：
```msf
source_name:Plane
source_id:3
source_visibility:1
```

示例 2：

获取当前仿真项目中所有光源的 id 编号。

```msf
ids = getsourcelist( 'id' );

ids 
```

结果：
```msf 
ids =
             8             3             2

```

**另见**
[`getsourcepower`](getsourcepower-zh.md), [`getsourceintensity`](getsourceintensity-zh.md), [`getsourcenorm`](getsourcenorm-zh.md)
