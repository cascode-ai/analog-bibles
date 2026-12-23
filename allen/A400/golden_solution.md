# Golden Solution - A400

## Reference answer

$\tau_L \approx 0.0496\ \mathrm{ns}$ ($\approx 0.050\ \mathrm{ns}$). Letting $x = \Delta V_i/(V_{OH}-V_{OL})$:
- For $\Delta V_i = 0.01(V_{OH}-V_{OL})$ ($x = 0.01$): full-swing time $t = 0.229\ \mathrm{ns}$ ($\approx 0.23\ \mathrm{ns}$); propagation delay $t_p = 0.194\ \mathrm{ns}$.
- For $\Delta V_i = 0.1(V_{OH}-V_{OL})$ ($x = 0.1$): full-swing time $t = 0.114\ \mathrm{ns}$; propagation delay $t_p = 0.0799\ \mathrm{ns}$ ($\approx 0.080\ \mathrm{ns}$).

Key intermediate values (computed with unrounded intermediates):
- At the balanced operating point ($v_{o1} = v_{o2}$), both NMOS transistors are in saturation with $I_D = 50\ \mu\mathrm{A}$: $g_m = \sqrt{2K'_N(W/L)I_D} = \sqrt{2(110)(10)(50)}\ \mu\mathrm{S} = 331.7\ \mu\mathrm{S} \approx 332\ \mu\mathrm{S}$; $R = r_{ds} = 1/(\lambda_N I_D) = 1/(0.04\ \mathrm{V^{-1}}\cdot 50\ \mu\mathrm{A}) = 500\ \mathrm{k\Omega}$, so $g_mR = 165.8 \approx 166 \gg 1$.
- Node capacitance: $C \approx \tfrac{2}{3}WLC_{ox} = \tfrac{2}{3}(10\ \mu\mathrm{m})(1\ \mu\mathrm{m})(24.7\times10^{-4}\ \mathrm{F/m^2}) = 16.47\ \mathrm{fF} \approx 16.5\ \mathrm{fF}$.
- Latch time constant: $\tau_L \approx C/g_m = 16.47\ \mathrm{fF}/331.7\ \mu\mathrm{S} = 0.04965\ \mathrm{ns} \approx 0.0496\ \mathrm{ns}$ (retaining the finite $-1/R$ term gives $\tau_L = C/(g_m - 1/R) = 0.04995\ \mathrm{ns} \approx 0.0500\ \mathrm{ns}$, which yields $0.230$, $0.195$, $0.115$, and $0.0804\ \mathrm{ns}$ — a $0.6\%$ difference).
- Full swing ($\Delta V_{out} = V_{OH}-V_{OL}$): $t = \tau_L\ln(1/x)$ gives $\tau_L\ln 100 = 4.605\,\tau_L = 0.229\ \mathrm{ns}$ and $\tau_L\ln 10 = 2.303\,\tau_L = 0.114\ \mathrm{ns}$.
- Propagation delay ($\Delta V_{out} = 0.5(V_{OH}-V_{OL})$): $t_p = \tau_L\ln(0.5/x)$ gives $\tau_L\ln 50 = 3.912\,\tau_L = 0.194\ \mathrm{ns}$ and $\tau_L\ln 5 = 1.609\,\tau_L = 0.0799\ \mathrm{ns}$.

## Grading notes

+2: $\tau_L \approx 0.0496\text{–}0.050\ \mathrm{ns}$ (within $\pm 5\%$, accepting $C/g_m = 0.0496\ \mathrm{ns}$, unapproximated $C/(g_m - 1/R) = 0.0500\ \mathrm{ns}$, or $0.67\,WLC_{ox}/g_m = 0.0499\ \mathrm{ns}$) and all four times within $\pm 5\%$ ($0.229$, $0.194$, $0.114$, $0.080\ \mathrm{ns}$, or $0.230$, $0.195$, $0.115$, $0.080\ \mathrm{ns}$ when retaining $1/R$ or using rounded $\tau_L = 0.050\ \mathrm{ns}$). +1: correct regeneration model and $\tau_L$, with the propagation delays right and full-swing times missing (or vice versa), or one minor parameter/factor slip propagated consistently (e.g., omitting the $2/3$ factor in $C_{gs}$, giving $\tau_L \approx 0.0745\ \mathrm{ns}$, or a single arithmetic slip). 0: correct exponential regeneration formula $t = \tau_L\ln(\Delta V_{out}/\Delta V_i)$ with a significant parameter or unit-conversion error in $\tau_L$ propagated consistently (e.g., omitting the factor of $2$ in $g_m$, substituting an incorrect bias current, or misplacing a unit prefix such as $49.6\ \mathrm{ns}$ instead of $0.0496\ \mathrm{ns}$). −2 (asserted as fact): using a decaying exponential for the positive-feedback latch, taking $\tau_L = RC$ ($\approx 8.2\ \mathrm{ns}$), claiming $\tau_L$ scales as $1/I_D$ or increases with bias current in strong inversion, or giving times off by orders of magnitude due to a wrong circuit model rather than a pure unit-conversion slip.
