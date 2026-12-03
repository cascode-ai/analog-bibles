# Detailed solution - R169

### 1. Small-signal bias parameters

Let $X$ and $Y$ be the left and right drains, $P$ the common source, and $v_o=v_X-v_Y$. Lowercase voltages and currents denote small-signal changes about the DC bias. Assume the NMOS devices are biased in saturation and stay there for the small-signal analysis. The 1.5 V common-mode level sets the operating point. The available drain and tail voltage headroom depends on the supply and bias voltages.

The tail transistor carries $I_{SS}=1\ \mathrm{mA}$. With small-signal output conductance $g_{ds}\approx\lambda I_{SS}$, its output resistance is

$$
R_{SS}\approx\frac{1}{\lambda I_{SS}}
=\frac{1}{(0.1\ \mathrm{V^{-1}})(1\ \mathrm{mA})}
=10\ \mathrm{k}\Omega.
$$

For each matched input device, $I_D=I_{SS}/2$. The saturation square law is $I_D=\beta V_{ov}^2/2$, where $\beta=\mu_n C_{ox}(W/L)$ and $V_{ov}=V_{GS}-V_{TH}$. Differentiating gives $g_m=\beta V_{ov}=\sqrt{2\beta I_D}$. Using $\beta=(134\ \mu\mathrm{A/V^2})(50/0.5)=13.4\ \mathrm{mA/V^2}$,

$$
g_m=\sqrt{2(13.4\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})}\approx3.6606\ \mathrm{mS}.
$$

The right load exceeds the left one by $\Delta R_D=0.005R_D=(0.005)(2\ \mathrm{k}\Omega)=10\ \Omega$.

### 2. Differential gain

For a pure differential input $v_{dm}=v_{in1}-v_{in2}$, the gate changes are $+v_{dm}/2$ and $-v_{dm}/2$. With matched $g_m$ and input-device output conductance neglected, their contributions to the total source current cancel. The source is at AC ground. The drain changes are $v_X=-g_m(v_{dm}/2)R_D$ and $v_Y=g_m(v_{dm}/2)(R_D+\Delta R_D)$, giving

$$
A_{DM}=\frac{v_X-v_Y}{v_{dm}}=-g_m(R_D+\Delta R_D/2),\qquad
|A_{DM}|\approx(3.6606\ \mathrm{mS})(2.005\ \mathrm{k}\Omega)\approx7.34.
$$

Replacing the average load by $R_D$ gives $|A_{DM}|\approx7.32$, a change of about 0.25%.

### 3. Common-mode to differential conversion

A common-mode change $v_{cm}$ appears equally on both gates. Each transistor has the same small-signal drain current $i=g_m(v_{cm}-v_P)$.

<!-- diagram: diagram-01.cir -->

At the source node the tail resistance carries both currents, so $v_P=2iR_{SS}$. Solving for $i$ gives

$$
i=g_m(v_{cm}-2iR_{SS})
\quad\Longrightarrow\quad
i=\frac{g_m}{1+2g_mR_{SS}}v_{cm}.
$$

The drain voltages change by $v_X=-iR_D$ and $v_Y=-i(R_D+\Delta R_D)$. Their difference is $i\Delta R_D$, so

$$
A_{CM-DM}=\frac{g_m\Delta R_D}{1+2g_mR_{SS}}
\approx\frac{(3.6606\ \mathrm{mS})(10\ \Omega)}{1+2(3.6606\ \mathrm{mS})(10\ \mathrm{k}\Omega)}
\approx4.93\times10^{-4}.
$$

The tail resistance reduces the common-mode current by a factor of about 74.2. The differential output takes the voltage difference across the two loads, which vanishes for equal loads in this model.

### 4. Calculate the CMRR

Use the differential output for both gains. Dividing the differential gain from step 2 by the conversion gain from step 3 cancels the $g_m$ in their numerators:

$$
\begin{aligned}
\mathrm{CMRR}
&=\frac{|A_{DM}|}{|A_{CM-DM}|}
 =\frac{R_D+\Delta R_D/2}{\Delta R_D}(1+2g_mR_{SS})\\
&\approx\frac{2.005\ \mathrm{k}\Omega}{10\ \Omega}(74.212)
 \approx1.49\times10^4.
\end{aligned}
$$

This amplitude ratio is $20\log_{10}(\mathrm{CMRR})\approx83.45\ \mathrm{dB}$. With the $g_mR_D$ approximation, the result is about $1.484\times10^4$ ($83.43\ \mathrm{dB}$). The ratio contains the inverse load mismatch and the reduction of the common-mode current by the tail impedance.
