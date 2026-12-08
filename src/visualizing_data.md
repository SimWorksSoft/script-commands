---
title: Data Visualization
description: This section introduces the functions providing various kinds of methods to visualize data. 
keywords: Data visualization,Plot figure,Image,Graphics,Surf,Vectorplot,Smith chart,Add xlabel,Set ylabel,Close all
businessId: Script-Commands_data-visualization
language: en-US 
sort: 24
published: true
date: 2024-03-08T01:49:00.312Z
tags: visualizingdata
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

**This section introduces the functions providing various kinds of methods to visualize  data.**

# Graphics

## visualize
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sends data to the visualizer.

**Syntax**
|Code|Function|
|:---|:---|
|`visualize(E)`|Plots the dataset E in the Visualizer. |
|`visualize(E,H)`|Sends the dataset E and H to the Visualizer. |

 **See also**
 add2visualizer

## add2visualizer
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Adds data to an existing visualizer.

**Syntax**
|Code|Function|
|:---|:---|
|`add2visualizer( dataset, visualizer number )`|This command adds data to an existing visualizer. If there is no visualizer corresponding to the visualizer number, then the command is ignored. |

**Example**
This example creates a 3D dataset of random numbers and plots it in the visualizer. An additional dataset is created and added to the visualizer using add2visualizer.
```msf
nPts = 10;
x = 1:nPts;
y = 1:nPts;
z = 1:nPts;
visualize(x);
data=rand(nPts,nPts,nPts);
dataset = matrixdataset("dataset");
dataset.addparameter("x",x);
dataset.addparameter("y",y);
dataset.addparameter("z",z);
dataset.addattribute("data",data);
visualize(dataset);
dataset2 = matrixdataset("dataset2");
dataset2.addparameter("x",x);
dataset2.addparameter("y",y);
dataset2.addparameter("z",z);
dataset2.addattribute("data",data+10);
add2visualizer(dataset2,2);
```

Result:
![visualize](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_visualize.png)

![add2visualizer](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_add2visualizer.png)
 **See also**
 visualize

## plot 
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Plots a 2D line plot according to the designated data.

**Syntax**
|Code|Function|
|:---|:---|
|`plot(X, Y);`|Plots a 2D figure according to the data *X*, *Y*.|
|`plot(X, Y, 'line_type');`|Plots a 2D figure with specified line style, marker and color designated by *'line_type'* according to the data *X*, *Y*. |
|`plot(X1, Y1, ..., Xn, Yn);` or `plot(X1, Y1, linespec1, ..., Xn, Yn, linespecn);`|Plots multiple curves in one command. The first syntax takes paired X and Y axis data as inputs, plotting all these datasets sequentially on the same figure. The second syntax allows you to customize properties like line style, color, and marker type for each individual line. |


There are the line styles, markers and colors that can be used:

(1) line styles:

|Code|Line Style|Display|
|:---|:---|:---|
|`'-'`| solid line style|![solid_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/solid_line_style.png)|
|`'--'`| dashed line style |![dash_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/dash_line_style.png)|
|`':'`| dotted line style|![dot_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/dot_line_style.png)|
|`'-.'`| dash-dot line style|![dashdot_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/dashdot_line_style.png)|

(2) line markers:

|Code|Marker|Display|
|:---|:---|:---:|
|`'+'`|plus  marker|![ssplus.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssplus.png)|
|`'o'`|circle  marker|![sscircle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sscircle.png)|
|`'*'`|star marker|![ssstar.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssstar.png)|
|`'.'`|dot marker|![ssdot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssdot.png)|
|`'x'`|cross marker|![sscross.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sscross.png)|
|`'s'`|square marker|![sssquare.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sssquare.png)|
|`'d'`|diamond marker|![ssdiamond.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssdiamond.png)|
|`'^'`|upward triangle marker|![ssuptriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssuptriangle.png)|
|`'v'`|downward triangle marker| ![ssdowntriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssdowntriangle.png)|
|`'<'`|leftward triangle marker| ![sslefttriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sslefttriangle.png)|
|`'>'`|rightward triangle marker| ![ssrighttriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssrighttriangle.png)|
|`'p'`|pentagram marker|![sspentagram.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sspentagram.png)|
|`'h'`|hexagram marker|![sshexagram.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sshexagram.png)|


