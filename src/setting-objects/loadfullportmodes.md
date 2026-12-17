---
title: loadfullportmodes
description: Adds every available Port×Mode combination to an S-matrix sweep, which is the Load Full PortModes action in the GUI. Existing rows are replaced. An error is...
keywords: loadfullportmodes,Setting Objects,对象设置
businessId: Script-Commands_loadfullportmodes
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# loadfullportmodes

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`EME`](https://simworks.net/en/solver/EME)
**Description**
Adds every available Port×Mode combination to an S-matrix sweep, which is the *Load Full PortModes* action in the GUI. Existing rows are replaced. An error is raised if 'name' is not an S-matrix sweep, or if there is no port.

**Syntax**
|Code|Function|
|:---|:---|
|`loadfullportmodes('name');`|Adds every available Port×Mode combination to an S-matrix sweep.|

**Example**
```msf
addsweep(2);
setsweep('s-matrix sweep', 'name', 'sparams');
loadfullportmodes('sparams');
```

**See also**
[`removeallportmodes`](removeallportmodes.md), [`addsweepparameter`](addsweepparameter.md)
