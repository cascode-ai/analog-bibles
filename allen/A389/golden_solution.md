# Golden Solution - A389

## Reference answer

$p_1 = -1/(R_{out}C_L) = -26.9\times10^3$ rad/s (4.28 kHz); the response is linear (maximum slope ≈ 0.99 V/µs ≪ SR = 20 V/µs); $t_p \approx 0.77\ \mu$s.

- $|p_1| = 1/(7.44\ \mathrm{M\Omega}\times5\ \mathrm{pF}) = 26.9$ krad/s, $\tau = 37.2\ \mu$s.
- Slew rate: when the input pair is fully switched, one cascode branch carries $125\ \mu$A and the other carries $I_4 - I_3 = I_5 - I_3 = 25\ \mu$A; with the usual single-ended folded cascode and a 1:1 cascode mirror load, the output current is $I_3 = 100\ \mu$A in either direction, so $SR = 100\ \mu\mathrm{A}/5\ \mathrm{pF} = 20$ V/µs (even a conservative lower bound using only the $25\ \mu$A starved branch gives $5$ V/µs, so the conclusion is unchanged).
- Linear slope: $A_v(0)V_{in}|p_1| = A_v(0)V_{in}/\tau = (3678)(10\ \mathrm{mV})/(37.2\ \mu\mathrm{s}) = 0.989$ V/µs ≈ 0.99 V/µs (requiring $I_{\mathrm{req}} = A_v(0)V_{in}/R_{out} = 4.94\ \mu$A into 5 pF) ≪ 20 V/µs → linear (no slewing).
- $V_{in}(\min) = 1.5\ \mathrm{V}/3678 = 0.408$ mV, $k = V_{in}/V_{in}(\min) = 24.52$; $t_p = \tau\ln\dfrac{2k}{2k-1} = 37.2\ \mu\mathrm{s}\times\ln\dfrac{49.04}{48.04} = 37.2\ \mu\mathrm{s}\times0.02060 = 0.766\ \mu$s ≈ 0.77 µs (confirmed by $0.75\ \mathrm{V}/(0.989\ \mathrm{V/\mu s}) = 0.76\ \mu$s).

## Grading notes

+2: pole ≈ −26.9 krad/s (magnitude 26.9 krad/s or 4.28 kHz), the required linear slope ≈ 0.99 V/µs (or required current ≈ 4.9 µA) compared quantitatively with the available slew rate → linear ($SR = 20$ V/µs expected; a stated conservative lower bound such as $25\ \mu\mathrm{A} \to 5$ V/µs, not asserted as the actual SR, is also accepted), and $t_p \approx 0.75\text{–}0.80\ \mu$s. +1: one of the three requested results off by a minor slip, the linear/slewing decision right without a quantitative comparison, or the folded-cascode slew rate misstated (e.g., asserting $I_4/C_L = 25$ V/µs, $(I_4+I_5)/C_L = 50$ V/µs, or $(I_5-I_3)/C_L = 5$ V/µs as the actual SR) while still reaching the linear conclusion and correct $p_1$ and $t_p$. 0: pole and linear/slewing decision right, but $t_p$ computed with the wrong swing (e.g., full 1.5 V swing → 1.55 µs) or another formula/algebra slip (excluding the severe $\tau\ln 2$ model error below). −2 (asserted as fact): response declared slewing, pole computed as $g_m/C_L$ (or another fundamentally wrong pole formula), or $t_p = \tau\ln 2$ (25.8 µs, ignoring the overdrive factor $k$).
