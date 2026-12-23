# Detailed solution - A066

Evaluate the three terms inside the bracket of the SPICE Level 2/3 weak-inversion transition formula one at a time, converting $\mathrm{COX}$ to the same area unit as $\mathrm{NFS}$, then multiply by the thermal voltage $kT/q$ and add $f_{ast}$ to $V_T$.

### Step 1 — Thermal voltage and the fast-surface-state term

At $T = 300\ \mathrm{K}$ (using $k = 1.3806\times10^{-23}\ \mathrm{J/K}$ and $q = 1.6022\times10^{-19}\ \mathrm{C}$),

$$
\frac{kT}{q}=\frac{(1.3806\times10^{-23}\ \mathrm{J/K})(300\ \mathrm K)}{1.6022\times10^{-19}\ \mathrm C}=25.85\ \mathrm{mV}
$$

(exact CODATA value: $25.852\ \mathrm{mV}$).

Because $\mathrm{NFS}$ is given per $\mathrm{cm^2}$, convert $\mathrm{COX}$ to $\mathrm{F/cm^2}$:

$$
\mathrm{COX}=24.7\times10^{-4}\ \mathrm{F/m^2}=2.47\times10^{-7}\ \mathrm{F/cm^2}.
$$

In the SPICE Level 2/3 subthreshold convention, although $\mathrm{NFS}$ is traditionally quoted in $\mathrm{cm^{-2}}$, it physically represents the fast-surface-state density per unit area per volt of band bending ($\mathrm{cm^{-2}\,V^{-1}}$, equivalently $\mathrm{cm^{-2}\,eV^{-1}}$ per unit energy). Hence the surface-state capacitance per unit area $C_{fs} = q\cdot\mathrm{NFS}$ has units of $\mathrm{C\cdot cm^{-2}\,V^{-1}} = \mathrm{F/cm^2}$, making the ratio $q\cdot\mathrm{NFS}/\mathrm{COX} = C_{fs}/C_{ox}$ dimensionless:

$$
\frac{q\cdot\mathrm{NFS}}{\mathrm{COX}}=\frac{(1.6022\times10^{-19}\ \mathrm C)(7\times10^{11}\ \mathrm{cm^{-2}\,V^{-1}})}{2.47\times10^{-7}\ \mathrm{F/cm^2}}=0.4541\approx 0.454.
$$

(Recomputing $\mathrm{COX}=\varepsilon_{ox}/t_{ox}$ from $t_{ox}=140\ \text{\AA}$ with $\varepsilon_{ox}=3.9\varepsilon_0$ gives $2.467\times10^{-7}\ \mathrm{F/cm^2}$ and $0.4547\approx 0.455$, which leaves the final 3-significant-digit values of $f_{ast}$ and $V_{ON}$ unchanged.)

### Step 2 — Body-effect / depletion term

With $v_{SB}=0$, $f_s=f_n=1.0$, $\mathrm{GAMMA}=0.4\ \mathrm{V^{1/2}}$, and $\mathrm{PHI}=0.7\ \mathrm V$, we have $\sqrt{\mathrm{PHI}+v_{SB}}=\sqrt{0.7}\ \mathrm{V^{1/2}}\approx 0.83666\ \mathrm{V^{1/2}}$:

$$
\frac{\mathrm{GAMMA}\cdot f_s\,(\mathrm{PHI}+v_{SB})^{1/2}+f_n(\mathrm{PHI}+v_{SB})}{2(\mathrm{PHI}+v_{SB})}
=\frac{(0.4\ \mathrm{V^{1/2}})(\sqrt{0.7}\ \mathrm{V^{1/2}})+0.7\ \mathrm V}{2(0.7\ \mathrm V)}
=\frac{0.33466+0.7}{1.4}=0.7390\approx 0.739.
$$

This term represents the depletion-layer capacitance ratio $C_d/C_{ox}$ modified by the short- and narrow-channel geometry factors $f_s$ and $f_n$: in series with $C_{ox}$, the depletion capacitance divides the gate voltage before it reaches the channel surface. (Note that taking $f_n = 1.0$ as specified contributes $f_n/2 = 0.500$ on top of the wide-channel depletion term $\mathrm{GAMMA}/(2\sqrt{\mathrm{PHI}}) = 0.239$, whereas in a wide device $f_n \to 0$.)

### Step 3 — $f_{ast}$ and $V_{ON}$

Evaluating the bracket and multiplying by the unrounded thermal voltage:

$$
f_{ast}=25.852\ \mathrm{mV}\times(1+0.4541+0.7390)=25.852\ \mathrm{mV}\times 2.1931=56.70\ \mathrm{mV}\approx 56.7\ \mathrm{mV},
$$

$$
V_{ON}=V_T+f_{ast}=0.7\ \mathrm V+0.0567\ \mathrm V=0.7567\ \mathrm V\approx 0.757\ \mathrm V.
$$

The transition from strong to weak inversion lies about $57\ \mathrm{mV}$ above $V_T$. The bracket ($\approx 2.19$) plays the role of the subthreshold slope factor $n$: below $V_{ON}$, the drain current falls by a factor of $e$ for every $f_{ast} = n\,kT/q \approx 56.7\ \mathrm{mV}$ decrease in $v_{GS}$ (roughly $f_{ast}\ln 10 \approx 131\ \mathrm{mV/dec}$).
