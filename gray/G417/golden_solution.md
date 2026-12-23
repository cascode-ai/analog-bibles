# Golden Solution - G417

## Reference answer

Each output ($V_{o1}$ and $V_{o2}$) can swing from $-1.45\ \mathrm{V}$ to $+1.45\ \mathrm{V}$; $V_{OC} = 0\ \mathrm{V}$ gives the maximum symmetric swing (peak differential output $V_{od(\mathrm{peak})} = 2.9\ \mathrm{V}$, or $5.8\ \mathrm{V}$ peak-to-peak).

- Quiescent check ($V_{ic} = 0\ \mathrm{V}$, $\gamma = 0$): $V_{S1,2} = V_{ic} - (V_{tn} + V_{ov1}) = -0.8\ \mathrm{V}$ and $V_{D3} = V_{D4} = V_{DD} - (|V_{tp}| + |V_{ov3}|) = +0.85\ \mathrm{V}$, giving $V_{DS5} = 0.85\ \mathrm{V} > 0.2\ \mathrm{V}$ and $V_{DS1,2} = 1.65\ \mathrm{V} > 0.2\ \mathrm{V}$, so the input stage ($M_1$, $M_2$, $M_5$) is well in saturation.
- Upper limit: PMOS $M_6$ (at $V_{o1}$) or $M_8$ (at $V_{o2}$) enters triode when $V_{SD} = |V_{ov}|$ (equivalently $V_o = V_{G6} + |V_{tp}|$, so $|V_{tp}|$ cancels), giving $V_{o(\max)} = V_{DD} - |V_{ov6}| = 1.65\ \mathrm{V} - 0.2\ \mathrm{V} = +1.45\ \mathrm{V}$.
- Lower limit: NMOS $M_7$ (at $V_{o1}$) or $M_9$ (at $V_{o2}$) enters triode when $V_{DS} = V_{ov}$ (equivalently $V_o = V_{B2} - V_{tn}$, so $V_{tn}$ cancels), giving $V_{o(\min)} = -V_{SS} + V_{ov7} = -1.65\ \mathrm{V} + 0.2\ \mathrm{V} = -1.45\ \mathrm{V}$.
- Isolation from the input stage: each output connects only to the drains of a PMOS mirror output transistor and an NMOS current sink (not to the drains, gates, or sources of $M_1$, $M_2$, or $M_5$), so the input stage does not constrain the output swing under the constant-$|V_{ov}|$ model.
- Optimal dc CM output voltage: $V_{OC} = (V_{o(\max)} + V_{o(\min)})/2 = (1.45\ \mathrm{V} + (-1.45\ \mathrm{V}))/2 = 0\ \mathrm{V}$.

## Grading notes

+2: both single-ended output swing limits $\pm 1.45\ \mathrm{V}$ ($-1.45\ \mathrm{V}$ to $+1.45\ \mathrm{V}$) and $V_{OC} = 0\ \mathrm{V}$ (stating $V_{od(\mathrm{peak})} = 2.9\ \mathrm{V}$ or $5.8\ \mathrm{V}$ peak-to-peak is welcome, not required). +1: limits $\pm 1.45\ \mathrm{V}$ right, with $V_{OC}$ missing or off by a minor slip (or both limits off only by a minor arithmetic slip while using the correct $\pm |V_{ov}|$ rail formulas and taking their midpoint for $V_{OC}$). 0: one output limit right (using the correct $|V_{ov}|$ margin from its rail) and the other limit wrong or omitted due to a non-conceptual error (without claiming threshold-voltage limits or input-pair limiting). −2 (asserted as fact): output limits including threshold voltages (e.g., $\pm 0.85\ \mathrm{V}$), output swing claimed to be set by the input pair $M_1$–$M_2$, or $V_{OC} \ne 0\ \mathrm{V}$ asserted for symmetric $\pm 1.45\ \mathrm{V}$ limits.
