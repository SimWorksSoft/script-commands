---
title: importnk2
description: Imports refractive index data into the currently selected (n,k) material structure using direct array input.
keywords: importnk2,Setting Objects,对象设置
businessId: Script-Commands_importnk2
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# importnk2

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Imports refractive index data into the currently selected (n,k) material structure using direct array input.

**Syntax**

| Code | Function |
| :--- | :--- |
| `importnk2(n, x, y, z);` |  Imports refractive index data from arrays. `n`: Required. Refractive index array. For a 3D structure, dimensions are $N\times M\times P$ (isotropic) or $N\times M\times P\times 3$ (anisotropic). `x`/`y`/`z`: Required. Coordinate vectors for each axis. Their lengths must match the dimensions of `n` (e.g., `length(x) = N`). Coordinates must be uniformly spaced. |

**Example**

```msf
# Generate a volume of refractive index data
x = 1e-6 * linspace(-10, 10, 41);
y = 1e-6 * linspace(-10, 10, 41);
z = 1e-6 * linspace(-10, 10, 41); 

[X, Y, Z] = ndgrid(x, y, z);

n = zeros(length(x), length(y), length(z), 3); # matrix for all 3 directions, anisotropic

n(:, :, :, 1) = 1.5 + sin(2*pi.*X/6) + 0.1i.*cos(Y); # x component
n(:, :, :, 2) = 1.5 + 0.1i.*sin(2*pi.*X/6) + sin(Y); # y component
n(:, :, :, 3) = 1.5 + cos(2*pi.*Y/6) + 0.2i*sin(Y);  # z component

# Note: The structure must be selected before calling importnk2
addimportnk

importnk2(n,x,y,z);
```

**See also**
[`importnk`](importnk.md)
