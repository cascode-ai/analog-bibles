# Detailed solution - A259

Write KCL at the two nodes of the small-signal model in [Fig. 1] to obtain the exact transfer function $V_{\mathrm{out}}(s)/V_{\mathrm{in}}(s)$. Choose $R_z$ so that the $s$ term in the numerator vanishes (sending the zero to infinity), then compute the three poles of the cubic denominator using both widely-spaced-root approximations and exact numerical root finding.

### Step 1 — Small-signal nodal equations and transfer function

The series compensation branch $C_c$–$R_z$ between $V_I$ and $V_{\mathrm{out}}$ has admittance

$$
Y_c(s)=\frac{sC_c}{1+sR_zC_c}.
$$

Writing KCL (sum of currents leaving each node equals zero) at $V_I$ and $V_{\mathrm{out}}$:

$$
\begin{aligned}
g_{mI}V_{\mathrm{in}}+V_I\left(\frac{1}{R_I}+sC_I\right)+(V_I-V_{\mathrm{out}})Y_c(s)&=0,\\
g_{mII}V_I+V_{\mathrm{out}}\left(\frac{1}{R_{II}}+sC_{II}\right)+(V_{\mathrm{out}}-V_I)Y_c(s)&=0.
\end{aligned}
$$

Eliminating $V_I$ yields the exact transfer function

$$
\frac{V_{\mathrm{out}}(s)}{V_{\mathrm{in}}(s)}=\frac{g_{mI}g_{mII}R_IR_{II}\left[1-s\,C_c\left(\dfrac{1}{g_{mII}}-R_z\right)\right]}{1+bs+cs^2+ds^3},
$$

where the dc gain is $a=g_{mI}g_{mII}R_IR_{II}$ (positive because both stages invert) and the denominator coefficients are

$$
\begin{aligned}
b&=(C_{II}+C_c)R_{II}+(C_I+C_c)R_I+g_{mII}R_IR_{II}C_c+R_zC_c,\\
c&=R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II})+R_zC_c(R_IC_I+R_{II}C_{II}),\\
d&=R_IR_{II}R_zC_IC_{II}C_c.
\end{aligned}
$$

### Step 2 — $R_z$ for a zero at infinity

Setting the numerator bracket to zero gives the transmission zero at $z_1=1/[C_c(1/g_{mII}-R_z)]$. Its $s$ term disappears, moving the zero to infinity ($z_1\to\infty$), when

$$
R_z=\frac{1}{g_{mII}}=\frac{1}{500\ \mu\mathrm S}=2\ \mathrm{k\Omega}.
$$

### Step 3 — Denominator coefficients and approximate poles

Substituting $R_I=150\ \mathrm{k\Omega}$, $R_{II}=100\ \mathrm{k\Omega}$, $g_{mII}=500\ \mu\mathrm S$, $C_I=1\ \mathrm{pF}$, $C_{II}=5\ \mathrm{pF}$, $C_c=30\ \mathrm{pF}$, and $R_z=2\ \mathrm{k\Omega}$:

$$
\begin{aligned}
b&=3.5\times10^{-6}+4.65\times10^{-6}+2.25\times10^{-4}+6.0\times10^{-8}=2.332\times10^{-4}\ \mathrm s,\\
c&=2.775\times10^{-12}+3.9\times10^{-14}=2.814\times10^{-12}\ \mathrm{s^2},\\
d&=(150\ \mathrm{k\Omega})(100\ \mathrm{k\Omega})(2\ \mathrm{k\Omega})(1\ \mathrm{pF})(5\ \mathrm{pF})(30\ \mathrm{pF})=4.5\times10^{-21}\ \mathrm{s^3}.
\end{aligned}
$$

Following Allen & Holberg's notation (which reserves $p_3$ for the first-stage mirror pole omitted from [Fig. 1]), label the three poles $p_1$, $p_2$, and $p_4$. For widely spaced roots ($|p_1|\ll|p_2|\ll|p_4|$),

