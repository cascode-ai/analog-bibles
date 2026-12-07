# Golden Solution - R056

## Reference answer

Using Table 2.1, $C_{ox}\simeq3.837\,\mathrm{fF/\mu m^2}$ and $\mu_nC_{ox}\simeq134.29\,\mathrm{\mu A/V^2}$. The conducting saturation constraint and first-order sizing bound are

$$0<V_{ov}\le0.4\,\mathrm V,\qquad
W/L_{\mathrm{eff}}\ge46.54,\qquad
\lambda\le0.1\,\mathrm{V^{-1}}.$$

At $V_{DS}=0.4\,\mathrm V$, retaining CLM gives $W/L_{\mathrm{eff}}\ge44.75$ and $r_O=20.8\,\mathrm{k\Omega}$ instead of the first-order $20\,\mathrm{k\Omega}$. With symmetric overlap $C_{ov}=0.4\,\mathrm{fF/\mu m}$ and four drain edges counted,

$$C_{GS}=\tfrac23WL_{\mathrm{eff}}C_{ox}+WC_{ov},\quad
C_{GD}=WC_{ov},\quad A_D=WE/2,\quad P_D=W+2E,$$

$$C_{DB}(V_{DB})=
\frac{A_DC_j}{(1+V_{DB}/V_j)^{m_j}}+
\frac{P_DC_{jsw}}{(1+V_{DB}/V_j)^{m_{jsw}}},$$

where $C_j=0.56\,\mathrm{fF/\mu m^2}$, $C_{jsw}=0.0035\,\mathrm{fF/\mu m}$, $V_j=0.9\,\mathrm V$, $m_j=0.45$ and $m_{jsw}=0.2$.

The textbook 0.5-μm length convention gives $L_{\mathrm{eff}}=0.5\,\mathrm{\mu m}$ and the first-order minimum-area design below. The CLM column keeps that length. The table alone does not print its $\lambda(L_{\mathrm{eff}})$ reference calibration.

| Quantity | First order | CLM at the same length |
|---|---|---|
| $W$ ($\mathrm{\mu m}$) | 23.27 | 22.38 |
| $C_{GS},C_{GD}$ (fF) | 39.1, 9.31 | 37.6, 8.95 |
| $C_{DB}(0)$ (fF) | 19.7 | 18.9 |
| $C_{DB}(0.4\,\mathrm V)$ (fF) | 16.7 | 16.0 |

## Grading notes

- +2: Either (A) use the textbook $L_{\mathrm{eff}}=0.5\,\mathrm{\mu m}$ convention, $V_{ov}=0.4\,\mathrm V$ and $W\simeq22.3$–$23.4\,\mathrm{\mu m}$ with consistent capacitances; accept zero-bias $C_{DB}=18.8$–$19.8\,\mathrm{fF}$ or 0.4 V reverse-bias $16.0$–$16.8\,\mathrm{fF}$; or (B) identify the unprinted length calibration and derive the correct overdrive, aspect-ratio and resistance constraints with folded-capacitance formulas or a justified feasible design with margin. Neither route is compulsory. Rounded $134\,\mathrm{\mu A/V^2}$ and $3.84\,\mathrm{fF/\mu m^2}$ are acceptable.
- +1: Overall correct sizing/constraints and capacitance method, with one arithmetic, unit or capacitance-term error.
- 0: Only the sizing constraints or only the capacitance formulas are correct.
- −2: Substantive physical/geometry errors, such as $V_{DS}\ge V_{GS}$ as the saturation test, $r_O=\lambda/I_D$, or shared-drain area $WE$. Do not penalize a justified length, bias, perimeter or margin convention merely for different numbers.
