# Golden Solution - G081

## Reference answer

$V_{ov} = 0.2$ V, $L_{\text{eff}} = 2.0$ µm ($L_{\text{drwn}} = 2.18$ µm), $W/L_{\text{eff}} \approx 12.9$, $W \approx 25.8$ µm. Gate area ≈ 56.2 µm² per device ($W \times L_{\text{drwn}}$), ≈ 112 µm² in total (≈ 51.5 µm² per device and ≈ 103 µm² in total if $W \times L_{\text{eff}}$ is used).

- (i) $M_2$ stays saturated down to $V_{DS2} = V_{ov}$, so $V_{ov} \le 0.2$ V.
- (iii) $\Delta I_{OUT}/I_{OUT} = \lambda\,\Delta V_{OUT}/(1+\lambda V_{OUT}) < \lambda\,(1\ \mathrm{V})$; setting $\lambda\,(1\ \mathrm{V}) \le 0.01$ (equivalently $r_o \approx 1/(\lambda I_D) \ge 2$ MΩ) gives $\lambda \le 0.01\ \mathrm{V^{-1}}$ and $L_{\text{eff}} \ge 0.02/0.01 = 2.0$ µm.
- (ii) Neglecting $1+\lambda V_{DS}$ in sizing, $W/L_{\text{eff}} = 2I_D/(k'V_{ov}^2)$, so the drawn gate area per device is $W L_{\text{drwn}} = \frac{2I_D}{k'V_{ov}^2}\,L_{\text{eff}}(L_{\text{eff}} + 2L_d)$ (and effective area $W L_{\text{eff}} = \frac{2I_D}{k'V_{ov}^2}\,L_{\text{eff}}^2$). Both increase with $L_{\text{eff}}$ and decrease as $1/V_{ov}^2$, so total area is minimized by the largest allowed overdrive and shortest allowed length: $V_{ov} = 0.2$ V, $L_{\text{eff}} = 2.0$ µm.
- $W/L_{\text{eff}} = 2(50\ \mu\mathrm{A})/(194\ \mu\mathrm{A/V^2}\times 0.04\ \mathrm{V^2}) = 12.89 \approx 12.9$, $W = 25.77 \approx 25.8$ µm (retaining $1+\lambda V_{DS}$ at $V_{DS} = V_{GS} = 0.8$ V gives $W \approx 25.6$ µm, total drawn area ≈ 111.5 µm²), and $L_{\text{drwn}} = 2.0 + 2(0.09) = 2.18$ µm. Using unrounded $W$, $W L_{\text{drwn}} \approx 56.2$ µm² ($2 W L_{\text{drwn}} \approx 112$ µm²) and $W L_{\text{eff}} \approx 51.5$ µm² ($2 W L_{\text{eff}} \approx 103$ µm²).
- Check: $r_o \approx 1/(0.01 \times 50\ \mu\mathrm{A}) = 2.0$ MΩ; even at the worst-case saturation edge ($V_{OUT}$ from 0.2 V to 1.2 V), the exact change with $1+\lambda V_{DS}$ is $0.01/1.002 = 0.998\% < 1\%$, and $V_{GS} = V_t + V_{ov} = 0.8$ V.

## Grading notes

This is a design problem: accept any design that meets all three constraints with minimum area and correct supporting calculations. +2: $V_{ov} = 0.2$ V, $L_{\text{eff}} \approx 2$ µm (drawn ≈ 2.18 µm), $W \approx 25$–26.5 µm, an argument that the area is minimized at maximum $V_{ov}$ and minimum $L$, and the area (≈ 112 µm² drawn or ≈ 103 µm² effective, either). +1: correct design but the lateral diffusion ignored (drawn $L$ = 2 µm used as effective length, which slightly violates (iii)), or a small slip in $W$. 0: a valid but non-minimal design (e.g. smaller overdrive or longer $L$), or only some of the dimensions derived. -2 (asserted as fact): constraint (iii) translated wrongly (e.g. $L$ = 0.2 µm or $\lambda = 0.1\ \mathrm{V^{-1}}$), the factor 2 missing in the square law, the overdrive confused with $V_{GS}$ ($V_{GS} \le 0.2$ V), or area claimed to decrease with longer $L$.
