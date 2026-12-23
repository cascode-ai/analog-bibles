# Detailed solution - G185

The small-signal circuit has two capacitors, $C_{gs}$ and $C_{gd}$ ($C_{db}=C_{sb}=0$), and infinite output resistance ($\lambda=0$, $r_o\to\infty$), so the gain has two poles. Write the node equations, read the coefficients of the second-order denominator, and use the widely-separated-pole approximation $|p_2|\approx a_1/a_2$, checking it against the exact roots.

### Step 1 — Device parameters

Assuming the NMOS operates in saturation, from the given geometry $L_{\text{eff}}=L_{\text{drwn}}-2L_d-X_d=2-2(0.2)-0=1.6\ \mu\mathrm{m}$ and $W/L_{\text{eff}}=100/1.6=62.5$. Using the square-law model and retaining unrounded intermediate values:

$$
g_m=\sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D}=\sqrt{2(60\ \mu\mathrm A/\mathrm V^2)(62.5)(0.5\ \mathrm{mA})}\approx 1.936\ \mathrm{mA/V}\quad(\approx 1.94\ \mathrm{mA/V}),
$$
$$
C_{gs}=\tfrac23WL_{\text{eff}}C_{ox}=\tfrac23(100\ \mu\mathrm m)(1.6\ \mu\mathrm m)(0.7\ \mathrm{fF/\mu m^2})\approx 74.67\ \mathrm{fF}\quad(\approx 74.7\ \mathrm{fF}),\qquad C_{gd}=14\ \mathrm{fF}.
$$

### Step 2 — Transfer function

With $\lambda=0$ ($r_o\to\infty$) and $C_{db}=C_{sb}=0$, KCL at the gate (voltage $v_g$) and at the drain (voltage $v_o$) gives:

$$
\frac{v_i-v_g}{R_S}=sC_{gs}v_g+sC_{gd}(v_g-v_o),\qquad
sC_{gd}(v_g-v_o)=g_mv_g+\frac{v_o}{R_L}.
$$

Eliminating $v_g$ gives

$$
\frac{v_o}{v_i}=\frac{-g_mR_L\,(1-sC_{gd}/g_m)}{1+a_1s+a_2s^2},
$$
$$
a_1=R_S\bigl[C_{gs}+C_{gd}(1+g_mR_L)\bigr]+R_LC_{gd},\qquad a_2=R_SR_LC_{gs}C_{gd}.
$$

Numerically $a_1\approx 2.312\times10^{-9}\ \mathrm{s}$ ($\approx 2.31\times10^{-9}\ \mathrm{s}$) and $a_2\approx 5.227\times10^{-20}\ \mathrm s^2$ ($\approx 5.23\times10^{-20}\ \mathrm s^2$).

### Step 3 — Nondominant pole

Writing the denominator in terms of the two real left-half-plane poles $p_1=-|p_1|$ and $p_2=-|p_2|$ gives the exact factorization

$$
1+a_1s+a_2s^2=\left(1+\frac{s}{|p_1|}\right)\left(1+\frac{s}{|p_2|}\right),
$$

so $a_1=1/|p_1|+1/|p_2|$ and $a_2=1/(|p_1||p_2|)$ (equivalently $|p_1|+|p_2|=a_1/a_2$). If $|p_1|\ll|p_2|$, then $|p_1|\approx 1/a_1$ and

$$
|p_2|\approx\frac{a_1}{a_2}=\frac1{R_LC_{gd}}+\frac1{R_SC_{gs}}+\frac1{R_LC_{gs}}+\frac{g_m}{C_{gs}} .
$$

(Note that the reciprocal short-circuit time constants—shorting $C_{gs}$ gives $R_{gd,\text{sc}}=R_L$, and shorting $C_{gd}$ gives $1/R_{gs,\text{sc}}=1/R_S+1/R_L+g_m$—yield the exact same sum $a_1/a_2$.)

| Term | Value (rad/s) |
|---|---|
| $1/(R_LC_{gd})=1/[(5\ \mathrm{k\Omega})(14\ \mathrm{fF})]$ | $1.43\times10^{10}$ |
| $1/(R_SC_{gs})=1/[(10\ \mathrm{k\Omega})(74.67\ \mathrm{fF})]$ | $1.34\times10^{9}$ |
| $1/(R_LC_{gs})=1/[(5\ \mathrm{k\Omega})(74.67\ \mathrm{fF})]$ | $2.68\times10^{9}$ |
| $g_m/C_{gs}=(1.936\ \mathrm{mA/V})/(74.67\ \mathrm{fF})$ | $2.59\times10^{10}$ |

$$
|p_2|\approx 4.42\times10^{10}\ \mathrm{rad/s},\qquad f_2=\frac{|p_2|}{2\pi}\approx 7.04\ \mathrm{GHz}.
$$

### Step 4 — Check of the approximation

The dominant-pole approximation gives $|p_1|\approx 1/a_1=4.32\times10^8\ \mathrm{rad/s}$ ($68.8\ \mathrm{MHz}$, about $69\ \mathrm{MHz}$), a factor of about 100 below $|p_2|$, so the separation assumed in Step 3 holds. Solving $1+a_1s+a_2s^2=0$ directly gives the exact poles $p_1=-4.37\times10^8\ \mathrm{rad/s}$ ($|p_1|=4.37\times10^8\ \mathrm{rad/s}$, $69.5\ \mathrm{MHz}$) and $p_2=-4.38\times10^{10}\ \mathrm{rad/s}$ ($|p_2|=4.38\times10^{10}\ \mathrm{rad/s}$, $6.97\ \mathrm{GHz}$), so the nondominant pole magnitude is $|p_2|\approx 4.4\times10^{10}\ \mathrm{rad/s}$, about $7.0\ \mathrm{GHz}$. It lies above $\omega_T=g_m/(C_{gs}+C_{gd})=2.18\times10^{10}\ \mathrm{rad/s}$ ($3.48\ \mathrm{GHz}$), mainly because of the $g_m/C_{gs}$ and $1/(R_LC_{gd})$ terms.
