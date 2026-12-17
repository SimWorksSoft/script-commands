---
title: getemeanalysis
description: Retrieves current parameter settings or results from the EME Analysis Window.
keywords: getemeanalysis,Getting Data,数据获取
businessId: Script-Commands_getemeanalysis
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getemeanalysis

[`EME`](https://simworks.net/en/solver/EME)
**Description**

Retrieves current parameter settings or results from the EME Analysis Window.

**Syntax**

| Code | Function |
| :--- | :--- |
| `getemeanalysis('parameter');` | Returns the value of the specified parameter (e.g., 'energy conservation', 'tolerance'). |

**Example**

```msf
energy_parameter = getemeanalysis('energy conservation');
```

**See also**
[`get`](get.md)
