---
title: farfieldeqlprepareneardata
description: Returns the near field data prepared for far field projection. The data is returned as struct data type containing dS, lambda0, nv, aMesh, J, M. where dS is...
keywords: farfieldeqlprepareneardata,Functions,函数
businessId: Script-Commands_farfieldeqlprepareneardata
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldeqlprepareneardata

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the near field data prepared for far field projection. The data is returned as `struct` data type containing *dS, lambda0, nv, aMesh, J, M*.
where *dS* is the integration element, *lambda0* is the wavelength of the monitor, *nv* is the surface normal of the monitor, aMesh is the monitor coordinate matrix, *J* is the equivalent surface electric current, and *M* is the equivalent surface magnetic current. This function can be used both in 2D and 3D simulation.

According to the equivalence principle, in the far field regime, $E^{ff}_r \equiv 0$, and $E^{ff}$ is:

$$
 \tag{1} \begin{cases}     
    E^{ff}_\theta= \frac{jke^{jkr}}{4\pi r}(\eta N_\theta + L_\phi) \\
    E^{ff}_\phi = \frac{jke^{jkr}}{4\pi r}(\eta N_\phi - L_\theta)
 \end{cases} 
$$

where $N$, $L$ are auxiliary functions, defined as:

$$
 \tag{2} \begin{cases}     
    \vec{N}(\theta, \phi) = \oiint \vec{J_s}e^{-jkr'cos\psi}ds'\\
    \vec{L}(\theta, \phi) = \oiint \vec{M_s} e^{-jkr'cos \psi}ds'
 \end{cases} 
$$

where $J_s$, $M_s$ are surface currents and surface magnetic currents, defined as:
$$
 \tag{3} \begin{cases}     
    \vec{J_s}  = \hat{n}\times \vec{H_1}\\
    \vec{M_s}  =− \hat{n}\times \vec{E_1} 
 \end{cases} 
$$

where $\vec{E_1}$, $\vec{H_1}$ are got from monitor or user-defined.

**Reference**
C. A. Balanis, Antenna Theory and Design, 4th Edition. John Wiley & Sons , 2016.

**Syntax**
|Code|Function|
|:---|:---|
|`nearfield = farfieldeqlprepareneardata(myname,nlambda);`|Returns the near field data from FDTD monitor or dataset named "myname". The result is returned in form of the `struct` data type. |

The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|myname|string|-|The name of the monitor from which far field is calculated.|
|myname|dataset|-|The name of the dataset from which far field is calculated.|
|nlambda|number|1(optional)|The index of the desired lambda point.|

**See also**
[`farfieldeql`](farfieldeql.md), [`farfieldeql2d`](farfieldeql2d.md)
