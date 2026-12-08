---
title: Functions
description: The section introduces the function, including user-defined functions and advanced built-in analysis functions used to process the complicated physical problems.
keywords: User-defined function,Analysis function,Farfield,Farfieldeql,Function handle,Chromaticity,Chromaticity function,Chromatchuv 
businessId: Script-Commands_functions
language: en-US
sort: 262
published: true
date: 2024-03-04T08:43:58.799Z
tags: analysis_functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

**The section introduces the function, including user-defined functions and advanced built-in analysis functions used to process the complicated physical problems.**

# User functions
Script library allows users to define their own script functions to implement advanced operations conveniently and make code more reusable, maintainable, and understandable. Furthermore, script library also provides various useful operations on user-defined functions.

## user function
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Use the `function` command to create your own script functions, which allows you to write more reusable, maintainable, and understandable code. User-defined functions support arbitrary input and output variables.


**Syntax**
*Declaration:*

|Code|Function|
|:---|:---|
|`function [y_1, y_2, ... , y_n ] = usr_func(x_1, x_2, ... , x_m)`|Declares a function named *'usr_func'* . The *x_1, x_2, ..., x_m* are input variables and *y_1, y_2, ..., y_n* are output variables.|
|`function usr_func(x)`|If there is no output, this format can be used.|
|`function [] = usr_func(x)`|If there is no output, this format can be used.|

*Definition:*

The detailed definition of the user function is as follows. The *x_1, x_2, ..., x_m* are input variables and *y_1, y_2, ..., y_n* are output variables. 
```msf
function [y_1, y_2, ... , y_n ] = usr_func(x_1, x_2, ..., x_m)
    
    statements;

end
```

> **Name** Valid function names follow the same rules as variable names. They must consist of letters, digits, or underscore characters(_). The function's name is arbitrary, but it cannot be the same name as the built-in functions.

*Call:* 
When calling the function, use the function's name.
*Scope:* 
The scope of the user function is global generally; when defining a static function, the function's scope is limited to the file.
*Save:*
When saving the function, the file's name and function's name are independent (recommended to be consistent), which is different from MATLAB.
*Load:*
When using `load` to load the function, use the full path of the file.


**Example**

Example 1:
Define a function to add two numbers.

```msf
function y=add(a,b)
    y=a+b;
end
```
Example 2:

Functions can also be nested into other function definitions. The following example shows using an add function to create another add function with 4 input arguments:
```msf
function y=add(a,b)
    y=a+b;
end
function y=add4(a,b,c,d)
    y=add(add(a,b),add(c,d));
end
```

Note that the function "add" needs to be defined in the global scope, and it won't be recognized if it is defined inside the "add4" function. The following definitions of the functions will give an error:

```msf
function y=add4(a,b,c,d)
    function y=add(a,b)
        y=a+b;
    end
    y=add(add(a,b),add(c,d));
end
```
Result:
```
function decl not allowed inside function 
on line: 2,
```


Example 3:
Save and load user function.
Step 1: Suppose the following function is saved in 'D:/myfunction.msf'.
```msf
function y=add(a,b)
    y=a+b;
end;
```
Step 2: Load the file that contains the functions to add your functions into the script interpreter. Once the functions are added, they can be used in subsequent commands.
```msf
load('D:/myfunction.msf');
a = 1;
b = 3;
add(a,b)

```
Result: 
```
val =
             4

```

**See also**
load, save, nargin, nargout

## nargin
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the number of input parameters that are given in the call currently of the specified function.
This function can only be used in a function body.


**Syntax**
|Code|Function|
|:---|:---|
|`nargin`|Returns the number of input parameters that are given in the call currently of the specified function.|

**Example**
``` msf
function fun(a,b,c)
    'nargin is:'
    nargin
end;

fun(1)
        
fun(1, 2)
        
```
Result:
```msf
val =
nargin is:  
val =
             1
val =
nargin is:  
val =
             2
```

**See also**
nargout



## nargout
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the number of output parameters in the call currently of the specified function.
This function can only be used in a function body.

**Syntax**
|Code|Function|
|:---|:---|
|`nargout`|Returns the number of output parameters in the call currently of the specified function.|

**Example**
```msf
function [ b, c] = fun()
   
    b = 2;
    c = 3;
    'nargout is:'
    nargout

end;


[b, c] = fun();

```

Result:
 ```msf
 val =
nargout is:  
val =
             2
 
```
**See also**
nargin


## clearfunctions
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Clears the designated user function.

**Syntax**
|Code|Function|
|:---|:---|
|`clearfunctions;`|Clears all the user functions.|
|`clearfunctions('user_function_name');`|Clears the user function named *'user_function_name'*.|

**Example**
```msf
function y = add(a, b)
    y = a + b;
end;

function y = add3(a, b, c)
    y = a + b + c;
end;

clearfunctions('add');
```
**See also**
clear


## function handle
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
A function handle is a variable that links function. It finds the corresponding function according to the function name. You can understand it as a shortcut for function variable.


**Syntax**

|Code|Function|
|:---|:---|
|`f = @myfunction;`|Creates a handle for the function named *myfunction* by adding an `@` symbol before the function name.|


> @ can be followed by function or undefined variable, but cannot be used on a defined variable, see the following example to understand this.

```msf
>a = 2
           2  

>@a

    'a' was previously used as a variable,conflicting with its use here as the name of a function

    on line: 1

```
**Example**

You call a function using a handle the same way you call the function directly. For example, suppose that you have a function named computeSquare, defined as:
```msf
function y = computeSquare(x)
    y = x.^2;
end
```

Create a handle and call the function to compute the square of four.
```msf
f = @computeSquare;
a = 4;
b = f(a)   
```

Result:
```
computeSquare =
	<user-function>
b =
            16
```

If the function does not require any inputs, then you can call the function with empty parentheses, such as
```msf
h = @rand;

h()
```
Result:

```
val =
   0.647483885	
```

Without the parentheses, it represents the function handle itself.
```msf
h = @clearall
h
```
Result:
```
function_handle with value:
@clearall
```
# Built-in functions
## far-field analysis

The far field functions involve `farfieldeql`, `farfieldeql2d` and `farfieldeqlprepareneardata`, which can be conveniently used to implement far field projection in different physical situations.


### farfieldeqlprepareneardata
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

where $N$, $L$ are auxiliary functions， defined as：

$$
 \tag{2} \begin{cases}     
    \vec{N}(\theta, \phi) = \oiint \vec{J_s}e^{-jkr'cos\psi}ds'\\
    \vec{L}(\theta, \phi) = \oiint \vec{M_s} e^{-jkr'cos \psi}ds'
 \end{cases} 
$$

where $J_s$, $M_s$ are surface currents and surface magnetic currents, defined as：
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
farfieldeql, farfieldeql2d


### farfieldeql
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
`farfieldeql` projects any surface fields from the pre-defined monitors to a series of points defined by vector lists. The X/Y/Z coordinates of each evaluation point are taken element-by-element from the vector lists. This command returns three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system. This function can be used both in 2D and 3D simulation.


**Syntax**
|Code|Function|
|:---|:---|
|`[Ex, Ey, Ez] = farfieldeql(z, x, 0, nearfield, index_n2f);`|Returns the far field projection including three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system, which can be used in 2D simulation. The size of each component is determined by the length of *z*, *x* vector. |
|`[Ex, Ey, Ez] = farfieldeql(x, y, z, nearfield, index_n2f);`|Returns the far field projection including three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system, which can be used in 3D simulation. The size of each component is determined by the length of *x*, *y*, *z* vector.|


The meanings of the parameters in the above tabulation are illustrated as following:


|name|type|default|description|
|:---|:---|:---|:---|
|x|vector|-|The x coordinates of the grid points where far field is calculated. Column vector is recommended. The length of X is L or 1.|
|y|vector|-|The y coordinates of the grid points where far field is calculated. Column vector is recommended. The length of Y is L or 1.|
|z|vector|-|The z coordinates of the grid points where far field is calculated. Column vector is recommended. The length of Z is L or 1.|
|nearfield|struct|-|The near field data prepared for far field projection  from the `farfieldeqlprepareneardata` function.|
|index_n2f|num|1 (optional)|The background refractive index of the transmission process from near-field to far-field.|

**Compare between farfieldeql and farfieldeql2d**

Definition of far-field projection space and selection of simulation space：

|-|2D simulation|3D simulation|
|:-:|:-:|:-:|
|1D projection|`farfieldeql`|`farfieldeql`|
|2D projection|`farfieldeql2d`|`farfieldeql2d`|
|3D projection|-|`farfieldeql`|


> Notice: the $E^{ff}(E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff})$ is the exact result, but the scatter's far field should sum all monitors' projections over the "closed box" or far field analysis group.  


**Example**

```msf
# define phi in dashboard
phi = linspace(0, 360, 180);
# 3D simulation of 1D farfield
# define the projection plane
x = -sind(phi);
y = cosd(phi);
z = 0;
# calculate far field
myname = "FDTD::far field from a closed box::xp";
nearfield = farfieldeqlprepareneardata(myname);
[Ex_xp, Ey_xp, Ez_xp] = farfieldeql(x, y, z,nearfield);
# show the far field
figure;
polar(phi*pi/180, abs(Ex_xp),'b');
figure;
polar(phi*pi/180, abs(Ey_xp),'b');
figure;
polar(phi*pi/180, abs(Ez_xp),'b');
```

Result:
abs(Ex_xp):
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_example_Ex.png)

