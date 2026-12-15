# Detailed solution - R318

### 1. Find the load admittance

In one matched half, $R=R_1$ runs from the drain of $M_3$ at the output to its gate G, and $C=C_1$ runs from G to the ac-grounded supply. The opposite half uses $R_2,C_2$. The input pair's tail is a differential virtual ground. The ideal gate drive in the first half is $v_{in}/2$, and its opposite-sign response in the second half doubles $v_o$ to give the differential output.

<!-- diagram: diagram-01.cir -->

The gate draws no conduction current. The gate KCL and the output KCL, with optional output conductance $G_o$ of both transistor drains at that node, give

$$
\frac{v_o-v_G}{R}=sCv_G,\qquad
-g_{m1}\frac{v_{in}}{2}
=(g_{m3}+sC)v_G+G_o v_o,\qquad G_o=\frac1{r_{O1}}+\frac1{r_{O3}} .
$$

$$
H(s)=\frac{v_o}{v_{in}/2}
=-g_{m1}\frac{1+sRC}{g_{m3} + G_o + sC(1+G_oR)}.
$$

The gate voltage is $v_G=v_o/(1+sRC)$. The primary estimate omits $G_o$ when $1/r_{O1}+1/r_{O3}\ll g_{m3}$ and $G_oR\ll1$. In that case

$$
Z_L(s)=\frac{1+sRC}{g_{m3}+sC},\qquad
H(s)=-g_{m1}Z_L(s).
$$

At dc, G follows the drain voltage and the PMOS acts as a diode-connected load. At sufficiently high frequency, $C$ holds the gate at ac ground, so the path through $R$ dominates in the $G_o=0$ model. The limits for the effective load with finite $G_o$ are $1/(g_{m3}+G_o)$ and $R/(1+G_oR)$.

### 2. Determine the inductive condition

For $G_o=0$ the zero frequency is $\omega_z=1/(RC)$ and the pole frequency is $\omega_p=g_{m3}/C$. If $g_{m3}R>1$, then $\omega_z<\omega_p$. The magnitude rises from $1/g_{m3}$ to $R$, and the phase is positive. In particular, the load impedance can be written as

$$
Z_L=\frac1{g_{m3}}+\left(R-\frac1{g_{m3}}\right)\parallel sL,\qquad
L=\frac{C}{g_{m3}}\left(R-\frac1{g_{m3}}\right).
$$

<!-- diagram: diagram-02.cir -->

When $R<1/g_{m3}$, the pole comes first, the magnitude falls and the load is capacitive. At equality the pole and zero cancel. With $G_o$ included, comparing $1/(RC)$ with $(g_{m3}+G_o)/[C(1+G_oR)]$ gives the same inductive condition.

### 3. Check the gain direction and phase

For $G_o=0$ the phase relative to the dc sign is

$$
\theta=\arctan(\omega RC)-\arctan(\omega C/g_{m3}).
$$

The two arctangents lie between 0° and 90°, so the magnitude of their difference is below 90°. For the capacitive case the gain decreases from $g_{m1}/g_{m3}$ to $g_{m1}R$. It crosses downward at a finite frequency if $g_{m1}R<1<g_{m1}/g_{m3}$, and the phase lag there is below 90°. An inductive load supplies phase lead, but its gain rises. Even an inductive lead of 45° that would bring the continuously tracked inverting phase to $-135^\circ$ cannot occur at a falling unity crossing. Retaining $G_o$ moves the limits and pole as above and preserves the same distinction between rising and falling gain.
