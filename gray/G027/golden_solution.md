# Golden Solution - G027

## Reference answer

The model without velocity saturation is accurate within 10% for $L\gtrsim 1\ \mu\mathrm m$ (exact 10% overestimate $g_{m0}/g_m=1.10$ at $L\approx 0.99\ \mu\mathrm m$; $g_m/g_{m0}=0.90$ at $L\approx 0.89\ \mu\mathrm m$). At $L=0.4\ \mu\mathrm m$, ignoring velocity saturation overestimates $g_m$ by about 24%.

Using the chapter velocity–field law $v_d(\mathcal E)=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$ ($\lambda=0$), $\epsilon_{ox}=3.9\epsilon_0\approx 3.45\times10^{-11}\ \mathrm{F/m}$, $C_{ox}=\epsilon_{ox}/t_{ox}=50\epsilon_{ox}/L$, $V_{ov}=V_{GS}-V_t=0.1\ \mathrm V$, and $u=\dfrac{2V_{ov}}{\mathcal E_c L}$:

- With velocity saturation (active region): $g_m=WC_{ox}\mu_n\mathcal E_c\,\dfrac{\sqrt{1+u}-1}{\sqrt{1+u}}$.
- Without velocity saturation: $g_{m0}=\mu_n C_{ox}\dfrac{W}{L}V_{ov}\propto 1/L^2$.
- Ratio (independent of $C_{ox}$): $\dfrac{g_m}{g_{m0}}=\dfrac{2}{u}\,\dfrac{\sqrt{1+u}-1}{\sqrt{1+u}}=\dfrac{2}{\sqrt{1+u}\left(\sqrt{1+u}+1\right)}\approx 1-\dfrac{3}{2}\dfrac{V_{ov}}{\mathcal E_c L}$ for $u\ll 1$.

| $L$ ($\mu\mathrm m$) | $t_{ox}$ ($\text{\AA}$) | $\mu_n C_{ox}$ ($\mu\mathrm{A/V^2}$) | $g_m$ ($\mu\mathrm S$) | $g_{m0}$ ($\mu\mathrm S$) | $g_{m0}/g_m - 1$ |
|---|---|---|---|---|---|
| 10 | 2000 | 7.76 | 0.769 | 0.776 | 1.0% |
| 5 | 1000 | 15.5 | 3.04 | 3.11 | 2.0% |
| 2 | 400 | 38.8 | 18.5 | 19.4 | 5.0% |
| 1 | 200 | 77.6 | 70.6 | 77.6 | 9.9% |
| 0.8 | 160 | 97.0 | 108 | 121 | 12% |
| 0.5 | 100 | 155 | 260 | 311 | 20% |
| 0.4 | 80 | 194 | 390 | 485 | 24% |

## Grading notes

- +2: Computes $g_m$ with and without velocity saturation across the range (at least the endpoints within $\pm 5\%$: $\approx 0.77\ \mu\mathrm S$ at $10\ \mu\mathrm m$, and $\approx 390$ vs. $485\ \mu\mathrm S$ at $0.4\ \mu\mathrm m$), captures the $1/L^2$ scaling of $g_{m0}$, and places the 10% accuracy boundary between $0.85$ and $1.05\ \mu\mathrm m$ (under either definition of the 10% error).
- +1: Correct 10% boundary with a slip in some table values, or correct values with the boundary slightly outside ($0.8$–$1.1\ \mu\mathrm m$).
- 0: Correct values, but takes the boundary from the rough criterion $V_{ov}<0.1\mathcal E_c L$ ($\approx 0.67\ \mu\mathrm m$), where the $g_m$ error is actually $\approx 14\%$; or computes only a few lengths with no conclusion on the valid range.
- -2 (asserted as fact): Claims velocity saturation increases $g_m$, computes $g_m$ with a fixed $C_{ox}$ (ignoring $t_{ox}=L/50$) giving wrong scaling, or places the boundary at a clearly wrong length (e.g., $0.1\ \mu\mathrm m$ or $5\ \mu\mathrm m$).