abs(Ey_xp):
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_example_Ey.png)

abs(Ez_xp):
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_example_Ez.png)


**See also**
farfieldeqlprepareneardata, farfieldeql2d

### farfieldeql2d
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
`farfieldeql2d` projects any surface fields from the pre-defined monitors to a series of points defined by vector lists. The X/Y/Z coordinates of each evaluatation point are generated from the vector lists as the 2D/3D grid coordinates. This command returns three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system. This function can be used both in 2D and 3D simulation.
Calculate the far field projection on 2D projection surface.


**Syntax**
|Code|Function|
|:---|:---|
|`[Ex, Ey, Ez] = farfieldeql2d(z, x, 0, nearfield, index_n2f);`|Returns the far field projection including three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system, which can be used in 2D simulation. The size of each component is determined by the length of *z*, *x* vector.|
|`[Ex, Ey, Ez] = farfieldeql2d(x, y, z, nearfield, index_n2f);`|Returns the far field projection including three electric field components $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$ in Cartesian coordinate system, which can be used in 3D simulation. The size of each component is determined by the length of *x*, *y*, *z* vector.|


The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|x|vector|-|The x coordinates of the grid points where far field is calculated. Column vector is recommended. The length of X is M or 1.|
|y|vector|-|The y coordinates of the grid points where far field is calculated. Column vector is recommended. The length of Y is N or 1.|
|z|vector|-|The z coordinates of the grid points where far field is calculated. Column vector is recommended. The length of Z is P or 1.|
|nearfield|struct|-|The near field data prepared for far field projection  from the `farfieldeqlprepareneardata` function.|
|index_n2f|num|1 (optional)|The background refractive index of the transmission process from near-field to far-field.|

**Example**

```msf
# 2D simulation of 2D farfield
# define the projection plane
z = linspace(-1, 1, 72);
x = linspace(-1, 1, 70);
y = 0;

# calculate farfield
myname = "FDTD::far field from a closed box::zp";
nearfield = farfieldeqlprepareneardata(myname);
[Ez_xp, Ex_xp, Ey_xp] = farfieldeql2d(z, x, 0, nearfield);

# show the far field
figure;
image(x, z, abs(Ex_xp));
figure;
image(x, z, abs(Ey_xp));
figure;
image(x, z, abs(Ez_xp));
```

Result:

Ex_xp:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield2d_example_Ex.png)

Ey_xp:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield2d_example_Ey.png)

Ez_xp:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield2d_example_Ez.png)


**Reference**
C. A. Balanis, Antenna Theory and Design, 4th Edition. John Wiley & Sons , 2016.

**See also**
farfieldeqlprepareneardata, farfieldeql

## far-field angular spectrum method
The far-field angular spectrum method functions involve `farfieldas` and `farfieldpolar`, which can quickly obtain the far field projection in Cartesian and spherical coordinate systems.
### farfieldas
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Returns far fields decomposed into plane wave spectrum (or Fourier series). In a 3D simulation, the far field is projected to a 1-meter hemisphere, while in a 2D simulation, it is projected to a 1-meter semicircular ring.

**Syntax**

|Code|Function|
|:---|:---|
|`[Exfm, Eyfm, Ezfm] = farfieldas(myname, lambda_i, index, k_num1, k_num2);`|Projecting the given FDFP monitor to the far field, where `index` specifies the refractive index at the location of the FDFP monitor. Returns the far field projection including three electric field components $E_x^{fm}, E_y^{fm}, E_z^{fm}$ in Cartesian coordinate system, which can be used in 3D simulation. This returns an $N \times M$ matrix if 1 wavelength point is projected, or a $N \times M \times P$ matrix if more than 1 wavelength point is projected, where $N$ and $M$ correspond to the resolution of the projection (k_num1, and k_num2), and $P$ corresponds to the number of frequency points projected.|
|`[Exfm, Eyfm, Ezfm] = farfieldas(myname, lambda_i, index, k_num1 );`|Projecting the given FDFP monitor to the far field, where `index` specifies the refractive index at the location of the FDFP monitor. Returns the far field projection including three electric field components $E_x^{fm}, E_y^{fm}, E_z^{fm}$ in Cartesian coordinate system, which can be used in 2D simulation. The result is an $N \times M$ matrix where the first dimension is the resolution of the far field projection, and the second dimension is the number of wavelength points projected.|

The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|myname|string|--|the name of the FDFP monitor|
|lambda_i|vector|1|the serial number of wavelength points|
|index|number|1|the index at the FDFP monitor center|
|k_num1|number|200(3D), 1000(2D)|the number of samples of kx|
|k_num2|number|200(3D)|the number of samples of ky|

**Example**

This example demonstrates how to calculate the far field of a 3D monitor. The electric field intensity $|E|^2$ is used to represent far field results.

```msf
# 3D simulation
# 1m far-field hemisphere
k_num1 = 200;
k_num2 = 200;
ux = linspace(-1,1,k_num1);
uy = linspace(-1,1,k_num2);

myname = "FDTD::field";
[Exfm, Eyfm, Ezfm] = farfieldas(myname, 1, 1, k_num1, k_num2);
E2 = abs(Exfm).^2 + abs(Eyfm).^2 + abs(Ezfm).^2;
image(ux, uy, E2);
```

$|E|^2$:

![E2](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldas_E2.png)

**See also**

farfieldeql, farfieldeql2d

### farfieldpolar
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Returns far fields in a spherical coordinate system that is decomposed into plane wave spectrum (or Fourier series) in 2D or 3D simulation. For 3D simulation, it returns $E_r, E_{\theta}, E_{\phi}$. For 2D simulation, it returns $E_r, E_{\theta}, E_z$.

**Syntax**

|Code|Function|
|:---|:---|
|`[Er, Eth, Ephi] = farfieldpolar(myname, lambda_i, index, k_num1, k_num2);`|Projecting the given FDFP monitor to the far field, where `index` specifies the refractive index at the location of the FDFP monitor. Returns the far field projection including three electric field components $E_r, E_{\theta}, E_{\phi}$ in spherical coordinate system, which can be used in 3D simulation. This returns an $N \times M$ matrix if 1 wavelength point is projected, or a $N \times M \times P$ matrix if more than 1 wavelength point is projected, where $N$ and $M$ correspond to the resolution of the projection (k_num1, and k_num2), and $P$ corresponds to the number of frequency points projected.|
|`[Er, Eth, Ez] = farfieldpolar(myname, lambda_i, index, k_num1);`|Projecting the given FDFP monitor to the far field, where `index` specifies the refractive index at the location of the FDFP monitor. Returns the far field projection including three electric field components $E_r, E_{\theta}, E_z$ in spherical coordinate system, which can be used in 2D simulation. The result is an $N \times M$ matrix where the first dimension is the resolution of the far field projection, and the second dimension is the number of wavelength points projected.|

**Example**

This example demonstrates how to calculate the far field of a specified monitor.

```msf
# 3D simulation
# 1m far-field hemisphere
k_num1 = 200;
k_num2 = 200;
ux = linspace(-1, 1, k_num1);
uy = linspace(-1, 1, k_num2);

myname = "FDTD::field";
[Er, Eth, Ephi] = farfieldpolar(myname, 1, 1, k_num1, k_num2);
figure;
image(ux, uy, abs(Er));
figure;
image(ux, uy, abs(Eth));
figure;
image(ux, uy, abs(Ephi));
```
abs(Er):

