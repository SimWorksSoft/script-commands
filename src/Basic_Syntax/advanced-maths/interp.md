---
title: interp
description: Calculates linear interpolation.
keywords: interp,Advanced Maths,高等数学
businessId: Script-Commands_interp
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# interp

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Calculates linear interpolation.

**Syntax**
|Code|Function|
|:---|:---|
|`interp(D, x, x1);`|Calculates 1D linear interpolation in new coordinates *x1* according to old data *D* and old coordinates *x*.|
|`interp(D, x, y, x1, y1);`|Calculates 2D linear interpolation in new coordinates *x1, y1* according to old data *D* and old coordinates *x, y*. |
|`interp(D, x, y, z, x1, y1, z1);`|Calculates 3D linear interpolation in new coordinates *x1, y1, z1* according to old data *D* and old coordinates *x, y, z*.|
|`interp(D, x, y, z, t, x1, y1, z1, t1);`|Calculates 4D linear interpolation in new coordinates *x1, y1, z1, t1* according to old data *D* and old coordinates *x, y, z, t*.|

**Example**
```msf

# 2D linear interpolation
x = linspace(-2*pi, 2*pi, 100);
y = linspace(-2*pi, 2*pi, 100);
data = zeros(length(y), length(x));

for (i = 1:length(x))
        for (j = 1:length(y))
                data(j, i) = sin(sqrt(x(i)^2 + y(j)^2));
        end
end

figure();
image(x, y, data);
xlabel('x');
ylabel('y');
title('data');


x_new = linspace(-5, 5, 20);
y_new = linspace(-5, 5, 20);
data_new =interp(data, x, y, x_new, y_new);

figure();
image(x_new, y_new, data_new);
xlabel('x_new');
ylabel('y_new');
title('data_new');
 
```
Result:
data(initial data):
![interp_example_initial_data.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/interp_example_initial_data.png)

new data:
![interp_example_new_data.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/interp_example_new_data.png)

**See also**
[`pchip`](pchip.md)
