---
title: mesh
description: Draws a 3D wireframe mesh plot.
keywords: mesh,Data Visualization,数据可视化
businessId: Script-Commands_mesh
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# mesh

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Draws a 3D wireframe mesh plot.

The syntax and usage of this function are similar to the `surf` function. The difference between them is the `mesh` function only draws wireframe mesh, not rendering the surface.

**Syntax**
|Code|Function|
|:---|:---|
|`mesh(x, y, z, F);`|Draws a 3D wireframe mesh plot. The *F* data is manifested by color, and the parameters *x*, *y*, *z* are the coordinate data. The parameters *x*, *y* can be vectors or matrices but *z* must be a matrix with the same dimensions as *F*. The `mesh` function first draws the wireframe mesh using x, y, z, then renders the color of each point on the mesh according to the matrix *F*. |
|`mesh(x, y, F);`|Draws a 3D wireframe mesh plot. The parameters *x*, *y* can be vectors or matrices. This is equivalent to `mesh(x, y, F, F)`. |
|`mesh(F);`|Draws a 3D wireframe mesh plot. The x and y coordinates are the column and row indices of the elements in *F* respectively. The *F* is also used to render the colors of the points in the mesh. |

**Example**

Example 1:

The `mesh` function uses the first three parameters x0, y0, G to draw the wireframe mesh and the fourth parameter to determine the color of each point on the mesh. 

```msf
# prepare data
x0 = linspace(-2, 2, 50);
y0 = linspace(-2, 2, 50);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2); # for the convenience of multiplying factor in some cases
G = exp(-(d).^2); # 2D Gaussian distribution


# the color (also value) matrix is G
figure;
mesh(x0,y0,G,G);
xlabel('x');
ylabel('y');
title('Gaussian-mesh: color matrix is G');


# the color (also value) matrix is -G
figure;
mesh(x0,y0,G,-G);
xlabel('x');
ylabel('y');
title('Gaussian-mesh: color matrix is -G');
```

Result:

![mesh_example1_ColorMatrixG.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/mesh_example1_ColorMatrixG.png)

![mesh_example1_ColorMatrixNegativeG.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/mesh_example1_ColorMatrixNegativeG.png)

Example 2:

```msf

x0 = linspace(-2, 2, 50);
y0 = linspace(-2, 2, 50);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2);
E = exp(-(d).^2); # 2D Gaussian distribution

# show image
figure();
mesh(x0, y0, E);
xlabel('x');
ylabel('y');
title('Gaussian-mesh');
```
Result:
![mesh_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/mesh_example.png)

**See also**
[`surf`](surf.md)