![Er](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldpolar_Er.png)

abs(Eth):

![Eth](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldpolar_Eth.png)

abs(Ephi):

![Ephi](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldpolar_Ephi.png)

**See also**
farfieldas

### farfield2dintegrate
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Calculate the integration of far-field projection over a certain range of theta in 2D simulation.

**Syntax**

|Code|Function|
|:---|:---|
|`E2_integrate = farfield2dintegrate(E2, theta, theta0, halfangle)`|Returns the integration of far-field projection over a certain range of theta in 2D simulation.|

The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|E2|matrix|--|The electric field intensity from farfieldas in 2D simulation.|
|theta|vector|--|The projection angle of the far-field semicircular ring.|
|theta0|num|0|Center angle of the integration range. Theta0 should be between -90 to 90 degrees.|
|halfangle|num|90|Half angle width of the integration range. Halfangle should be between 0 to 90 degrees.|

> Notice: While the angles are provided in degrees, the actual integration is executed in radians.

**Example**

```msf
k_num = 1000;
ut = linspace(-1, 1, k_num);
myname = "FDTD::field";
[Exfm, Eyfm, Ezfm] = farfieldas(myname, 1, 1, k_num);
E2 = abs(Exfm).^2 + abs(Eyfm).^2 + abs(Ezfm).^2;
theta=asind(ut);
E2_integrate = farfield2dintegrate(E2, theta, 0, 90)
```
Result:
```msf
E2_integrate = 2.29694839e-06
```
**Reference**
Allen Taflove, Computational Electromagnetics: The Finite-Difference Time-Domain Method. Boston: Artech House, 2005.

## grating analysis
The grating functions involve `grating`、 `gratingvector`、`gratingpolar`、`gratingorder`、`gratingperiod`、`gratingu` and `gratingordercount`, which can be conveniently used to calculate the far-field  from a periodic grating structure.
If your structure is not periodic, see the far-field analysis.

### grating
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
Returns the fraction of transmitted power to each physical grating orders for a given simulation. Results are normalized such that the sum of all the orders is equal to 1. To convert these values into fractions of the source power, multiply by the transmittance of the monitor.

3D simulations: Data is returned in a $N \times M \times P$ matrix where $N$, $M$ are the number of grating orders, and $P$ is the number of frequency points.

2D simulations: Data is returned in a $N \times P$ matrix where $N$ is the number of grating orders, and $P$ is the number of frequency points.

**Syntax**
|Code|Function|
|:----------------------------------:|:----------------------------------:|
|`G=grating(myname,K,f_ind,index);`|Returns the strength of all physical grating orders from FDFP monitor named "myname".|

The meanings of the parameters in the above tabulation are illustrated as following:
|name|type|default|description|
|:----:|:----:|:----:|:----:|
|mname|string|-|The name of the FDFP monitor|
|K|vector|[0,0,0]|The Bloch vector of the injected source|
|f_ind|vector|The index of the frequency point with the highest number of grating orders|The index of the desired frequency point. This can be a single number or a vector.|
|index|number|The background index|The index of the material to use for the projection|

The following table summarizes how to interpret the coordinate vector properties for various monitor orientations.
|Monitor orientation|Monitor surface normal|first dimension|2nd dimension|
|:----:|:----:|:----:|:----:|
|XY plane|Z|x axis|y axis|
|XZ plane|Y|x axis|z axis|
|YZ plane|X|y axis|z axis|

**Example**
```msf
mname = "FDTD::trans";
K = [0,0,0];
f_index = 1;
[n,m] = gratingorder(mname,K,f_index);# grating order numbers
[~,u1,u2] = gratingu(mname,K,f_index);# grating unit vectors
G = grating(mname,K,f_index);         # power to each order (fraction of transmitted power)
T = real(getdata(mname,"T","T"));     # total power transmitted through monitor (fraction of source power)

figure;
image(n,m,G');
xlabel("n");
ylabel("m");
title("Grating order strength");

figure;
image(n,m,(G.*T(f_index))');
xlabel("n");
ylabel("m");
title("Grating strength normalized to source power");
```

Result:

![grating_result](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/User_function_grating_result.png)
![grating_result_normalized_to_source_power](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/User_function_grating_result_normalized_to_source_power.png)

**See also**
gratingvector, gratingpolar, gratingorder, gratingu, gratingperiod, gratingordercount

### gratingvector
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
Returns the relative strength of all physical grating orders where vector field information is returned in Cartesian coordinates. This is useful when studying the polarization effects. The data is normalized such that the sum of $|Ex|^2+|Ey|^2+|Ez|^2$ over all grating orders equals 1. 

**Syntax**
|Code|Function|
|:----------------------------------:|:----------------------------------:|
|`[Ex,Ey,Ez]=gratingvector(myname,K,f_ind,index);`|Returns the strength of all physical grating orders from FDFP monitor named "myname". Output is in Cartesian coordinates.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**
```msf
mname = "FDTD::trans";
K = [0,0,0];
f_index = 1;
[Ex,Ey,Ez] = gratingvector(mname,K,f_index)
G = grating(mname,K,f_index)
abs(Ex).^2+abs(Ey).^2+abs(Ez).^2 # gratingvector gives the same result as the grating function
                                 # when we calculate |Ex|^2+|Ey|^2+ |Ez|^2.
```

Result:

```msf
Ex =
   0.0472510232 +0.0842199759i
   0.0517839815 -  0.57081118i
    0.261147775 - 0.235296591i
   0.0517839815 -  0.57081118i
   0.0472510232 +0.0842199759i

Ey =
              0 +           0i
              0 +           0i
              0 +           0i
              0 +           0i
              0 +           0i

Ez =
  -0.0814970775 -    0.144839i
  -0.0249681964 + 0.268593577i
-5.29711237e-17 -3.97206664e-17i
   0.0249681964 - 0.268593577i
   0.0814970775 +    0.144839i
G =
  0.0369457731
   0.401272904
   0.123562646
   0.401272904
  0.0369457731
val =
  0.0369457731
   0.401272904
   0.123562646
   0.401272904
  0.0369457731
```
**See also**
grating, gratingpolar, gratingorder, gratingu, gratingperiod, gratingordercount

### gratingpolar
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
Returns the relative strength of all physical grating orders where vector field information is returned in spherical coordinates. This is useful when studying the polarization effects. The data is normalized such that the sum of $|E_r|^2+|E_{\theta}|^2+|E_{\phi}|^2$ over all grating orders equals 1. 

**Syntax**
|Code|Function|
|:----------------------------------:|:----------------------------------:|
|`[Er,Et,Ep]=gratingpolar(myname,K,f_ind,index);`|Returns the strength of all physical grating orders from FDFP monitor named "myname". Output is in spherical coordinates.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**
```msf
mname = "FDTD::trans";
K = [0,0,0];
f_index = 1;
[Er,Et,Ep] = gratingpolar(mname,K,f_index)
G = grating(mname,K,f_index)
abs(Er).^2+abs(Et).^2+abs(Ep).^2 # gratingpolar gives the same result as the grating function
                                 # when we calculate |Er|^2+|Et|^2+ |Ep|^2.
```

Result:

```msf
Er =
  -0.0419574402 +0.0158414336i
    0.292753618 + 0.076306164i
5.80038415e-18 +1.77830992e-17i
   -0.292753618 - 0.076306164i
   0.0419574402 -0.0158414336i

Et =
 -0.0248656245 +0.00813802798i
    -0.24094981 -0.0631413769i
    0.817516808 - 0.138320454i
    -0.24094981 -0.0631413769i
 -0.0248656245 +0.00813802798i

Ep =
              0 +           0i
              0 +           0i
              0 +           0i
              0 +           0i
              0 +           0i
G =
 0.00269590458
   0.153570956
   0.687466279
   0.153570956
 0.00269590458
val =
 0.00269590458
   0.153570956
   0.687466279
   0.153570956
 0.00269590458
```
**See also**
grating, gratingvector, gratingorder, gratingu, gratingperiod, gratingordercount

### gratingorder
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the vector of the grating order numbers(i.e. zero order, first order). This function can be used both in 2D and 3D simulation. The "m" can only be returned in 3D simulation.

