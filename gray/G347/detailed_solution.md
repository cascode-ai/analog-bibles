# Detailed solution - G347

The unbypassed emitter resistor $R_E$ introduces series feedback. Start from the small-signal parameters and the equivalent input noise generators $(v_{ia}, i_{ia})$ of the bare transistor, then use current-source splitting and a Norton-to-Thévenin transformation across $R_E$ to refer $R_E$ and $i_{ia}$ to the amplifier input. Finally evaluate the numerical values, include the collector load $R_L$, and verify against the exact small-signal solution with all physical noise sources.

### Step 1 — Small-signal parameters and input resistance

Using the hybrid-$\pi$ model (neglecting the Early effect, $r_o \to \infty$, flicker noise, and capacitances) at $I_C=0.5$ mA, $\beta=100$, $r_b=100\ \Omega$, $R_E=1$ kΩ, and $kT/q=26$ mV,

$$
g_m=\frac{I_C}{kT/q}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=19.23\ \mathrm{mS}\ (\approx19.2\ \mathrm{mS}),\qquad
\frac{1}{g_m}=52\ \Omega,\qquad
\frac{1}{2g_m}=26\ \Omega,
$$

$$
r_\pi=\frac{\beta}{g_m}=5.2\ \mathrm{k\Omega},\qquad I_B=\frac{I_C}{\beta}=5\ \mu\mathrm A.
$$

The small-signal input resistance is

$$
R_{\mathrm{in}}=r_b+r_\pi+(\beta+1)R_E=0.1+5.2+101\ \mathrm{k\Omega}=106.3\ \mathrm{k\Omega}\approx106\ \mathrm{k\Omega},
$$

which exceeds $100$ kΩ as intended.

### Step 2 — Equivalent input generators of the bare transistor

For the BJT alone (input port between external base $B$ and emitter $E$, temporarily setting aside the load $R_L$), the independent physical noise sources are base-resistance thermal noise $\overline{v_b^2}/\Delta f=4kTr_b$, base shot noise $\overline{i_b^2}/\Delta f=2qI_B$, and collector shot noise $\overline{i_c^2}/\Delta f=2qI_C$. Referring them to the base–emitter input port of the noiseless transistor (shorting $B$ to $E$ for $v_{ia}$ and leaving $B$ open for $i_{ia}$, with $v_{ia}$ in series with the base and $i_{ia}$ directed from $E$ into $B$) gives the exact instantaneous relations

$$
v_{ia}=v_b-i_b r_b+i_c\left(\frac{1}{g_m}+\frac{r_b}{\beta}\right),\qquad
i_{ia}=-i_b+\frac{i_c}{\beta}.
$$

Since $r_b/\beta=1\ \Omega\ll1/g_m=52\ \Omega$, $2qI_Br_b^2=1.60\times10^{-20}\ \mathrm{V^2/Hz}\ll4kTr_b=1.66\times10^{-18}\ \mathrm{V^2/Hz}$, and $2qI_C/g_m^2=2qI_C(kT/qI_C)^2=4kT/(2g_m)$, the bare-transistor input-referred spectral densities are

