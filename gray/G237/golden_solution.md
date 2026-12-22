# Golden Solution - G237

## Reference answer

$T_0 \approx 2.05$ ns → $f_{-3\text{dB}} \approx 78$ MHz (gain −9.68).

- $M_1$: $I_D = 10\ \mu$A, $g_{m1} = 0.274$ mA/V ($1/g_{m1} = 3.65\ \mathrm{k\Omega}$), $V_{ov1} = 0.073$ V → source at −1.073 V. $M_2$: $I_D = 0.5$ mA, $g_{m2} = 1.94$ mA/V, $V_{ov2} = 0.516$ V → source at −2.59 V; drain at 6 − 2.5 = 3.5 V.
- $C_{gs} = 74.7 + 15 = 89.7$ fF, $C_{gd} = 15$ fF; $C_{sb0} = C_{db0} = 240$ fF; $C_{sb1}$ ($V_{SB} = 4.93$ V) = 79.1 fF; $C_{db2}$ ($V_{DB} = 9.5$ V) = 58.5 fF. In the DM half-circuit $M_2$'s source is ac ground ($C_{sb2}$ shorted) and $M_1$'s drain is at ac ground ($C_{db1}$ shorted).
- Time constants: $C_{gs1}$ (unloaded follower, gate to source): $1/g_{m1}$ → 0.33 ns; $C_{gd1}$ (gate to ground): 10 kΩ → 0.15 ns; $C_{sb1} + C_{gs2}$ (node to ground): $1/g_{m1}$ → 0.29 + 0.33 ns; $C_{gd2}$: $3.65\ \mathrm{k\Omega} + 5\ \mathrm{k\Omega} + g_{m2}(5\ \mathrm{k\Omega})(3.65\ \mathrm{k\Omega}) = 44.0\ \mathrm{k\Omega}$ → 0.66 ns; $C_{db2}$: 5 kΩ → 0.29 ns.
- $T_0 = 2.046\ \mathrm{ns} \approx 2.05$ ns → 77.8 MHz (exact half-circuit analysis: ≈ 123 MHz, complex poles).

## Grading notes

+2: $f_{-3\text{dB}} \approx 70\text{–}86$ MHz from the zero-value sum (or an explicitly derived exact half-circuit value ≈ 123 MHz, within 115–130 MHz), with the follower resistance $1/g_{m1} \approx 3.65\ \mathrm{k\Omega}$ (not the 10-kΩ gate resistor) seen at the intermediate node $s_1$ and across $C_{gs1}$, and $C_{sb1}$, $C_{db2}$ evaluated at their dc bias voltages. +1: ZVT method and open-circuit resistances are right, but a capacitance-model detail or one non-dominant capacitor is missed—for example, taking $C_{sb1}$ and $C_{db2}$ at zero bias ($T_0 \approx 3.54$ ns, $f_{-3\text{dB}} \approx 45$ MHz), using $L_{\text{drwn}} = 2\ \mu\mathrm{m}$ instead of $L_{\text{eff}} = 1.6\ \mu\mathrm{m}$ (≈ 69 MHz), omitting overlap capacitance from $C_{gs}$ (≈ 82 MHz) or omitting $C_{ol}$ altogether (≈ 141 MHz), or dropping one secondary capacitor such as $C_{gs1}$, $C_{gd1}$, $C_{sb1}$, or $C_{db2}$ (84–93 MHz). 0: ZVT method set up on the MOS half-circuit, but one major open-circuit resistance is wrong by > 2× (e.g., taking $R_{gs1,0} = R_S + 1/g_{m1} = 13.7\ \mathrm{k\Omega}$ → ≈ 54 MHz, omitting the Miller term $g_{m2}R_D/g_{m1}$ in $R_{gd2,0}$ → ≈ 105 MHz, or a factor-of-2 slip in $I_D$ or $g_m$), without falling into the fundamental errors in −2. −2 (asserted as fact): retaining bipolar-style $r_\pi$ terms for MOSFETs, using the 10-kΩ gate resistor $R_S$ (instead of the follower output resistance $1/g_{m1}$) as the intermediate-node resistance seen by $C_{sb1}$, $C_{gs2}$, and $C_{gd2}$ (≈ 38 MHz), or presenting a bandwidth below 20 MHz as the answer.
