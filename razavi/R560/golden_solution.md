# Golden Solution - R560

## Reference answer

$n \approx 6.9$ ($\approx 7$) and $(W/L)_5 = 4.5\,(W/L)_4 = 225\ \mu\mathrm{m}/0.5\ \mu\mathrm{m}$ ($|I_{D5}| = 225\ \mu\mathrm{A}$) from the direct $-1.5\ \mathrm{mV/K}$ balance at $T = 300\ \mathrm{K}$. Using Razavi's rounded textbook rule $K(R_2/R_1)\ln n = 17.2$ with $\ln n = 1.934$ gives $K \approx 4.45$, i.e. $(W/L)_5 \approx 222\ \mu\mathrm{m}/0.5\ \mu\mathrm{m}$ ($|I_{D5}| \approx 222\ \mu\mathrm{A}$).
- $V_X = V_Y$ with $|I_{D3}| = |I_{D4}| = 50\ \mu\mathrm{A}$ gives $|I_{D4}|R_1 = V_T\ln n = 50\ \mathrm{mV}$; with $V_T = kT/q = 25.85\ \mathrm{mV}$ at $300\ \mathrm{K}$, $\ln n = 1.934$ and $n = 6.92 \approx 7$.
- $M_5$ with $(W/L)_5 = K(W/L)_4$ and the same $|V_{GS}|$ carries $|I_{D5}| = K \times 50\ \mu\mathrm{A}$ ($\lambda = 0$), so $V_{out} = |V_{BE3}| + K(R_2/R_1)V_T\ln n = |V_{BE3}| + K(0.1\ \mathrm{V})$ at $300\ \mathrm{K}$.
- Zero TC: $\frac{\partial}{\partial T}[K(R_2/R_1)V_T\ln n] = K(0.1\ \mathrm{V})/300\ \mathrm{K} = 1.5\ \mathrm{mV/K}$ gives $K = 4.5$ exactly ($k/q$ cancels); combining $\ln n = 1.934$ with the rounded rule $K(R_2/R_1)\ln n = 17.2$ gives $K \approx 4.45$. Thus $V_{out} = |V_{BE3}| + 0.45\ \mathrm{V} \approx 1.2\text{--}1.25\ \mathrm{V}$ (or $+0.445\ \mathrm{V}$ with $K = 4.45$).
- Check: $|V_{ov}| = \sqrt{2(50\ \mu\mathrm{A})/[(38.4\ \mu\mathrm{A/V^2})(100)]} = 0.161\ \mathrm{V}$, $|V_{GS}| = 0.8 + 0.161 = 0.96\ \mathrm{V}$; $M_5$ has $|V_{DS5}| \approx 3 - 1.25 = 1.75\ \mathrm{V} \gg |V_{ov}|$, and $M_3, M_4$ have $|V_{DS}| \approx 2.2\ \mathrm{V} \gg |V_{ov}|$, so all PMOS are saturated.

## Grading notes

+2: $n$ in $6.5\text{--}7.3$ and $(W/L)_5$ in $4.3\text{--}4.7$ times $50\ \mu\mathrm{m}/0.5\ \mu\mathrm{m}$ ($\approx 215\text{--}235\ \mu\mathrm{m}/0.5\ \mu\mathrm{m}$, or equivalent ratio $430\text{--}470$ / current $\approx 215\text{--}235\ \mu\mathrm{A}$). +1: both right in method with one arithmetic slip. 0: one of $n$ or $(W/L)_5$ correct while the other is wrong through an algebra slip. -2 (asserted as fact): $(W/L)_5$ from a relation that ignores $R_2/R_1$ (factor $\approx 8.9\text{--}9$) or the mirror ratio, $n$ from $\ln n = 17.2$, or $M_5$ assumed to carry the same current as $M_4$ with zero TC claimed anyway.
