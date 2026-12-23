# Detailed solution - R666

**Approach.** Halving the allowed output swing at constant dynamic range requires halving the rms noise voltage. For $kT/C$ noise the rms noise *voltage* scales as $1/\sqrt{C}$, so halving it requires four times the capacitance.

### Step 1 — Dynamic range and what must change

With the dynamic range defined as the ratio of the maximum rms signal to the rms noise,

$$DR = \frac{V_{sig,max}}{v_{n,rms}},$$

halving the swing, $V_{sig,max} \to V_{sig,max}/2$, requires

$$v_{n,rms} \to \frac{v_{n,rms}}{2}, \qquad\text{i.e.}\qquad \overline{v_n^2} \to \frac{\overline{v_n^2}}{4}.$$

### Step 2 — The $kT/C$ noise of a sampling capacitor

The switch's thermal noise ($4kTR$), filtered by the RC network and frozen on the capacitor, gives

$$\overline{v_n^2} = \frac{kT}{C}, \qquad v_{n,rms} = \sqrt{\frac{kT}{C}},$$

independent of the switch resistance (a larger $R$ gives higher noise spectral density but proportionally narrower noise bandwidth). The rms noise *voltage* is inversely proportional to the **square root** of the capacitance.

### Step 3 — Required capacitor scaling

Writing the scaled capacitance as $C' = mC$:

$$
\begin{aligned}
\sqrt{\frac{kT}{mC}} &= \frac{1}{2}\sqrt{\frac{kT}{C}},\\
\frac{kT}{mC} &= \frac{1}{4}\cdot\frac{kT}{C},\\
m &= 4 \quad\Longrightarrow\quad C' = 4C.
\end{aligned}
$$

**Numerical check** at $T = 300\ \mathrm{K}$, with $kT = (1.38\times 10^{-23}\ \mathrm{J/K})(300\ \mathrm{K}) = 4.14\times 10^{-21}\ \mathrm{J}$:

$$
\begin{aligned}
C = 1\ \mathrm{pF}: &\quad v_{n,rms} = \sqrt{\frac{4.14\times 10^{-21}\ \mathrm{J}}{1\times 10^{-12}\ \mathrm{F}}} = \sqrt{4.14\times 10^{-9}}\ \mathrm{V} \approx 64.34\ \mu\mathrm{V},\\
C = 4\ \mathrm{pF}: &\quad v_{n,rms} = \sqrt{\frac{4.14\times 10^{-21}\ \mathrm{J}}{4\times 10^{-12}\ \mathrm{F}}} = \sqrt{1.035\times 10^{-9}}\ \mathrm{V} \approx 32.17\ \mu\mathrm{V},
\end{aligned}
$$

which is exactly half ($64.34 / 32.17 = 2$), as required.

### Step 4 — Which capacitors, and what stays the same

**All capacitors** (sampling, feedback, and load) are multiplied by 4. Because every **capacitor ratio** stays unchanged, the closed-loop gain (e.g., $C_S/C_F$) and the feedback factor $\beta$ (when op-amp input capacitance is neglected or scaled proportionally) are preserved. Consequently, every $kT/C$-type noise contribution at the output (whether sampled on $C_S$ or $C_F$ by switches, or arising from op-amp broadband thermal noise integrated over the closed-loop bandwidth, $\propto kT/(\beta C_{L,eff})$) scales uniformly as $\overline{v_{n,out}^2} \propto 1/C$ and drops by a factor of 4.

Equivalently,

$$DR^2 = \frac{V_{sig,max}^2}{kT/C} = \frac{2\left(\frac{1}{2}C\,V_{sig,max}^2\right)}{kT},$$

so keeping $DR$ constant requires keeping the stored signal energy $\frac{1}{2}C\,V_{sig,max}^2$ constant: $\frac{1}{2}(4C)(V/2)^2 = \frac{1}{2}CV^2$. The price is four times the capacitor area and, for the same speed, four times the capacitance for the op amp to charge.

### Result

All capacitors must be **scaled up by a factor of 4**. Since $v_{n,rms} = \sqrt{kT/C}$, halving the rms noise voltage requires reducing $\overline{v_n^2} = kT/C$ by 4, i.e., $C \to 4C$. Capacitor ratios, and hence the amplifier's closed-loop gain and feedback factor, are unchanged.

**Common mistake.** Doubling the capacitors. The noise *power* $\overline{v_n^2}$ goes as $1/C$, so the rms voltage goes as $1/\sqrt{C}$: doubling $C$ only reduces the rms noise voltage by $\sqrt{2}$, and the dynamic range drops by $\sqrt{2}$ ($\approx 3\ \mathrm{dB}$).

**Common mistake.** Reducing the capacitors because "lower voltages need smaller capacitors." A smaller $C$ *increases* the $kT/C$ noise.
