---
title: getsourcelist
description: Gets the information of sources in current simulation project.
keywords: getsourcelist,Getting Data,数据获取
businessId: Script-Commands_getsourcelist
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsourcelist

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`EME`](https://simworks.net/en/solver/EME)

**Description**

Gets the information of sources in current simulation project.

**Syntax**

|Code|Function|
|:---|:---|
|`ids = getsourcelist( 'id' );`|Returns a 1 * N matrix named *ids* containing all the ids of sources in current simulation project. N is the number of sources. |
|`names = getsourcelist( 'name' );`|Returns a 1 * N matrix named *names* containing all the names of sources in current simulation project. N is the number of sources. |
|`sourceInfo = getsourcelist();`|Returns a 1 * N cell named *sourceInfo* consisting of structs. For each source, its information(id, name, visibility) will be stored in an independent struct as the element of the cell *sourceInfo* . N is the number of sources. For a specific source, if it is enabled, its visibility will be 1, otherwise its visibility will be 0. |

**Example**

Example 1:

Gets all the information of sources in current simulation project.

```msf
sourceInfo = getsourcelist();

# display name, id, and visibility of specific source
printf( "source_name:%s\n", sourceInfo{1}.name );
printf( "source_id:%d\n", sourceInfo{1}.id );
printf( "source_visibility:%d\n", sourceInfo{1}.visibility );
```

Result: 
```msf
source_name:Plane
source_id:3
source_visibility:1
```

Example 2:

Gets all the id numbers of sources in current simulation project.

```msf
ids = getsourcelist( 'id' );

ids 
```

Result:
```msf 
ids =
             8             3             2

```

**See also**
[`getsourcepower`](getsourcepower.md), [`getsourceintensity`](getsourceintensity.md), [`getsourcenorm`](getsourcenorm.md)
