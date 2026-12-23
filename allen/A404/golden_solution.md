# Golden Solution - A404

## Reference answer

With $C = C_1 = C_2$ and matched pairs ($g_{m1} = g_{m2}$, $g_{m3} = g_{m4}$), for a step input $\Delta V_{in}$ applied at $t = 0$ (within the linear saturation region, $t \ge 0$):
$$\Delta V_{out}(t) = \frac{g_{m1}}{g_{m3}}\Delta V_{in}\left(e^{t/\tau_L}-1\right), \qquad \tau_L = \frac{C}{g_{m3}}; \qquad t_p = \tau_L\ln 6 \approx 17.9\ \mathrm{ns}.$$
- KCL on the differential half circuit (output conductances neglected): $sC\,\Delta V_{out} = g_{m3}\Delta V_{out} + g_{m1}\Delta V_{in}$, so $\Delta V_{out}(s) = \dfrac{g_{m1}\Delta V_{in}(s)}{sC-g_{m3}}$.
- Step input $\Delta V_{in}(s) = \Delta V_{in}/s$ with zero initial differential voltage: $\Delta V_{out}(s) = \dfrac{g_{m1}}{g_{m3}}\Delta V_{in}\left[\dfrac{1}{s-g_{m3}/C}-\dfrac{1}{s}\right] \Rightarrow \Delta V_{out}(t) = \dfrac{g_{m1}}{g_{m3}}\Delta V_{in}\left(e^{g_{m3}t/C}-1\right)$ ($t \ge 0$).
- Numbers: $\tau_L = 1\ \mathrm{pF}/100\ \mu\mathrm{S} = 10\ \mathrm{ns}$, $g_{m1}/g_{m3} = 1\ \mathrm{mS}/100\ \mu\mathrm{S} = 10$. Setting $10\times 0.01(V_{OH}-V_{OL})\left(e^{t_p/\tau_L}-1\right) = 0.5(V_{OH}-V_{OL})$ gives $e^{t_p/\tau_L} = 6$, so $t_p = (10\ \mathrm{ns})\ln 6 \approx 17.92\ \mathrm{ns} \approx 17.9\ \mathrm{ns}$.

## Grading notes

+2: the expression $\Delta V_{out}(t) = (g_{m1}/g_{m3})\Delta V_{in}(e^{t/\tau_L}-1)$ with $\tau_L = C/g_{m3} = 10\ \mathrm{ns}$ ($C = C_1 = C_2$), and $t_p = \tau_L\ln 6 \approx 17.9\ \mathrm{ns}$ ($\pm 5\%$, i.e., $17.0\text{–}18.8\ \mathrm{ns}$). +1: correct expression and $\tau_L = 10\ \mathrm{ns}$ with a minor arithmetic slip in $t_p$, or omitting the "$-1$" term as an explicit approximation and solving consistently for $t_p = \tau_L\ln 5 \approx 16.1\ \mathrm{ns}$. 0: only one of the two asked quantities (the time-domain expression or $t_p$) obtained correctly without a fundamental model error, or the right regenerative method with the input explicitly treated as an initial voltage across the capacitors ($\Delta V_{out}(0) = \Delta V_{in}$, giving $t_p = \tau_L\ln 50 \approx 39.1\ \mathrm{ns}$). −2 (asserted as fact): time constant taken as $C/g_{m1}$ ($1\ \mathrm{ns}$), a decaying exponential, or a delay obtained from a non-regenerative amplifier model.
