# Golden Solution - A118

## Reference answer

$A_v \approx -1.97$ V/V (−2.10 if $g_{ds}$ is neglected), $R_{out} \approx 13.3$ kΩ (14.1 kΩ $= 1/g_{m2}$), $f_{-3\,\mathrm{dB}} \approx 11.6$ MHz (10.9 MHz with $g_{m2}$ only).

- $g_{m1} = \sqrt{2 \cdot 110\ \mu \cdot 2 \cdot 50\ \mu} = 148.3\ \mu$S, $g_{m2} = 70.7\ \mu$S, $g_{ds1} = 2\ \mu$S, $g_{ds2} = 2.5\ \mu$S.
- $A_v = -g_{m1}/(g_{m2} + g_{ds1} + g_{ds2}) = -148.3/75.2 = -1.97$, and $R_{out} = 1/(75.2\ \mu\mathrm{S}) = 13.3$ kΩ.
- Capacitances: the gate and drain of M2 are both at the output, so $C_{gd2}$ is shorted out and $C_{gs2}$ goes from the output to $V_{DD}$ (ac ground). $C_{out} = C_{bd1} + C_{bd2} + C_{gs2} + C_L = 1025$ fF and $C_M = C_{gd1} = 4$ fF.
- $f_{-3\,\mathrm{dB}} = (g_{m2} + g_{ds1} + g_{ds2})/[2\pi(C_{out} + C_M)] = 75.2\ \mu\mathrm{S}/(2\pi \cdot 1.029\ \mathrm{pF}) = 11.6$ MHz. The RHP zero is at $f_z = g_{m1}/(2\pi C_{gd1}) \approx 5.9$ GHz ($\omega_z = g_{m1}/C_{gd1} \approx 3.71 \times 10^{10}$ rad/s).

## Grading notes

+2: $A_v$ between −1.95 and −2.10, $R_{out}$ = 13–14.2 kΩ, $f_{-3\,\mathrm{dB}}$ = 10.8–11.8 MHz (with or without $g_{ds}$), with correct capacitance accounting ($C_{gd2}$ excluded as shorted and $C_{gd1}$ not Miller-multiplied at the output). +1: one quantity off by a slip, or $C_{gd2}$ wrongly added to the output capacitance (changes $f_{-3\,\mathrm{dB}}$ by < 0.5 %, minor conceptual slip). 0: gain and $R_{out}$ right but the frequency wrong by a wrong capacitance set. −2 (asserted as fact): the diode load treated as a current source (gain ≈ −33, $f_{-3\,\mathrm{dB}} \approx 0.7$ MHz), $C_{gd1}$ Miller-multiplied by the gain at the output (even though $C_L$ masks the numeric error), or the answer given in rad/s labelled as Hz.
