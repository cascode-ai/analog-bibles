# Golden Solution - G014

## Reference answer

The curve rises with log–log slope near +1 at low current, bends smoothly near $0.83$ mA, and approaches 1.08 GHz.

With $V_T=26$ mV, fit $1/(2\pi f_T)=\tau_F+(C_{je}+C_\mu)V_T/I_C$ to the two frequencies measured at $V_{CB}=10$ V. The two delays, 265.3 and 159.2 ps, give $C_{je}+C_\mu(10\ \mathrm V)=4.53$ pF and $\tau_F=147.4$ ps. Thus $C_{je}=4.38$ pF. Reverse-bias scaling gives $C_\mu(2\ \mathrm V)=(0.15\ \mathrm{pF})\sqrt{(0.55+10)/(0.55+2)}=0.305$ pF.

$$
f_T=f_\infty\frac{I_C}{I_C+I_k},\qquad
f_\infty=\frac1{2\pi\tau_F}=1.08\ \mathrm{GHz},\qquad
I_k=\frac{V_T(C_{je}+C_\mu)}{\tau_F}\approx0.83\ \mathrm{mA}.
$$

| $I_C$ | 1 µA | 100 µA | $I_k$ | 1 mA | 10 mA |
|---|---|---|---|---|---|
| $f_T$ (MHz) | 1.30 | 116 | 540 | 591 | 997 |

![Transition frequency versus collector current on log–log axes](/q/G014/solution-curves.svg)

## Grading notes

+2: slope +1 at low current with ≈ 1.3 MHz at 1 µA (±10%), flattening toward ≈ 1.08 GHz (±7%), corner near 0.8 mA (0.6–1.1 mA), consistent with ≈ 590 MHz at 1 mA. +1: correct shape and asymptote with the low-current level or corner off by up to ~20% (e.g. $C_\mu$ at 10 V used). 0: correct qualitative shape without numbers, or numbers right for one region only. -2 (asserted as fact): $f_T$ decreasing with current at low $I_C$, $f_T$ constant over the range, a peak-and-fall at high current claimed from this model's data as a computed result, or $f_T$ levels off by an order of magnitude.