$$
\frac{\overline{v_{ia}^2}}{\Delta f}\approx4kT\left(r_b+\frac{1}{2g_m}\right),\qquad
\frac{\overline{i_{ia}^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right)\approx2qI_B.
$$

Because $v_{ia}$ and $i_{ia}$ both contain $i_b$ and $i_c$, the two generators are partially correlated.

### Step 3 — Adding the emitter resistor

Keep $R_E$ in the emitter leg together with its series thermal noise voltage $\overline{v_{RE}^2}/\Delta f=4kTR_E$. Because the bare transistor's input port lies between its base $B$ and emitter $E$, the current generator $i_{ia}$ connects from $E$ to $B$.

Split $i_{ia}$ (from $E$ to $B$) into two identical series current sources joined at ground:
1. one source $i_{ia}$ from ground into $B$, sitting directly across the overall amplifier input port;
2. one source $i_{ia}$ from $E$ to ground, directly in parallel with $R_E$.

Replacing the parallel pair ($i_{ia}\parallel R_E$) by its exact Norton-to-Thévenin equivalent places a voltage source $i_{ia}R_E$ in series with $R_E$ alongside $v_{RE}$. With $r_o\to\infty$, the transistor's collector current depends only on $v_\pi$ — hence only on the difference between the base-node voltage and the bottom of $R_E$. Any series voltage in the emitter leg therefore shifts the base–emitter loop identically to an equal-magnitude voltage in series with the base input (and has zero effect when the input is open, since no base current can flow). Thus, prior to adding $R_L$, the exact instantaneous input-referred generators are

$$
v_i=v_{ia}+i_{ia}R_E-v_{RE},\qquad i_i=i_{ia}.
$$

Neglecting the small correlation between $v_{ia}$ and $i_{ia}$ (checked quantitatively in Step 5) and the $I_C/\beta^2$ term ($1\%$ of $I_B$),

$$
\frac{\overline{v_i^2}}{\Delta f}\approx\frac{\overline{v_{ia}^2}}{\Delta f}+\frac{\overline{i_{ia}^2}}{\Delta f}R_E^2+4kTR_E\approx4kT\left(r_b+\frac{1}{2g_m}+R_E\right)+2qI_BR_E^2,\qquad
\frac{\overline{i_i^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right)\approx2qI_B.
$$

The emitter resistor does not reduce the input-referred noise voltage by $1+g_mR_E$: series feedback lowers signal gain and bare-transistor noise gain by the same factor, so input-referred noise only acquires the added $R_E$ thermal noise and $i_{ia}R_E$ terms.

### Step 4 — Numerical values

Using unrounded intermediate values ($1/2g_m=26\ \Omega$, $I_B=5\ \mu\mathrm A$):

$$
\begin{aligned}
4kT\left(r_b+\frac{1}{2g_m}+R_E\right)&=(1.66\times10^{-20}\ \mathrm{V\cdot C})(100+26+1000)\ \Omega=1.869\times10^{-17}\ \mathrm{V^2/Hz},\\
2qI_BR_E^2&=2(1.6\times10^{-19}\ \mathrm C)(5\ \mu\mathrm A)(1\ \mathrm{k\Omega})^2=1.60\times10^{-18}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_i^2}}{\Delta f}&\approx2.03\times10^{-17}\ \mathrm{V^2/Hz}\approx2.0\times10^{-17}\ \mathrm{V^2/Hz}\quad(\approx4.5\ \mathrm{nV/\sqrt{Hz}}),\\
\frac{\overline{i_i^2}}{\Delta f}&\approx2(1.6\times10^{-19}\ \mathrm C)(5\ \mu\mathrm A)=1.60\times10^{-24}\ \mathrm{A^2/Hz}\quad(\approx1.3\ \mathrm{pA/\sqrt{Hz}}).
\end{aligned}
$$

(Keeping $I_C/\beta^2=0.05\ \mu\mathrm A$ gives $\overline{i_i^2}/\Delta f=1.62\times10^{-24}\ \mathrm{A^2/Hz}$, or $1.27\ \mathrm{pA/\sqrt{Hz}}$.) The thermal noise of $R_E$ alone is $4kTR_E=1.66\times10^{-17}\ \mathrm{V^2/Hz}$, the largest single contributor ($\approx82\%$ of this $2.03\times10^{-17}\ \mathrm{V^2/Hz}$ estimate, and $\approx73\%$ of the exact total below).

### Step 5 — Load contribution and exact small-signal check

Emitter degeneration lowers the voltage gain to

$$
|A_v|=\frac{\beta R_L}{r_b+r_\pi+(\beta+1)R_E}=\frac{100\times10\ \mathrm{k\Omega}}{106.3\ \mathrm{k\Omega}}=9.41
\quad\left(\approx\frac{R_L}{R_E+1/g_m}=\frac{10\ \mathrm{k\Omega}}{1.052\ \mathrm{k\Omega}}=9.51\right).
$$

