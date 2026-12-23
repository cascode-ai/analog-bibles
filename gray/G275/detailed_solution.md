# Detailed solution - G275

Take the controlled source $g_mv_{gs}$ as the reference element. Find its return ratio with the input current source zeroed (open), the asymptotic gain $A_\infty$ ($g_m\to\infty$) and the direct feedthrough $d$ ($g_m=0$), and apply Blackman's impedance formula at both ports. Return-ratio analysis is exact for any linear circuit; here, because the gate draws no current and $r_o=\infty$, every quantity takes a simple closed form.

### Step 1 — Transconductance

Assuming the NMOS transistor operates in saturation,

$$
g_m=\sqrt{2k'(W/L)I_D}=\sqrt{2\left(180\ \mu\mathrm{A/V^2}\right)(100)(0.5\ \mathrm{mA})}=4.243\ \mathrm{mA/V}.
$$

(Unrounded: $g_m = 3\sqrt{2}\ \mathrm{mA/V} \approx 4.2426\ \mathrm{mA/V}$.)

### Step 2 — Return ratio

With $i_i=0$ (input open), the gate node connects only to $R_F$, so $R_F$ carries no current and $v_g=v_d$. Disconnect the controlled source $g_mv_{gs}$ (which points from drain to ground) and replace it with an independent test current $i_t$ drawn from the drain node to ground. It flows through $R_L$ alone, so $v_d=-i_tR_L$ and $v_{gs}=v_g=v_d=-i_tR_L$. The returned current is $i_r=g_mv_{gs}=-g_mR_L\,i_t$, giving

$$
\mathcal R=-\frac{i_r}{i_t}=g_mR_L=(4.2426\ \mathrm{mA/V})(15\ \mathrm{k\Omega})=63.64 \approx 63.6 .
$$

This is larger than the two-port loop gain ($g_m(R_L\|R_F)\approx 55.3$) because, with the input open, $R_F$ does not load the drain.

### Step 3 — Asymptotic gain, feedthrough and transresistance

As $g_m\to\infty$, keeping finite drain current forces $v_{gs}\to0$, so the gate is a virtual ground and $i_i$ flows entirely through $R_F$: $A_\infty=-R_F=-100\ \mathrm{k\Omega}$.

With $g_m=0$, the transistor is an open circuit ($r_o=\infty$) and $i_i$ flows through $R_F$ into $R_L$, so $d=v_o/i_i|_{g_m=0}=+R_L=15\ \mathrm{k\Omega}$.

Using the asymptotic gain formula $A = A_\infty\frac{\mathcal R}{1+\mathcal R}+\frac{d}{1+\mathcal R}$:

$$
\frac{v_o}{i_i}=(-100\ \mathrm{k\Omega})\frac{63.64}{64.64}+\frac{15\ \mathrm{k\Omega}}{64.64}=-98{,}453\ \Omega+232\ \Omega=-98{,}221\ \Omega\approx-98.2\ \mathrm{k\Omega},
$$

which equals the exact closed form $R_L(1-g_mR_F)/(1+g_mR_L)$.

### Step 4 — Input and output resistances (Blackman)

Blackman's impedance formula gives $R_{\text{port}} = R_{\text{port}}(g_m=0)\,\dfrac{1+\mathcal R(\text{short})}{1+\mathcal R(\text{open})}$:

- Input: with $g_m=0$, $i_i$ sees $R_F+R_L=115\ \mathrm{k\Omega}$. Shorting the input port forces $v_{gs}=0$, so $\mathcal R(\text{short})=0$; opening the input port ($i_i=0$) gives $\mathcal R(\text{open})=\mathcal R=63.64$.

$$
R_{in}=\frac{R_F+R_L}{1+\mathcal R}=\frac{115\ \mathrm{k\Omega}}{1+63.64}=1.779\ \mathrm{k\Omega}\approx 1.78\ \mathrm{k\Omega}.
$$

- Output: looking across $R_L$ with $i_i=0$ and $g_m=0$, the output sees $R_L$ alone ($R_F$ leads only to the open gate). Shorting the output port forces $v_g=v_d=0$, so $\mathcal R(\text{short})=0$; with the output port open ($R_L$ remaining connected), $\mathcal R(\text{open})=\mathcal R=63.64$.

$$
R_{out}=\frac{R_L}{1+\mathcal R}=\frac{15\ \mathrm{k\Omega}}{1+63.64}=232.1\ \Omega\approx 232\ \Omega .
$$

The closed-loop transresistance and both port resistances coincide with direct nodal analysis; the return-ratio method includes the feedforward through $R_F$ (the term $d$), which the two-port method neglects.
