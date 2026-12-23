# Golden Solution - A135

## Reference answer

Under the standard first-order small-signal model (ideal current mirror, $g_m \approx \sqrt{2K'(W/L)I_D}$, $g_{ds} \approx \lambda I_D$, with $v_{ID} = v_{G1} - v_{G2}$):

- All $W/L = 1$: $g_{md} \approx 104.9\ \mu\mathrm{S}$ and $A_v \approx 23.3\ \mathrm{V/V}$.
- $W_1/L_1 = W_2/L_2 = 10$, $W_3/L_3 = W_4/L_4 = 1$: $g_{md} \approx 331.7\ \mu\mathrm{S}$ and $A_v \approx 73.7\ \mathrm{V/V}$.

Key relations and values (using unrounded intermediate values):

- $g_{md} = g_{m1} = \sqrt{2K'_N (W_1/L_1)(I_{SS}/2)} = \sqrt{K'_N I_{SS} (W_1/L_1)}$ (each input transistor carries $I_{SS}/2 = 50\ \mu\mathrm{A}$; the mirror adds the two half-currents):
  - $W_1/L_1 = 1$: $\sqrt{(110\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})(1)} \approx 104.88\ \mu\mathrm{S} \approx 104.9\ \mu\mathrm{S}$.
  - $W_1/L_1 = 10$: $\sqrt{(110\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})(10)} \approx 331.66\ \mu\mathrm{S} \approx 331.7\ \mu\mathrm{S}$.
- $R_{out} = 1/(g_{ds2} + g_{ds4})$ with $g_{ds2} + g_{ds4} = (\lambda_N + \lambda_P)(I_{SS}/2) = (0.09\ \mathrm{V^{-1}})(50\ \mu\mathrm{A}) = 4.5\ \mu\mathrm{S}$, so $R_{out} \approx 222.2\ \mathrm{k\Omega}$ ($\approx 222\ \mathrm{k\Omega}$) in both cases.
- $A_v = g_{md}/(g_{ds2} + g_{ds4}) \approx 104.88/4.5 \approx 23.3\ \mathrm{V/V}$ and $331.66/4.5 \approx 73.7\ \mathrm{V/V}$. To first order, the load $W/L$ does not enter, and the gain scales as $\sqrt{W_1/L_1}$ (here by $\sqrt{10}$).
- Exact small-signal nodal analysis including finite mirror loading ($g_{m3} \approx 70.71\ \mu\mathrm{S}$, $g_{ds1} = 2.0\ \mu\mathrm{S}$, $g_{ds3} = 2.5\ \mu\mathrm{S}$, ideal tail) yields $g_{md} \approx 101.7\ \mu\mathrm{S}$ / $321.6\ \mu\mathrm{S}$, $R_{out} \approx 225.3\ \mathrm{k\Omega}$, and $A_v \approx 22.9\ \mathrm{V/V}$ / $72.4\ \mathrm{V/V}$.

## Grading notes

Credit is split equally between the two cases.

- **+2**: Both cases correct within $\pm 3\%$ of the first-order ideal-mirror answers ($104.9\ \mu\mathrm{S}$ / $23.3\ \mathrm{V/V}$; $331.7\ \mu\mathrm{S}$ / $73.7\ \mathrm{V/V}$). Exact small-signal analysis including finite mirror loading (giving $101.7\ \mu\mathrm{S}$ / $22.9\ \mathrm{V/V}$ and $321.6\ \mu\mathrm{S}$ / $72.4\ \mathrm{V/V}$ with $R_{out} \approx 225.3\ \mathrm{k\Omega}$, whether with ideal tail or finite $g_{ds5} = \lambda_N I_{SS}$) is equally full credit (+2); the simplified finite-mirror-on-$g_{md}$-only estimate ($101.7\ \mu\mathrm{S}$ / $22.6\ \mathrm{V/V}$ and $321.7\ \mu\mathrm{S}$ / $71.5\ \mathrm{V/V}$, keeping $R_{out} \approx 222\ \mathrm{k\Omega}$) is also accepted (+2). Presenting both the ideal-mirror and finite-mirror values is not a conflict. A mistyped intermediate expression that the final numbers show was not used is a minor issue.
- **+1**: Both cases use the right formulas and one case is fully right while the other has a minor arithmetic/rounding slip, or a correct calculation with a harmless slip in a secondary remark.
- **0**: One case completely right and the other wrong, or correct $g_{md}$ in both cases with wrong $R_{out}$ / $A_v$ (e.g., forgetting one drain conductance).
- **−2** (asserted as fact): $g_{ds}$ evaluated with $I_{SS}$ instead of $I_{SS}/2$ (giving $A_v \approx 11.7\ \mathrm{V/V}$ and $36.9\ \mathrm{V/V}$), $g_{md}$ taken as $\sqrt{2K'_N I_{SS}(W_1/L_1)}$ or as $g_{m1}/2$, or claiming to first order that the gain depends on the load $W/L$ (e.g., taking $R_{out} \approx 1/g_{m3}$).
