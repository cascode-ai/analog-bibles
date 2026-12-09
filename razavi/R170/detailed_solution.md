# Detailed solution - R170

### 1. Determine the bias parameters and transconductance mismatch

Let $X$ and $Y$ be the left and right drains, $P$ the common source, and $v_o=v_X-v_Y$. In this problem both loads are $R_D$ ($\Delta R=0$). Following the standard Chapter 4 small-signal approximation, treat $M_1$ and $M_2$ with $\lambda=0$ and $\gamma=0$, and retain $\lambda=0.1\ \mathrm{V^{-1}}$ for the tail current source output resistance $R_{SS}$.

From Table 2.1 ($U_O=350\ \mathrm{cm^2/V/s}$, $t_{ox}=9\times 10^{-9}\ \mathrm{m}$, $\varepsilon_{ox}=3.9\varepsilon_0\approx 3.45\times 10^{-11}\ \mathrm{F/m}$),

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}\approx 3.84\ \mathrm{fF/\mu m^2},\qquad
\mu_nC_{ox}=(350\ \mathrm{cm^2/V/s})(3.84\ \mathrm{fF/\mu m^2})\approx 134\ \mu\mathrm{A/V^2}.
$$

The tail transistor carries $I_{SS}=1\ \mathrm{mA}$. Its small-signal output conductance is approximately $\lambda I_{SS}$. For an input transistor, the saturation square law $I_D=\beta(V_{GS}-V_{TH})^2/2$ gives $g_m=\beta(V_{GS}-V_{TH})$. Take $V_{ov}$ and $g_m$ at the nominal per-branch current $I_D=I_{SS}/2$:

$$
\begin{aligned}
R_{SS}&\approx\frac{1}{\lambda I_{SS}}
       =\frac{1}{(0.1\ \mathrm{V^{-1}})(1\ \mathrm{mA})}
       =10\ \mathrm{k}\Omega,\\
\beta&=\mu_nC_{ox}(W/L)=(134\ \mu\mathrm{A/V^2})(50/0.5)
       =13.4\ \mathrm{mA/V^2},\\
V_{ov}&=\sqrt{I_{SS}/\beta}\approx0.2732\ \mathrm V,\qquad
g_m=\beta V_{ov}\approx3.6606\ \mathrm{mS}.
\end{aligned}
$$

Check saturation with $V_{DD}=3\ \mathrm{V}$ and $V_{in,CM}=1.5\ \mathrm{V}$: the DC drains sit at $V_X=V_Y=V_{DD}-(I_{SS}/2)R_D=2.0\ \mathrm{V}$, well above $V_{in,CM}-V_{THN}=0.8\ \mathrm{V}$, and the common source sits at $V_P=V_{in,CM}-V_{THN}-V_{ov}\approx 0.53\ \mathrm{V}$ (or about $0.43\ \mathrm{V}$ with body effect), above the tail overdrive $V_{ov,SS}=\sqrt{2I_{SS}/\beta}\approx 0.39\ \mathrm{V}$. All three NMOS transistors operate in saturation.

At zero differential input the two gates share the same DC voltage, and both sources are at $P$. Choose $V_{TH2}-V_{TH1}=\Delta V_{TH}=1\ \mathrm{mV}$ to set the output polarity. Then $V_{ov1}-V_{ov2}=\Delta V_{TH}$, so

$$
\Delta g_m=g_{m1}-g_{m2}=\beta\Delta V_{TH}
=(13.4\ \mathrm{mA/V^2})(1\ \mathrm{mV})=13.4\ \mu\mathrm S.
$$

The relative mismatch $\Delta g_m/g_m=\Delta V_{TH}/V_{ov}$ is about 0.37%. Using the nominal $g_m$ for the mean is more accurate still. The current sum $I_{SS}=(g_{m1}^2+g_{m2}^2)/(2\beta)$ gives $(g_{m1}+g_{m2})/2=\sqrt{\beta I_{SS}-(\Delta g_m/2)^2}$, which differs from $g_m$ only to second order in $\Delta g_m$.

### 2. Find the source-node voltage and both small-signal gains