**Syntax**
|Code|Function|
|:----------------------------------:|:----------------------------------:|
|`n=gratingorder(myname,K,f_ind,index);`|Returns the vector of the grating order numbers for the first dimension. The "n" is returned in a $N\times P$ matrix where N is the number of grating orders, and P is the number of frequency points.|
|`[n,m]=gratingorder(myname,K,f_ind,index);`|Returns the vector of the grating order numbers for two dimensions. The "m" is returned in a $M\times P$ matrix where M is the number of grating orders, and P is the number of frequency points.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**
```msf
# 3D simulation 
myname="FDTD::trans";   # FDFP monitor name
K=[0,0,0];  #Bloch vector of the injected source
f_ind=1;    #the index of the desired frequency point
index=3.5;  #the index of the material to use for the projection
[n,m]=gratingorder(myname,K,f_ind,index)
```
Result:

```msf
n =
            -3
            -2
            -1
             0
             1
             2
             3

m =
            -3
            -2
            -1
             0
             1
             2
             3
```
**See also**
grating, gratingvector, gratingpolar, gratingu, gratingperiod, gratingordercount


### gratingu
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the angle vector of each grating order, in degrees, for 2D simulations. Or returns the grating order direction unit vectors(u1 and u2) for 3D simulation. 

**Syntax**

|Code|Function|
|:---|:---|
|`angle=gratingu(myname,K,f_ind,index);`|Returns the angle vector corresponding to the grating order numbers for the first dimension. The "angle" is returned in a $N\times P$ matrix where N is the number of grating orders, and P is the number of frequency points.|
|`[~,u1]=gratingu(myname,K,f_ind,index);`|Returns the direction unit vectors corresponding to the grating order for the first dimension. The "u1" is returned in a $N\times P$ matrix where N is the number of grating orders, and P is the number of frequency points.|
|`[~,~,u2]=gratingu(myname,K,f_ind,index);`|Returns the direction unit vectors corresponding to the grating order for the 2nd dimension. The "u2" is returned in a $M\times P$ matrix where M is the number of grating orders, and P is the number of frequency points.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**

```msf
myname="FDTD::trans";   # FDFP monitor name
K=[0,0,0];  #Bloch vector of the injected source
f_ind=3;    #the index of the desired frequency point
index=3.5;  #the index of the material to use for the projection
angle=gratingu(myname,K,f_ind,index)
[~,u1]=gratingu(myname,K,f_ind,index)
[~,~,u2]=gratingu(myname,K,f_ind,index)
```

Result
```msf
angle =
   -58.9972809
   -25.3769335
             0
    25.3769335
    58.9972809

u1 =
  -0.857142857
  -0.428571429
             0
   0.428571429
   0.857142857

u2 =
  -0.857142857
  -0.428571429
             0
   0.428571429
   0.857142857
```

**See also**
grating, gratingvector, gratingpolar, gratingorder, gratingperiod, gratingordercount

### gratingperiod
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the grating period (i.e. the simulation span) used in the grating calculations.

**Syntax**

|Code|Function|
|:---|:---|
|`d1=gratingperiod(myname);`|Returns the period for the first dimension(2D and 3D).|
|`[d1,d2]=gratingperiod(myname);`|Returns the period for the 1st and 2nd dimension(3D only).|

The meanings of the parameter in the above tabulation is illustrated as following:
|name|type|default|description|
|:---|:---|:---|:---|
|mname|string|-|The name of the FDFP monitor|

**Example**

```msf
[d1,d2]=gratingperiod(myname)
```
Result
```msf
d1 =
         2e-07

d2 =
         2e-07
```

**See also**
grating, gratingvector, gratingpolar, gratingorder, gratingu, gratingordercount

### gratingordercount
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the total number of supported grating numbers.

**Syntax**

|Code|Function|
|:---|:---|
|`Count=gratingordercount(myname,K,f_ind,index)`|Returns the total number of supported grating orders.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**

```msf
myname="FDTD::trans";   # FDFP monitor name
K=[0,0,0];  #Bloch vector of the injected source
f_ind=[1,2,3];    #the index of the desired frequency point
index=3.5;  #the index of the material to use for the projection
Count=gratingordercount(myname,K,f_ind,index)
```

Result
```msf
Count =
           145
            37
            21
```

**See also**
grating, gratingvector, gratingpolar, gratingorder, gratingu, gratingperiod

## Stack solver

The Stack solver functions include `stackrt`, `stackfield`, `stackdipole`, and `stackpurcell`.  
`stackrt` and `stackfield` are based on the transfer matrix method (TMM) for analyzing one-dimensional multilayer thin-film structures.  
In this method, each layer is represented by a transfer matrix, which depends on the layer's refractive index, thickness, and the incident angle.  
The overall transfer matrix is obtained by multiplying the matrices of all layers.  
Based on this overall matrix, `stackrt` calculates the reflectance and transmittance, while `stackfield` calculates the internal electric and magnetic field distributions.  
`stackdipole` and `stackpurcell` analytically calculate dipole emission in unpatterned multilayer stacks (for example OLED microcavity studies): `stackdipole` returns angular radiance, luminance, and CIE 1931 tristimulus values; `stackpurcell` returns the Purcell factor and far-field power density.  
The `stackrt` and `stackfield` functions support diagonal anisotropic layers or birefringent layers. `stackdipole` and `stackpurcell` support isotropic and z-birefringent ($n_x = n_y$) materials, coherent propagation, and lossless incoherent layers.

### stackrt
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Calculates the reflectance and transmittance of a plane wave incident upon a multilayer thin-film structure.  
The function returns the fraction of transmitted and reflected power (`Ts`, `Tp`, `Rs`, `Rp`), as well as the complex reflection and transmission coefficients (`ts`, `tp`, `rs`, `rp`), for both S and P polarizations.

**Syntax**

| Code | Function |
|:---|:---|
| `RT = stackrt(n, d, f);` | Calculates the reflectance and transmittance with default incident angle 0°. |
| `RT = stackrt(n, d, f, theta);` | Calculates the reflectance and transmittance with specified incident angles. |

The meanings of the parameters in the above tabulation are illustrated as following:

| name | type | default | description |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array |  | Refractive indices of each layer. For isotropic non-dispersive materials, `n` is an Nlayers $\times$ 1 vector. For isotropic dispersive materials, `n` is an Nlayers $\times$ Nfreqs matrix where rows correspond to layers and columns correspond to frequency points. For diagonal anisotropic materials: `n` can be Nlayers $\times$ 3 (non-dispersive) or Nlayers $\times$ Nfreqs $\times$ 3 (dispersive), where the third dimension of size 3 contains the diagonal components $[n_x, n_y, n_z]$ (with the constraint $n_x = n_y$); or Nlayers $\times$ 9 (non-dispersive) or Nlayers $\times$ Nfreqs $\times$ 9 (dispersive), where the third dimension of size 9 contains the flattened diagonal tensor in row-major order: $n_{11}, n_{21}, n_{31}, n_{12}, n_{22}, n_{32}, n_{13}, n_{23}, n_{33}$, requiring all off-diagonal components to be zero.|
| `d` | vector |  | Thickness of each layer in meters. The first and last elements should be 0, representing semi-infinite incident and substrate media. |
| `f` | vector |  | Frequency vector in Hz. Can be defined as $f = c / lambda$ . |
| `theta` | vector or scalar | 0 | Incident angle in degrees. |

The output `RT` is a dataset containing the following results:

| Output | Description |
|:---|:---|
| `RT.Rs`, `RT.Rp`, `RT.Ts`, `RT.Tp` | S/P polarization reflectance and transmittance (power ratios) |
| `RT.rs`, `RT.rp`, `RT.ts`, `RT.tp` | S/P polarization complex reflection and transmission coefficients — provided for isotropic and uniaxial anisotropic inputs (optical axis along z, $n_x = n_y$) |
| `RT.Rss`, `RT.Rpp`, `RT.Rsp`, `RT.Rps`, `RT.Tss`, `RT.Tpp`, `RT.Tsp`, `RT.Tps` | Cross‑polarization power coefficients — additionally provided for diagonal anisotropic inputs |
| `RT.rss`, `RT.rpp`, `RT.rsp`, `RT.rps`, `RT.tss`, `RT.tpp`, `RT.tsp`, `RT.tps` | Cross‑polarization complex coefficients — additionally provided for diagonal anisotropic inputs |
| `RT.f` | Frequency vector |
| `RT.lambda` | Wavelength vector in meters |
| `RT.theta` | Angle vector in degrees |

