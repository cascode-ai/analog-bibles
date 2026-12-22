# Detailed solution - G078

### Small-signal model

The sources share a tail node at voltage $v_t$, connected to ground through $r_{\text{tail}}$. Each drain connects to AC ground through its load $R_1$ or $R_2$. Let $i_{dk}$ be the small-signal drain current of $M_k$, positive from drain to source. With equal transconductances $g_m$, infinite $r_o$, and no body effect, the transistor model and drain-node equation give

$$
i_{dk}=g_m(v_{ik}-v_t),\qquad v_{ok}=-R_ki_{dk},\qquad k=1,2.
$$

The load resistances therefore affect the drain voltages through the current-to-voltage conversion. Solve for the currents separately under pure differential and pure common-mode input, then use the output difference and average to obtain the four gains. Define $\bar R=(R_1+R_2)/2=10\ \mathrm{k\Omega}$ and $\Delta R=R_1-R_2=0.2\ \mathrm{k\Omega}$.

### Step 1 — Drain currents for a differential input

Set $v_{ic}=0$, so $v_{i1}=v_{id}/2$ and $v_{i2}=-v_{id}/2$. The two small-signal currents sum to the current through the tail resistor. Applying Kirchhoff's current law at the tail node gives

$$
g_m(v_{i1}+v_{i2}-2v_t)=\frac{v_t}{r_{\text{tail}}}.
$$

Since $v_{i1}+v_{i2}=0$, this gives $(2g_m+1/r_{\text{tail}})v_t=0$ and hence $v_t=0$. The tail node is a virtual AC ground for the two half-circuits, giving

$$
i_{d1}=-i_{d2}=g_m\frac{v_{id}}{2}.
$$

### Step 2 — Gains for a differential input

Multiplying the currents from Step 1 by the corresponding negative load resistances gives

$$
v_{o1}=-g_m\frac{v_{id}}{2}R_1,\qquad v_{o2}=+g_m\frac{v_{id}}{2}R_2.
$$

Subtracting the outputs adds the two load contributions. Averaging them leaves a term proportional to the load difference. The gains are

$$
A_{dm}=\frac{v_{o1}-v_{o2}}{v_{id}}
=-\frac{g_m(R_1+R_2)}{2}
=-g_m\bar R
=-(1\ \mathrm{mA/V})(10\ \mathrm{k\Omega})=-10,
$$

$$
A_{dm-cm}=\frac{(v_{o1}+v_{o2})/2}{v_{id}}
=-\frac{g_m(R_1-R_2)}{4}
=-\frac{(1\ \mathrm{mA/V})(0.2\ \mathrm{k\Omega})}{4}=-0.05.
$$

### Step 3 — Drain currents for a common-mode input

Set $v_{id}=0$, so $v_{i1}=v_{i2}=v_{ic}$. Both transistors have the same gate-to-source voltage and carry the same small-signal current $i_d$. The tail resistor carries $2i_d$, so $v_t=2i_dr_{\text{tail}}$. In each half-circuit this is the voltage produced by $i_d$ flowing through a source resistance $2r_{\text{tail}}$. Substituting into the transistor model gives

$$
\begin{aligned}
i_d&=g_m(v_{ic}-2i_dr_{\text{tail}}),\\
i_{d1}=i_{d2}=i_d&=\frac{g_mv_{ic}}{1+2g_mr_{\text{tail}}},\\
1+2g_mr_{\text{tail}}&=1+2(1\ \mathrm{mA/V})(1\ \mathrm{M\Omega})=2001.
\end{aligned}
$$

### Step 4 — Gains for a common-mode input

The drain voltages are $v_{o1}=-R_1i_d$ and $v_{o2}=-R_2i_d$. Their average is $-\bar R i_d$, and their difference is $-\Delta R i_d$. Using the current from Step 3 gives

$$
A_{cm}=\frac{(v_{o1}+v_{o2})/2}{v_{ic}}
=-\frac{g_m\bar R}{1+2g_mr_{\text{tail}}}
=-\frac{10}{2001}\approx-5.0\times10^{-3},
$$

$$
A_{cm-dm}=\frac{v_{o1}-v_{o2}}{v_{ic}}
=-\frac{g_m\Delta R}{1+2g_mr_{\text{tail}}}
=-\frac{0.2}{2001}\approx-1.0\times10^{-4}.
$$

All four gains are in V/V. Increasing $r_{\text{tail}}$ reduces the magnitudes of both gains driven by common-mode input. For differential input the tail current stays constant to first order, and the unequal loads convert the equal and opposite drain-current changes into a common-mode output.
