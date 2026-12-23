# Detailed solution - G406

Replace the ideal op amp by its two constraints: because $R_3$ feeds the top `+` output back to the top `−` input and $R_4$ feeds the bottom `−` output back to the bottom `+` input, the loop has negative feedback, so $a_{dm}\to-\infty$ forces $v_{i1}=v_{i2}=v_i$, while $a_{cm}=0$ forces $v_{oc}=(v_{o1}+v_{o2})/2=0$, i.e. $v_{o1}+v_{o2}=0$. Write KCL at each input node and solve for $v_i$ and $v_{od}$. With mismatched input resistors the common-mode input level $v_i$ no longer cancels out of $v_{od}$, which produces CM-to-DM conversion.

### Step 1 — Each output in terms of $v_i$

No current enters the op amp, so the current through $R_1$ continues through $R_3$:

$$
\frac{v_{s1}-v_i}{R_1}=\frac{v_i-v_{o1}}{R_3}
\;\Rightarrow\;
v_{o1}=v_i\left(1+\frac{R_3}{R_1}\right)-\frac{R_3}{R_1}v_{s1},
$$

and likewise on the bottom side, using $R_4=R_3$:

$$
\frac{v_{s2}-v_i}{R_2}=\frac{v_i-v_{o2}}{R_4}
\;\Rightarrow\;
v_{o2}=v_i\left(1+\frac{R_4}{R_2}\right)-\frac{R_4}{R_2}v_{s2}
=v_i\left(1+\frac{R_3}{R_2}\right)-\frac{R_3}{R_2}v_{s2}.
$$

With the given values ($R_1=1.01\ \mathrm{k\Omega}$, $R_2=0.99\ \mathrm{k\Omega}$, $R_3=R_4=5\ \mathrm{k\Omega}$), $R_3/R_1=500/101\approx4.95050$ and $R_3/R_2=500/99\approx5.05051$.

### Step 2 — Op-amp input level from $v_{oc}=0$

Setting $v_{o1}+v_{o2}=0$:

$$
v_i=\frac{R_3\left(v_{s1}/R_1+v_{s2}/R_2\right)}{2+R_3/R_1+R_3/R_2}
=\frac{R_3\left(R_2v_{s1}+R_1v_{s2}\right)}{2R_1R_2+R_3(R_1+R_2)}
\approx\frac{4.95050v_{s1}+5.05051v_{s2}}{12.00100}.
$$

Because $v_{oc}=0$ for every input, $A_{cm}=A_{dm-cm}=0$ exactly, mismatch or not.

### Step 3 — Differential output

Subtracting the two expressions of Step 1:

$$
v_{od}=v_{o1}-v_{o2}=v_i\left(\frac{R_3}{R_1}-\frac{R_3}{R_2}\right)-R_3\left(\frac{v_{s1}}{R_1}-\frac{v_{s2}}{R_2}\right),
\qquad \frac{R_3}{R_1}-\frac{R_3}{R_2}=-\frac{1000}{9999}\approx-0.10001.
$$

The first term is the mismatch path: any $v_i$, and $v_i$ is mainly set by the source common mode, now reaches $v_{od}$.

### Step 4 — Gains for CM and DM inputs

CM input, $v_{s1}=v_{s2}=v_{sc}$:

$$
v_i=\frac{R_3(R_1+R_2)}{2R_1R_2+R_3(R_1+R_2)}v_{sc}=\frac{50000}{59999}v_{sc}\approx0.83335v_{sc},
$$

$$
v_{od}=(v_i-v_{sc})\left(\frac{R_3}{R_1}-\frac{R_3}{R_2}\right)
=\frac{2R_3(R_1-R_2)}{2R_1R_2+R_3(R_1+R_2)}v_{sc}
=\frac{1000}{59999}v_{sc}\approx+0.01667v_{sc}\approx+0.0167v_{sc}.
$$

Writing $R_1=R+\Delta R/2$ and $R_2=R-\Delta R/2$ with $R=1\ \mathrm{k\Omega}$ and $\Delta R=R_1-R_2=0.02\ \mathrm{k\Omega}$ gives the exact relation and its first-order approximation:

$$
A_{cm-dm}=\frac{R_3\Delta R}{R(R+R_3)-(\Delta R)^2/4}=\frac{1000}{59999}\approx+0.0167,
\qquad
A_{cm-dm}\approx\frac{R_3}{R}\frac{\Delta R}{R+R_3}=\frac{5(0.02\ \mathrm{k\Omega})}{6\ \mathrm{k\Omega}}=\frac{1}{60}\approx+0.0167.
$$

DM input, $v_{s1}=v_{sd}/2$, $v_{s2}=-v_{sd}/2$: here $v_i$ is tiny,

$$
v_i=\frac{R_3(R_2-R_1)}{2\bigl[2R_1R_2+R_3(R_1+R_2)\bigr]}v_{sd}=-\frac{250}{59999}v_{sd}\approx-0.00417v_{sd},
$$

and substituting into Step 3 gives

$$
v_{od}=-\frac{R_3}{2}\left(\frac1{R_1}+\frac1{R_2}\right)v_{sd}+v_i\left(\frac{R_3}{R_1}-\frac{R_3}{R_2}\right)
=-\frac{R_3(R_1+R_2+2R_3)}{2R_1R_2+R_3(R_1+R_2)}v_{sd}
=-\frac{300000}{59999}v_{sd}\approx-5.00008v_{sd},
$$

where the first term is $-5.00050v_{sd}$ and the mismatch term is $(-0.00417)(-0.10001)v_{sd}\approx+0.00042v_{sd}$, yielding $A_{dm}\approx-5.00008\approx-5.000$.

### Step 5 — Summary

| Gain | Exact value | Rounded value |
|---|---|---|
| $A_{dm}=v_{od}/v_{sd}$ | $-300000/59999$ | $-5.00008\approx-5.000$ |
| $A_{cm}=v_{oc}/v_{sc}$ | $0$ | $0$ |
| $A_{dm-cm}=v_{oc}/v_{sd}$ | $0$ | $0$ |
| $A_{cm-dm}=v_{od}/v_{sc}$ | $+1000/59999$ | $+0.0167$ |

A ±1% resistor mismatch leaves $A_{dm}$ essentially at $-5$ and the CM-output gains at zero (the op amp holds $v_{oc}=0$), but it converts the input common mode into a differential output with gain $+0.0167$.