(3) line colors:
|Code|	Color|Display|
|:---|:---|:---|
|`'k'`| black|![black_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/black_color.png)|
|`'r'`| red |![red_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/red_color.png) |
|`'g'`| green|![green_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/green_color.png)  |
|`'b'`| blue |![blue_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/blue_color.png) |
|`'c'`| cyan | ![cyan_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/cyan_color.png) |
|`'m'`| magenta | ![magenta_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/magenta_color.png) |
|`'y'`| yellow | ![yellow_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/yellow_color.png) |
|`'w'`| white |![white_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/white_color.png) |

When no color is specified in the line specification, the plot automatically cycles through a set of 7 default colors in sequence, repeating the cycle for additional lines.

**Example**
Plot the sin function.
```msf
# prepare data
pi = 3.1415926;
x = linspace(0, 2*pi, 100);
y = sin(x); 

# plot sine function
figure; 
plot(x, y, 'r'); 
title('y=sinx');  
xlabel('x'); 
ylabel('y');  
```
Result:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/plot_example_sine_function.png)

**See also**
figure

## plotyy
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Creates 2D line plots with two y-axes.

**Syntax**
|Code|Function|
|:---|:---|
|`plotyy(x1, y1, x2, y2);`|Plots y1 versus x1 with y-axis labeling on the left and plots y2 versus x2 with y-axis labeling on the right. |
|`plotyy(x1, y1, x2, y2, 'line_type_1', 'line_type_2');`|Plots y1 versus x1 with y-axis labeling on the left and plots y2 versus x2 with y-axis labeling on the right with designated line type. |

**Example**

```msf
x=linspace(pi, 3*pi);
y1 = sin(x);
y2 = log(x);

figure;
plotyy(x, y1, x, y2, '*r', 'ob');
xlabel('x');
ylabel('y1');
ylabel2('y2');
```

Result:
![plotyy_example_label_y1_y2.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/plotyy_example_label_y1_y2.png)
 **See also**
 plot

## image
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Draws an image according to the designated data. 

**Syntax**
|Code|Function|
|:---|:---|
|`image(z);`|Draws an image according to the designated data *z*. |
|`image(x, y, z);`|Draws an image according to the designated data *z* versus *x*, *y*. |


**Example**
Show the 2D Gaussian distribution using image function.
```msf
# prepare data
x0 = linspace(-2, 2, 500);
y0 = linspace(-2, 2, 500);
[x,y] = meshgrid(x0, y0);
d = sqrt(x.^2 + y.^2);
E = exp(-(d).^2); # 2D Gaussian distribution

# show image
figure;
image(x0, y0, E);
xlabel('x');
ylabel('y');
title('2D Gaussian');
```
Result:
![image_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/image_example.png)

**See also**
figure, plot


## surf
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

## mesh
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
surf

## vectorplot
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Creates a vector plot by axis and data (like E field).

**Syntax**
|Code|Function|
|:---|:---|
|`vectorplot(x, y, z, Ex, Ey, Ez)`|Creates a vector plot. The parameters *x, y, z*  are coordinate vector arrays to set coordinate axis range respectively. The parameters *Ex, Ey, Ez* are field component matrices, whose dimensions are the same as ndgrid (*x, y, z*). |

**Example**
```msf
x = linspace(1, 8, 30);
y = linspace(1, 9, 40);
z = linspace(1, 10, 50);
[Ex, Ey, Ez] = ndgrid(x, y, z); # x,y,z determine the dimensions of Ex, Ey, EZ

Ez = Ex.^2+Ey.^2;               # set E field

figure; 
vectorplot(x, y, z, Ex, Ey, Ez);

```
Result:

![vectorplot_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/vectorplot_example.png)

**See also**
surf, mesh, surfsph

## polar
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Plots graph in polar coordinates.

**Syntax**
|Code|Function|
|:---|:---|
|`polar(theta, r);`|Plots *r* versus *theta* in polar coordinates.|
|`polar(theta, r, 'line_type');`|Plots *r* versus *theta*  with specified line style, marker and color designated by *'line_type'* in polar coordinates.|

**Example**

```msf
theta = linspace(0, 2*pi, 1000);
r = sin(2*theta).*cos(2*theta);

figure;
polar(theta, r, 'b');

```
Result:
![polar_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/polar_example.png)

**See also**
rlim

## smithchart
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Plots Smith chart.


