# Detailed solution - R168


**Model and parameter assumptions.** The main result uses the Chapter 4 hand model with matched input devices in saturation, omitting input-device \(r_{O1,2}\) and \(g_{mb1,2}\), while retaining the tail output resistance \(R_{SS}=1/(\lambda I_{SS})=10\ \mathrm{k}\Omega\). From Table 2.1, \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\) for \(t_{ox}=9\times10^{-9}\ \mathrm m\), so \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\), rounded to \(134\ \mu\mathrm{A/V^2}\) below. With \(V_{TO}=0.7\ \mathrm V\), \(\gamma=0.45\ \mathrm{V^{1/2}}\), \(\phi=0.9\ \mathrm V\), and \(V_{in,CM}=1.5\ \mathrm V\), the DC source node is \(V_P\simeq0.434\ \mathrm V\), which is above the tail overdrive \(0.386\ \mathrm V\); the drain node is about \(2.0\ \mathrm V\), so the saturation assumption is self-consistent.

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

For comparison, a self-consistent small-signal solution that also includes the Table 2.1 input-device values \(r_{O1,2}=20\ \mathrm{k\Omega}\) and \(g_{mb}\simeq0.713\ \mathrm{mS}\) gives \(|A_{DM}|\simeq6.67\), \(|A_{CM-DM}|\simeq3.71\times10^{-4}\), and \(\mathrm{SNR}\simeq1.80\times10^3\) (65.1 dB). This is accepted alongside the hand-model result.

### 4. Output amplitudes and SNR

In Fig. 4.32, the signal source drives the left gate relative to the right gate. Its small-signal contribution can be decomposed into a differential input of $v_{dm}$ and a common-mode input of $v_{dm}/2$. The signal gain for that connection is $A_{DM}+A_{CM-DM}/2$. The second term contributes about $2.47\ \mu\mathrm V$ peak-to-peak for a $10\ \mathrm{mV}$ signal, so either calculation gives $73.4\ \mathrm{mV}$ peak-to-peak to three significant figures. The noise voltage drives both gates equally.

$$
\begin{aligned}
V_{o,\mathrm{signal,pp}}&=|A_{DM}+A_{CM-DM}/2|(10\ \mathrm{mV})
                       \approx73.4\ \mathrm{mV},\\
V_{o,\mathrm{noise,pp}}&=|A_{CM-DM}|(100\ \mathrm{mV})\approx49.3\ \mu\mathrm V,\\
\mathrm{SNR}&=\frac{V_{o,\mathrm{signal,pp}}}{V_{o,\mathrm{noise,pp}}}
             \approx1.49\times10^3.
\end{aligned}
$$

The amplitude ratio in decibels is $20\log_{10}(\mathrm{SNR})\approx63.45\ \mathrm{dB}$. As a check, using only the differential component of the signal gives $\mathrm{SNR}\approx(|A_{DM}|/|A_{CM-DM}|)(10/100)$, which agrees to the stated precision.
