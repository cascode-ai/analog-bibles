# Detailed solution - G329

The return ratio with respect to the controlled source is found by turning off the input, replacing $a_v v_x$ with an independent source $a_v v_t$, and computing the $v_x$ that comes back: $\mathscr{R} = -v_x/v_t$. The closed-loop poles are the zeros of $1 + \mathscr{R}$. For impedances built from one resistor or one capacitor each, that condition reduces to a first-order equation whose root, if there is one, is strictly negative.

### Step 1 — Return ratio

Set the independent input source to zero ($V_s = 0$), so the left end of $Z_1$ goes to ground. Replace the controlled voltage source $a_v v_x$ with an independent voltage source $a_v v_t$ driving the output node. Because the $v_x$ port is an open circuit and draws no current, $Z_2$ and $Z_1$ form an unloaded voltage divider from the output to ground, so the voltage at the node joining them is
$$
v_{\text{node}} = a_v v_t\,\frac{Z_1}{Z_1 + Z_2}.
$$
In Fig. 1, $v_x$ has its $+$ terminal at ground and its $-$ terminal at that node, so $v_x = 0 - v_{\text{node}} = -v_{\text{node}}$. The returned controlling variable is therefore $v_r = v_x = -a_v v_t\,Z_1/(Z_1 + Z_2)$, and the return ratio is
$$
\mathscr{R} = -\frac{v_r}{v_t} = a_v\,\frac{Z_1}{Z_1 + Z_2}.
$$
When $Z_1$ and $Z_2$ are both resistive or both capacitive, $\mathscr{R}$ is a positive real constant; in all four R/C cases $\operatorname{Re}\mathscr{R}(j\omega) \ge 0$, confirming negative feedback.

### Step 2 — Characteristic equation

The closed-loop poles are the zeros of the return difference
$$
1 + \mathscr{R} = 1 + a_v\,\frac{Z_1}{Z_1 + Z_2} = \frac{(1 + a_v)Z_1 + Z_2}{Z_1 + Z_2}.
$$
Directly applying KCL at the $Z_1$–$Z_2$ junction with $V_o = a_v v_x = -a_v v_{\text{node}}$ also gives the closed-loop transfer function
$$
\frac{V_o}{V_s} = -\frac{a_v Z_2}{(1 + a_v)Z_1 + Z_2}
$$
(matching the asymptotic gain formula with direct transmission $A_0 = 0$ and asymptotic gain $A_\infty = -Z_2/Z_1$), which confirms there are no additional closed-loop poles outside the zeros of $1 + \mathscr{R}$. After cancelling any common factor between numerator and denominator, the finite closed-loop poles satisfy
$$
(1 + a_v)Z_1 + Z_2 = 0.
$$
With $a_v > 0$, the factor $1 + a_v > 1$ is a positive real constant.

### Step 3 — The four R/C combinations

| $Z_1$ | $Z_2$ | $\mathscr{R}(s)$ | $(1 + a_v)Z_1 + Z_2 = 0$ | Closed-loop pole |
|---|---|---|---|---|
| $R_1$ | $R_2$ | $a_v R_1/(R_1 + R_2)$ | $(1 + a_v)R_1 + R_2 = 0$, no $s$ | none |
| $R$ | $1/(sC)$ | $a_v sRC/(1 + sRC)$ | $(1 + a_v)R + 1/(sC) = 0$ | $s = -1/[(1 + a_v)RC] < 0$ |
| $1/(sC)$ | $R$ | $a_v/(1 + sRC)$ | $(1 + a_v)/(sC) + R = 0$ | $s = -(1 + a_v)/(RC) < 0$ |
| $1/(sC_1)$ | $1/(sC_2)$ | $a_v C_2/(C_1 + C_2)$ | $[(1 + a_v)/C_1 + 1/C_2]/s = 0$ | none ($1/s$ cancels in $1 + \mathscr{R}$) |

Every pole that exists lies on the negative real axis (open left half-plane), so the circuit is always stable in all four cases.

### Step 4 — General argument

The same result follows without enumerating cases. After cancelling any common factor, the pole condition is $Z_2/Z_1 = -(1 + a_v)$, a negative real number. For single resistors and capacitors, $Z_2/Z_1$ takes one of the forms $k$, $ks$, or $k/s$ with $k > 0$:

- $k = -(1 + a_v)$ has no solution;
- $ks = -(1 + a_v)$ and $k/s = -(1 + a_v)$ both yield a negative real root $s < 0$.

Equivalently, by the Nyquist criterion: first, $\mathscr{R}(s)$ has no right-half-plane open-loop poles ($P = 0$: none for the R/R and C/C cases, and a single LHP pole $s = -1/(RC) < 0$ for the R/C and C/R cases). Second, for every finite $\omega \neq 0$, $Z_2(j\omega)/Z_1(j\omega)$ is either positive real or purely imaginary, so $\operatorname{Re}[1 + Z_2(j\omega)/Z_1(j\omega)] \ge 1 > 0$, giving $\operatorname{Re}\mathscr{R}(j\omega) = \operatorname{Re}[a_v/(1 + Z_2/Z_1)] > 0$. At the limits $\omega = 0$ (for $Z_1 = R$, $Z_2 = 1/(sC)$) and $\omega \to \pm\infty$ (for $Z_1 = 1/(sC)$, $Z_2 = R$), $\mathscr{R}(j\omega) \to 0$. Thus $\mathscr{R}(j\omega)$ stays entirely in the closed right half-plane ($\operatorname{Re}\mathscr{R}(j\omega) \ge 0$, phase within $[-90^\circ, 90^\circ]$), remains at distance at least $1$ from $-1$, and can never encircle $-1$ ($N = 0$). Hence the number of RHP closed-loop poles is $Z = N + P = 0$.
