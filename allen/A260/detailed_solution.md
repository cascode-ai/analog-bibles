# Detailed solution - A260

Write KCL at the two nodes of the small-signal model in [Fig. 1] to derive the exact transfer function $V_{\mathrm{out}}(s)/V_{\mathrm{in}}(s)$. Choose $R_z$ so that the transmission zero $z_1$ cancels the output pole $p_2$, then compute all roots of the cubic denominator both approximately and exactly, and compare with exact algebraic pole–zero cancellation.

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

Setting the numerator bracket to zero places the transmission zero at

$$
z_1=\frac{1}{C_c\left(1/g_{mII}-R_z\right)}.
$$

### Step 2 — $R_z$ for pole–zero cancellation

Using the standard textbook approximation for the output pole, $p_2\approx -g_{mII}/C_{II}$ (derived in Step 3 under $g_{mII}R_{II}\gg 1$, $R_z\ll R_I,R_{II}$, and $C_I\ll C_c,C_{II}$), set $z_1=p_2$:

$$
\frac{1}{C_c(1/g_{mII}-R_z)}=-\frac{g_{mII}}{C_{II}}
\quad\Rightarrow\quad
R_z=\frac{1}{g_{mII}}+\frac{C_{II}}{g_{mII}C_c}=\frac{C_c+C_{II}}{g_{mII}C_c}.
$$

Substituting $C_c=30\ \mathrm{pF}$, $C_{II}=5\ \mathrm{pF}$, and $g_{mII}=500\ \mu\mathrm S$:

$$
R_z=\frac{30\ \mathrm{pF}+5\ \mathrm{pF}}{(500\ \mu\mathrm S)(30\ \mathrm{pF})}=\frac{7}{3}\ \mathrm{k\Omega}\approx 2.33\ \mathrm{k\Omega}.
$$

Because $R_z>1/g_{mII}=2\ \mathrm{k\Omega}$, the zero moves into the left half-plane (using the unrounded $R_z=\frac{7}{3}\ \mathrm{k\Omega}$):

$$
z_1=\frac{1}{(30\ \mathrm{pF})\left(2\ \mathrm{k\Omega}-\dfrac{7}{3}\ \mathrm{k\Omega}\right)}=-100\times10^{6}\ \mathrm{rad/s}.
$$

*(Exact algebraic cancellation check)* At $s=z_1$, $Y_c(z_1)=g_{mII}$, so the $(g_{mII}-Y_c)V_I$ coupling term in the output-node KCL equation vanishes identically, leaving $(1/R_{II}+g_{mII}+sC_{II})V_{\mathrm{out}}=0$. Hence exact cancellation of $p_2$ occurs at

$$
z_1=p_2=-\frac{g_{mII}+1/R_{II}}{C_{II}}=-\frac{500\ \mu\mathrm S+10\ \mu\mathrm S}{5\ \mathrm{pF}}=-102\times10^6\ \mathrm{rad/s},
$$

which requires $R_{z,\mathrm{exact}}=\dfrac{1}{g_{mII}}+\dfrac{C_{II}}{C_c(g_{mII}+1/R_{II})}=2.327\ \mathrm{k\Omega}$, only $0.28\%$ below $7/3\ \mathrm{k\Omega}$ and identical to three significant figures ($2.33\ \mathrm{k\Omega}$).

### Step 3 — Denominator coefficients and approximate poles

Substituting $R_I=150\ \mathrm{k\Omega}$, $R_{II}=100\ \mathrm{k\Omega}$, $g_{mII}=500\ \mu\mathrm S$, $C_I=1\ \mathrm{pF}$, $C_{II}=5\ \mathrm{pF}$, $C_c=30\ \mathrm{pF}$, and unrounded $R_z=\frac{7}{3}\ \mathrm{k\Omega}$:

$$
\begin{aligned}
b&=3.5\times10^{-6}+4.65\times10^{-6}+2.25\times10^{-4}+7.0\times10^{-8}=2.3322\times10^{-4}\ \mathrm s\approx 2.332\times10^{-4}\ \mathrm s,\\
c&=2.775\times10^{-12}+4.55\times10^{-14}=2.8205\times10^{-12}\ \mathrm{s^2}\approx 2.821\times10^{-12}\ \mathrm{s^2},\\
d&=(150\ \mathrm{k\Omega})(100\ \mathrm{k\Omega})\left(\frac{7}{3}\ \mathrm{k\Omega}\right)(1\ \mathrm{pF})(5\ \mathrm{pF})(30\ \mathrm{pF})=5.25\times10^{-21}\ \mathrm{s^3}.
\end{aligned}
$$

