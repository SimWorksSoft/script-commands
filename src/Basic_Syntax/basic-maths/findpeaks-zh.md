---
title: findpeaks
description: 介绍基础数学中 `findpeaks` 命令的用途、语法和示例。
keywords: findpeaks,Basic Maths,基础数学
businessId: Script-Commands_findpeaks
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# findpeaks

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
从光谱或其他数据中查找峰值。

**语法**
|代码| 功能|
|:---|:---|
|`[val, ind] = findpeaks(D, num);`|返回输入向量或矩阵 *D* 的局部极大值（峰值）索引 *ind* 及对应的峰值 *val*。参数 *num* 指定要返回的局部极大值（峰值）数量。如果实际可找到的局部极大值数量小于 *num*，则 `findpeaks` 函数会返回实际找到的局部极大值并抛出警告。|

**示例**

```msf
closeall;
clearall;

# findpeaks() can find peaks of a vector
vector = [25.1,8.1,15.1,5.1,6.1,10.1,10.1,3.1,1.1,20.1,7.1];  # signal
[peaks_val,peaks_ind] = findpeaks(vector, 5);  # return a list about val and ind

figure();
plot(1:length(vector), vector,'b');   
xlabel('index');
ylabel('value');
title('find peaks');

# findpeaks() also can find peaks of a matrix
x = [1, 2, 3, 4, 5];
y = [1, 2, 3, 4, 5];
d = zeros(length(x),length(y));
for (i = 1:length(x))     
	for(j = 1:length(y))             
		d(i,j) =(2*x(i)-0.5*y(j)).^2;    
	end 
end
[peaks_val2,peaks_ind2] = findpeaks(d, 5);

figure(); 
image(x,y,d);
xlabel('x');
ylabel('y');


```

结果：
```msf
> peaks_ind
peaks_ind =
            10             3             6
> peaks_val
peaks_val =
          20.1          15.1          10.1
> peaks_ind2
peaks_ind2 =
             5            10            15            20
> peaks_val2
peaks_val2 =
         90.25            81         72.25            64

```

下图展示了示例代码的输出结果：

向量 `vector`：
![/findpeaks_example_vector.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/findpeaks_example_vector.png)

矩阵 `d`：
![findpeaks_example_matrix.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/findpeaks_example_matrix.png)
