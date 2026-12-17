---
title: addsweepparameter
description: Adds a parameter to a parameter sweep, optimization or S-matrix sweep item.
keywords: addsweepparameter,Setting Objects,对象设置
businessId: Script-Commands_addsweepparameter
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsweepparameter

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a parameter to a parameter sweep, optimization or S-matrix sweep item.

**Syntax**
|Code|Function|
|:---|:---|
|`addsweepparameter('name', 'path_or_port');`|String form: an object property path, or an S-matrix port name whose Mode ID is 1.|
|`addsweepparameter('name', para);`|Struct form: the fields are listed in the parameter struct section.|

**Example 1**
```msf
# add a parameter sweep
addsweep(0);
setsweep('sweep', 'name', 'width_sweep');
setsweep('width_sweep', 'type', 'Range');
setsweep('width_sweep', 'number of points', 5);

# define the parameter
para = struct;
para.Name = 'width';
para.Parameters = 'Objects::wg::x span';
para.Type = 'Length';
para.Start = 0.4;
para.Stop = 0.6;
para.Units = 'microns';

# add the parameter to the sweep
addsweepparameter('width_sweep', para);
```

**Example 2**
```msf
addsweep(1);  # add an optimization

# define the parameter
para = struct;
para.Parameters = 'Objects::wg::x span';
para.Type = 'Length';
para.Min = 0.05;
para.Max = 0.25;
para.Units = 'microns';

addsweepparameter('optimization', para);  # add the parameter to the sweep
```

**Example 3**
```msf
addsweep(2);  # add an S-matrix sweep
pm = struct;
pm.['Port Name'] = 'port 1';
pm.['Mode ID'] = 1;
addsweepparameter('s-matrix sweep', pm);

pm2 = struct;
pm2.['Port Name'] = 'port 2';
pm2.['Mode ID'] = 1;
addsweepparameter('s-matrix sweep', pm2);
```

**See also**
[`removesweepparameter`](removesweepparameter.md), [`setsweep`](setsweep.md), [`loadfullportmodes`](loadfullportmodes.md)
