---
title: surfsph
description: Draw a radiation map. This function plots a radiation map. When using the surfsph(phi, theta, r, F) to draw, the value F is the value(also color) above the...
keywords: surfsph,Data Visualization,数据可视化
businessId: Script-Commands_surfsph
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# surfsph

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Draw a radiation map.
This function plots a radiation map. When using the `surfsph(phi, theta, r, F)` to draw, the value F is the value(also color) above the mesh in the theta-phi-r spatial curved surface defined by theta and phi. In particular, `r` is the 3rd-axis position, not the value.

**Syntax**
|Code|Function|
|:---|:---|
|`surfsph(phi, theta, r, F)`|Draw a radiation map. The parameters *phi*, *theta*, *r* are the coordinate arrays respectively. And parameter *F* is field matrix(the value or color above the surface). The parameters *phi*, *theta* can be vectors or matrices, but *r* must be a matrix with the same dimensions as *F*. The `surfsph` function first draws the curved surface (which can be seen as the image of the function `r = r(phi, theta)` in some cases ) using *phi*, *theta*, *r*, then renders the color of each point on the surface according to the matrix *F*. |
|`surfsph(phi, theta, F);`| Draw a radiation map. The parameters *phi*, *theta*, *F* are the coordinate arrays respectively. This is equivalent to `surfsph(phi, theta, F, F)`. |
|`surfsph(F)`|Draw a radiation map. The x and y coordinates are the column and row indices of the elements in *F* respectively. The *F* is also used to render the colors of the points on the surface.|

**Example**

Example 1:

The `surfsph` function uses the first three parameters Phi, Theta, R to draw the curved surface and the fourth parameter to determine the color of each point on the surface. 

```msf
# prepare data
phi = linspace(0, 2.*pi, 45);  # phi [0,2*pi]
theta = linspace(0, pi, 75);   # theta [0,pi]
[Phi, Theta] = meshgrid(phi, theta);

R = ones(length(theta), length(phi));
F = cos(0.5 * Theta);

# the color (also value) matrix is F
figure;
surfsph(Phi, Theta, R, F);
title("color matrix: F");

# the color (also value) matrix is -F
figure;
surfsph(Phi, Theta, R, -F);
title("color matrix: -F");

```
Result:

![surfsph_example_1_ColorMatrixF.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surfsph_example_1_ColorMatrixF.png)

![surfsph_example_1_ColorMatrixNegativeF.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surfsph_example_1_ColorMatrixNegativeF.png)

Example 2: 

```msf
# theta,phi data
theta = linspace(0, pi, 75);   # theta [0,pi]
phi = linspace(0, 2.*pi, 45);  # phi [0,2*pi]
[T,U] = meshgrid(phi, theta);

n = 10;
psi = pi/2.*(cos(U)-1)-pi/10;
E = sin(pi/2/n).*sin(n.*psi/2)./sin(psi/2);

X = sin(U).*cos(T);
Y = sin(U).*sin(T);
Z = cos(U);

# use surfsph to show image 
figure;
surfsph(T, U, abs(E)./abs(E));
title("surfsph-a classical antenna");


figure;
surfsph(T, U, abs(E)./abs(E),abs(E));
title("surfsph-a classical antenna:abs(E)");

```
Result:
surfsph-a classical antenna:

![surfsph_example_autocalculation.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surfsph_example_autocalculation.png)

surfsph-a classical antenna:abs(E):

![surfsph_example_abse.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surfsph_example_absE.png)

**See also**
[`surf`](surf.md), [`mesh`](mesh.md)

**Special note:**
Both surf function and surfsph function can draw a radiation plot. The surf function's position inputs *x, y, z* are defined in Cartesian coordinate system, but surfsph function's position inputs are *theta, phi, R* in spherical coordinate system. 

The following example is used to illustrate the difference between surf function and surfsph function.

```msf
numv = 75;
numt = 45;

theta = linspace(0, 1.*pi, numv);  # theta [0,pi]
phi = linspace(0, 2.*pi, numt);    # phi [0,2*pi]
[T,U] = meshgrid(phi, theta);


# a classical antenna
n = 10;
psi = pi/2.*(cos(U)-1)-pi/10;
E = sin(pi/2/n).*sin(n.*psi/2)./sin(psi/2);

# surfsph draw 
figure();
surfsph(T, U, abs(E), abs(E));
title('surfsph-a_classical_antenna');

# surf draw
# convert spherical coordinates to Cartesian coordinates
X = sin(U).*cos(T).*abs(E);
Y = sin(U).*sin(T).*abs(E);
Z = cos(U).*abs(E);
figure();
surf(X, Y, Z, abs(E));
title('surf-a_classical_antenna');


```
Result:
surfsph-a_classical_antenna:
![a_classical_antenna_using_surfsph.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/a_classical_antenna_using_surfsph.png)

surf-a_classical_antenna:
![a_classical_antenna_using_surf.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/a_classical_antenna_using_surf.png)
