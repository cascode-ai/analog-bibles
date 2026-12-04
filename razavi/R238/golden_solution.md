# Golden Solution - R238

## Reference answer

At $V_{D3}=V_X$, the matched branches give the nominal current $I_{out}=I_{REF}=100\ \mu\mathrm A$. Raising $V_{D3}$ by 1 V increases the current by about 45–47 nA with body effect (about 55 nA if $g_{mb3}$ is omitted).

$$
\Delta I_{out}\approx\frac{1\ \mathrm V}{R_{out}},\qquad
R_{out}=r_{O2}+r_{O3}+(g_{m3}+g_{mb3})r_{O2}r_{O3}.
$$

Using $g_{m3}\approx1.79$ mS and $r_{O2}\approx r_{O3}\approx100$ kΩ gives about 21–22 MΩ with body effect. Solving the square-law currents with $(1+\lambda V_{DS})$ gives about 38–40 nA over the allowed bias range.

## Grading notes

- +2: $\Delta I_{out}$ of order 0.035–0.06 μA (≈ 0.035–0.06%), either from $\Delta V/R_{out}$ with $R_{out} \approx (g_{m3}+g_{mb3})r_{O3}r_{O2}$ ($g_m \approx 1.8$ mS, $r_O \approx 100$ kΩ; with or without $g_{mb}$) or from an exact large-signal square-law solution including $(1+\lambda V_{DS})$, which gives ≈ 0.038–0.040 μA.
- +1: correct cascode output-resistance method with one parameter off by up to a factor of 2.
- 0: correct idea but a numerical error larger than that, or nominal current taken as 300 μA with otherwise consistent cascode analysis.
- -2 (asserted as fact): deviation computed as for a simple mirror ($I_{REF}\lambda\Delta V$ ≈ 10 μA), a claim of exactly zero deviation, or a deviation of several percent.