**Example**

**1** This example demonstrates a frequency sweep at normal incidence for a 3-layer film structure (air / SiO₂ / Si / substrate) over the wavelength range of 400 nm to 1000 nm.

```msf
c = 299792458;

Nfreqs = 100;
f = matrix(Nfreqs,1);
lambda_plot = matrix(Nfreqs,1);

for i = 1:Nfreqs
    lambda_i = 400e-9 + (1000e-9 - 400e-9)*(i-1)/(Nfreqs-1);
    f(i,1) = c/lambda_i;
    lambda_plot(i,1) = lambda_i*1e6;
end

n = [1; 1.5; 2.5; 1.5];
d = [0; 2.5e-6; 2.5e-6; 0];

RT = stackrt(n,d,f);
plot(lambda_plot, RT.Rs, 'r-', lambda_plot, RT.Rp, 'g-', lambda_plot, RT.Ts, 'b-', lambda_plot, RT.Tp, 'k-');
legend('Rs','Rp','Ts','Tp');
```

**2** This example demonstrates a frequency sweep for a single uniaxial anisotropic layer (optical axis along z) using the 9‑component diagonal tensor format.

```msf
clear;
clc;

c = 299792458;

N_layers = 3;
Nfreqs = 5;
f = matrix(Nfreqs,1);
lambda_plot = matrix(Nfreqs,1);
for i = 1:Nfreqs
    lambda_i = 400e-9 + (1000e-9 - 400e-9)*(i-1)/(Nfreqs-1);
    f(i,1) = c/lambda_i;
    lambda_plot(i,1) = lambda_i*1e6;
end

d = [0; 50e-7; 0]; # air / anisotropic slab / air

# 9-component diagonal tensor format (row-major order)
n = matrix(N_layers, Nfreqs, 9);

# Incidence medium
n(1, :, 1) = 1;
n(1, :, 5) = 1;
n(1, :, 9) = 1;

# Anisotropic layer
n(2, :, 1) = 2.1;   # n11 (nx)
n(2, :, 5) = 2.1;   # n22 (ny)
n(2, :, 9) = 2.5;   # n33 (nz)
# Off-diagonal components are zero by default

# Substrate medium
n(3, :, 1) = 1;
n(3, :, 5) = 1;
n(3, :, 9) = 1;

# For uniaxial (nx=ny), 3-component format [nx, ny, nz] can also be used:
# n = matrix(N_layers, Nfreqs, 3);
# n(1, :, :) = [1, 1, 1];
# n(2, :, :) = [2.1, 2.1, 2.5];
# n(3, :, :) = [1, 1, 1];

RT = stackrt(n, d, f);

figure;
plot(lambda_plot, RT.Rs, 'r-', lambda_plot, RT.Rp, 'g-', lambda_plot, RT.Ts, 'b-', lambda_plot, RT.Tp, 'k-');
legend('Rs','Rp','Ts','Tp');
```

**See also**

stackfield

### stackfield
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

stackrt

### stackdipole
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Analytically calculates angular radiance, luminance, and CIE 1931 tristimulus values for electric dipoles in an isotropic or z-birefringent planar multilayer stack. For unpatterned 1D stacks this approach is much more efficient than full-vector FDTD simulations.

**Syntax**

| Code | Function |
|:---|:---|
| `result = stackdipole(n, d, f, z, dipole_spec);` | Calculates dipole emission with default optional arguments. |
| `result = stackdipole(n, d, f, z, dipole_spec, orientation, res, direction, ef, st, rd);` | Calculates dipole emission with all positional optional arguments. |
| `result = stackdipole(n, d, f, z, dipole_spec, options);` | Calculates dipole emission with optional arguments passed in a structure. |

The meanings of the parameters in the above tabulation are illustrated as following:

| name | type | default | description |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array | | Refractive indices of each layer. Isotropic non-dispersive: Nlayers $\times$ 1 (or a scalar when Nlayers $= 1$). Isotropic dispersive: Nlayers $\times$ Nfreqs. z-birefringent non-dispersive: Nlayers $\times$ 3 with components $[n_x, n_y, n_z]$. z-birefringent dispersive: Nlayers $\times$ Nfreqs $\times$ 3. Only z birefringence is supported, so $n_x = n_y$ is required. Compatibility note: when Nfreqs $= 3$, an Nlayers $\times$ 3 input is shape-ambiguous with isotropic-dispersive data; the same content-assisted rule as `stackfield` is used — if every layer satisfies $n_x \approx n_y$ within the anisotropy tolerance, interpret as static z-birefringent $\times$3; otherwise interpret as legacy isotropic dispersive data across three frequency points. |
| `d` | vector or scalar | | Layer thicknesses in meters (Nlayers column vector). A scalar `d` is broadcast to all layers defined by a valid `n` layout. |
| `f` | vector | | Positive, strictly monotonic frequency vector in Hz. |
| `z` | scalar or vector | | Dipole position(s) measured from the stack bottom. Unit is in meters. |
| `dipole_spec` | vector or matrix | | Dipole spectrum treated as a power intensity distribution. One dipole: length Nfreqs. Multiple dipoles: Ndipoles $\times$ Nfreqs. |
| `orientation` | string or cell | `"rand"` | `"rand"`/`"random"`, `"vert"`/`"vertical"`, or `"horz"`/`"horizontal"`. A cell with one orientation string per dipole is also supported. |
| `res` | scalar | 1000 | Number of far-field angular samples. Fractional values are floored. Minimum accepted value: 1. The default grid is $\theta = 90 \times (0:\mathrm{res}-1)/\mathrm{res}$ degrees (90° excluded). |
| `direction` | scalar | 1 | Far-field half-space: `1` for upper output, `-1` for lower output. |
| `ef` | scalar or vector | 1 | Exciton formation ratio. Scalar or length Ndipoles. |
| `st` | scalar or vector | 0.25 | Singlet ratio. Scalar or length Ndipoles. |
| `rd` | scalar or vector | 1 | Relative radiative decay. Scalar or length Ndipoles. |
| `options` | structure | | Optional fields: `orientation`, `res`, `theta`, `direction`, `ef`, `st`, `rd`, `incoherent_propagation`. If `theta` is supplied, it specifies the output angular samples in degrees and must contain at least two angles, each in $[0, 90)$. `incoherent_propagation` is an Nlayers numeric 0/1 vector. Lossless isotropic and z-birefringent incoherent layers are supported; a dipole cannot be located inside an incoherent layer; lossy incoherent layers remain unsupported. |

The output `result` is a matrixdataset named `"Dipole emission"` containing the following results:

| Output | Description |
|:---|:---|
| `result.theta` | Emission angle parameter in degrees. |
| `result.radiance` | Angular radiance (W/steradian/m²). |
| `result.luminance` | Angular luminance (cd/m²). |
| `result.xtristimulus` | CIE 1931 X tristimulus. |
| `result.ytristimulus` | CIE 1931 Y tristimulus. |
| `result.ztristimulus` | CIE 1931 Z tristimulus. |

**Example**

```msf
clear;
clc;
c = 299792458;

# air / dielectric half-space
n = [1; 1.5];
d = [0; 1e-6];
f = c / 550e-9;
z = 0.5e-6;
spectrum = 1.0;
angular_res = 200;

result_rand = stackdipole(n, d, f, z, spectrum, "rand", angular_res);
result_vert = stackdipole(n, d, f, z, spectrum, "vert", angular_res);
result_horz = stackdipole(n, d, f, z, spectrum, "horz", angular_res);

plot(result_rand.theta, result_rand.radiance, "r-", ...
     result_vert.theta, result_vert.radiance, "g-", ...
     result_horz.theta, result_horz.radiance, "b-");
legend("rand", "vert", "horz");
xlabel("emission angle (degrees)");
ylabel("radiance (W/steradian/m^2)");

# options-struct form with custom angles
options.orientation = "rand";
options.theta = linspace(0, 30, 100);
result = stackdipole(n, d, f, z, spectrum, options);
```

**See also**

stackpurcell

### stackpurcell
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Analytically calculates the Purcell factor and far-field emitted power density for electric dipoles in an isotropic or z-birefringent planar multilayer stack. Use this function to study how stack geometry affects quantum efficiency and extraction efficiency separately; use `stackdipole` when luminance, radiance, and color (CIE tristimulus) are required.

