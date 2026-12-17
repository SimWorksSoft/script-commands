---
title: findpeaks
description: Finds the peaks from the spectrum or others.
keywords: findpeaks,Basic Maths,基础数学
businessId: Script-Commands_findpeaks
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# findpeaks

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Finds the peaks from the spectrum or others.

**Syntax**
|Code| Function|
|:---|:---|
|`[val, ind] = findpeaks(D, num);` |Returns the indexes of local maxima(peaks) *ind* and values of local maxima(peaks) *val* of the input vector or matrix *D*. The parameter *num* is the number of local maxima(peaks) to be returned. If the number of local maxima that can actually be found is less than the value of *num* , then the `findpeaks` function will return the local maxima that can actually be found and throw a warning.|

**Example**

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

Result:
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

The figures show the output of the example code:
vector:
![/findpeaks_example_vector.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/findpeaks_example_vector.png)

matrix d:
![findpeaks_example_matrix.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/findpeaks_example_matrix.png)
