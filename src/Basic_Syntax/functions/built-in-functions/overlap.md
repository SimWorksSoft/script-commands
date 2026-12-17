---
title: overlap
description: The overlap function computes the overlap integral between two modes, providing the same functionality as the Overlap button in the FDE solver. In addition to...
keywords: overlap,Functions,函数
businessId: Script-Commands_overlap
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# overlap

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**

The `overlap` function computes the overlap integral between two modes, providing the same functionality as the Overlap button in the FDE solver. In addition to its use in FDE, it can also be used to compare fields extracted from FDFP monitors in the FDTD solver. The function returns a scalar real number representing the absolute value of the normalized overlap integral as defined by the formula above.

**Syntax**

|Code|Function|
|:---|:---|
|`ov = overlap(mode_1, mode_2);`| Returns the overlap integral between two matrixdataset objects _mode_1_ and _mode_2_. Both must include E (E_x, E_y, E_z) and H (H_x, H_y, H_z) components as well as spatial coordinates. The output _ov_ is a scalar real number.|

**Example**

The following example demonstrates how to compute the overlap between the first two modes after running the [SMF-28 Fiber Mode Calculation](https://www.simworks.net/en/case-detail/smf-28-fiber-mode-calculation) case. The mode fields are extracted from the dataset and converted into matrixdataset objects before calling the `overlap` function.

```msf
clear;
clc;

# Specify mode indices to compare
mode_1 = 1;
mode_2 = 2;

# Retrieve mode fields from the FDE solver
Mode_Fields = getdataset("FDE::mode", "Mode Fields");

# Extract E and H components for mode_1
Ex_1 = Mode_Fields.E{1}(:,:,:,mode_1,:);
Ey_1 = Mode_Fields.E{2}(:,:,:,mode_1,:);
Ez_1 = Mode_Fields.E{3}(:,:,:,mode_1,:);
Hx_1 = Mode_Fields.H{1}(:,:,:,mode_1,:);
Hy_1 = Mode_Fields.H{2}(:,:,:,mode_1,:);
Hz_1 = Mode_Fields.H{3}(:,:,:,mode_1,:);

# Create matrixdataset for mode_1
m1 = matrixdataset('m1');
m1.addparameter('x', Mode_Fields.x);
m1.addparameter('y', Mode_Fields.y);
m1.addparameter('z', Mode_Fields.z);
m1.addattribute('E', Ex_1, Ey_1, Ez_1);
m1.addattribute('H', Hx_1, Hy_1, Hz_1);

# Extract E and H components for mode_2
Ex_2 = Mode_Fields.E{1}(:,:,:,mode_2,:);
Ey_2 = Mode_Fields.E{2}(:,:,:,mode_2,:);
Ez_2 = Mode_Fields.E{3}(:,:,:,mode_2,:);
Hx_2 = Mode_Fields.H{1}(:,:,:,mode_2,:);
Hy_2 = Mode_Fields.H{2}(:,:,:,mode_2,:);
Hz_2 = Mode_Fields.H{3}(:,:,:,mode_2,:);

# Create matrixdataset for mode_2
m2 = matrixdataset('m2');
m2.addparameter('x', Mode_Fields.x);
m2.addparameter('y', Mode_Fields.y);
m2.addparameter('z', Mode_Fields.z);
m2.addattribute('E', Ex_2, Ey_2, Ez_2);
m2.addattribute('H', Hx_2, Hy_2, Hz_2);

# Compute overlap integral
ov = overlap(m1, m2);
```

Result:
```msf
ov=
    3.4782819e-07
```
