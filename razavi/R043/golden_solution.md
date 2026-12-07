# Reference answer - R043

## Reference answer

Use $C_{ox}=3.84\,\mathrm{fF/\mu m^2}$, $\mu_n C_{ox}\approx134.3\,\mathrm{\mu A/V^2}$ and symmetric gate overlap $C_{\mathrm{ov}}=0.4\,\mathrm{fF/\mu m}$ per side and per unit width. With $L_D=0.08\,\mu\mathrm m$, a drawn length of $0.50\,\mu\mathrm m$ gives $L_{\mathrm{eff}}=L-2L_D=0.34\,\mu\mathrm m$. The second case takes $0.50\,\mu\mathrm m$ directly as the effective length. The table uses first-order square-law $g_m$ at $I_D=1\,\mathrm{mA}$ and the short-circuit current-gain estimate for $f_T$. The source and drain are at AC ground, so both $C_{GS}$ and $C_{GD}$ contribute to the input current.

Let the minimum lateral dimension of each source/drain region be $E=1.5\,\mu\mathrm m$. The shared drain has area $A_D=WE/2=37.5\,\mu\mathrm m^2$, and the two sources total $A_S=WE=75\,\mu\mathrm m^2$. Excluding gate-facing edges gives $P_D=2E=3\,\mu\mathrm m$ and $P_S=W+4E=56\,\mu\mathrm m$. Use zero-bias junction capacitances as the reference values.

| Quantity | Model | With lateral diffusion, $L_{\mathrm{eff}}=0.34\,\mu\mathrm m$ | Given length used directly, $L_{\mathrm{eff}}=0.50\,\mu\mathrm m$ |
| --- | --- | --- | --- |
| $C_{GS}$ | $\tfrac23 WL_{\mathrm{eff}}C_{ox}+WC_{\mathrm{ov}}$ | 63.5 fF | 84.0 fF |
| $C_{GD}$ | $WC_{\mathrm{ov}}$ | 20.0 fF | 20.0 fF |
| $C_{GB}$ | Inversion-layer shielding | $\approx 0$ fF | $\approx 0$ fF |
| $C_{DB0}$ | $A_DC_j+P_DC_{jsw}$ | 21.0 fF | 21.0 fF |
| $C_{SB0}$ | $A_SC_j+P_SC_{jsw}$ | 42.2 fF | 42.2 fF |
| $g_m$ | $\sqrt{2\,\mu_nC_{ox}(W/L_{\mathrm{eff}})I_D}$ | 6.28 mS | 5.18 mS |
| $f_T$ | $\frac{g_m}{2\pi(C_{GS}+C_{GD})}$ | $\approx 12.0$ GHz | $\approx 7.94$ GHz |
| Reverse-biased junction $C_J(V_R)$ | $\frac{A\,C_j}{(1+V_R/P_B)^{M_J}}+\frac{P\,C_{jsw}}{(1+V_R/P_B)^{M_{JSW}}}$ | $V_R=V_{DB}$ or $V_{SB}$ | $V_R=V_{DB}$ or $V_{SB}$ |

Here $C_j=0.56\,\mathrm{fF/\mu m^2}$, $C_{jsw}=0.0035\,\mathrm{fF/\mu m}$, $P_B=0.9\,\mathrm V$, $M_J=0.45$, and $M_{JSW}=0.2$. For reverse bias, $A$ and $P$ are the area and perimeter of the corresponding junction. Counting all four edges of each region gives $C_{DB0}=21.2\,\mathrm{fF}$ and $C_{SB0}=42.4\,\mathrm{fF}$.

## Grading notes

+2: Use either stated effective length consistently. Give the gate and folded junction capacitances, and include $C_{GD}$ in the $f_T$ denominator. Allow ±5% on the corresponding results, including either sidewall convention or neglect of the small sidewall term. A consistent calculation using expressly stated, physically reasonable reverse biases also earns full credit.

+1: Make one minor arithmetic error, or compute $f_T$ with only $C_{GS}$ while giving the right capacitances. This last error gives about 15.8 or 9.8 GHz, respectively.

0: Swap the source and drain geometry, for example by using both outer regions for the drain and obtaining about 42 fF for $C_{DB0}$.

−2: Omit gate overlap entirely, giving $C_{GD}=0$, or add the junction capacitances to the $f_T$ denominator.
