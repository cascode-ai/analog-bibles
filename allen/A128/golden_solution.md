# Golden Solution - A128

## Reference answer

Circuit 5 (n-channel input M1 with the p-channel current-source load M2 biased by $V_{BP}$).

- Circuits 5 and 6 have current-source loads (both gate and source of the load are at ac ground, with only the drain at $v_{\text{out}}$), so $|A_v| = g_{m,\text{in}}/(g_{ds1} + g_{ds2}) \approx g_{m,\text{in}}/(2\lambda I)$, much larger than the diode-loaded circuits (1–4).
- In circuit 5 the input is the n-channel device and in circuit 6 the p-channel device. With equal $W/L$, equal bias current $I$, and $K'_N = 2K'_P$, $g_{mN} = \sqrt{2}\,g_{mP}$, so circuit 5's gain magnitude is $\sqrt{2}$ times circuit 6's.
- All six inverters are inverting stages ($A_v < 0$). Circuits 1–4 have gains of order 1: circuit 3 has $A_{v3} \approx -g_{mN}/g_{mP} = -\sqrt{2} \approx -1.41$, circuits 1 and 2 have $A_{v1} \approx -1/(1+\eta_N)$ and $A_{v2} \approx -1/(1+\eta_P)$ (where $\eta = g_{mbs}/g_m$), and circuit 4 has $A_{v4} \approx -g_{mP}/g_{mN} = -1/\sqrt{2} \approx -0.71$.

## Grading notes

+2: circuit 5, with the reason (current-source load and the larger n-channel $g_m$, $\sqrt{2}$ above circuit 6). +1: circuit 5 with incomplete reasoning, or "circuits 5 and 6" with the $\sqrt{2}$ difference then acknowledged as favouring 5. 0: circuit 6, or circuits 5 and 6 as equal, with otherwise sound reasoning. −2 (asserted as fact): any diode-loaded circuit (1–4) chosen as the highest, or the topology misread (e.g. circuit 5 taken as a diode load).