$$
p_1\approx-\frac{1}{b}=-4.29\times10^3\ \mathrm{rad/s},\qquad
p_2\approx-\frac{b}{c}=-82.9\times10^6\ \mathrm{rad/s},\qquad
p_4\approx-\frac{c}{d}=-625\times10^6\ \mathrm{rad/s}.
$$

Applying the standard design approximations $g_{mII}R_I,g_{mII}R_{II}\gg1$ (here $g_{mII}R_I=75$, $g_{mII}R_{II}=50$), $R_z\ll R_I,R_{II}$, and $C_I\ll C_c,C_{II}$ simplifies these three poles to closed-form expressions:

- Dominant pole (Miller term of $b$):

$$
p_1\approx\frac{-1}{g_{mII}R_{II}R_IC_c}=\frac{-1}{(500\ \mu\mathrm S)(100\ \mathrm{k\Omega})(150\ \mathrm{k\Omega})(30\ \mathrm{pF})}=-4.44\times10^{3}\ \mathrm{rad/s}.
$$

- Output pole (keeping the $R_IR_{II}$ term in $c$, then applying $C_I\ll C_c,C_{II}$):

$$
p_2\approx\frac{-g_{mII}C_c}{C_IC_{II}+C_cC_I+C_cC_{II}}=-81.1\times10^{6}\ \mathrm{rad/s}
\quad\longrightarrow\quad
p_2\approx\frac{-g_{mII}}{C_{II}}=\frac{-500\ \mu\mathrm S}{5\ \mathrm{pF}}=-100\times10^{6}\ \mathrm{rad/s}.
$$

- High-frequency pole created by $R_z$ (keeping the $R_IR_{II}$ term in $c$, then applying $C_I\ll C_c,C_{II}$):

$$
p_4\approx-\frac{C_IC_{II}+C_cC_I+C_cC_{II}}{R_zC_IC_{II}C_c}=-\frac{1}{R_z}\left(\frac{1}{C_I}+\frac{1}{C_{II}}+\frac{1}{C_c}\right)=-617\times10^{6}\ \mathrm{rad/s}
\quad\longrightarrow\quad
p_4\approx\frac{-1}{R_zC_I}=\frac{-1}{(2\ \mathrm{k\Omega})(1\ \mathrm{pF})}=-500\times10^{6}\ \mathrm{rad/s}.
$$

### Step 4 — Exact roots and discussion

Solving $1+bs+cs^2+ds^3=0$ numerically (using unrounded $b=2.3321\times10^{-4}\ \mathrm s$):

| Root | Simplified formula (rad/s) | Widely-spaced / fuller form (rad/s) | Exact root (rad/s) |
|---|---|---|---|
| $p_1$ | $-4.44\times10^3$ | $-4.29\times10^3$ ($-1/b$) | $-4.29\times10^3$ |
| $p_2$ | $-100\times10^6$ | $-82.9\times10^6$ ($-b/c$); $-81.1\times10^6$ (fuller) | $-98.3\times10^6$ |
| $p_4$ | $-500\times10^6$ | $-625\times10^6$ ($-c/d$); $-617\times10^6$ (fuller) | $-527\times10^6$ |
| $z_1$ | $\infty$ | $\infty$ | $\infty$ |

All approximations lie within about 20% of the exact roots. The exact $|p_1|$ is slightly smaller than $1/(g_{mII}R_IR_{II}C_c)$ because $g_{mII}R_{II}=50$ and $g_{mII}R_I=75$ are moderate, so the non-Miller terms in $b$ add about $3.6\%$. Because $|p_4/p_2|\approx5.4$ is only moderately large, the widely-spaced-root ratios $-b/c$ and $-c/d$ deviate by about $16\text{--}19\%$ from the exact roots; dropping the $C_I$ terms in the simplified formulas $-g_{mII}/C_{II}$ and $-1/(R_zC_I)$ partially offsets that finite-separation error, landing within about $2\text{--}5\%$ of the exact values. With $R_z=2\ \mathrm{k\Omega}$ the RHP zero is eliminated, leaving the output pole near $-1\times10^8\ \mathrm{rad/s}$ and the high-frequency pole near $-5.3\times10^8\ \mathrm{rad/s}$.
