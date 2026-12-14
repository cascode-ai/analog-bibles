# Golden Solution - G029

## Reference answer

Assuming room temperature ($T\approx 300\ \mathrm K$, thermal voltage $V_T=kT/q\approx 26\ \mathrm{mV}$):

$$
g_m\approx 0.256\ \mu\mathrm{A/V}\ (2.56\times 10^{-7}\ \mathrm S),\qquad
f_T\approx 4.08\ \mathrm{MHz}\ (\approx 4.1\ \mathrm{MHz}).
$$

- Subthreshold $g_m$: in weak inversion, $I_D=\tfrac{W}{L}I_t\exp\!\bigl(\tfrac{V_{GS}-V_t}{nV_T}\bigr)\bigl(1-e^{-V_{DS}/V_T}\bigr)$. Because $V_{DS}=1\ \mathrm V\gg V_T$, $1-e^{-V_{DS}/V_T}\approx 1$, so
  $$
  g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{I_D}{nV_T}=\frac{10\ \mathrm{nA}}{1.5(26\ \mathrm{mV})}=0.256\ \mu\mathrm{A/V}.
  $$
- Unity-current-gain frequency $f_T$:
  $$
  f_T=\frac{g_m}{2\pi(C_{gs}+C_{gd}+C_{gb})}=\frac{2.564\times 10^{-7}\ \mathrm S}{2\pi(10\times 10^{-15}\ \mathrm F)}=4.08\ \mathrm{MHz}.
  $$

## Grading notes

- +2: $g_m$ in $0.25$–$0.26\ \mu\mathrm{A/V}$ and $f_T$ in $4.0$–$4.2\ \mathrm{MHz}$.
- +1: Both final values right with only a slip that does not affect them (e.g., a power-of-ten typo in an intermediate line), or a final value just outside the range due to rounding (e.g., $f_T=4.3\ \mathrm{MHz}$).
- 0: Correct formulas, but a final value wrong due to a computational slip (e.g., dropping $2\pi$ to get $25.6\ \mathrm{MHz}$, or a power-of-ten error such as $f_T=4.1\ \mathrm{GHz}$), whether affecting $f_T$ alone or both values.
- -2 (asserted as fact): Uses $g_m=I_D/V_T$ ignoring $n$ ($0.385\ \mu\mathrm{A/V}$, $6.1\ \mathrm{MHz}$), applies a strong-inversion square-law formula in weak inversion, or uses $g_m=nI_D/V_T$.