Let $v_{dm}=v_{in1}-v_{in2}$ and $v_{cm}=(v_{in1}+v_{in2})/2$ for the small-signal gate voltages. Under the adopted Chapter 4 model (neglecting channel-length modulation and body effect in $M_1$ and $M_2$), the branch currents are

$$
i_1=g_{m1}(v_{cm}+v_{dm}/2-v_P),\qquad
i_2=g_{m2}(v_{cm}-v_{dm}/2-v_P).
$$

$$
\begin{aligned}
v_P &= R_{SS}(i_1+i_2),\\
v_P &= \frac{R_{SS}\bigl[(g_{m1}+g_{m2})v_{cm}+\Delta g_m v_{dm}/2\bigr]}{D},
\qquad D=1+(g_{m1}+g_{m2})R_{SS}.
\end{aligned}
$$

For common-mode excitation the shared gate-to-source change is $v_{cm}-v_P=v_{cm}/D$.

<!-- diagram: diagram-01.cir -->

The equal loads give $v_o=-R_D(i_1-i_2)$. For $v_{dm}=0$, the two currents differ by $\Delta g_m v_{cm}/D$, so

$$
A_{CM-DM}=-\frac{R_D\Delta g_m}{D}
\approx-\frac{(2\ \mathrm{k}\Omega)(13.4\ \mu\mathrm S)}{74.21}
\approx-3.61\times10^{-4}.
$$

For $v_{cm}=0$, $i_1-i_2=(g_{m1}+g_{m2})v_{dm}/2-\Delta g_m v_P$. Substituting the source-node voltage gives

$$
A_{DM}=-R_D\left(\frac{g_{m1}+g_{m2}}{2}
          -\frac{R_{SS}(\Delta g_m)^2}{2D}\right)
\approx -g_mR_D\approx -7.32.
$$

The source-node correction to the differential gain is quadratic in the mismatch. The common-mode conversion is linear in the mismatch.

### 3. Calculate the output SNR

In Fig. 4.32 the signal drives the left gate relative to the right, so it contributes $v_{cm}=v_{dm}/2$ in addition to $v_{dm}$. Its common-mode contribution at the output is only about $1.81\ \mu\mathrm V$ peak-to-peak. The noise drives the gates equally and is converted by $A_{CM-DM}$.

$$
\begin{aligned}
V_{o,\mathrm{signal,pp}}&=|A_{DM}+A_{CM-DM}/2|(10\ \mathrm{mV})\approx73.2\ \mathrm{mV},\\
V_{o,\mathrm{noise,pp}}&=|A_{CM-DM}|(100\ \mathrm{mV})\approx36.1\ \mu\mathrm V,\\
\mathrm{SNR}&=\frac{V_{o,\mathrm{signal,pp}}}{V_{o,\mathrm{noise,pp}}}
              \approx2.03\times10^3.
\end{aligned}
$$

The amplitude ratio in decibels is $20\log_{10}(\mathrm{SNR})\approx66.1\ \mathrm{dB}$. Reversing the sign of the threshold mismatch reverses the sign of the noise gain. For the one-sided connection, the output signal changes by only a few microvolts, so the reported SNR is the same at this precision.

The mismatch also gives a DC output offset of magnitude $R_D(I_{D1}-I_{D2})=R_D\Delta g_m(g_{m1}+g_{m2})/(2\beta)\approx7.32\ \mathrm{mV}$ for the stated choice of polarity. A constant offset cancels in a peak-to-peak measurement.

Model sensitivity: if Table 2.1 body effect ($\gamma=0.45\ \mathrm{V^{1/2}}$) is additionally included in $M_1,M_2$, the source-degeneration denominator $1+2(g_m+g_{mb})R_{SS}$ increases by about $19\%$ ($\eta\approx 0.195$), raising $\mathrm{SNR}$ to about $2.42\times 10^3$ ($67.7\ \mathrm{dB}$); also including $\lambda=0.1\ \mathrm{V^{-1}}$ in $M_1,M_2$ introduces partial cancellation between $\Delta g_m$ and $\Delta g_{ds}$ terms and raises $\mathrm{SNR}$ further. The main result above uses the standard textbook approximation for $M_1,M_2$.
