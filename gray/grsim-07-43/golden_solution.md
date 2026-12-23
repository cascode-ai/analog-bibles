# Golden Solution - grsim-07-43

## Reference answer

$g_m = \sqrt{2(180\ \mu\mathrm{A/V^2})(40)(100\ \mu\mathrm{A})} = 1.2$ mA/V, $r_o = 1/[(0.04\ \mathrm{V^{-1}})(100\ \mu\mathrm{A})] = 250\ \mathrm{k\Omega}$ for both transistors.

(a) Zero-value time constants: $C_L$ sees the cascode output resistance $R_{L0} = r_{o2} + r_{o1} + g_{m2}r_{o2}r_{o1} = 75.5\ \mathrm{M\Omega}$ → $R_{L0}C_L = 151\ \mu\mathrm{s}$; $C_p$ sees $r_{o1} = 250\ \mathrm{k\Omega}$ (the source of $M_2$ looks like an open circuit when the output is open) → $r_{o1}C_p = 50$ ns. Thus $T_0 = 151.05\ \mu\mathrm{s}$ → $|p_1| \approx 1/T_0 = 6.620\times10^3$ rad/s (1.054 kHz). (Exact DC gain is $-g_{m1}r_{o1}(1 + g_{m2}r_{o2}) = -9.03\times10^4$, or 99.11 dB; cf. $-g_{m1}R_{L0} = -9.06\times10^4$.)

(b) Short-circuit time constants: with $C_L$ shorted, $C_p$ sees $R_{ps} = r_{o1}\parallel[r_{o2}/(1 + g_{m2}r_{o2})] = 250\ \mathrm{k\Omega}\parallel 830.6\ \Omega = 827.8\ \Omega$ → $R_{ps}C_p = 0.16556$ ns ($\approx 0.1656$ ns); with $C_p$ shorted, $C_L$ sees $r_{o2} = 250\ \mathrm{k\Omega}$ → $r_{o2}C_L = 0.5\ \mu\mathrm{s}$. Thus $|p_2| \approx 1/(0.16556\ \mathrm{ns}) + 1/(0.5\ \mu\mathrm{s}) = 6.042\times10^9$ rad/s (962 MHz).

(c) An exact (simulated) pole-zero solution of this two-pole linear small-signal circuit gives $p_1 = -6.620\times10^3$ rad/s (1.054 kHz) and $p_2 = -6.042\times10^9$ rad/s (962 MHz), essentially identical to the estimates (error $< 0.001\%$) because the poles are separated by $|p_2/p_1| \approx 9.1\times10^5 \approx 10^6$.

## Grading notes

Hand parts: +2 needs (a) $\approx 6.62\times10^3$ rad/s ($\approx 1.05$ kHz, $\pm 5\%$) using the full cascode output resistance, and (b) $\approx 6.04\times10^9$ rad/s ($\approx 0.96$ GHz, $\pm 5\%$). A correct linear small-signal simulation reproduces both poles within a few percent (exact linear model agrees to $<0.01\%$; a Level-1 transistor simulation with finite $V_{DS}$ shifts $g_m$ and $r_o$ slightly via $1+\lambda V_{DS}$). −2 (asserted as fact): $C_L$'s resistance taken as $r_o$ or $1/g_m$ (dominant pole off by orders of magnitude), $C_p$ in (b) seeing $r_{o1}$ ($\approx 2.0\times10^7$–$2.2\times10^7$ rad/s, i.e., $\approx 3.2$–$3.5$ MHz), or the poles reported as complex.
