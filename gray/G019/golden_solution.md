# Golden Solution - G019

## Reference answer

With $V_{SB} = 0$, $V_t = V_{t0} = 0.6\,\mathrm{V}$ and $k'(W/L) = (194\,\mu\mathrm{A/V^2})(10) = 1.94\,\mathrm{mA/V^2}$. Using the square-law model with channel-length modulation $(1+\lambda V_{DS})$ applied continuously across triode ($V_{DS} < V_{ov}$) and active ($V_{DS} \ge V_{ov}$, where $V_{ov} = V_{GS} - V_t$):

- $V_{GS} = 0.5\,\mathrm{V}$: below $V_t$, $I_D = 0$ for all $V_{DS}$ (lies on the horizontal axis).
- $V_{GS} = 1.5\,\mathrm{V}$ ($V_{ov} = 0.9\,\mathrm{V}$): triode for $V_{DS} < 0.9\,\mathrm{V}$ with initial slope $k'(W/L)V_{ov} = 1.75\,\mathrm{mS}$ ($R_{on} \approx 573\,\Omega$); active for $V_{DS} \ge 0.9\,\mathrm{V}$ with $I_D = \tfrac{1}{2}k'(W/L)V_{ov}^2(1+\lambda V_{DS}) = 0.786\,\mathrm{mA}\,(1+0.024V_{DS})$, rising from $0.803\,\mathrm{mA}$ at $0.9\,\mathrm{V}$ to $0.842\,\mathrm{mA}$ at $3\,\mathrm{V}$ (slope $\approx 18.9\,\mu\mathrm{A/V}$, $r_o \approx 53\,\mathrm{k\Omega}$).
- $V_{GS} = 3\,\mathrm{V}$ ($V_{ov} = 2.4\,\mathrm{V}$): triode up to $V_{DS} = 2.4\,\mathrm{V}$ (initial slope $4.66\,\mathrm{mS}$); active for $V_{DS} \ge 2.4\,\mathrm{V}$ with $I_D = 5.59\,\mathrm{mA}\,(1+0.024V_{DS})$, rising from $5.91\,\mathrm{mA}$ at $2.4\,\mathrm{V}$ to $5.99\,\mathrm{mA}$ at $3\,\mathrm{V}$.
- Triode/active boundary: $I_D = \tfrac{1}{2}k'(W/L)V_{DS}^2(1+\lambda V_{DS}) = 0.97\,\mathrm{mA/V^2}\cdot V_{DS}^2(1+0.024V_{DS})$. (Omitting $1+\lambda V_{DS}$ in the triode expression lowers triode values by 2–6% and leaves a small step at $V_{DS}=V_{ov}$; either convention is acceptable.)

| $V_{GS}$ (V) | $V_{ov}$ (V) | Initial slope (mS) | $I_D$ at $V_{DS}=V_{ov}$ (mA) | $I_D$ at $V_{DS}=3\,\mathrm{V}$ (mA) |
|---:|---:|---:|---:|---:|
| 0.5 | — (off) | 0 | 0 | 0 |
| 1.5 | 0.9 | 1.75 | 0.803 (0.786 without $\lambda$) | 0.842 |
| 3.0 | 2.4 | 4.66 | 5.91 (5.59 without $\lambda$) | 5.99 |

![NMOS ID–VDS characteristics for VGS = 0.5, 1.5, and 3 V with the triode/active boundary](/q/G019/solution-curves.svg)

## Grading notes

- +2: zero current at $V_{GS} = 0.5\,\mathrm{V}$; triode-to-active transitions at $V_{DS} = 0.9\,\mathrm{V}$ and $2.4\,\mathrm{V}$; active-region currents $\approx 0.79$–$0.84\,\mathrm{mA}$ and $\approx 5.6$–$6.0\,\mathrm{mA}$ with a small positive slope from $\lambda$; triode parabolas with correct shape.
- +1: everything right except one value slip, or $\lambda$ ignored (flat $0.786$ and $5.59\,\mathrm{mA}$) with that stated.
- 0: one of the two conducting curves wrong (e.g. the 3-V curve drawn saturating at $0.9\,\mathrm{V}$), or no current values.
- −2 (asserted as fact): a nonzero current for $V_{GS} = 0.5\,\mathrm{V}$, saturation placed at $V_{DS} = V_{GS}$ instead of $V_{GS}-V_t$, the factor $1/2$ dropped (currents doubled), or the 3-V curve called saturated over the whole range.
