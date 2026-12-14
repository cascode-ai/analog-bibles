# Golden Solution - G026

## Reference answer

The Fig. 1.41 model is within 10% up to $V_{GS}\approx1.61$ V in the conducting region. Both models give zero current for $0\le V_{GS}\le0.60$ V.

Use $V_{ov}=V_{GS}-0.60\ \mathrm V$, $K=388\ \mu\mathrm{A/V^2}$, and $V_c=\mathcal E_cL=0.750$ V. The direct model saturates at $V_{DS(act)}=V_cV_{ov}/(V_c+V_{ov})\le0.571$ V, so it is saturated at $V_{DS}=3$ V. Its current is $I_{\rm dir}=KV_{ov}^2/(1+V_{ov}/V_c)$.

With $R_{SX}=1/(2KV_c)=1.72\ \mathrm{k\Omega}$, the Fig. 1.41 circuit gives $I_{\rm fig}=Kw^2$, where the internal overdrive $w$ solves $V_{ov}=w+w^2/(2V_c)$. Its internal saturation margin is $V'_{DS}-w=3\ \mathrm V-V_{ov}>0$.

For $z=w/V_c$, the relative error $(I_{\rm fig}-I_{\rm dir})/I_{\rm dir}=[z/(z+2)]^2$ increases with $V_{GS}$. The 10% crossing is at $V_{GS}=1.6145$ V. At 3 V the two currents are $I_{\rm dir}=0.532$ mA and $I_{\rm fig}=0.646$ mA, an excess of 21.4%.

## Grading notes

- +2: Use the direct critical-field model and solve the series-resistor circuit, compare the currents (within ±5% of representative values), and find the cutoff agreement and a conducting upper bound near 1.61 V using the direct current as the error denominator.
- +1: Both model setups are correct, with one minor numerical slip or a coarsely bracketed 10% crossing.
- 0: Complete only one calculation, or use the linearized resistor equation and omit the exact circuit comparison.
- -2 (asserted as fact): Claim exact agreement throughout 0–3 V, treat the conducting device as triode at the specified drain bias, or use the uncorrected square law as the direct velocity-saturation result.
