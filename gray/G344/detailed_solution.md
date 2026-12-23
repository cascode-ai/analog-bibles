# Detailed solution - G344

First determine the diode DC bias current and small-signal node impedance, then model the forward-biased diode by its incremental resistance $r_d$ in parallel with its total noise current source (shot plus flicker noise) together with the bias resistor's thermal-noise current. Multiplying the total uncorrelated mean-square noise current by the squared node impedance yields the output voltage spectral density $S_o(f)$, whose flicker corner separates a $1/f$ low-frequency segment from a flat white-noise plateau on log–log axes.

### Step 1 — DC bias point and small-signal node impedance

Because the diode is biased from $+10\ \mathrm{V}$ through $R = 20\ \mathrm{k\Omega}$ to ground, it is forward biased with $V_D = 0.7\ \mathrm{V}$. Its DC current and small-signal incremental resistance ($V_T = kT/q = 26\ \mathrm{mV}$) are

$$
I_D=\frac{10\ \mathrm{V}-0.7\ \mathrm{V}}{20\ \mathrm{k\Omega}}=0.465\ \mathrm{mA},\qquad
r_d=\frac{kT/q}{I_D}=\frac{26\ \mathrm{mV}}{0.465\ \mathrm{mA}}=55.914\ \Omega\approx 55.9\ \Omega .
$$

For small-signal noise analysis, the $+10\ \mathrm{V}$ supply is an AC ground, so $R$ is in parallel with $r_d$ from $v_o$ to ground. With diode capacitance and series resistance neglected, the output node impedance is purely resistive at all frequencies:

$$
r_d\parallel R=\frac{(55.914\ \Omega)(20\ \mathrm{k\Omega})}{55.914\ \Omega+20\ \mathrm{k\Omega}}=55.758\ \Omega\approx 55.8\ \Omega .
$$

### Step 2 — Output noise-voltage spectral density

In the small-signal noise model, the diode is represented by $r_d$ in parallel with its noise current source $\overline{i_d^2}/\Delta f = 2qI_D + K_1 I_D^a/f^b$ (with $a = b = 1$); $r_d$ is a dynamic resistance rather than a physical resistor, so it adds no thermal noise of its own. The $20\ \mathrm{k\Omega}$ resistor contributes a parallel thermal-noise current $\overline{i_R^2}/\Delta f = 4kT/R$. Because the diode and resistor noise sources are uncorrelated and both drive $r_d\parallel R$, their mean-square currents add:

$$
S_o(f)=\frac{\overline{v_o^2}}{\Delta f}=(r_d\parallel R)^2\left[2qI_D+\frac{K_1I_D}{f}+\frac{4kT}{R}\right].
$$

Evaluate the white-noise current densities:

$$
\begin{aligned}
2qI_D &= 2(1.6\times10^{-19}\ \mathrm{C})(0.465\ \mathrm{mA}) = 1.488\times10^{-22}\ \mathrm{A^2/Hz},\\
\frac{4kT}{R} &= \frac{1.66\times10^{-20}\ \mathrm{V\cdot C}}{20\ \mathrm{k\Omega}} = 8.30\times10^{-25}\ \mathrm{A^2/Hz}.
\end{aligned}
$$

The resistor thermal noise is only $0.56\%$ of $2qI_D$ ($0.55\%$ of the total white-noise current $1.4963\times10^{-22}\ \mathrm{A^2/Hz}$). Define the diode flicker corner $f_c$ where the flicker term equals the shot term:

$$
\frac{K_1I_D}{f_c}=2qI_D\quad\Longrightarrow\quad
f_c=\frac{K_1}{2q}=\frac{3\times10^{-16}\ \mathrm{A}}{2(1.6\times10^{-19}\ \mathrm{C})}=937.5\ \mathrm{Hz}\approx 938\ \mathrm{Hz},
$$

which is independent of $I_D$ because $a=1$. Rewriting $S_o(f)$ in terms of $f_c$ gives

$$
S_o(f)=(r_d\parallel R)^2\left[2qI_D\left(1+\frac{f_c}{f}\right)+\frac{4kT}{R}\right].
$$

Keeping unrounded intermediate values, the white-noise floor and the $1\ \mathrm{Hz}$ flicker coefficient are

