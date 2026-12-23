# Detailed solution - G375

The amplifier is driven by a current source, so only the equivalent input noise current matters. For shunt-shunt feedback, the input noise current is the basic amplifier's current generator plus its voltage generator divided by $R_F$, plus the thermal noise current of $R_F$. Compute the voltage generator (thermal and flicker parts) of the MOS basic amplifier, form the input noise current density, and integrate it over 0.01 Hz–100 kHz.

### Step 1 — Device transconductance and stage gain

In saturation $g_m=\sqrt{2k'(W/L)I_D}$:

$$
g_m=\sqrt{2(194\ \mu\mathrm A/\mathrm V^2)(100)(100\ \mu\mathrm A)}=1.970\ \mathrm{mS}\approx 1.97\ \mathrm{mS},
$$

so each common-source stage has a voltage gain $A_1 = g_m(5\ \mathrm{k\Omega})=9.85$, and the unloaded three-stage voltage gain is $A = A_1^3 \approx 955$.

### Step 2 — Equivalent input noise current for shunt-shunt feedback

With a current-source input, the source impedance is infinite and only the equivalent input noise current $\overline{i_i^2}$ affects the output. Represent the unloaded three-stage amplifier by its input-referred noise voltage $v_{ia}$ in series with $M_1$'s gate and noise current $i_{ia}$ in shunt at the gate, and represent $R_F$'s thermal noise by a parallel current source $i_{RF}$ ($\overline{i_{RF}^2}/\Delta f = 4kT/R_F$). Since the MOS gate draws no current and device capacitances are neglected, $i_{ia} = 0$.

When $i_i = 0$ (input open-circuited), KCL at $M_1$'s gate forces zero net current in the $R_F$ branch, so $v_o = v_1 - R_F i_{RF}$, while the three-stage amplifier satisfies $v_o = -A(v_1 + v_{ia})$. Eliminating $v_1$ gives $v_o = -\frac{A}{1+A}(v_{ia} + R_F i_{RF})$. Comparing this with the closed-loop transimpedance gain $R_m = v_o/i_i = -\frac{A R_F - R_L}{1+A}$ (where the feedthrough term $R_L/(A R_F) = 5\ \mathrm{k\Omega}/(955\times10\ \mathrm{k\Omega}) \approx 5.2\times10^{-4} \ll 1$ is negligible) yields the standard shunt-feedback result:

$$
\frac{\overline{i_i^2}}{\Delta f}=\frac{\overline{i_{ia}^2}}{\Delta f}+\frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f}+\frac{4kT}{R_F}=\frac{\overline{v_{ia}^2}}{R_F^2\,\Delta f}+\frac{4kT}{R_F}.
$$

### Step 3 — Basic-amplifier voltage generator

Thermal part, referred to the gate of $M_1$: $M_1$'s channel noise, the first-stage 5-kΩ load, $M_2$'s channel noise, and the second-stage 5-kΩ load referred through the first-stage gain $A_1 = 9.85$:

$$
\frac{\overline{v_{ia,th}^2}}{\Delta f}=4kT\left[\frac{2}{3g_m}+\frac{1}{g_m^2(5\ \mathrm{k\Omega})}+\frac{2}{3g_m A_1^2}+\frac{1}{g_m^2(5\ \mathrm{k\Omega})A_1^2}+\dots\right]=4kT(338.4+51.5+3.5+0.5)\ \Omega\approx 4kT(394\ \Omega).
$$

(Stage 3 contributes only $0.04\ \Omega$ and is negligible.)

Flicker part, from the given gate-referred model:

$$
\frac{\overline{v_{ia,f}^2}}{\Delta f}=\frac{K_f}{WLC_{ox}f}=\frac{3\times10^{-24}\ \mathrm{F\cdot V^2}}{(100\ \mu\mathrm m^2)(4.31\ \mathrm{fF/\mu m^2})f}=\frac{6.96\times10^{-12}\ \mathrm{V^2}}{f}
$$

from $M_1$, plus $1/A_1^2 \approx 1.03\%$ from $M_2$ (and $0.01\%$ from $M_3$), giving $\overline{v_{ia,f}^2}/\Delta f = 7.03\times10^{-12}\ \mathrm{V^2}/f$.

### Step 4 — Input noise current density

Dividing $\overline{v_{ia}^2}/\Delta f$ by $R_F^2=(10\ \mathrm{k\Omega})^2 = 10^8\ \Omega^2$ and adding $4kT/R_F=1.66\times10^{-24}\ \mathrm{A^2/Hz}$:

$$
\frac{\overline{i_i^2}}{\Delta f}=1.66\times10^{-24}+6.54\times10^{-26}+\frac{7.03\times10^{-20}\ \mathrm{A^2}}{f}
=1.725\times10^{-24}\ \mathrm{A^2/Hz}+\frac{7.03\times10^{-20}\ \mathrm{A^2}}{f}.
$$

### Step 5 — Integration over 0.01 Hz–100 kHz

The white part integrates to density times bandwidth ($10^5 - 0.01 \approx 10^5\ \mathrm{Hz}$), and the $1/f$ part integrates to a logarithm:

$$
\begin{aligned}
\text{white:}\quad &(1.725\times10^{-24}\ \mathrm{A^2/Hz})(10^5\ \mathrm{Hz})=1.725\times10^{-19}\ \mathrm{A^2},\\
\text{flicker:}\quad &(7.033\times10^{-20}\ \mathrm{A^2})\ln\frac{10^5\ \mathrm{Hz}}{0.01\ \mathrm{Hz}}=(7.033\times10^{-20})(16.12)=1.134\times10^{-18}\ \mathrm{A^2},\\
\overline{i_i^2}&=1.306\times10^{-18}\ \mathrm{A^2}\approx 1.31\times10^{-18}\ \mathrm{A^2},\qquad i_{i,\mathrm{rms}}=1.14\ \mathrm{nA}.
\end{aligned}
$$

About 87% of the total comes from flicker noise converted to a current by $R_F$ (86% from $M_1$ alone and 0.9% from $M_2$), about 13% from the 10-kΩ feedback resistor, and only 0.5% from the basic amplifier's thermal noise. If the feedback resistor (or all resistors) were taken as noiseless, the total would be $1.07\ \mathrm{nA}$ rms.