`stackpurcell` supports only isotropic or z-birefringent materials ($n_x = n_y$), coherent propagation, and lossless incoherent layers. Lossy incoherent layers are not supported.

**Syntax**

| Code | Function |
|:---|:---|
| `result = stackpurcell(n, d, f, z);` | Calculates Purcell factor and power density with default optional arguments. |
| `result = stackpurcell(n, d, f, z, orientation, res);` | Calculates with all positional optional arguments. |
| `result = stackpurcell(n, d, f, z, options);` | Calculates with optional arguments passed in a structure. |

The meanings of the parameters in the above tabulation are illustrated as following:

| name | type | default | description |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array | | Refractive indices of each layer. Isotropic non-dispersive: Nlayers vector / Nlayers $\times$ 1. Isotropic dispersive: Nlayers $\times$ Nfreqs. z-birefringent non-dispersive: Nlayers $\times$ 3 ordered $[n_x, n_y, n_z]$. z-birefringent dispersive: Nlayers $\times$ Nfreqs $\times$ 3. Only diagonal z-birefringence is supported, so $n_x = n_y$ is required. Passive loss uses $\mathrm{Im}(n) \geq 0$. |
| `d` | vector | | Nlayers real, non-negative layer thicknesses in meters. |
| `f` | vector | | Positive real frequency vector in Hz. |
| `z` | scalar or vector | | Dipole position(s) in meters, measured from the bottom of the finite stack. A dipole must lie strictly inside a positive-thickness layer. |
| `orientation` | string or cell | `"rand"` | `"rand"`/`"random"`, `"vert"`/`"vertical"`, or `"horz"`/`"horizontal"`. A scalar string applies to all dipoles; a cell of strings may provide one entry per dipole. |
| `res` | scalar | 1000 | Positive scalar output resolution. Fractional values are truncated toward zero. The generated grid is $\theta = 90 \times (0:\mathrm{res}-1)/\mathrm{res}$ degrees, so 90° is excluded. |
| `options` | structure | | Supported fields: `orientation`, `res`, `theta`, `incoherent_propagation`. `theta` is in degrees and must satisfy $0 \leq \theta < 90$. `incoherent_propagation` uses one 0/1 flag per layer. Lossless incoherent layers are supported; lossy incoherent layers are not. |

The output `result` contains two matrixdatasets:

| Output | Description |
|:---|:---|
| `result.power` | matrixdataset with parameters dipole/`z` and frequency/`lambda`. Attribute: `purcell_factor` of size Ndipoles $\times$ Nfreqs (ratio of dipole power to source power; decay-rate enhancement in the multilayer environment). |
| `result.density` | matrixdataset with parameters `theta`, dipole/`z`, and frequency/`lambda`. Attributes: `upward`, `downward`, `upward_into_air`, `downward_into_air`. Each attribute has size Ntheta $\times$ Ndipoles $\times$ Nfreqs and is normalized power per steradian. |

**Example**

```msf
clear;
clc;
c = 299792458;

n = [1; 1.7; 1.8; 1.7; 1];
d = [0; 100e-9; 50e-9; 100e-9; 0];

Nfreqs = 21;
f = matrix(Nfreqs, 1);
for i = 1:Nfreqs
    lambda_i = 450e-9 + (650e-9 - 450e-9) * (i - 1) / (Nfreqs - 1);
    f(i, 1) = c / lambda_i;
end

# dipoles swept through the middle (active) layer
z0 = d(2);
z1 = d(2) + d(3);
Nz = 11;
z = matrix(Nz, 1);
for i = 1:Nz
    z(i, 1) = z0 + (z1 - z0) * (i - 0.5) / Nz;
end

result = stackpurcell(n, d, f, z, "rand", 200);

# Purcell factor vs wavelength for the center dipole
i_center = ceil(Nz/2);
plot(result.power.lambda * 1e9, result.power.purcell_factor(i_center, :));
xlabel("wavelength (nm)");
ylabel("purcell factor");

# upward far-field power density at the first frequency
visualize(result.density);
```

**See also**

stackdipole


## Inverse Design
### topoparamstoindex
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
`topoparamstoindex` is a dedicated script function for topology optimization in inverse design, and it is exclusively used in the topology optimization workflow of inverse design. The core function of this function is to map the topology optimization parameters of the device structure to the corresponding permittivity distribution.

**Syntax**
|Code|Function|
|:---|:---|
|`eps = topoparamstoindex(params, rho);`|`params` is a structure that controls the filter parameters. `rho` is the original structural parameter matrix in topology optimization (normalized to the range [0,1]). `eps` is the permittivity distribution output by topology optimization (with the same matrix dimension as `rho`).|

`params` Structure Parameter Description

|Name|Unit|Default|Description|
|:---|:---|:---|:---|
|`beta`||1|The steepness of the filter optimization. The larger the value, the steeper the transition of the topology parameters, and the clearer the gradient characteristics of the objective function.|
|`dx`/`dy`/`dz`|m||The width setting of the filter. Currently, only 2D topology optimization is supported, and `dz` needs to be set to 0.|
|`eps_levels`|||The permittivity levels, corresponding to the permittivity when the topology parameter `rho=0` and `rho=1` respectively. The second value needs to be larger than the first one.|
|`eta`||0.5|The binarization threshold of the filter. When the value is less than 0.5, the optimization tends to the permittivity corresponding to `rho=0`; when the value is greater than 0.5, it tends to the permittivity corresponding to `rho=1`.|
|`filter_radius`|m|2e-7|The filter radius, which determines the minimum length of the feature size and smoothes the structural optimization.|

**Example**
```msf
clear;
clc;

params = struct(beta=1;dx=2e-8;dy=2e-8;dz=0;eps_levels=[2.0736,7.84];eta=0.5;filter_radius=5e-7); # Configure filter parameters
rho = rand(100, 100); # Generate random topology optimization parameters
eps = topoparamstoindex(params, rho);
```

**See also**
topoparamstogradient

### topoparamstogradient
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
`topoparamstogradient` is used in the inverse design workflow to calculate the gradient field of the objective function with respect to the topology optimization parameters. It is synergistic with `topoparamstoindex`.

**Syntax**
|Code|Function|
|:---|:---|
|`dF_drho = topoparamstogradient(params, rho, dF_dEps);`| The parameters `params` and `rho` are consistent with the requirements of `topoparamstoindex`. `dF_dEps` is the gradient field of the objective function with respect to the permittivity distribution. `dF_drho` is the output gradient field of the objective function with respect to the original topology parameters.|

**See also**
topoparamstoindex

### topoparamstominfeaturesizeindicator
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**
In topology optimization, `topoparamstominfeaturesizeindicator` is a low-level core function that computes the minimum feature size constraint metric for the current design. Together with `topoparamstominfeaturegradient`, it forms the automated implementation mechanism for minimum feature size constraints, ensuring a balance between manufacturability (i.e., satisfying minimum line width and spacing requirements) and performance.

**Syntax**

| Code | Function |
| :--- | :--- |
| `indicator = topoparamstominfeaturesizeindicator(params, rho);` | `params` is a structure controlling the feature size constraint and filtering parameters. `rho` is the original design variable matrix. `indicator` is a scalar representing the degree of violation of the constraint for the current design. |

`params` Structure Parameter Description

| Name | Unit | Default | Description |
| :--- | :--- | :--- | :--- |
| `filter_radius` | m | 2e-7 | Filter radius, defining the precision of the size constraint. |
| `beta` | | 12 | Steepness of the projection filter; larger values lead to sharper transitions between materials. |
| `eta` | | 0.5 | Binarization threshold; values are in the range [0,1]. Values <0.5 bias the design toward the lower permittivity material, >0.5 toward the higher permittivity material. |
| `dx` / `dy` / `dz` | m | | Grid spacing in the design region. For 2D topology optimization, `dz` must be set to 0. |

**Example**  
```msf
clearall;

params=struct;
params.dx=2e-8;
params.dy=2e-8;
params.dz=0;
params.filter_radius=500e-9;
params.eta=0.5;
params.beta=12;
params.eta_e=0.75;
params.eta_d=0.25;

topo_rho=zeros(151,91);

topo_rho(30:40,:)=1;
topo_rho(20:30,20:30)=0.75;
topo_rho(50:75,50:75)=1;
topo_rho(80:85,80:85)=0.5;

# compute the indicator that violate the mini-feature
violation = topoparamstominfeaturesizeindicator(params,topo_rho)
```

