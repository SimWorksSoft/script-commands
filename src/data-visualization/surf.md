---
title: surf
description: Draws a 3D spatial curved surface.
keywords: surf,Data Visualization,数据可视化
businessId: Script-Commands_surf
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# surf

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Draws a 3D spatial curved surface.

**Syntax**
|Code|Function|
|:---|:---|
|`surf(x, y, z, F);`|Draws a 3D spatial curved surface. The *F* data is manifested by color, and the parameters *x*, *y*, *z* are the coordinates data. The parameters *x*, *y* can be vectors or matrices but *z* must be a matrix with the same dimensions as *F*. The `surf` function first draws the curved surface (which can be seen as the image of the function `z = z(x, y)` in some cases ) using x, y, z, then renders the color of each point on the surface according to the matrix *F*. |
|`surf(x, y, F);`|Draws a 3D spatial curved surface. The parameters *x*, *y* can be vectors or matrices. This is equivalent to `surf(x, y, F, F)` . |
|`surf(F);`|Draws a 3D spatial curved surface. The x and y coordinates are the column and row indices of the elements in *F* respectively. The *F* is also used to render the colors of the points on the surface. |

The following picture illustrates the surf function how to handle the input parameters:

![surf_function_introduction.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_function_introduction.jpg)

>when using `surf(x, y, F)`:
>
>(1)If *x, y* are vectors, vector *x* has the length N, and *y* has the length M, and the surface data *F* has the size M * N.
>
>(2)If *x, y* are matrices, then matrix *x*, *y*, *F* have the same size M * N.
>
>when using `surf(x, y, z, F)`:
>
>(1)If *x, y* are vectors, *x* has the length N, *y* has the length M, *z* and *F* have the same size M * N.
>
>(2)If *x, y* are matrices, then matrix *x, y, z, F* have the same size M * N. 

**Example**

Example 1:

The `surf` function uses the first three parameters x0, y0, G to draw the curved surface and the fourth parameter to determine the color of each point on the surface. 

```msf
# prepare data
x0 = linspace(-2, 2, 200);
y0 = linspace(-2, 2, 200);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2); # for the convenience of multiplying factor in some cases
G = exp(-(d).^2); # 2D Gaussian distribution


# the color (also value) matrix is G
figure;
surf(x0,y0,G,G);
xlabel('x');
ylabel('y');
title('Gaussian-surf: color matrix is G');


# the color (also value) matrix is -G
figure;
surf(x0,y0,G,-G);
xlabel('x');
ylabel('y');
title('Gaussian-surf: color matrix is -G');
```

Result: 

![surf_example0_ColorMatrixG.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example1_ColorMatrixG.png)

![surf_example0_ColorMatrixNegativeG](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example1_ColorMatrixNegativeG.png)

Example 2:
Draw the Gaussian distribution E as function of x, y using surf function.
```msf
# prepare data
x0 = linspace(-2, 2, 200);
y0 = linspace(-2, 2, 200);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2);
E = exp(-(d).^2); # 2D Gaussian distribution

# show image
figure;
surf(x0,y0,E);
xlabel('x');
ylabel('y');
title('Gaussian-surf');
```
![surf_example_three_parameter.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example_three_parameter.png)

Example 3:
When input 4 parameters, and 3rd parameter defines the position in z-axis, and the 4th parameter determines the color of surface. 
Continue running the following code after running code in example 2. 

```msf
z = zeros(size(x)); # set z all to 0
figure;
surf(x, y, z, E);
xlabel('x');
ylabel('y');
title('Gaussian-surf');
```
![surf_example_four_parameter.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example_four_parameter.png)

Example 4:

Generally, the surf function uses three inputs enough, but when drawing a radiation map, all 4 parameters needed.
Draw radiation map using surf function.
```msf
# prepare E data in Cartesian coordinate system
x0 = linspace(-2, 2, 200);
y0 = linspace(-2, 2, 200);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2);
E = exp(-(d).^2); # 2D Gaussian distribution

# when in spherical coordinate system
E_size = size(E);
numv = E_size(1);
numt = E_size(2);

theta = linspace(0, pi, numv);   # theta [0, pi]
phi = linspace(0, 2*pi, numt);   # phi [0, 2*pi]
[T,U] = meshgrid(phi, theta);

# convert spherical coordinate theta,phi,r to Cartesian coordinate x,y,z  
X = sin(U).*cos(T);
Y = sin(U).*sin(T);
Z = cos(U);

# surf draw
figure;
surf(X, Y, Z, abs(E));
title('surf-radiation pattern_1');


X = sin(U).*cos(T).*abs(E);
Y = sin(U).*sin(T).*abs(E);
Z = cos(U).*abs(E);


figure();
surf(X, Y, Z, abs(E));
title('surf-radiation pattern_2');
```

Result :
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example3_radiation_1.png)

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example3_radiation_2.png)