$$
\begin{aligned}
S_{o,\mathrm{white}} &= (55.758\ \Omega)^2(1.488\times10^{-22}+8.30\times10^{-25})\ \mathrm{A^2/Hz} = 4.652\times10^{-19}\ \mathrm{V^2/Hz},\\
S_{o,\mathrm{fl}}(1\ \mathrm{Hz}) &= (55.758\ \Omega)^2(3\times10^{-16}\ \mathrm{A})(0.465\ \mathrm{mA}) = 4.337\times10^{-16}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

Factoring out $S_{o,\mathrm{white}}$ yields the exact numerical form with total flicker/white corner $f_{c,\mathrm{tot}} = K_1I_D/(2qI_D + 4kT/R) = 932.3\ \mathrm{Hz}$:

$$
S_o(f)=4.652\times10^{-19}\left(1+\frac{932.3\ \mathrm{Hz}}{f}\right)\ \mathrm{V^2/Hz}
\approx 4.65\times10^{-19}\left(1+\frac{938\ \mathrm{Hz}}{f}\right)\ \mathrm{V^2/Hz}.
$$

Because $4kT/R$ is only $0.55\%$ of the white noise and $R$'s shunting of $r_d$ lowers $(r_d\parallel R)^2$ by $0.56\%$, neglecting $R$ altogether ($2qI_D r_d^2(1+f_c/f)$) gives virtually the same white floor ($4.652\times10^{-19}\ \mathrm{V^2/Hz}$, within $0.01\%$) and raises the $1/f$ term by only $0.56\%$.

### Step 3 — Values across the band

At $f = 1\ \mathrm{Hz}$ the flicker term dominates:

$$
S_o(1\ \mathrm{Hz}) = 4.337\times10^{-16}\ \mathrm{V^2/Hz} + 4.652\times10^{-19}\ \mathrm{V^2/Hz} = 4.342\times10^{-16}\ \mathrm{V^2/Hz}\approx 4.34\times10^{-16}\ \mathrm{V^2/Hz}.
$$

Evaluating the exact expression across $1\ \mathrm{Hz}$ to $10\ \mathrm{MHz}$ gives:

| $f$ | 1 Hz | 10 Hz | 100 Hz | 932 Hz | 1 kHz | 10 kHz | 100 kHz | 1 MHz | 10 MHz |
|---|---|---|---|---|---|---|---|---|---|
| $S_o$ ($\mathrm{V^2/Hz}$) | $4.34\times10^{-16}$ | $4.38\times10^{-17}$ | $4.80\times10^{-18}$ | $9.30\times10^{-19}$ | $8.99\times10^{-19}$ | $5.09\times10^{-19}$ | $4.70\times10^{-19}$ | $4.66\times10^{-19}$ | $4.65\times10^{-19}$ |

(At the diode flicker/shot corner $f_c = 937.5\ \mathrm{Hz}$, $S_o = 9.28\times10^{-19}\ \mathrm{V^2/Hz} \approx 9.3\times10^{-19}\ \mathrm{V^2/Hz}$.)

### Step 4 — Log–log plot

Below the corner frequency ($f_{c,\mathrm{tot}} = 932\ \mathrm{Hz}$, $f_c = 938\ \mathrm{Hz}$), the density falls as $1/f$, which is a straight line of slope $-1$ on log–log axes ($-10\ \mathrm{dB/decade}$ in power, since $S_o$ is a mean-square quantity). At the total corner $932\ \mathrm{Hz}$ the exact curve reaches $2\times S_{o,\mathrm{white}} = 9.30\times10^{-19}\ \mathrm{V^2/Hz}$ ($+3\ \mathrm{dB}$ above the asymptote intersection), and above a few kHz it flattens to $4.65\times10^{-19}\ \mathrm{V^2/Hz}$. With capacitive effects neglected, there is no high-frequency roll-off, so the curve stays flat out to $10\ \mathrm{MHz}$.

![Output noise-voltage spectral density on log–log axes from 1 Hz to 10 MHz: 1/f line from 4.34e-16 V²/Hz at 1 Hz to the 932-Hz total corner (938-Hz diode corner), then flat at 4.65e-19 V²/Hz](/q/G344/solution-curves.svg)
