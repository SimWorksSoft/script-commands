---
title: setsweep
description: Sets a property in a parameter sweep, optimization or S-matrix sweep item.
keywords: setsweep,Setting Objects,对象设置
businessId: Script-Commands_setsweep
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setsweep

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Sets a property in a parameter sweep, optimization or S-matrix sweep item.

**Syntax**
|Code|Function|
|:---|:---|
|`setsweep('name')`|Lists the editable properties of 'name'.|
|`setsweep('name', 'property_name', value);`|Sets a property in a parameter sweep, optimization or S-matrix sweep item, 'name' is the absolute name of an analysis item, "property_name" is the property showed in the edit window.|

In an S-matrix sweep, if the definition method is *Auto define*, writing a read-only property such as 'S-Matrix ID' or 'Mode label' raises an error.

**Example**
```msf
addsweep(1);
setsweep('optimization', 'algorithm', 'Particle Swarm');
setsweep('optimization', 'type', 'Maximize');
setsweep('optimization', 'maximum generations', 10);
setsweep('optimization', 'generation size', 5);
setsweep('optimization', 'tolerance', 0);
setsweep('optimization', 'reset random generator', false);
```

**See also**
[`getsweep`](getsweep.md), [`addsweep`](addsweep.md), [`addsweepparameter`](addsweepparameter.md), [`addsweepresult`](addsweepresult.md)
