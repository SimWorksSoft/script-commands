---
title: srand
description: Sets the seed for the random number generator.
keywords: srand,Basic Maths,基础数学
businessId: Script-Commands_srand
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# srand

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the seed for the random number generator.

**Syntax**
|Code|Function|
|:---|:---|
|`srand()`|Sets the seed to the original value (the last value given to `srand`, or the default value, 1).|
|`srand(seed)`|Sets the random number seed to the designated value *seed* . |
|`srand("clock")`|Sets the seed based upon the machine clock value. This provides users a way of picking a unique seed each time.|

>Note: 
>`srand` uses the RANLIB subroutine SETALL.

**Example**

```msf
# Case 1: use different random number seed
# The matrix rand_num will be different from matrix rand_num_new.
srand(123);
rand_num = rand(1, 2) # generate a random number matrix
srand(345); 
rand_num_new = rand(1, 2)

printf( "\n");

# Case 2: use the same random number seed
# The matrix rand_num will be same as matrix rand_num_new.
srand(123);
rand_num = rand(1, 2)
srand(123);
rand_num_new = rand(1, 2)

```

Result:

```msf
rand_num =
 0.00227290671   0.935245633
rand_num_new =
 0.00640942669     0.4539437

rand_num =
 0.00227290671   0.935245633
rand_num_new =
 0.00227290671   0.935245633
```

**See also**
[`rand`](rand.md)
