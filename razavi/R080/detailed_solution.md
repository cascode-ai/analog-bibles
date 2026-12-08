# Detailed solution - R080

### Step 1 — Determine how body bias changes the operating region

The source stays at a fixed voltage $V_S$, so $V_{SB}=V_S-V_B$. Starting at $V_B=0$, use the body-effect law in the range where the source–bulk junction is at zero or reverse bias.

$$V_{ov}=V_{GS}-V_{TH},\qquad
V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_S-V_B}-\sqrt{2|\phi_F|}\right).$$

The threshold derivative with respect to the reverse bias is

$$\frac{dV_{TH}}{dV_{SB}}=\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB}}}>0.$$

As $V_B$ becomes more negative, $V_{SB}$ increases, $V_{TH}$ rises, and $V_{ov}$ falls. The threshold derivative decreases as reverse bias increases, so the overdrive falls more slowly as the sweep proceeds.

Let $V_{ov0}=V_{GS}-V_{TH}(V_{SB}=V_S)$ be the overdrive at $V_B=0$. Initial saturation requires $V_{DS}\ge V_{ov0}>0$. As $V_{ov}$ decreases, the fixed $V_{DS}$ keeps the device in saturation while $V_{ov}>0$. At cutoff, set $V_{TH}=V_{GS}$ and isolate the root to obtain $\sqrt{2|\phi_F|+V_S-V_{B,\mathrm{off}}}=\sqrt{2|\phi_F|}+(V_{GS}-V_{TH0})/\gamma$. Squaring gives the cutoff voltage.

$$V_{B,\mathrm{off}}=
V_S+2|\phi_F|-\left[\sqrt{2|\phi_F|}+\frac{V_{GS}-V_{TH0}}{\gamma}\right]^2.$$

### Step 2 — Derive the curves in saturation

Let $\beta=\mu_nC_{ox}W/L$. For positive overdrive, use the saturation square law $I_D=\tfrac12\beta V_{ov}^2$. At fixed drain and bulk voltages, $\partial V_{ov}/\partial V_{GS}=1$, so differentiation gives $g_m=\beta V_{ov}$. The leading-order channel-length modulation approximation $r_O\simeq 1/(\lambda I_D)$ then gives

$$r_O\simeq\frac{1}{\lambda I_D}=\frac{2}{\lambda\beta V_{ov}^2},\qquad
g_mr_O=\frac{2}{\lambda V_{ov}}.$$

Using $V_{SB}=V_S-V_B$ and holding $V_{GS}$ fixed, differentiate $g_m=\beta V_{ov}$ on the conducting side.

$$\frac{dg_m}{dV_B}=-\beta\frac{dV_{TH}}{dV_B}=\frac{\beta\gamma}{2\sqrt{2|\phi_F|+V_S-V_B}}>0.$$

As $V_B$ sweeps toward more negative voltages, $g_m$ falls and the slope magnitude decreases. The slope at the cutoff boundary is finite and nonzero on the conducting side, then zero in cutoff, giving a corner at $g_m=0$. The resistance rises as the inverse square of overdrive, while the gain rises as the inverse first power. Near cutoff the finite threshold derivative makes $V_{ov}$ vanish linearly with voltage distance to the boundary.

### Step 3 — Evaluate an illustrative bias

The plots use $V_S=0$, $V_{GS}=1.2\ \mathrm V$, $V_{DS}=1.0\ \mathrm V$, and $\beta=13.4\ \mathrm{mA/V^2}$. Then $V_{ov0}=0.5\ \mathrm V$, so saturation holds from $V_B=0$ up to $V_{B,\mathrm{off}}\approx-3.342753\ \mathrm V$. With the same $V_{GS}$ and $V_{DS}$ but $V_S=0.30\ \mathrm V$, the initial overdrive is about $0.434\ \mathrm V$, so the device still starts in saturation and cutoff shifts to about $-3.042753\ \mathrm V$.

At $V_B=-1\ \mathrm V$, for example,

$$V_{TH}=0.7\ \mathrm V +(0.45\ \mathrm{V}^{1/2})
\bigl(\sqrt{1.9\ \mathrm V}-\sqrt{0.9\ \mathrm V}\bigr)
\approx 0.893375\ \mathrm V,\qquad V_{ov}\approx0.306625\ \mathrm V.$$

Substituting into the formulas in Step 2 gives $I_D\approx0.630\ \mathrm{mA}$, $g_m\approx4.11\ \mathrm{mS}$, $r_O\approx15.9\ \mathrm{k}\Omega$, and $g_mr_O\approx65.2\ \mathrm{V/V}$.

| $V_B$ (V) | $I_D$ (mA) | $g_m$ (mS) | $r_O$ (kΩ) | $g_mr_O$ (V/V) |
|---:|---:|---:|---:|---:|
| 0 | 1.675 | 6.70 | 5.97 | 40.0 |
| −1 | 0.630 | 4.11 | 15.9 | 65.2 |
| −2 | 0.173 | 2.15 | 57.9 | 124.5 |
| −3 | 0.00979 | 0.512 | 1021 | 523.2 |
| Limit approaching cutoff | 0 | 0 | $+\infty$ | $+\infty$ |

### Step 4 — Follow the curves into cutoff

At and beyond cutoff, the ideal square-law model sets $I_D=0$, $g_m=0$ and $g_{ds}=0$. The output resistance is formally infinite. The product $g_mr_O$ is undefined in cutoff, with divergence only as a limit approached from saturation. Weak inversion and junction breakdown require additional device models and parameters.

The horizontal axes follow the sweep toward more negative $V_B$. The cutoff region continues beyond the right edge. The two diverging curves leave the plotted vertical ranges before cutoff.

![Gate transconductance g_m](/q/R080/solution-transconductance.svg)

![Output resistance r_O](/q/R080/solution-output-resistance.svg)

![Intrinsic gain g_m r_O](/q/R080/solution-intrinsic-gain.svg)