**Syntax**
|Code|Function|
|:---|:---|
|`smithchart(Z);`|Plots a Smith chart according to the data *Z* .|
|`smithchart(Z, 'line_type');`|Plots a Smith chart with specified line style, marker and color designated by *'line_type'* according to the data *Z* . |
|`smithchart(Z, 'line_type', Z_norm);`|Plots a Smith chart with normalized impedance *Z_norm*. The default impedance used for normalization is 50 Ohms. |
|`smithchart(Z, 'line_type', Z_norm, equal_aspect_ratio);`|	Plots a Smith chart with normalized impedance *Z_norm* (The default impedance used for normalization is 50 Ohms) and equal aspect ratio *equal_aspect_ratio*. |


**Example**
Plots the Smith chart according to the Z data.
```msf
Z = 50*(3+1i*linspace(-50, 50, 101)); 

smithchart(Z, 'r');
```
Result:
![smithchart_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/smithchart_example.png)

**See also**
polar

## surfsph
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


```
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
surf, mesh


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








# Graphics Formatting

## figure
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Creates a new figure window.

**Syntax**
|Code|Function|
|:---|:---|
|`figure;`|Creates a new figure window using default property values. The resulting figure is the current figure. |
|`figure(id);`|Make the figure window whose id number is *id* as the current figure window and display it on the top of all other figures. If the designated figure window doesn't exist, then create a new window with the specified id number. |

**See also**
plot


## subplot
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Divides a single figure into multiple subareas and specifies the area where the graph will be drawn.

**Syntax**
|Code|Function|
|:---|:---|
|`subplot(m, n, index);`|Divides the current figure into an m * n grid of subplot areas, and then specifies the area to be used for drawing by the input parameter *index* . The index of subplot area starts at 1 in the first column of the first row and increases to the right. The index of the subplot area in the first column of the first row is 1, the index of the subplot area in the second column of the first row is 2, and so on. |


**Example**

This example aims to display four different functions in the same figure. For each function, the subplot function is used to designate the area where the function is to be plotted, after which the function is drawn.
 
```msf
x = linspace(-pi, pi, 1000);

figure;
subplot(2, 2, 1);
plot(x, sin(x));
xlabel('x');
ylabel('y');
title('y = sin(x)');

subplot(2, 2, 2);
plot(x, cos(x));
xlabel('x');
ylabel('y');
title('y = cos(x)');

subplot(2, 2, 3);
plot(x, atan(x));
xlabel('x');
ylabel('y');
title('y = arctan(x)');

subplot(2, 2, 4);
plot(x, exp(x));
xlabel('x');
ylabel('y');
title('y = exp(x)');

```
Result:

![subplot_example_202503171.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/subplot_example_202503171.png)

**See also**
figure, plot, image


## xlabel
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the label for x axis.

**Syntax**
|Code|Function|
|:---|:---|
|`xlabel('x_label');`|Sets the x axis label of current figure as *'x_label'* . |
|`xlabel(fig_id, 'x_label');`|Sets the x axis label of figure designated by *fig_id* as *'x_label'* . |

**Example**
Plots a sine function and sets the x axis label as 'x'.
```msf
# prepare data
pi = 3.1415926;
x = linspace(0, 2*pi, 100);
y = sin(x); 

# plot sine function
figure; 
plot(x, y, 'r');
xlabel('x');

```
Result :
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/xlabel_example.png)

**See also**
ylabel, title, figure, plot


## ylabel
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the label for y axis.

**Syntax**
|Code|Function|
|:---|:---|
|`ylabel('y_label');`|Sets the y axis label of current figure as *'y_label'*. |
|`ylabel(fig_id, 'y_label');`|Sets the y axis label of figure designated by *fig_id* as *'y_label'*. |

**Example**
Plots a sine function and sets the y axis label as 'y'.
```msf
# prepare data
pi = 3.1415926;
x = linspace(0, 2*pi, 100);
y = sin(x); 

# plot sine function
figure; 
plot(x, y, 'r');
ylabel('y');

```
Result :
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ylabel_example.png)


**See also**
ylabel, title, figure, plot



## title
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets title for the figure.


**Syntax**
|Code| Description|
|:---|:---|
|`title('fig_title');`|Sets title for current figure,|
|`title(fig_id, 'fig_title')`|Sets the title for the figure designated by *fig_id* .|


**Example**

```msf
figure;
plot(rand(1, 10));
title('rand plot');
```
Result:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/title_example_rand_plot.png)


**See also**
xlabel, ylabel, legend



## legend
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Adds a legend to a line plot.

**Syntax**
|Code| Description|
|:---|:---|
|`legend('legend1', 'legend2', ...,  'legendn' ); ` | Sets the legend labels for each line, each parameter is string.|
|`legend(legend_array);`|Sets the legend using a cell array or a character matrix.|

**Example**
Plot three different functions and add legend for them.

```msf
# prepare data
x = linspace(0,2*pi);
y1 = cos(x);
y2 = sin(2*x);
y3 = log(1+x);

