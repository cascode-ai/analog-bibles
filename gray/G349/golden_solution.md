# Golden Solution - G349

## Reference answer

$\overline{v_i^2}/\Delta f = 4kT\frac{2}{3g_m} + \frac{4kT}{g_m^2R_L} = 4kT\left(\frac{2000}{3} + 100\right)\ \Omega \approx 1.27\times10^{-17}$ V²/Hz (≈ 3.57 nV/√Hz ≈ 3.6 nV/√Hz; $1.11\times10^{-17}$ V²/Hz, or ≈ 3.33 nV/√Hz, without the load term); $\overline{i_i^2}/\Delta f = 0$.

- Short-circuited input: the uncorrelated drain thermal noise $\overline{i_d^2}/\Delta f = 4kT\frac{2}{3}g_m$ and 10-kΩ load thermal noise $\overline{i_L^2}/\Delta f = 4kT/R_L$ both appear at the output node and are referred to the input through $g_m^2$, giving $4kT\frac{2}{3g_m}$ ($666.7\ \Omega$, 87% of the total) and $4kT/(g_m^2R_L)$ ($100\ \Omega$, 13% of the total; the load adds 15% over the channel noise because the voltage gain is only $g_mR_L = 10$).
- Open-circuited input: with gate leakage and capacitances ($C_{gs}$, $C_{gd}$) neglected, the input impedance $Z_{\mathrm{in}} \to \infty$ (hence current gain $A_i = g_m Z_{\mathrm{in}} \to \infty$), so referring the finite output noise currents back to the input gives $\overline{i_i^2}/\Delta f = (\overline{i_d^2} + \overline{i_L^2})/(|g_m Z_{\mathrm{in}}|^2 \Delta f) \to 0$.

## Grading notes

+2: derived expressions $\overline{v_i^2}/\Delta f = 4kT\frac{2}{3g_m}$ (with or without the $+4kT/(g_m^2R_L)$ load term) giving $\overline{v_i^2}/\Delta f \approx 1.1$–$1.3\times10^{-17}$ V²/Hz ($1.11\times10^{-17}$ V²/Hz without the load term, $1.27\times10^{-17}$ V²/Hz with it; or ≈ 3.3–3.6 nV/√Hz), and $\overline{i_i^2}/\Delta f = 0$ (or negligible, with the physical reason that gate leakage and capacitances are neglected so $Z_{\mathrm{in}}\to\infty$). +1: correct $\overline{v_i^2}/\Delta f$ with $\overline{i_i^2}/\Delta f$ not discussed, or a minor arithmetic/omission slip. 0: $\overline{v_i^2}/\Delta f$ computed with $4kT/g_m$ (omitting the $2/3$ factor) stated as a model choice, with $\overline{i_i^2}/\Delta f = 0$. −2 (asserted as fact): a nonzero shot-noise input current invented, $\overline{v_i^2}/\Delta f = 4kT\cdot g_m$, or $\overline{v_i^2}/\Delta f$ off by orders of magnitude.