**See also**
topoparamstominfeaturegradient

### topoparamstominfeaturegradient
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
`topoparamstominfeaturegradient` is a low-level function in topology optimization used to compute the gradient of the minimum feature size constraint. It works in conjunction with `topoparamstominfeaturesizeindicator` to provide gradient‑based optimizers with sensitivity information, guiding the design toward satisfying manufacturability constraints while optimizing performance.

**Syntax** 
| Code | Function |
| :--- | :--- |
| `grad = topoparamstominfeaturegradient(params, rho);` | `params` is a structure controlling the feature size constraint and filtering parameters (same as in `topoparamstominfeaturesizeindicator`). `rho` is the design variable matrix. `grad` is a matrix of the same size as `rho` containing the gradient of the constraint indicator with respect to each design variable. |

**Example**  

```msf
clearall;

params=struct;
params.dx=2e-8;
params.dy=2e-8;
params.dz=0;
params.filter_radius=500e-9;
params.eta=0.5;
params.beta=12;
params.eps_levels=[2.0736,7.84];
params.eta_e=0.9;
params.eta_d=0.1;

topo_rho=zeros(151,91);
topo_rho(:,30:60)=1;
topo_rho(35:55,35:55)=0;
topo_rho(60:80,60:80)=1;

# compute the indicator that violates the mini-feature
violation = topoparamstominfeaturesizeindicator(params, topo_rho)

dI_drho = topoparamstominfeaturegradient(params, topo_rho);

figure;
image(dI_drho)
```

**See also**
topoparamstominfeaturesizeindicator


## peaks
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**	 
Generates a topographic map.

**Syntax**
|Code|Function|
|:---|:---|
|`peaks(num);`|Returns a *num*  \* *num* result matrix according to the designated function.|
|`peaks(num_1, num_2);`|Returns a *num_1*  \* *num_2* result matrix according to the designated function.|


**Example**

```msf
maps = peaks(200,300);

figure;
image(maps);
title('maps');
```
Result:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/peaks_example.png)



## focusingfield
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**	
Returns the focusing field including $E(E_{x}, E_{y}, E_{z})$, $H(H_{x}, H_{y}, H_{z})$ in the form of struct.

**Syntax**
|Code|Function|
|:---|:---|
|`[E, H] = focusingfield(lambda, NA, k_num, index, distance);`|Returns the focusing field according to the input parameters.|
|`[E, H] = focusingfield(lambda, NA, k_num, index);`|Returns the focusing field according to the input parameters. In this case, *distance* is 0.|
|`[E, H] = focusingfield(lambda, NA, k_num);`|Returns the focusing field according to the input parameters. In this case, *distance* and *index* are 0 and 1 respectively.|
|`[E, H] = focusingfield(lambda, NA);`|Returns the focusing field according to the input parameters. In this case, *distance*, *index*, *k_num* are 0, 1 and 200 respectively.|



The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|lambda|number|--|wavelength(unit: m)|
|NA|number|--|numerical aperture(unit: m)|
|k_num|number|200|the number of samples in k space|
|index|number|1|refractive index|
|distance|number|0|distance(unit: m)|


**Example**

```msf
[E, H] = focusingfield(1e-6, 2, 300, 1, 1);

E_mag = sqrt(abs(E.Ex).^2 + abs(E.Ey).^2 + abs(E.Ez).^2);

figure;
image(E_mag);
title('E magnitude');

```

Result:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/focusingfield_example.png)

**See also**
peaks


## chromaticity

The chromaticity functions involve `chromatchfun`, `chromatch`, `chromatchxy`, `chromatchuv`, `lightsource`, and `chromaspacexy`. Given the spectrum, the location in color space can be computed through the above functions. For instance, the spectrum under the test is shown below: 

```msf
# create a dummy spectrum
lambda=linspace(380,700,1000); # unit: nm
spectrum = exp(-(lambda-550).^2./(30).^2);

# show spectrum
figure;
plot(lambda, spectrum);
xlabel('lambda (nm)');
ylabel('spectrum');
title('spectrum');

```
spectrum:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/chromaticity_example_20241223.png)

This spectrum is frequently used in the example part of chromaticity functions introduction.

### chromatchfun
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**
Returns the set $\bar{x}$, $\bar{y}$, $\bar{z}$ of color matching functions of chromaticity system *CIE 1931* or *CIE 1964* in designated wavelength band (unit: nm), the result is dimensionless.

**Syntax**
|Code|Function|
|:---|:---|
|`D = chromatchfun('chromaticity_system');`|Gets the set of designated color matching functions in default wavelength band. The parameter *'chromaticity_system'* can be *'CIE 1931'* or *'CIE 1964'*. The first row of the result *D* is the wavelength (unit: nm), the second, third and fourth rows of the result *D* are $\bar{x}$, $\bar{y}$, $\bar{z}$ respectively.|
|`D = chromatchfun('chromaticity_system', lambda);`|Gets the set of designated color matching functions in wavelength band designated by wavelength parameter *lambda*. The parameter *'chromaticity_system'* can be *'CIE 1931'* or *'CIE 1964'*. The first row of the result *D* is the wavelength (unit: nm), the second, third and fourth rows of the result *D* are $\bar{x}$, $\bar{y}$, $\bar{z}$ respectively.|


**Example**  
     
This example shows how to get the list of available color matching functions and plot them.

```msf
D1 = chromatchfun('CIE 1931'); # CIE 1931
D2 = chromatchfun('CIE 1964'); # CIE 1964

plot(D1(1, :), D1(2, :), 'r');
holdon;
plot(D1(1, :), D1(3, :), 'g');
holdon;
plot(D1(1, :), D1(4,: ), 'b');
holdon;
plot(D2(1, :), D2(2, :), 'm--');
holdon;
plot(D2(1, :), D2(3, :), 'c--');
holdon;
plot(D2(1, :), D2(4, :), 'k--');
legend('xbar(CIE 1931)', 'ybar(CIE 1931)', 'zbar(CIE 1931)', 'xbar(CIE 1964)', 'ybar(CIE 1964)', 'zbar(CIE 1964)');
xlabel('wavelength(nm)');
ylabel('Color matching functions');
title('CIE 1931 and CIE 1964');

```

Result:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/chromatchfun_example_20241018.png)

**See also**
chromatch

### chromatch
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**
Returns the $X$, $Y$ and $Z$ tristimulus values calculated for a given spectral power distribution (power per unit wavelength per unit area) using the designated color matching functions of the chromaticity system( *CIE 1931* or *CIE 1964* ). The color matching function assumes that the wavelength of the spectral power distribution is in nanometers, $W / (m^{2}·nm)$. 


The expressions for the $X$, $Y$, and $Z$ values are calculated as follows:

$$ X=\int I(\lambda) \bar{x}(\lambda) d\lambda $$

$$ Y=\int I(\lambda) \bar{y}(\lambda) d\lambda $$

$$ Z=\int I(\lambda) \bar{z}(\lambda) d\lambda $$

where $I(\lambda)$ is the spectral power distribution and $\bar{x}, \bar{y}, \bar{z}$ are the color matching functions.

**Syntax**

|Code|Function|
|:---|:---|
|`[X,Y,Z] = chromatch(spectrum, lambda);`|Returns the *X*, *Y*, and *Z* tristimulus values calculated for spectral power distribution (power per unit wavelength per unit area) given by *spectrum* using the color matching functions of chromaticity system *CIE 1931* in wavelength band (unit: nm) *lambda*.|
|`[X,Y,Z] = chromatch(spectrum, lambda, 'chromaticity_system');`|Returns the *X*, *Y*  and *Z* tristimulus values calculated for spectral power distribution (power per unit wavelength per unit area) given by *spectrum* using the designated color matching functions of chromaticity system *'chromaticity_system'* in wavelength band (unit: nm) *lambda*. |



**Example**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500);             # unit: nm
spectrum = exp(-(lambda-550).^2 ./ (30).^2);  # spectral power distribution


[X1, Y1, Z1] = chromatch(spectrum, lambda);
[X2, Y2, Z2] = chromatch(spectrum, lambda, 'CIE 1931');
[X3, Y3, Z3] = chromatch(spectrum, lambda, 'CIE 1964');

