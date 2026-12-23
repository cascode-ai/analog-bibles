# Golden Solution - grsim-04-05

## Reference answer

- **Hand-calculated output resistance:** $R_o \approx 366\ \mathrm{M\Omega}$ (using unrounded intermediate values; $g_m r_o^2 \approx 365\ \mathrm{M\Omega}$).
  - Effective dimensions: $L_{\mathrm{eff}} = L_{\mathrm{drawn}} - 2L_d - X_d = 1 - 2(0.09) - 0 = 0.82\ \mu\mathrm{m}$, so $W/L_{\mathrm{eff}} = 100/0.82 = 121.95$.
  - With $I_D = I_{IN} = 100\ \mu\mathrm{A}$, $k' = 194\ \mu\mathrm{A/V^2}$, $\lambda = 0.0244\ \mathrm{V^{-1}}$, and body effect ignored ($\gamma = 0 \implies g_{mb} = 0$):
    $$V_{ov} = \sqrt{\frac{2I_D}{k'(W/L_{\mathrm{eff}})}} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(194\ \mu\mathrm{A/V^2})(100/0.82)}} = 0.0919\ \mathrm{V},$$
    $$g_m = \frac{2I_D}{V_{ov}} = 2.175\ \mathrm{mS}, \qquad r_o = \frac{1}{\lambda I_D} = 409.8\ \mathrm{k\Omega}$$
    (using exact $\lambda = (dX_d/dV_{DS})/L_{\mathrm{eff}} = 0.02/0.82\ \mathrm{V^{-1}}$ gives $r_o = 410.0\ \mathrm{k\Omega}$ and $R_o = 366.5\ \mathrm{M\Omega}$).
  - Small-signal output resistance ($M_1$ presents $r_{o1}$ as source degeneration to $M_2$):
    $$R_o = r_{o2}(1 + g_{m2}r_{o1}) + r_{o1} = 409.8\ \mathrm{k\Omega}\,(1 + 891.5) + 409.8\ \mathrm{k\Omega} = 366.2\ \mathrm{M\Omega} \approx 366\ \mathrm{M\Omega}.$$
- **SPICE verification (ngspice Level-1, `VTO = 0.6`, `KP = 194u`, `LAMBDA = 0.0244`, `GAMMA = 0`, `L = 0.82u` or `L = 1u` with `LD = 0.09u`):**
  - At $V_{OUT} = 2\ \mathrm{V}$: $V_{G2} = 1.382\ \mathrm{V}$, $V_{DS1} = 0.692\ \mathrm{V}$, $I_{OUT} = 100.0\ \mu\mathrm{A}$, and $R_o = 390\ \mathrm{M\Omega}$ (both `.tf` and the $1.5\text{–}2.5\ \mathrm{V}$ DC slope; slope $2.56\ \mathrm{nA/V}$). Across $V_{OUT} = 1\text{–}3\ \mathrm{V}$, $R_o$ rises smoothly from $376\ \mathrm{M\Omega}$ ($1\ \mathrm{V}$) to $404\ \mathrm{M\Omega}$ ($3\ \mathrm{V}$).
  - The simulated $R_o$ at $2\ \mathrm{V}$ is $6.5\%$ higher than the simplified hand estimate because the Level-1 model scales $r_o = (1 + \lambda V_{DS})/(\lambda I_D)$ and (at fixed $I_D$) $g_m \propto \sqrt{1 + \lambda V_{DS}}$, multiplying $g_{m2}r_{o1}r_{o2}$ by $(1 + \lambda V_{DS1})(1 + \lambda V_{DS2})^{3/2} = 1.066$.
- **$I_{OUT}$–$V_{OUT}$ characteristic ($0$ to $3\ \mathrm{V}$):**
  - **$V_{OUT} < 0.097\ \mathrm{V}$ ($\approx V_{ov} \approx 0.09\text{–}0.10\ \mathrm{V}$):** Both $M_1$ and $M_2$ are in the triode region; $I_{OUT}$ rises steeply from $0$ to $98.6\ \mu\mathrm{A}$ ($M_1$ enters the active region at $V_{DS1} = V_{ov} \approx 0.091\ \mathrm{V}$, while triode $M_2$ drops $V_{DS2} \approx 6\ \mathrm{mV}$).
  - **$0.097\ \mathrm{V} < V_{OUT} < 0.782\ \mathrm{V}$ ($V_{OUT(\min)} = V_t + 2V_{ov} \approx 0.78\ \mathrm{V}$):** $M_1$ is active and $M_2$ is in triode; $I_{OUT}$ rises gently from $98.6\ \mu\mathrm{A}$ to $100.0\ \mu\mathrm{A}$ with simple-mirror-like resistance $R_o \approx r_{o1} \approx 0.42\text{–}0.52\ \mathrm{M\Omega}$ (slope $\approx 2.3\ \mu\mathrm{A/V}$).
  - **$V_{OUT} > 0.782\ \mathrm{V}$:** Both $M_1$ and $M_2$ are active; $I_{OUT} \approx 100.0\ \mu\mathrm{A}$ forms a flat cascode plateau rising at only $\approx 2.7\ \mathrm{nA/V}$ (hand) / $2.6\ \mathrm{nA/V}$ (ngspice at $2\ \mathrm{V}$).

![ngspice IOUT–VOUT characteristic of the MOS cascode current mirror from 0 to 3 V, with breakpoints at 0.097 V and 0.782 V and a zoomed inset around 100 μA](/q/grsim-04-05/solution-iv.svg)

## Grading notes

- **Hand-calculated $R_o$:** A correct derivation obtains $R_o = r_{o2}(1 + g_{m2}r_{o1}) + r_{o1} \approx g_m r_o^2$ and gives $R_o \approx 350\text{–}380\ \mathrm{M\Omega}$ (exact unrounded simplified hand value $366\ \mathrm{M\Omega}$). If the $(1 + \lambda V_{DS})$ factors are retained by hand at a chosen active-region $V_{OUT} \in [1, 3]\ \mathrm{V}$, values up to $\approx 405\ \mathrm{M\Omega}$ are also correct.
- **SPICE comparison:** A Level-1 simulation matching the hand value within $\pm 15\%$ is correct ($376\text{–}404\ \mathrm{M\Omega}$ over $V_{OUT} = 1\text{–}3\ \mathrm{V}$, $390\ \mathrm{M\Omega}$ at $2\ \mathrm{V}$, reflecting Level-1 $\lambda$ conventions and the operating point chosen).
- **$I_{OUT}$–$V_{OUT}$ plot ($0\text{–}3\ \mathrm{V}$):** Must show the steep triode rise below $\approx 0.09\text{–}0.10\ \mathrm{V}$, the gently sloped $M_2$-triode segment up to $V_{OUT(\min)} = V_t + 2V_{ov} \approx 0.78\ \mathrm{V}$, and a flat plateau at $\approx 100\ \mu\mathrm{A}$ above $0.78\ \mathrm{V}$.
- **Principal errors:** Reporting $R_o = r_o$ or $2r_o$, omitting $L_d$ (using $L = 1\ \mu\mathrm{m}$ instead of $L_{\mathrm{eff}} = 0.82\ \mu\mathrm{m}$), or placing the cascode saturation knee at $2V_{ov} \approx 0.18\ \mathrm{V}$ (which belongs to a high-swing cascode mirror, not this circuit) is wrong.
