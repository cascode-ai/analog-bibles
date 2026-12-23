# Golden Solution - A066

## Reference answer

$V_{ON} \approx 0.757\ \mathrm{V}$, i.e., $f_{ast} \approx 56.7\ \mathrm{mV}$ above $V_T$.

- Thermal voltage at $T = 300\ \mathrm{K}$: $kT/q = 25.85\ \mathrm{mV}$.
- Fast-surface-state term: converting $\mathrm{COX} = 24.7\times10^{-4}\ \mathrm{F/m^2} = 2.47\times10^{-7}\ \mathrm{F/cm^2}$ to match the area unit of $\mathrm{NFS}$ (in the SPICE Level 2/3 convention, $\mathrm{NFS}$ is implicitly per volt of band bending, i.e., $\mathrm{cm^{-2}\,V^{-1}}$, so $C_{fs} = q\cdot\mathrm{NFS}$ has units of $\mathrm{F/cm^2}$ and the ratio is dimensionless):
  $$
  \frac{q\cdot\mathrm{NFS}}{\mathrm{COX}} = \frac{(1.6022\times10^{-19}\ \mathrm{C})(7\times10^{11}\ \mathrm{cm^{-2}\,V^{-1}})}{2.47\times10^{-7}\ \mathrm{F/cm^2}} = 0.454.
  $$
- Body-effect / depletion term ($v_{SB} = 0$, $f_s = f_n = 1$, $\mathrm{PHI} = 0.7\ \mathrm{V}$): $(0.4\sqrt{0.7} + 0.7)/(2\times0.7) = (0.3347 + 0.7)/1.4 = 0.739$.
- Combining unrounded terms: $f_{ast} = 25.852\ \mathrm{mV}\times(1 + 0.4541 + 0.7390) = 25.852\ \mathrm{mV}\times 2.1931 \approx 56.7\ \mathrm{mV}$, so $V_{ON} = 0.7\ \mathrm{V} + 0.0567\ \mathrm{V} \approx 0.757\ \mathrm{V}$. (The bracket, $\approx 2.19$, acts as the subthreshold slope factor $n$.)

## Grading notes

+2: $f_{ast} \approx 56.7\ \mathrm{mV}$ ($\pm 5\%$, i.e., 53.9–59.5 mV) and $V_{ON} \approx 0.757\ \mathrm{V}$, with all three bracket terms ($1$, $0.454$, $0.739$) evaluated correctly (using $kT/q = 25.85\text{–}26\ \mathrm{mV}$ or recomputing $\mathrm{COX} = \varepsilon_{ox}/t_{ox} \approx 2.467\times10^{-7}\ \mathrm{F/cm^2}$, which gives $0.455$, are all within tolerance and receive +2). +1: a minor arithmetic slip leaving $f_{ast}$ within $\pm 10\%$ (outside $\pm 5\%$), or correctly computing $f_{ast} \approx 56.7\ \mathrm{mV}$ without completing the final addition $V_{ON} = V_T + f_{ast}$, or stating the correct $V_{ON}$ without intermediate term evaluations. 0: omitting the $\mathrm{cm^2}\leftrightarrow\mathrm{m^2}$ area conversion in the $\mathrm{NFS}$ term (using $\mathrm{NFS}$ in $\mathrm{cm^{-2}}$ directly with $\mathrm{COX}$ in $\mathrm{F/m^2}$, yielding $q\cdot\mathrm{NFS}/\mathrm{COX} \approx 4.54\times10^{-5}$, $f_{ast} \approx 45.0\ \mathrm{mV}$, $V_{ON} \approx 0.745\ \mathrm{V}$) or making another single-term error (e.g., dropping $f_n$) with the remaining terms and $V_T$ addition right and $f_{ast}$ still within a factor of 2. −2 (asserted as fact): $V_{ON}$ below $V_T$, $f_{ast}$ on the scale of volts or microvolts from unit errors (e.g., applying the $10^4$ area factor in the wrong direction to obtain $f_{ast} \approx 117\ \mathrm{V}$), or the formula misapplied so that $f_{ast}$ is off by more than a factor of 2.
