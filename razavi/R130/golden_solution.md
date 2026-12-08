# Golden Solution - R130

## Reference answer

The bias gives $V_{SB}=0.10$ V, $V_{DS}=1.90$ V and $g_{mb}/g_m=0.225$. The voltage gain is
$$A_v=-\frac{g_m R_D}{1+(g_m+g_{mb})R_S+(R_D+R_S)/r_O}.$$
- Hand approximation with $r_O=1/(\lambda I_D)$ and square-law $g_m$: $g_m=3.66$ mS, $r_O=20$ kΩ, and $A_v\approx-3.65$.
- Differentiating the saturation current with $(1+\lambda V_{DS})$: $g_m=3.99$ mS, $r_O=23.8$ kΩ, and $A_v\approx-3.86$.

## Grading notes

- +2 — Include $g_{mb}$ and the drain-to-source $r_O$ in the gain expression. Accept either consistent evaluation above. A value near −3.86 requires the model or derivation because omitting $r_O$ can give a similar value.
- +1 — Omit one effect or approximate $r_O$ as a shunt to AC ground (about −3.51 with body effect).
- 0 — Omit both effects while using a correct degeneration formula.
- −2 — Ignore source degeneration, assert $-R_D/R_S$ as the answer, or use an incorrect $V_{SB}$ that materially affects the result.
