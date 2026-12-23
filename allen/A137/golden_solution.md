# Golden Solution - A137

## Reference answer

$V_{IC}(\max) = V_{DD} - V_{SD5}(\mathrm{sat}) - V_{SG1} = V_{DD} - \sqrt{\dfrac{2I_{DD}}{K'_P(W_5/L_5)}} - |V_{T1}| - \sqrt{\dfrac{I_{DD}}{K'_P(W_1/L_1)}}$

$V_{IC}(\min) = V_{SS} + V_{GS3} - |V_{T1}| = V_{SS} + V_{T3} + \sqrt{\dfrac{I_{DD}}{K'_N(W_3/L_3)}} - |V_{T1}|$

(Using the standard PMOS convention $V_{SG1} = V_{S1} - V_{G1} > 0$, noting that the `+`/`−` polarity marks on $v_{SG1}, v_{SG2}$ in [Fig. 1] are printed inverted; if signed $V_{T1} < 0$ is used, replace $-|V_{T1}|$ with $+V_{T1}$.)

- Upper limit: as the gates rise, the common source node $V_{S1} = V_{IC} + V_{SG1}$ rises until M5 leaves saturation at $V_{S1} = V_{DD} - V_{SD5}(\mathrm{sat})$. In balance (matched M1/M2 and M3/M4, $i_{\mathrm{OUT}} = 0$), M5 carries $I_{DD}$, so $V_{SD5}(\mathrm{sat}) = \sqrt{2I_{DD}/[K'_P(W_5/L_5)]}$; M1 carries $I_{DD}/2$, so $V_{SG1} = |V_{T1}| + \sqrt{I_{DD}/[K'_P(W_1/L_1)]}$.
- Lower limit: M1 stays saturated while $V_{SD1} \ge V_{SG1} - |V_{T1}|$, i.e. $V_{D1} \le V_{G1} + |V_{T1}|$. The drain of M1 is clamped at $V_{SS} + V_{GS3}$ by the diode-connected M3 (which carries $I_{DD}/2$ and stays saturated for $V_{T3} > 0$), so $V_{IC} \ge V_{SS} + V_{GS3} - |V_{T1}|$. In balance, $V_{\mathrm{OUT}} = V_{D1}$, so M4 stays saturated and the M2/M4 path gives the same limit.
- Channel-length modulation and the body effect of M1, M2 are neglected (bulks tied to their sources); with their bulks tied to $V_{DD}$, $|V_{T1}|$ increases with the bulk–source voltage $V_{BS1} = V_{DD} - V_{S1}$.

## Grading notes

Credit is split equally between the two limits.

- **+2**: Both expressions equivalent to the reference (including $+V_{T1}$ when signed $V_{T1} < 0$ is used, or $W_2/L_2$ / $W_4/L_4$ by symmetry), including the factor 2 in $V_{SD5}(\mathrm{sat})$ (M5 carries the full $I_{DD}$), $I_{DD}/2$ in M1 and M3, and $K'_N(W_3/L_3)$ in $V_{GS3}$.
- **+1**: Structure right for both limits with one minor slip (e.g., a factor-of-2 slip in one overdrive term, or substituting $V_{SS} = 0$ despite the prompt asking for $V_{SS}$).
- **0**: One limit right and the other wrong, without committing the critical errors below.
- **−2** (asserted as fact): The limits swapped (the upper set by the load, the lower by the tail source), $V_{IC}(\min)$ built from the p-channel parameters of M1 instead of $V_{GS3}$, or $V_{SD5}(\mathrm{sat})$ omitted from $V_{IC}(\max)$.
