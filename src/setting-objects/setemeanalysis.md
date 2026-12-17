---
title: setemeanalysis
description: Sets parameters for the EME Analysis Window, such as sweep type, wavelength range, cell group span, and energy conservation settings.
keywords: setemeanalysis,Setting Objects,设置对象
businessId: Script-Commands_setemeanalysis
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# setemeanalysis

[`EME`](https://simworks.net/en/solver/EME)

**Description**

Sets parameters for the EME Analysis Window, such as sweep type, wavelength range, cell group span, and energy conservation settings.

**Syntax**

| Code | Function |
| :--- | :--- |
| `setemeanalysis('parameter', value);` | Sets the specified parameter to the given value in the EME Analysis Window. |

**Example**

```msf
setemeanalysis('start wavelength', 1.1e-6);
setemeanalysis('tolerance 1',0.002);
```

**See also**
[`set`](set.md)
