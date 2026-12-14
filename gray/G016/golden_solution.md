# Golden Solution - G016

## Reference answer

$r_o\approx182$ kΩ, with local Early-voltage magnitude $V_A\approx90.9$ V.

At fixed $V_{BE}$, a uniform base gives $|I_C|\propto1/W_B$. Interpret the stated depletion-width change as the advance into the neutral base, so $dW_B/d|V_{CE}|=-0.11\ \mu\mathrm{m/V}$. Then

$$
g_o=\frac{\partial|I_C|}{\partial|V_{CE}|}
=\frac{|I_C|}{W_B}\left|\frac{dW_B}{d|V_{CE}|}\right|,
\quad
V_A=\frac{10\ \mu\mathrm m}{0.11\ \mu\mathrm{m/V}}=90.9\ \mathrm V,
\quad
r_o=\frac{1}{g_o}=\frac{90.9\ \mathrm V}{0.5\ \mathrm{mA}}\approx182\ \mathrm{k\Omega}.
$$

## Grading notes

+2: $V_A$ ≈ 91 V and $r_o$ in 175–190 kΩ. +1: right method with a small slip. 0: $V_A$ right but $r_o$ wrong by a slip in the current. -2 (asserted as fact): $V_A = dW_B/dV_{CE}$-based formula inverted (e.g. 0.011 V or 0.11 V), or $r_o$ off by orders of magnitude.
