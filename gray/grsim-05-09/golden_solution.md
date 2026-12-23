# Golden Solution - grsim-05-09

## Reference answer

$HD_2 \approx 0.40\%$ (more precisely $0.395\%$), and $HD_3 = 0$ (negligible in SPICE).

- Both devices are saturated with equal $k'W/L$ and $\lambda = 0$, so $I_{D1} = I_{D2}$ gives $V_i - V_{t1} = -V_{t2}(V_o)$, i.e., $V_i = V_{t1} - V_{t20} - \gamma\left(\sqrt{2\phi_f + V_o} - \sqrt{2\phi_f}\right) = 1.2\ \mathrm{V} - (0.5\ \mathrm{V^{1/2}})\left(\sqrt{0.6\ \mathrm{V} + V_o} - \sqrt{0.6\ \mathrm{V}}\right)$.
- At $V_o = 1\ \mathrm{V}$: $V_{t2} = -0.3548\ \mathrm{V} \approx -0.355\ \mathrm{V}$, $I_D = \tfrac{1}{2}(200\ \mu\mathrm{A/V^2})(100)(0.3548\ \mathrm{V})^2 = 1.26\ \mathrm{mA}$, and dc input $V_I = 0.9548\ \mathrm{V} \approx 0.955\ \mathrm{V}$; both devices are saturated ($V_{DS1} = 1\ \mathrm{V} > 0.355\ \mathrm{V}$, $V_{DS2} = 2\ \mathrm{V} > 0.355\ \mathrm{V}$).
- Inverting gives $\sqrt{2\phi_f + V_o} = (C - V_i)/\gamma$ with $C = V_{t1} - V_{t20} + \gamma\sqrt{2\phi_f} \approx 1.587\ \mathrm{V}$, so $V_o = \gamma^{-2}(C - V_i)^2 - 2\phi_f = (4\ \mathrm{V^{-1}})(C - V_i)^2 - 0.6\ \mathrm{V}$ — an exact quadratic in $V_i$. Expanding about $V_I$ with $C - V_I = \gamma\sqrt{2\phi_f + V_O} = 0.5\sqrt{1.6}\ \mathrm{V} \approx 0.6325\ \mathrm{V}$ gives $a_1 = -2(C - V_I)/\gamma^2 = -4\sqrt{1.6} \approx -5.06$, $a_2 = 1/\gamma^2 = 4\ \mathrm{V^{-1}}$, and $a_3 = 0$.
- For $\hat v_i = 0.01\ \mathrm{V}$: $HD_2 = \tfrac{1}{2}|a_2/a_1|\hat v_i = \hat v_i/\left(4\gamma\sqrt{2\phi_f + V_O}\right) = \tfrac{1}{2}(4/5.060)(0.01) = 3.95 \times 10^{-3} \approx 0.40\%$, with zero third harmonic ($HD_3 = 0$) and a $+0.20\ \mathrm{mV}$ dc shift ($V_{o,\text{avg}} = 1.0002\ \mathrm{V}$).

## Grading notes

A correct simulation (operating point $V_I \approx 0.955\ \mathrm{V}$ for $V_O = 1\ \mathrm{V}$, transient with a $10\ \mathrm{mV}$ sine and Fourier analysis) shows a small-signal gain $\approx -5.06$ (or $-5.1$), $HD_2 \approx 0.40\%$ (0.35–0.45%), and $HD_3$ negligible ($< 0.01\%$). +2: hand result $0.40\%$ ($\pm 10\%$, i.e. 0.36–0.44%) derived from $M_2$'s body effect (via the exact quadratic transfer function or an equivalent method such as implicit differentiation or gain-variation/three-point formulas) together with a consistent SPICE simulation; +1: correct $HD_2$ but the dc input $V_I$ or the simulation verification is missing; 0: right method with a factor-of-2 slip (e.g., omitting the $\tfrac{1}{2}$ in $HD_2 = \tfrac{1}{2}|a_2/a_1|\hat v_i$); −2: claiming zero distortion because both devices obey the same square law (ignoring body effect), or asserting a value off by an order of magnitude.