Referring the 10-kΩ load thermal noise $\overline{i_{RL}^2}/\Delta f=4kT/R_L$ (output noise voltage $4kTR_L$) to the input adds $4kTR_L/A_v^2=4kT(113\ \Omega)=1.88\times10^{-18}\ \mathrm{V^2/Hz}$ (or $4kT(111\ \Omega)=1.84\times10^{-18}\ \mathrm{V^2/Hz}$ using the approximate gain $9.51$), about $9\%$ above the $2.03\times10^{-17}\ \mathrm{V^2/Hz}$ estimate and raising the uncorrelated total to $\approx2.21\times10^{-17}\ \mathrm{V^2/Hz}$ ($\approx2.2\times10^{-17}\ \mathrm{V^2/Hz}$). In the open-input current generator, $R_L$ adds only $4kT/(\beta^2 R_L)=1.66\times10^{-28}\ \mathrm{A^2/Hz}$ ($\approx0.01\%$), which is negligible.

Solving the small-signal circuit directly with all five independent physical noise sources ($v_b$, $v_{RE}$, $i_b$, $i_c$, $i_{RL}$) and the input shorted yields the exact closed-form result

$$
\frac{\overline{v_i^2}}{\Delta f}=4kT(r_b+R_E)+2qI_B(r_b+R_E)^2+2qI_C\left(\frac{1}{g_m}+\frac{r_b+R_E}{\beta}\right)^2+\frac{4kT}{R_L}\left(R_E+\frac{1}{g_m}+\frac{r_b+R_E}{\beta}\right)^2.
$$

Evaluating each term gives

$$
\begin{aligned}
\frac{\overline{v_i^2}}{\Delta f}&=1.826\times10^{-17}+1.936\times10^{-18}+6.35\times10^{-19}+1.876\times10^{-18}\\
&=2.271\times10^{-17}\ \mathrm{V^2/Hz}\approx2.27\times10^{-17}\ \mathrm{V^2/Hz}\quad(\approx4.8\ \mathrm{nV/\sqrt{Hz}}),
\end{aligned}
$$

and $\overline{i_i^2}/\Delta f=2q(I_B+I_C/\beta^2)+4kT/(\beta^2R_L)=1.616\times10^{-24}\ \mathrm{A^2/Hz}\approx1.6\times10^{-24}\ \mathrm{A^2/Hz}$. The $+5.8\times10^{-19}\ \mathrm{V^2/Hz}$ difference between the exact $2.271\times10^{-17}$ and the uncorrelated $2.213\times10^{-17}\ \mathrm{V^2/Hz}$ comes primarily from the positive correlation $2R_E\,\overline{v_{ia}i_{ia}}/\Delta f$: the largest share is from base shot noise acting across $r_b+R_E$ rather than $R_E$ alone ($2r_b R_E\cdot2qI_B=3.20\times10^{-19}\ \mathrm{V^2/Hz}$, plus $r_b^2\cdot2qI_B=0.16\times10^{-19}$), followed by collector shot noise correlation ($2R_E(1/g_m+r_b/\beta)(2qI_C/\beta)=1.70\times10^{-19}\ \mathrm{V^2/Hz}$, plus smaller second-order terms totaling $0.34\times10^{-19}$), and the small exact-vs-approximate gain difference in the load term ($0.39\times10^{-19}\ \mathrm{V^2/Hz}$).

Overall, the equivalent input noise voltage is $\overline{v_i^2}/\Delta f\approx2.0$–$2.3\times10^{-17}\ \mathrm{V^2/Hz}$, roughly ten times the $4kT(126\ \Omega)=2.09\times10^{-18}\ \mathrm{V^2/Hz}$ of the transistor without degeneration, while the noise current stays at the base shot noise ($\approx1.6\times10^{-24}\ \mathrm{A^2/Hz}$).