# plot 
figure;
plot(x, y1);
holdon;
plot(x, y2);
holdon;
plot(x, y3)
xlabel('x');
ylabel('y');
legend('cos(x)', '1+sin(2x)', 'log(1+x)');
```
Result:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/legend_example_three_function.png)

Use cell to set legend.
```msf
# prepare data
x = linspace(0, 2*pi);
y1 = cos(x);
y2 = sin(2*x);
y3 = log(1+x); #log is the natural logarithm function.

# cell to set legend
legend_cell={'cos(x)','1+sin(2x)','log(1+x)'};

# plot 
figure;
plot(x, y1);
holdon;
plot(x, y2);
holdon;
plot(x, y3);
xlabel('x');
ylabel('y');
legend(legend_cell);

```
Result:
![legend_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/legend_example_using_cell.png)

**See also**
xlabel, ylabel

 

## xlim
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets x-axis limits, supports figure of `plot` and `image`.

**Syntax**
|Code| Description|
|:---|:---|
|`xlim(x_lim);`| Sets the x-axis limits  for the current figure with the specified number. The parameter *x_lim* must be a two-element vector of the form [x_min, x_max],  where x_max is a numeric value greater than x_min. | 
|`xlim(fig_id, x_lim);`|Sets the x-axis limits  for figure specified by *fig_id* with the specified number. | 

**Example**

```msf
x=linspace(1, 10, 100);
y=sin(x);

figure;
plot(x, y);
xlim([0, 11]);

```
Result:
![xlim_example_sine_plot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/xlim_example_sine_plot.png)

**See also**
ylim


## ylim
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets y-axis limits, supports figure of `plot` and `image`.

**Syntax**
|Code| Description|
|:---|:---|
|`ylim(y_lim);`| Sets the y-axis limits  for the current figure with the specified number. The parameter *y_lim* must be a two-element vector of the form [y_min, y_max],  where y_max is a numeric value greater than y_min.| 
|`ylim(fig_id, y_lim);`|Sets the y-axis limits  for figure specified by *fig_id* with the specified number. | 

**Example**

```msf
x=linspace(1, 10, 100);
y=sin(x);

figure;
plot(x, y);
ylim([-1, 1]);
xlabel('x');
ylabel('y');
```
Result:
![ylim_example_sine_plot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ylim_example_sine_plot.png)

**See also**
xlim



## y2lim
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets y2-axis limits, supports figure of `plot` and `image`.

**Syntax**
|Code| Function|
|:---|:---|
|`y2lim(y2_lim);`| Sets the y2-axis limits  for the current figure with the specified number. The parameter *y2_lim* must be a two-element vector of the form [y2_min,y2_max], where y2_max is a numeric value greater than y2_min. |
|`y2lim(fig_id, y2_lim);`| Sets the y2-axis limits for the figure with the specified number. |

**Example**

```msf
x=linspace(0.1, 2*pi, 100);
y1 = sin(x);
y2 = 10 + cos(x);

figure;
plotyy(x, y1, x, y2);
y2lim([8, 12]);
legend('y1', 'y2');
xlabel('x');
ylabel('y1');
ylabel2('y2');
```
Result:
![img/y2lim_example_y1_y2.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/y2lim_example_y1_y2.png)
**See also**
ylim, xlim


## ylabel2
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets label for second y axis.

**Syntax**
|Code|Description|
|:---|:---|
|`ylabel2('y2_label');`|Sets the y2 axis label of current figure as *'y2_label'*. |
|`ylabel2(fig_id, 'y2_label')`|Sets the y2 axis label of figure designated by *fig_id* as *'y2_label'*. |

**Example**

```msf
x=linspace(pi,3*pi);
y1 = sin(x);
y2 = log(x); # natural logarithm function

figure;
plotyy(x, y1, x, y2, '*r', 'ob');
ylabel('y');  # set y1 axis label
ylabel2('y2'); # set y2 axis label
xlabel('x');

