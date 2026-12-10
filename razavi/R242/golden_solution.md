# Golden Solution - R242

## Reference answer

Including body effect, $\mathrm{CMRR}\approx2.30\times10^3$ (67.2 dB) using the usual small-signal approximations, or $2.36\times10^3$ (67.4 dB) retaining all output conductances at that bias.

$$A_{DM}\simeq g_{m1}(r_{O2}\|r_{O4}),\qquad
A_{CM}\simeq-\frac{g_{m1}/g_{m3}}{1+2(g_{m1}+g_{mb1})r_{O5}},\qquad
\mathrm{CMRR}=\left|\frac{A_{DM}}{A_{CM}}\right|.$$

At $I_D=I_{D5}/2$, the saturation estimates $g_m\simeq\sqrt{2\mu C_{ox}(W/L)I_D}$ and $r_O\simeq1/(\lambda I_D)$ give $g_{m1}=2.59\ \mathrm{mS}$, $g_{m3}=1.39\ \mathrm{mS}$ and $r_{O2}\|r_{O4}=13.3\ \mathrm{k}\Omega$. The tail uses the full $I_{D5}$, giving $r_{O5}=20\ \mathrm{k}\Omega$. The body-effect factor is $\gamma/(2\sqrt{2|\phi_F|+V_P})\approx0.19$ at $V_P\approx0.50\ \mathrm{V}$.

## Grading notes

- +2: Correct gain-ratio structure with CMRR within ±15% of the corresponding model result. With the usual bias estimates, the targets are about $1.9\times10^3$ (65–66 dB) without body effect and $2.3\times10^3$ (67 dB) with it. Updating $g_m$ using Table 2.1's $|V_{THp}|=0.8\ \mathrm{V}$ and the dc channel-length modulation factor while continuing to estimate $r_O\simeq1/(\lambda I_D)$ gives about $2.3\times10^3$ and $2.8\times10^3$ (68.8 dB), respectively. Accept equivalent equations and a consistent result when updating the output conductances as well.
- +1: Correct expression with a numerical error within ±40%, or only a correct dB value without deriving $A_{CM}$.
- 0: Correct differential gain but a common-mode gain substantially off, for example from the per-branch tail-current substitution or replacing $1+2g_mR_{SS}$ by $g_mR_{SS}/2$.
- -2 (if asserted as fact): Infinite CMRR from symmetry, zero $A_{CM}$, or a tail resistance calculated using the PMOS $\lambda$ or the per-branch current.
