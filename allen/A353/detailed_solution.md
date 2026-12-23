# Detailed solution - A353

M1 and M2 share the same gate–source voltage (common gate, grounded sources), set by the diode-connected M1 carrying $i_1$. When M2 is saturated, the mirror ratio equals the aspect-ratio ratio, which fixes $W_2/L_2$. When M2 is in the active (triode) region, its drain current also depends on $V_{DS2}$; setting it equal to $i_1$ yields a quadratic equation for $V_{DS2}$.

### Step 1 — Overdrive set by M1

M1 is a diode-connected enhancement NMOS ($V_{TN} = 0.7\ \mathrm{V} > 0$) carrying $i_1 = 10\ \mu\mathrm{A} > 0$, so $V_{DS1} = V_{GS1} > V_{GS1} - V_{TN}$ and M1 is in saturation. Neglecting channel-length modulation,

$$
i_1 = \frac{K'_N}{2}\frac{W_1}{L_1}(V_{GS} - V_{TN})^2,
$$

which gives the overdrive voltage

$$
V_{GS}-V_{TN}=\sqrt{\frac{2i_1}{K'_N(W_1/L_1)}}=\sqrt{\frac{2(10\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(10)}}=\sqrt{\frac{1}{55}}\ \mathrm{V}\approx 0.13484\ \mathrm{V}\approx 0.135\ \mathrm{V}
$$

(corresponding to $V_{GS} = V_{TN} + 0.13484\ \mathrm{V} \approx 0.835\ \mathrm{V}$). Because M1 and M2 have tied gates and grounded sources, M2 shares the same $V_{GS}$ and therefore the same overdrive $V_{GS} - V_{TN}$.

### Step 2 — Size of M2 for the boosted output

When M2 is driven into saturation ($V_{DS2} \ge V_{GS} - V_{TN} \approx 0.135\ \mathrm{V}$) with the same overdrive and negligible channel-length modulation, the drain currents scale directly with $W/L$:

$$
\frac{i_{2,\mathrm{sat}}}{i_1}=\frac{W_2/L_2}{W_1/L_1}\quad\Rightarrow\quad\frac{W_2}{L_2}=10\times\frac{100\ \mu\mathrm{A}}{10\ \mu\mathrm{A}}=100 .
$$

### Step 3 — $V_{DS2}$ for $i_2 = 10\ \mu\mathrm{A}$ in the active (triode) region

In the active (triode) region ($V_{DS2} < V_{GS} - V_{TN}$), M2 obeys

$$
i_2 = K'_N\frac{W_2}{L_2}\left[(V_{GS}-V_{TN})V_{DS2}-\frac{V_{DS2}^2}{2}\right].
$$

Substituting $i_2 = 10\ \mu\mathrm{A}$, $K'_N = 110\ \mu\mathrm{A/V^2}$, $W_2/L_2 = 100$, and $V_{GS} - V_{TN} = 0.13484\ \mathrm{V}$ gives

$$
10\ \mu\mathrm{A}=(110\ \mu\mathrm{A/V^2})(100)\left[(0.13484\ \mathrm{V})V_{DS2}-\frac{V_{DS2}^2}{2}\right].
$$

Dividing by $K'_N(W_2/L_2) = 1.1\times 10^{-2}\ \mathrm{A/V^2}$ and rearranging (using $\dfrac{2i_2}{K'_N(W_2/L_2)} = \dfrac{2(10\ \mu\mathrm{A})}{1.1\times 10^{-2}\ \mathrm{A/V^2}} = 1.8182\times 10^{-3}\ \mathrm{V^2}$):

$$
V_{DS2}^2-0.26968\,V_{DS2}+1.8182\times10^{-3}=0\quad(V_{DS2}\ \text{in V}).
$$

Solving the quadratic and selecting the root that satisfies the active-region condition $V_{DS2} < V_{GS} - V_{TN}$:

$$
V_{DS2}=0.13484-\sqrt{0.13484^2-1.8182\times10^{-3}}=0.13484-0.12792=6.92\ \mathrm{mV}\approx 6.9\ \mathrm{mV}.
$$

As an algebraic cross-check, normalizing the triode equation by $i_{2,\mathrm{sat}} = \frac{1}{2}K'_N(W_2/L_2)(V_{GS}-V_{TN})^2$ gives $i_2/i_{2,\mathrm{sat}} = 1 - \bigl[1 - V_{DS2}/(V_{GS}-V_{TN})\bigr]^2 = 0.1$, so $V_{DS2} = (V_{GS}-V_{TN})(1-\sqrt{0.9}) = 6.92\ \mathrm{mV}$. The other quadratic root, $0.13484 + 0.12792 = 0.263\ \mathrm{V}$, exceeds $V_{GS} - V_{TN} \approx 0.135\ \mathrm{V}$ and is not in the active region, so it is rejected.

### Step 4 — Interpretation and sanity check

With $V_{DS2} \approx 6.9\ \mathrm{mV} \ll 2(V_{GS}-V_{TN}) \approx 0.270\ \mathrm{V}$, M2 behaves almost like a small linear on-resistance $r_{on} \approx [K'_N(W_2/L_2)(V_{GS}-V_{TN})]^{-1} \approx 674\ \Omega$ (which estimates $V_{DS2} \approx i_2 r_{on} = 6.74\ \mathrm{mV}$, within 2.6% of the exact quadratic root), and the mirror passes $i_2 = i_1 = 10\ \mu\mathrm{A}$. When the load lets $V_{DS2}$ rise above $V_{GS} - V_{TN} \approx 0.135\ \mathrm{V}$, M2 enters saturation and the output current jumps to $100\ \mu\mathrm{A}$, providing a current boost factor of 10.

| Quantity | Value |
|---|---|
| $W_2/L_2$ | 100 |
| $V_{DS2}$ at $i_2=10\ \mu\mathrm{A}$ | 6.92 mV ($\approx 6.9$ mV) |
