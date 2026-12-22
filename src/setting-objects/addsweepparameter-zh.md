---
title: addsweepparameter
description: 介绍对象设置中 `addsweepparameter` 命令的用途、语法和示例。
keywords: addsweepparameter,Setting Objects,对象设置
businessId: Script-Commands_addsweepparameter
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsweepparameter

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
向参数扫描、优化或 S 矩阵扫描项添加一个参数。

**语法**
|代码|功能|
|:---|:---|
|`addsweepparameter('name', 'path_or_port');`|字符串形式：对象属性路径，或 Mode ID 为 1 的 S 矩阵端口名称。|
|`addsweepparameter('name', para);`|结构体形式：各字段参见参数结构体说明。|

**示例 1**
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

**示例 2**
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

**示例 3**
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

**另见**
[`removesweepparameter`](removesweepparameter-zh.md), [`setsweep`](setsweep-zh.md), [`loadfullportmodes`](loadfullportmodes-zh.md)
