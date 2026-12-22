# Detailed solution - G069

The drain of the p-channel $M_1$ and the gate of the n-channel $M_2$ meet at node 2. The input drives the gate of $M_1$. Its source and the drain of $M_2$ meet at the output, and the source of $M_2$ is grounded. Find the DC currents first, then use the small-signal voltage $v_2$ at node 2 to obtain the output current with $v_o=0$.

### Step 1 — Bias currents

The gate of $M_2$ draws no DC current, so KCL at node 2 sets the source-to-drain current magnitude of $M_1$ to $I_{D1}=I_2=100\ \mu\mathrm A$. At the output node, $I_1$ supplies both transistors. The drain current of $M_2$ is therefore

$$
I_{D2}=I_1-I_{D1}=200\ \mu\mathrm A-100\ \mu\mathrm A=100\ \mu\mathrm A.
$$

### Step 2 — Small-signal parameters

Both transistors are assumed to operate in the active region. Let $V_{\mathrm{OV}}$ be the positive gate overdrive, $V_{SG}-|V_{Tp}|$ for $M_1$ and $V_{GS}-V_{Tn}$ for $M_2$. Differentiating the stated square law $I_D=\tfrac12 k'(W/L_{\mathrm{eff}})V_{\mathrm{OV}}^2$ with respect to $V_{\mathrm{OV}}$ and eliminating $V_{\mathrm{OV}}$ gives

$$
g_m=k'\frac{W}{L_{\mathrm{eff}}}V_{\mathrm{OV}}
=\sqrt{2k'\frac{W}{L_{\mathrm{eff}}}I_D}.
$$

With $L_{\mathrm{eff}}=0.12\ \mu\mathrm m$, the width-to-length ratios are $250$ for $M_1$ and about $83.33$ for $M_2$. Using $k'_p$ for $M_1$ and $k'_n$ for $M_2$ gives

$$
\begin{aligned}
g_{m1}&=\sqrt{2(65\ \mu\mathrm{A/V^2})(250)(100\ \mu\mathrm A)}
=1.803\ \mathrm{mA/V},\\
g_{m2}&=\sqrt{2(194\ \mu\mathrm{A/V^2})(83.33)(100\ \mu\mathrm A)}
=1.798\ \mathrm{mA/V}.
\end{aligned}
$$

Use the stated channel-length modulation relations $\lambda=(dX_d/dV_{DS})/L_{\mathrm{eff}}$ and $r_o=1/(\lambda I_D)$ for the small-signal output resistance. For $M_1$ these give

$$
\lambda_p=\frac{0.04\ \mu\mathrm{m/V}}{0.12\ \mu\mathrm m}
\approx0.333\ \mathrm{V^{-1}},\qquad
r_{o1}=\frac{1}{(1/3\ \mathrm{V^{-1}})(100\ \mu\mathrm A)}
=30\ \mathrm{k\Omega}.
$$

### Step 3 — Node 2 with the output shorted

The short holds the small-signal output voltage at $v_o=0$. Use the small-signal model with body effect ignored. Define $i_{d1}$ as the current increment from source to drain of $M_1$ into node 2. It is the sum of the controlled-source current and the current through $r_{o1}$,

$$
i_{d1}=g_{m1}(v_o-v_i)+\frac{v_o-v_2}{r_{o1}}.
$$

The ideal current source $I_2$ is an open circuit for small signals, and the gate of $M_2$ draws no current in this model. KCL at node 2 thus gives $i_{d1}=0$. Setting $v_o=0$ yields

$$
0=-g_{m1}v_i-\frac{v_2}{r_{o1}},\qquad
\frac{v_2}{v_i}=-g_{m1}r_{o1}\approx-54.
$$

### Step 4 — Short-circuit current and transconductance

Define $i_{d2}$ as the current increment from drain to source of $M_2$, and $i_o$ as the current increment from the output node into the short. With the source of $M_2$ grounded, its gate-to-source voltage is $v_2$, and its drain-to-source voltage is $v_o$. The small-signal model gives

$$
i_{d2}=g_{m2}v_2+\frac{v_o}{r_{o2}}=g_{m2}v_2
\qquad (v_o=0).
$$

The ideal source $I_1$ supplies zero small-signal current. KCL at the output gives $i_o+i_{d1}+i_{d2}=0$, and Step 3 gives $i_{d1}=0$. Hence

$$
i_o=-g_{m2}v_2=g_{m1}g_{m2}r_{o1}v_i.
$$

The short-circuit transconductance for this current direction is

$$
G_m=\left.\frac{i_o}{v_i}\right|_{v_o=0}
=g_{m1}g_{m2}r_{o1}
=(1.803\ \mathrm{mA/V})(1.798\ \mathrm{mA/V})(30\ \mathrm{k\Omega})
\approx+97.2\ \mathrm{mA/V}.
$$

A positive $v_i$ reduces the current drawn by $M_2$, giving a positive current increment into the short. The magnitude is about $g_{m2}r_{o1}\approx54$ times $g_{m1}$, the short-circuit transconductance of a simple source follower in this model.