```
Result:
![ylabel2_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ylabel2_example.png)

**See also**
xlabel



## rlim
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the r-axis limits, supports figure of `polar`. 

**Syntax**
|Code|Function|
|:---|:---|
|`rlim(r_lim);`| Sets the r-axis limits for the current polar figure with the specified number. The parameter *r_lim* must be a two-element vector of the form [r_min, r_max], where r_max is a numeric value greater than r_min. |
|`rlim(fig_id, r_lim);`|Sets r-axis limits for the  polar figure designated by *fig_id* with specified number. The parameter *r_lim* must be a two-element vector of the form [r_min, r_max], where r_max is a numeric value greater than r_min.  |
|`rlim('auto');`|Sets the r-axis limits back to the original values.|

**Example**
Create a polar plot and change the r-axis limits.

```msf 
phi = linspace(0, 2*pi, 500);
r = cos(3*phi);

figure;
polar(phi, r);
rlim([0, 2]);
```
Result:
![rlim_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/rlim_example.png)
  
 
**See also**
thetalim

## thetalim
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets theta-axis limits,supports figure of `polar`.

**Syntax**
|Code| Description|
|:---|:---|
|`thetalim(theta_lim);`|Sets theta-axis limits for the current polar figure with the specified number. The parameter *theta_lim* must be a two-element vector of the form [theta_min, theta_max], where theta_max is a numeric value greater than theta_min. |
|`thetalim(fig_id, theta_limit);`|Sets theta-axis limits for the  polar figure designated by *fig_id* with specified number. The parameter *theta_lim* must be a two-element vector of the form [theta_min, theta_max], where theta_max is a numeric value greater than theta_min.|
|`thetalim('auto');`|Sets the theta-axis limits back to the original values. |

**Example**
Create a polar plot and change the theta-axis limits.
```msf
phi = linspace(0, 2*pi, 500);
r = cos(3*phi);

figure;
polar(phi, r);
thetalim([0, 180]);

```

Result:
![thetalim_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/thetalim_example.png)

**See also**
rlim


## zlabel
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the z-axis label for `surf`, `surfsph`, `vectorplot` figure.

**Syntax**
|Code|Function|
|:---|:---|
|`zlabel('z_label');`|Sets the z-axis label of current `surf`, `surfsph` or `vectorplot` figure as *z_label*. |
|`zlabel(fig_id, 'z_label');`|Sets the z-axis label of `surf`, `surfsph` or `vectorplot` figure designated by *fig_id* as *z_label*. |

**Example**

```msf
# prepare data
a = 2;
b = 6*pi;
c = 3*pi;

u0 = linspace(0, b, 300);
v0 = linspace(0, c, 300);
[u,v] = meshgrid(u0,v0);

X = a.*(exp(u./b)-1).*cos(u).*(cos(v/2)).^2;
Y = a.*(1-exp(u./b)).*sin(u).*(cos(v/2)).^2;
Z = exp(u./b).*sin(v)-exp(u./c)-sin(v)+1;

# show image
figure();
surf(X, Y, Z, Z);
zlabel('hight');
title('sea shell');
```
Result:

![zlabel_example_sea_shell.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/zlabel_example_sea_shell.png)

**See also**
xlabel, ylabel


## holdon
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Maintains the plot in the current figure so that the new plot can be added to the current figure together.

**Syntax**
|Code| Function |
|:---|:---|
|`holdon;`|Maintains the plot in the current figure so that the new plot can be added to the current figure together.|

**See also**
holdoff


## holdoff
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Clears the plot in the current figure and reset the figure properties so that the new plot can be shown in the current figure alone.

**Syntax**
|Code| Function |
|:---|:---|
|`holdoff;`|Set the axes hold state off. Clears the existing plot in the current figure and resets the figure properties when drawing the new plot so that the new plot can be shown in the current figure alone.|

**See also**
holdon



## close
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Closes the specified figure window.

**Syntax**
|Code| Function |
|:---|:---|
|`close;`|Closes  the current figure window.|
|`close(id);`|Closes the figure window designated by *id* .|
 
**Example**
 
```msf
figure;
plot(rand(1,3));
close; # close current figure window
```
 
**See also**
closeall

## closeall
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Closes all  the figure windows.

 
**Syntax**
|Code| Function |
|:---|:---|
|`closeall;`|Closes all  the figure windows.|
 
 
**Example**
```msf
figure;
plot(rand(1,3));
 
figure;
plot(rand(1,3));
 
closeall; # close all the figure windows
```
 
 **See also**
 close









