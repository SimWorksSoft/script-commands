---
title: getline
description: Gets a line of input.
keywords: getline,Basic Operations,基本操作
businessId: Script-Commands_getline
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# getline

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Gets a line of input.

`getline` returns an N-element struct which contains all of the tokens from a line in the file described by FN. The tokens are delimited by whitespace. Numbers are installed in the struct as numeric scalars, everything else is installed as scalar strings.

The struct elements have numeric indices, and are numbered from 1 to N. The 1st element containing the 1st token on the line, and the Nth element containing the last token on the line. The newline is not returned as a token.

`getline` will also recognize everything enclosed within a pair of ' as a string, including escape characters.
`getline` will always return a struct-object. When an empty-line has been read, `getline` returns a struct with only one field whose value is an empty string. `getline` will terminate on an End-Of-File (EOF).

The second, and optional argument, LL, forces `getline` to return the entire line (including the newline) as a string, without any parsing. If LL is <= 0, then `getline` will read lines as long as 512 characters. If LL > 0, then `getline` will read lines as long as LL characters. The return value is a single string, not a struct, when LL is used. If getline encounters an EOF, while LL is being used, a numeric value of 0 is returned.

**Syntax**
|Code|Function|
|:---|:---|
|`out = getline(FN)`|Returns an N-element struct which contains all of the tokens from a line in the file described by *FN* .|
|`out = getline(FN, LL);`|Returns the entire line (including the newline) as a string. If LL is <= 0, then `getline` will read lines as long as 512 characters. If LL > 0, then `getline` will read lines as long as LL characters. |

**Example**
Given a file named *test*, which contains the following lines:
```msf
jcool  259  4 1075  822 vt01     S   Dec 29  9:32 X :0 -p 1 -s 5 
jcool  256  0   21    0 console  S   Dec 29  0:00 startx 
jcool  261  0  338   88 console  S   Dec 29  0:16 twm 
jcool  288  8  635  333 ?        S   Dec 29  2:00 emacs 
jcool  287  0  408   65 console  S   Dec 29  0:01 xclock 
```
Run the following code,
```msf
tmp = getline( 'test' );
```
would produce a struct variable named *tmp* with 16 elements: tmp.[1] would be the string 'jcool' and tmp.[16] would be the number 5. The next call to `getline()` would read the second line in the file, and create a new struct containing those elements.

To read the entire contents of a file:
```msf
ans = getline('file_name');
if (length (ans)) 

  # do something with ans
else
  # finish up
end
```
Since `getline` returns an empty struct when there is no input, we can tell when to terminate the input loop by checking the length of the returned struct.

Using the optional second argument to `getline` we can get old-style Fortran formatted output. For example, we have a file filled with:
```msf
0.1285186E+000.1463163E+000.0000000E+000.0000000E+000.0000000E+000.0000000E+00
0.0000000E+000.0000000E+000.0000000E+000.0000000E+000.7322469E-010.5245288E-01
0.0000000E+00-.9399651E-010.2397120E-01-.6551484E-010.2616772E+020.5796479E-01
0.0000000E+000.2500000E+000.7788281E-010.2121489E-010.0000000E+00-.1345507E+00
0.1516225E-01-.1284981E+000.1136876E+020.3010250E-010.0000000E+00-.2500000E+00
```
we can do:
```msf
lv = strtod (getline (FN, 14));
```
and get a vector with the numeric values for each line by using the results.

**See also**
[`strsplt`](strsplt.md)