```

**See also**
chromatchfun


### chromatchxy
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the x and y chromaticity values according to the input X, Y, and Z tristimulus values which are calculated by chromatch function. The chromatchxy function assumes that the wavelength unit of the spectral power distribution is nanometer, such as $W/(m^2 · nm)$. 


$x$ and $y$ values are dimensionless and can be calculated as follows:
$$x=\frac{X}{X+Y+Z},y=\frac{Y}{X+Y+Z}$$

**Syntax**
|Code|Function|
|:---|:---|
|`[x, y] = chromatchxy(X, Y, Z);`|Returns the *x* and *y* chromaticity values according to the input *X, Y, Z*, which are calculated by chromatch function.|


**Example**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500);             # unit: nm
spectrum = exp(-(lambda-550).^2 ./ (30).^2);  # spectral power distribution

[X1, Y1, Z1] = chromatch(spectrum, lambda);
[X2, Y2, Z2] = chromatch(spectrum, lambda, 'CIE 1931');
[X3, Y3, Z3] = chromatch(spectrum, lambda, 'CIE 1964');

[x2, y2] = chromatchxy(X2, Y2, Z2);
[x3, y3] = chromatchxy(X3, Y3, Z3);

```

**See also**
chromatchxy

### chromatchuv
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the $u'$ and $v'$ chromaticity values according to the input X, Y and Z tristimulus values which are calculated by chromatch function. The chromatchuv function assumes that the wavelength unit of the spectral power distribution is nanometer, such as $W/(m^2·nm)$. 


$u'$ and $v'$ values are dimensionless and can be calculated as follows:

$$u' = \frac{4X}{X+15Y+3Z},v' = \frac{9Y}{X+15Y+3Z}$$

**Syntax**
|Code|Function|
|:---|:---|
|`[u, v] = chromatchxy(X, Y, Z);`|Returns the *u* and *v* chromaticity values according to the input *X, Y, Z*, which are calculated by chromatch function.|


**Example**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500);             # unit: nm
spectrum = exp(-(lambda-550).^2 ./ (30).^2);  # spectral power distribution

[X1, Y1, Z1] = chromatch(spectrum, lambda);
[X2, Y2, Z2] = chromatch(spectrum, lambda, 'CIE 1931');
[X3, Y3, Z3] = chromatch(spectrum, lambda, 'CIE 1964');

[u2, v2] = chromatchuv(X2, Y2, Z2);
[u3, v3] = chromatchuv(X3, Y3, Z3);

```
**See also**
chrmatchuv


### lightsource
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the desired set of light source from the available lists of *D50*, *D65*, or *Standard Illuminant A*.


**Syntax**
|Code|Function|
|:---|:---|
|`S = lightsource('function');`|Gets the desired set of light source from the list of available ones. In this function, the number 1 represents "D50", the number 2 represents "D65", and the number 3 represents "Standard Illuminant A". The first row of result matrix *S* is the wavelength (unit: nm), the second row is the relative radiance spectrum of the light source. |



**Example**

This example shows how to get the list of available light sources and plot them.

```msf
# The first row is the wavelength,(360-830), unit: nm
# The second row is the relative radiance spectrum of the light source.

D50 = lightsource('D50'); # D50
D65 = lightsource('D65'); # D65
Standard_Illuminant_A = lightsource('Standard Illuminant A'); # Standard Illuminant A

# plot 
figure;
plot(D50(1, :),D50(2, :), 'r');
holdon;
plot(D65(1, :),D65(2, :), 'b');
holdon;
plot(Standard_Illuminant_A(1, :), Standard_Illuminant_A(2, :), 'k');
legend('D50', 'D65', 'Standard_Illuminant_A');
xlabel('wavelength(nm)');
ylabel('light source');
legend('D50', 'D65', 'Standard_Illuminant_A');
title('light source : D50, D65, Standard_Illuminant_A');

```

Result:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/lightsource_example.png)

**See also**
chromaspacexy

### chromaspacexy
[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**
Returns the $x$ and $y$ coordinates in the color space calculated using the given spectral power distribution (reflective cases), the light source, and color matching functions. 


The spectral power distribution is:
$$P(\lambda)=I(\lambda)R(\lambda)$$

where $I(\lambda)$ is the relative radiance spectrum of the light source, $R(\lambda)$ is the spectral power distribution(the simulated reflectance spectrum). The tristimulus values $X, Y$ and $Z$ are computed through:

$$X=\frac{1}{K}\int_{L} \bar{x}(\lambda)P(\lambda)d\lambda$$
$$Y=\frac{1}{K}\int_{L} \bar{y}(\lambda)P(\lambda)d\lambda$$
$$Z=\frac{1}{K}\int_{L} \bar{z}(\lambda)P(\lambda)d\lambda$$

Here, $\bar{x},\bar{y}$ and $\bar{z}$ are the CIE standard observer functions. The integrals are computed over the visible range $L$. $K$ is the normalized constant:

$$K=\int_{L} \bar{y}(\lambda)I(\lambda)d\lambda$$

The CIE chromaticity coordinate ($x, y, z$) can be obtained by normalization:

$$x=\frac{X}{X+Y+Z}$$
$$y=\frac{Y}{X+Y+Z}$$
$$z=\frac{Z}{X+Y+Z}=1-x-y$$

It is noteworthy that only two values of ($x, y, z$) are independent, because the intensity of the incident light source is normalized.

**Syntax**
|Code|Function|
|:---|:---|
|`[x,y] = chromaspacexy(spectrum,light,lambda);`|Returns the $x$ and $y$ coordinates in the color space according to the given spectral power distribution designated by *spectrum*, the light source designated by *light*, and color matching function of the chromaticity system *CIE 1931*.|
|`[x,y] = chromaspacexy(spectrum,light,lambda,'chromaticity_system');`|Returns the $x$ and $y$ coordinates in the color space according to the given spectral power distribution designated by *spectrum*, the light source designated by *light*, and color matching function of chromaticity system designated by *'chromaticity_system'*. The parameter *'chromaticity_system'* can be *'CIE 1931'* or *'CIE 1964'*.| 


**Example**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500); # unit: nm
spectrum = exp(-(lambda-550).^2./(30).^2); # spectrum

# light source using D65
light_D65 = lightsource('D65'); 

# to gain the light source in desired wavelength points
light_source=interp(light_D65(2, :), light_D65(1, :), lambda); 

light=[lambda; light_source];

[x, y] = chromaspacexy(spectrum, light, lambda, 'CIE 1931');
```

## overlap

In the FDE solver, users can calculate the overlap integral and power coupling between two modes through the _Mode Workspace_ window and _Overlap_ window. The overlap integral is defined as:

$$ \text{overlap} = \left| \text{Re} \left[ \frac{\left( \int \mathbf{E_1} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right) \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{1}}  d\mathbf{S} \right)}{\int \mathbf{E_1} \times \mathbf{H^{*}_{1}}  d\mathbf{S}} \right] \cdot \frac{1}{\text{Re} \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right)} \right| $$

This value quantifies the spatial mode matching between two optical modes. The script provides two functions: `overlap` for directly computing the overlap between two specified modes, and `bestoverlap` for finding the mode that best matches a target mode.

### overlap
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


### bestoverlap
[`FDE`](https://simworks.net/en/solver/FDE)
**Description**

Before using the `bestoverlap` function, the target mode for comparison (e.g., `model_1`) must first be added to the _Mode Workspace_. After re-solving for the modes, this function will calculate the index of the mode in the current mode list (e.g., `model_2`) that best matches the target mode stored in the _Mode Workspace_. The best match is determined by maximizing the absolute value of the overlap integral defined above.


**Syntax**

|Code|Function|
|:---|:---|
|`mode_id = bestoverlap('mode_name');`| Calculates the index of the mode that best matches the target mode _mode_name_. _mode_name_ is the name of the target mode stored in the _Mode Workspace_, and _mode_id_ is the index of the best matching mode in the current mode list.|


**Example**

In the case study [Polarization Converter Using A Tapered Waveguide](https://www.simworks.net/case-detail/polarization-converter-using-a-tapered-waveguide), _model_3_ is used as the target mode for matching. After re-solving for the modes, _model_4_ in the mode list is identified as the best matching mode.

```msf
mode_id = bestoverlap('model_3')
```

Result:
```msf
mode_id = 4
```

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/bestoverlap_mode_3.png)
