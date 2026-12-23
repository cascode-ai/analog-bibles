# Golden Solution - alsim-04-3-05

## Reference answer

Hand analysis: $V_{OUT}(\min) = 2V_{ON} \approx 0.43$ V (≈ 0.39 V at the edge of M2's saturation once its body effect is included); $r_{out} \approx g_{m2}r_{ds1}r_{ds2} \approx 0.59$ GΩ (≈ 0.72 GΩ with $g_{mbs2}$). The simulated $i_{OUT}$ comes out below 10 µA because M1 operates at a much lower drain–source voltage than the diode-connected M3 (causing DIBL/CLM current loss in LEVEL 3, and pushing M1 slightly into triode in LEVEL 1 once body effect is included).

- $V_{ON}$ (4/1, 10 µA) = $\sqrt{2\times10/(110\times4)}$ = 0.213 V; M4 (1/1) has overdrive 0.426 V = $2V_{ON}$. Gate of M1: 0.913 V; gate of M2: $V_T + 2V_{ON}$ = 1.126 V.
- Without body effect: $V_{DS1} = V_{G2} - V_{GS2} = V_{ON}$, so M1 sits exactly at the edge of saturation and $V_{OUT}(\min) = 2V_{ON}$ = 0.426 V.
- With body effect on M2 ($V_{SB2} = V_{DS1}$ ≈ 0.17 V raises $V_{T2}$ to ≈ 0.74 V): $V_{DS1}$ ≈ 0.17–0.18 V < $V_{ON}$ = 0.213 V, so M1 is pushed slightly into the triode region. M2 reaches the edge of saturation at $v_{OUT} = V_{G2} - V_{T2}$ ≈ 0.39 V. A self-consistent LEVEL-1 solution gives $i_{OUT}$ ≈ 9.5 µA.
- $g_{m2} = \sqrt{2\times110\ \mu\times4\times10\ \mu} = 93.8\ \mu\mathrm{A/V}$, $r_{ds}$ = 2.5 MΩ: $r_{out} \approx 5\ \mathrm{M\Omega} + 586\ \mathrm{M\Omega} \approx 0.59$ GΩ (≈ 0.72 GΩ with $g_{mbs2} \approx 20.1\ \mu\mathrm{S}$) if M1 were saturated; with M1 in triode its $r_{ds1}$ and hence $r_{out}$ are lower.
- Expected LEVEL-3 simulation: $i_{OUT}$ noticeably below 10 µA (≈ 7.62 µA at $v_{OUT}$ = 2 V for this card; simulated $r_{out}$ ≈ 7.6 MΩ), because M3 ($V_{DS3} = V_{GS3} = 0.830$ V) and M1 ($V_{DS1} = 0.282$ V, still in saturation since $V_{DSAT1} \approx 0.14$ V) see very different drain–source voltages: static feedback (ETA = 0.1) makes M1's threshold ≈ 20 mV higher than M3's, and channel-length modulation (KAPPA) adds a smaller deficit. The $i_{OUT}$–$v_{OUT}$ curve flattens above ≈ 0.4 V.

## Grading notes

A correct answer gives $V_{OUT}(\min)$ ≈ 0.39–0.43 V ($2V_{ON}$), a hand $r_{out}$ of 0.55–0.75 GΩ, and a simulated $i_{OUT}$ below 10 µA (about 7–9.8 µA; ≈ 7.6 µA with the given LEVEL-3 card at $v_{OUT}$ = 2 V), explained by the unequal $V_{DS}$ of M3 and M1 (causing DIBL/CLM mismatch in LEVEL 3, or pushing M1 to the edge of/into triode together with λ mismatch in square-law/LEVEL 1). $V_{OUT}(\min) = V_T + 2V_{ON}$ (1.13 V, the standard cascode value), $r_{out} = r_{ds}$, or a simulated current reported well above 10 µA without explanation are wrong.
