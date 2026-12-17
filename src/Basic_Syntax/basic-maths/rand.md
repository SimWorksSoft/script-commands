---
title: rand
description: Random number generator.
keywords: rand,Basic Maths,基础数学
businessId: Script-Commands_rand
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# rand

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Random number generator.

**Syntax**
|Code|Function|
|:---|:---|
|`out = rand ( )`|Creates a random number.|
|`out = rand ( M, N )`|Creates a random matrix with M rows and N columns.|
|`out = rand ( DTYPE, ... )`|Changes the distribution used when generating random numbers. |

If the first input parameter of `rand()` function is *DTYPE* ,  the value of *DTYPE* determines the subsequent parameters, details can be seen as following:

- `rand ( 'beta', a, b )`
Sets the generator to return a random deviate from the beta distribution with parameters a and b. The density of the beta is
 $$\frac{x^{(a-1)} * (1-x)^{(b-1)}} {B(a, b)} , for 0< x < 1$$

- `rand ( 'chi', DF )`
Sets the generator to return a random deviate from the distribution of a chi-square with DF degrees of freedom random variable.
- `rand ( 'exp', AV )`
Sets the generator to return a random deviate from an exponential distribution with mean AV.
- `rand ( 'f', DFN, DFD )`
Sets the generator to return a random deviate from the F (variance ratio) distribution with DFN degrees of freedom in the numerator and DFD degrees of freedom in the denominator.
- `rand ( 'gamma', A, R )`
Sets the generator to return a random deviate from the gamma distribution whose density is:

$$\frac{A^{R}}{\Gamma(R)} x^{R-1} e^{-Ax}$$

- `rand ( 'nchi', DF, XNONC )`
Sets the generator to return a random deviate from the distribution of a noncentral chi-square with DF degrees of freedom and noncentrality parameter XNONC.
- `rand ( 'nf', DFN, DFD, XNONC )`
Sets the generator to return a random deviate from the noncentral F (variance ratio) distribution with DFN degrees of freedom in the numerator, and DFD degrees of freedom in the denominator, and noncentrality parameter XNONC.
- `rand ( 'normal', AV, SD )`
Sets the generator to return a random deviate from a normal distribution with mean, AV, and standard deviation, SD.
- `rand ( 'uniform', LOW, HIGH )`
Sets the generator to return a uniform double between LOW and HIGH.
- `rand ( 'bin', N, P )`
Returns a single random deviate from a binomial distribution whose number of trials is N and whose probability of an event in each trial is P.
- `rand ( 'poisson', AV )`
Sets the generator to return a random deviate from a Poisson distribution with mean AV.
- `rand ( 'default' )`
Resets the random number generator to the default generator, which generates a distributed random variable in the interval (0, 1). The interval endpoints are not returned.

**Example**

```msf
rand()

rand(1, 5)

rand('normal', 0, 1);

rand(1, 5)
```   
Result:

```msf
val =
   0.999999702
val =
    0.97451961   0.647483885   0.333085597  0.0369445458   0.161711872
val =
  -0.382442355   0.173820451   0.490691006   0.389735132  -0.356648415

```

`rand` uses the RANLIB library, authored by B. W. Brown and J. Lovato under grant CA-16672 from the National Cancer Institute.

**See also**
[`srand`](srand.md)
