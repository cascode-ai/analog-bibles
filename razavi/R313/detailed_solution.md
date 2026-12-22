# Detailed solution - R313

### Bias and capacitance assumptions

The gate at fixed bias $V_b$ and the body are AC grounds. Use the listed effective dimensions $W = 50\ \mu\mathrm{m}$, $L = 0.5\ \mu\mathrm{m}$ and the long-channel saturation square law. With $\epsilon_{ox} \simeq 3.9\epsilon_0$ and the listed $t_{ox} = 9\ \mathrm{nm}$,

$$
C_{ox} = \frac{\epsilon_{ox}}{t_{ox}} \simeq 3.84\ \mathrm{fF/\mu m^2},
\qquad
g_m = \sqrt{2\mu_n C_{ox}(W/L)_1 I_D} \simeq 5.18\ \mathrm{mS}.
$$

The given $I_D = 1\ \mathrm{mA}$ and $R_D = 2\ \mathrm{k\Omega}$ set $V_{D,Q} = V_{DD} - I_D R_D = 1\ \mathrm{V}$. The DC source voltage is unspecified. For a grounded bulk, saturation requires $1\ \mathrm{V} - V_{S,Q} \ge V_{ov} = 2I_D/g_m \simeq 0.386\ \mathrm{V}$. A DC bias with $V_{S,Q} = 0$ is used below as an example meeting this condition. The body transconductance is

$$
g_{mb} = \frac{\gamma g_m}{2\sqrt{\Phi + V_{SB}}}, \qquad \Phi = 2\Phi_F.
$$

For $V_{SB} = 0$, $g_{mb} \simeq 1.23\ \mathrm{mS}$ and $g_m + g_{mb} \simeq 6.41\ \mathrm{mS}$. Setting $\lambda = 0$ sets the channel output conductance to zero.

Use $C_{GD} = W C_{GDO} = 20\ \mathrm{fF}$ and $C_{GS} = \tfrac{2}{3}W L C_{ox} + W C_{GSO} \simeq 84.0\ \mathrm{fF}$, approximating the unlisted $C_{GSO}$ by $C_{GDO}$. For either source or drain junction with reverse voltage $V_R$, area $A$, and perimeter $P$,

$$
C_j(V_R) = \frac{A C_J}{(1 + V_R/P_B)^{M_J}} + \frac{P C_{JSW}}{(1 + V_R/P_B)^{M_{JSW}}}.
$$

No junction diffusion length is specified in the problem statement. Adopting an illustrative rectangular diffusion of length $E = 1.5\ \mu\mathrm{m}$ and width $W = 50\ \mu\mathrm{m}$ gives $A = 75\ \mu\mathrm{m}^2$ and $P = 103\ \mu\mathrm{m}$. The Table 2.1 densities then yield $C_{SB}(0) \simeq 42.4\ \mathrm{fF}$ and $C_{DB}(1\ \mathrm{V}) \simeq 30.3\ \mathrm{fF}$, so $C_S = C_{GS} + C_{SB} \simeq 126.3\ \mathrm{fF}$ and $C_D = C_{GD} + C_{DB} \simeq 50.3\ \mathrm{fF}$.

### Solve the common-gate stage

The incremental drain-to-source current is $-(g_m + g_{mb})V_S$. With $C_S = C_{GS} + C_{SB}$ and $C_D = C_{GD} + C_{DB}$ to AC ground as in Fig. 6.31, KCL at the source and drain nodes gives

$$
\frac{V_{in} - V_S}{R_S} = (g_m + g_{mb} + sC_S)V_S, \qquad
\left(\frac{1}{R_D} + sC_D\right)V_{out} = (g_m + g_{mb})V_S.
$$

Because $V_{out}$ does not feed back into the source equation ($\lambda = 0$ and $C_{GD}$ connects to the AC-grounded gate), the transfer function factors directly into two independent real poles:

$$
\frac{V_{out}}{V_{in}}(s) = \frac{(g_m + g_{mb})R_D}{\left[1 + (g_m + g_{mb})R_S + sR_S C_S\right](1 + sR_D C_D)}.
$$

Reading off the low-frequency gain and pole locations:

$$
A_0 = \frac{(g_m + g_{mb})R_D}{1 + (g_m + g_{mb})R_S}, \qquad
s_S = -\frac{g_m + g_{mb} + 1/R_S}{C_S}, \qquad
s_D = -\frac{1}{R_D C_D}.
$$

