---
title: getemesweep
description: Obtains the sweep result data (e.g., S‑parameters) after running an emesweep task.
keywords: getemesweep,Getting Data,数据获取
businessId: Script-Commands_getemesweep
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getemesweep

[`EME`](https://simworks.net/en/solver/EME)
**Description**

Obtains the sweep result data (e.g., S‑parameters) after running an emesweep task.

**Syntax**

| Code | Function |
| :--- | :--- |
| `getemesweep('dataset_name');` | Returns the dataset named 'dataset_name' from the most recent emesweep execution.|

**Example**

```msf
S = getemesweep('S');
S_lambda = getemesweep('S_wavelength_sweep');
```

**See also**
[`emesweep`](../simulation/emesweep.md), [`get`](get.md)
