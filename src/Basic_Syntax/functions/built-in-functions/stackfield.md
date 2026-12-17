---
title: stackfield
description: Calculates the electric and magnetic field distributions inside a multilayer thin‑film structure. It is also based on the transfer matrix method (TMM) and...
keywords: stackfield,Functions,函数
businessId: Script-Commands_stackfield
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# stackfield

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Calculates the electric and magnetic field distributions inside a multilayer thin‑film structure. It is also based on the transfer matrix method (TMM) and shares the same physical model as `stackrt` . The function returns field values at specified spatial positions along the thickness direction. This is useful for analyzing standing wave patterns, absorption profiles, and field enhancement within layered structures.

**Syntax**

| Code | Function |
|:---|:---|
| `field = stackfield(n, d, f);` | Returns the field distribution with default incident angle 0° and default sampling resolution. |
| `field = stackfield(n, d, f, theta);` | Returns the field distribution with specified incident angles and default sampling resolution. |
| `field = stackfield(n, d, f, theta, res);` | Returns the field distribution with specified incident angles and sampling resolution. |

The meanings of the parameters in the above tabulation are illustrated as following:

| name | type | default | description |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array |  | Refractive indices of each layer. For isotropic non-dispersive materials, `n` is an Nlayers $\times$ 1 vector. For isotropic dispersive materials, `n` is an Nlayers $\times$ Nfreqs matrix where rows correspond to layers and columns correspond to frequency points.  |
| `d` | vector |  | Thickness of each layer in meters. The first and last elements should be 0, representing semi-infinite incident and substrate media. |
| `f` | vector |  | Frequency vector in Hz. Can be defined as $f = c / lambda$. |
| `theta` | vector or scalar | 0 | Incident angle in degrees. |
| `res` | scalar integer | 1000 | Number of uniformly sampled z positions inside the finite internal stack. Must be $\geq$ 2. |

The output `field` is a dataset containing the following results:

| Output | Description |
|:---|:---|
| `field.x`, `field.y`, `field.z` | Spatial parameters. `x = 0` and `y = 0` for this 1D stack model. `z` contains the sampled positions. |
| `field.frequency`, `field.lambda`, `field.theta` | Frequency, wavelength, and incidence-angle parameters. |
| `field.Es`, `field.Hs` | S-polarization electric and normalized magnetic fields. $Hs = Z_0 \times H\_physical$ , where $Z_0$ is the vacuum impedance. |
| `field.Ep`, `field.Hp` | P-polarization electric and normalized magnetic fields. |

The vector attributes `field.Es`, `field.Hs`, `field.Ep`, and `field.Hp` are stored with size `[1, 1, Nz, Nfreqs, Ntheta, 3]`. The dimensions correspond to `[x, y, z, frequency, theta, vector_component]`, where vector_component 1, 2, and 3 represent x, y, and z components.

**Example**

```msf
clear;
clc;
c = 299792458;

n = [1; 1.5; 2.5; 1];
d = [0; 2.5e-6; 2.5e-6; 0];

Nfreqs = 100;
f = matrix(Nfreqs, 1);

for fi = 1:Nfreqs
    lambda_i = 400e-9 + (1000e-9 - 400e-9) * (fi-1) / (Nfreqs-1);
    f(fi, 1) = c / lambda_i;
end

theta = 30;
res = 500;

field = stackfield(n, d, f, theta, res);
visualize(field);
```

**See also**
[`stackrt`](stackrt.md)