For the example including body effect and reverse-biased drain junction ($g_m + g_{mb} = 6.41\ \mathrm{mS}$, $C_S = 126.3\ \mathrm{fF}$, $C_D = 50.3\ \mathrm{fF}$), the gain is $+1.73$, and the poles are $s_S = -5.87\times 10^{10}\ \mathrm{rad/s}$ and $s_D = -9.94\times 10^9\ \mathrm{rad/s}$, corresponding via $f = |s|/(2\pi)$ to $9.34\ \mathrm{GHz}$ and $1.58\ \mathrm{GHz}$. If both junctions are approximated by their zero-bias values and $g_{mb}$ is neglected ($g_m = 5.18\ \mathrm{mS}$, $C_S = 126.3\ \mathrm{fF}$, $C_D = 62.4\ \mathrm{fF}$), the same formulas yield $A_0 = +1.68$, $f_S = 7.79\ \mathrm{GHz}$, and $f_D = 1.28\ \mathrm{GHz}$.

### Compare with the same-device common-source stage

The comparison refers to the common-source stage of Problem 6.3 (originally Problem 6.9 in the 1st edition; the 2nd-edition textbook left the "Problem 6.9" cross-reference unupdated after reassigning Problem 6.9 to a different exercise), which uses the same device and resistor values ($(W/L)_1 = 50/0.5$, $I_{D1} = 1\ \mathrm{mA}$, $R_D = 2\ \mathrm{k\Omega}$, $R_S = 1\ \mathrm{k\Omega}$) and is evaluated here with $\lambda = 0$ for an apples-to-apples comparison. Its source is grounded, $R_S$ drives the gate, and $C_{GD}$ bridges gate and drain:

<!-- diagram: diagram-01.cir -->

At DC the gate draws no current, so the low-frequency gain is $A_0 = -g_m R_D \simeq -10.4$. To find the poles, write KCL at the gate and drain nodes:

$$
\begin{aligned}
\frac{V_{in} - V_G}{R_S} &= sC_{GS}V_G + sC_{GD}(V_G - V_{out}), \\
0 &= g_m V_G + \left(\frac{1}{R_D} + sC_{DB}\right)V_{out} + sC_{GD}(V_{out} - V_G).
\end{aligned}
$$

Eliminating $V_G$ yields the normalized denominator $1 + bs + as^2$, where

$$
\begin{aligned}
a &= R_S R_D\left[C_{GS}C_{GD} + (C_{GS} + C_{GD})C_{DB}\right], \\
b &= R_S C_{GS} + R_S(1 + g_m R_D)C_{GD} + R_D(C_{GD} + C_{DB}), \\
s_{1,2} &= \frac{-b \pm \sqrt{b^2 - 4a}}{2a}.
\end{aligned}
$$

Substituting the reverse-biased values ($R_S = 1\ \mathrm{k\Omega}$, $R_D = 2\ \mathrm{k\Omega}$, $g_m R_D = 10.37$, $C_{GS} \simeq 84.0\ \mathrm{fF}$, $C_{GD} = 20\ \mathrm{fF}$, $C_{DB} \simeq 30.3\ \mathrm{fF}$) gives

$$
\begin{aligned}
b &\simeq (1\ \mathrm{k\Omega})(84.0\ \mathrm{fF}) + (1\ \mathrm{k\Omega})(1 + 10.37)(20\ \mathrm{fF}) + (2\ \mathrm{k\Omega})(50.3\ \mathrm{fF}) \\
&\simeq 84.0\ \mathrm{ps} + 227.3\ \mathrm{ps} + 100.6\ \mathrm{ps} \simeq 412\ \mathrm{ps} = 4.12\times 10^{-10}\ \mathrm{s},
\end{aligned}
$$

and $a \simeq 9.66\times 10^{-21}\ \mathrm{s^2}$, yielding pole frequencies of $0.41\ \mathrm{GHz}$ and $6.37\ \mathrm{GHz}$. Using the zero-bias drain capacitance $C_{DB} \simeq 42.4\ \mathrm{fF}$ increases $R_D(C_{GD} + C_{DB})$ to $124.8\ \mathrm{ps}$ ($b \simeq 436\ \mathrm{ps}$, $a \simeq 1.22\times 10^{-20}\ \mathrm{s^2}$), giving $0.39\ \mathrm{GHz}$ and $5.31\ \mathrm{GHz}$.

Notice that the Miller term $R_S(1 + g_m R_D)C_{GD} \simeq 227\ \mathrm{ps}$ alone accounts for more than half of $b$ and pushes the common-source dominant pole down to $\sim 0.4\ \mathrm{GHz}$. In the common-gate stage, $C_{GD}$ connects to the AC-grounded gate and merely adds directly to $C_D$ without Miller multiplication, raising the dominant pole frequency to $1.58\ \mathrm{GHz}$ (or $1.28\ \mathrm{GHz}$) at the expense of a roughly sixfold drop in low-frequency gain magnitude caused by $R_S$ loading at the source.