Following Allen & Holberg's notation (which reserves $p_3$ for the first-stage mirror pole omitted from [Fig. 1]), label the three poles $p_1$, $p_2$, and $p_4$. For widely spaced roots ($|p_1|\ll|p_2|\ll|p_4|$),

$$
p_1\approx-\frac{1}{b}=-4.29\times10^3\ \mathrm{rad/s},\qquad
p_2\approx-\frac{b}{c}=-82.7\times10^6\ \mathrm{rad/s},\qquad
p_4\approx-\frac{c}{d}=-537\times10^6\ \mathrm{rad/s}.
$$

Applying the standard design approximations $g_{mII}R_I,g_{mII}R_{II}\gg1$ (here $g_{mII}R_I=75$, $g_{mII}R_{II}=50$), $R_z\ll R_I,R_{II}$, and $C_I\ll C_c,C_{II}$ simplifies these to closed-form expressions:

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
p_4\approx-\frac{C_IC_{II}+C_cC_I+C_cC_{II}}{R_zC_IC_{II}C_c}=-\frac{1}{R_z}\left(\frac{1}{C_I}+\frac{1}{C_{II}}+\frac{1}{C_c}\right)=-529\times10^{6}\ \mathrm{rad/s}
\quad\longrightarrow\quad
p_4\approx\frac{-1}{R_zC_I}=\frac{-1}{\left(\frac{7}{3}\ \mathrm{k\Omega}\right)(1\ \mathrm{pF})}=-429\times10^{6}\ \mathrm{rad/s}.
$$

### Step 4 — Exact roots and discussion

Solving $1+bs+cs^2+ds^3=0$ numerically with the unrounded coefficients at $R_z=\frac{7}{3}\ \mathrm{k\Omega}$:

| Root | Simplified formula (rad/s) | Widely-spaced / fuller form (rad/s) | Exact root at $R_z=\frac{7}{3}\ \mathrm{k\Omega}$ (rad/s) |
|---|---|---|---|
| $p_1$ | $-4.44\times10^3$ | $-4.29\times10^3$ ($-1/b$) | $-4.29\times10^3$ |
| $p_2$ | $-100\times10^6$ | $-82.7\times10^6$ ($-b/c$); $-81.1\times10^6$ (fuller) | $-102\times10^6$ |
| $z_1$ | $-100\times10^6$ | $-100\times10^6$ | $-100\times10^6$ |
| $p_4$ | $-429\times10^6$ | $-537\times10^6$ ($-c/d$); $-529\times10^6$ (fuller) | $-435\times10^6$ |

With the standard textbook choice $R_z=\frac{7}{3}\ \mathrm{k\Omega}\approx2.33\ \mathrm{k\Omega}$, the zero ($-100\times10^6\ \mathrm{rad/s}$) lies about $2.0\%$ ($2.04\%$) from the exact output pole ($-102.1\times10^6\ \mathrm{rad/s}$), so pole–zero cancellation is nearly complete (and becomes exact at $R_{z,\mathrm{exact}}=2.327\ \mathrm{k\Omega}$, yielding $z_1=p_2=-102\times10^6\ \mathrm{rad/s}$, $p_1=-4.29\times10^3\ \mathrm{rad/s}$, and $p_4=-437\times10^6\ \mathrm{rad/s}$). Because $|p_4/p_2|\approx4.3$ is only moderately large, the widely-spaced-root ratios $-b/c$ and $-c/d$ deviate by about $19\text{--}23\%$ from the exact high-frequency roots, whereas the simplified formulas $-g_{mII}/C_{II}$ and $-1/(R_zC_I)$ fall within about $1.5\text{--}2.0\%$ of the exact values (and as shown in Step 2, the exact cancelled output pole $-(g_{mII}+1/R_{II})/C_{II}$ is independent of $C_I$). After cancelling $p_2$, the amplifier is left with the dominant pole at about $-4.29\times10^3\ \mathrm{rad/s}$ and the $R_z$ pole at about $-4.35\times10^8\ \mathrm{rad/s}$, which now limits the usable GB.
