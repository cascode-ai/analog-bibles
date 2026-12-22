# Golden Solution - G027

## Reference answer

The model without velocity saturation is accurate within 10% for $L\gtrsim 1\ \mu\mathrm m$ (exact 10% overestimate $g_{m0}/g_m=1.10$ at $L\approx 1.01\ \mu\mathrm m$; $g_m/g_{m0}=0.90$ at $L\approx 0.91\ \mu\mathrm m$). At $L=0.4\ \mu\mathrm m$, ignoring velocity saturation overestimates $g_m$ by about 26%.

Using the chapter piecewise velocity–field model ($v_d(\mathcal E)=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$ for $\mathcal E\le\mathcal E_c$, capped at $v_{scl}=\mu_n\mathcal E_c/2$ for $\mathcal E\ge\mathcal E_c$, with $\lambda=0$), $\epsilon_{ox}=3.9\epsilon_0\approx 3.453\times10^{-11}\ \mathrm{F/m}$, $C_{ox}=\epsilon_{ox}/t_{ox}=50\epsilon_{ox}/L$, $V_{ov}=V_{GS}-V_t=0.1\ \mathrm V$, $V_c=\mathcal E_c L$, and $x=V_{ov}/V_c$:

- With velocity saturation (active region, $I_D=\tfrac{1}{2}\mu_n C_{ox}(W/L)V_{ov}^2/(1+x)$):
  $$g_m=\mu_n C_{ox}\frac{W}{L}V_{ov}\,\frac{1+x/2}{(1+x)^2}.$$
- Without velocity saturation: $g_{m0}=\mu_n C_{ox}\dfrac{W}{L}V_{ov}\propto 1/L^2$.
- Ratio (independent of $C_{ox}$): $\dfrac{g_m}{g_{m0}}=\dfrac{1+x/2}{(1+x)^2}\approx 1-\dfrac{3}{2}\dfrac{V_{ov}}{\mathcal E_c L}$ for $x\ll 1$.

| $L$ ($\mu\mathrm m$) | $t_{ox}$ ($\text{\AA}$) | $\mu_n C_{ox}$ ($\mu\mathrm{A/V^2}$) | $g_m$ ($\mu\mathrm S$) | $g_{m0}$ ($\mu\mathrm S$) | $g_{m0}/g_m - 1$ |
|---|---|---|---|---|---|
| 10 | 2000 | 7.77 | 0.769 | 0.777 | 1.0% |
| 5 | 1000 | 15.5 | 3.05 | 3.11 | 2.0% |
| 2 | 400 | 38.8 | 18.5 | 19.4 | 5.0% |
| 1 | 200 | 77.7 | 70.6 | 77.7 | 10.1% |
| 0.8 | 160 | 97.1 | 108 | 121 | 12.7% |
| 0.5 | 100 | 155 | 258 | 311 | 20.4% |
| 0.4 | 80 | 194 | 386 | 486 | 25.6% |

## Grading notes

- +2: Computes $g_m$ with and without velocity saturation across the range (at least the endpoints within $\pm 5\%$: $\approx 0.77\ \mu\mathrm S$ at $10\ \mu\mathrm m$, and $\approx 386$ vs. $486\ \mu\mathrm S$ at $0.4\ \mu\mathrm m$), captures the $1/L^2$ scaling of $g_{m0}$, and places the 10% accuracy boundary between $0.85$ and $1.10\ \mu\mathrm m$ (under either definition of the 10% error).
- +1: Correct 10% boundary with a slip in some table values, or correct values with the boundary slightly outside ($0.8$–$1.15\ \mu\mathrm m$).
- 0: Correct values, but takes the boundary from the rough criterion $V_{ov}<0.1\mathcal E_c L$ ($\approx 0.67\ \mu\mathrm m$), where the $g_m$ overestimate is actually $\approx 15\%$; or computes only a few lengths with no conclusion on the valid range.
- -2 (asserted as fact): Claims velocity saturation increases $g_m$, computes $g_m$ with a fixed $C_{ox}$ (ignoring $t_{ox}=L/50$) giving wrong scaling, or places the boundary at a clearly wrong length (e.g., $0.1\ \mu\mathrm m$ or $5\ \mu\mathrm m$).
