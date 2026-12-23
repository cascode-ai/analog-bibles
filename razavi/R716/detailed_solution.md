# Detailed solution - R716

**Approach.** Replacing aluminum with copper of the same dimensions halves the conductor resistivity, and hence halves every layer's sheet resistance, while the capacitances to the substrate (set by geometry and dielectric only) stay unchanged. Compute the resistance, capacitance, and distributed-line delay $T_D = \tfrac12 R_{\mathrm{wire}}C_{\mathrm{wire}}$ of a $1000\ \mu\mathrm{m}$ wire in each layer at its minimum width, and pick the smallest delay.

### Step 1 — New sheet resistances and the delay formula

With $R_\square = \rho/t$, unchanged film thickness $t$, and $\rho_{\mathrm{Cu}} \approx \tfrac12\rho_{\mathrm{Al}}$, each layer's sheet resistance halves ($R_{\square,\mathrm{Cu}} = \tfrac12 R_{\square,\mathrm{Al}}$):

- metals 1–3: $\tfrac12(80\ \mathrm{m}\Omega/\square) = 40\ \mathrm{m}\Omega/\square = 0.04\ \Omega/\square$;
- metal 4: $\tfrac12(40\ \mathrm{m}\Omega/\square) = 20\ \mathrm{m}\Omega/\square = 0.02\ \Omega/\square$.

Because the wire dimensions and dielectric spacing are unchanged, $C_{pp}$ and $C_f$ are unaffected by the metal change. For a wire of length $L = 1000\ \mu\mathrm{m}$ and width $W$,

$$R_{\mathrm{wire}} = R_\square\frac{L}{W}, \qquad C_{\mathrm{wire}} = (C_{pp}W + C_f)L,$$

where the given fringe capacitance $C_f$ is already per unit length for both edges combined. Modeling the uniform interconnect as a distributed $RC$ line, its Elmore delay is

$$T_D = \frac{1}{2}R_{\mathrm{wire}}C_{\mathrm{wire}} = \frac{1}{2}R_\square L^2\left(C_{pp} + \frac{C_f}{W}\right).$$

(The 50% step-response delay of a distributed $RC$ line is $\approx 0.38\,R_{\mathrm{wire}}C_{\mathrm{wire}}$, and the lumped $RC$ time constant is $R_{\mathrm{wire}}C_{\mathrm{wire}}$; because every such delay metric scales identically with $R_{\mathrm{wire}}C_{\mathrm{wire}}$, the optimal layer does not depend on the proportionality constant.)

### Step 2 — Metal 1 ($W = 0.35\ \mu\mathrm{m}$, $R_{\square,\mathrm{Cu}} = 40\ \mathrm{m}\Omega/\square$)

$$
\begin{aligned}
R &= 0.04\ \Omega/\square \times \frac{1000\ \mu\mathrm{m}}{0.35\ \mu\mathrm{m}} = \frac{800}{7}\ \Omega \approx 114.3\ \Omega,\\
C &= (30\times 0.35 + 80)\ \mathrm{aF}/\mu\mathrm{m} \times 1000\ \mu\mathrm{m} = (10.5 + 80)\ \mathrm{fF} = 90.5\ \mathrm{fF},\\
T_D &= \frac{1}{2}\left(\frac{800}{7}\ \Omega\right)(90.5\ \mathrm{fF}) \approx 5.17\ \mathrm{ps}.
\end{aligned}
$$

### Step 3 — Metal 2 ($W = 0.45\ \mu\mathrm{m}$, $R_{\square,\mathrm{Cu}} = 40\ \mathrm{m}\Omega/\square$)

$$
\begin{aligned}
R &= 0.04\ \Omega/\square \times \frac{1000\ \mu\mathrm{m}}{0.45\ \mu\mathrm{m}} = \frac{800}{9}\ \Omega \approx 88.9\ \Omega,\\
C &= (15\times 0.45 + 50)\ \mathrm{aF}/\mu\mathrm{m} \times 1000\ \mu\mathrm{m} = (6.75 + 50)\ \mathrm{fF} = 56.75\ \mathrm{fF},\\
T_D &= \frac{1}{2}\left(\frac{800}{9}\ \Omega\right)(56.75\ \mathrm{fF}) \approx 2.52\ \mathrm{ps}.
\end{aligned}
$$

### Step 4 — Metal 3 ($W = 0.50\ \mu\mathrm{m}$, $R_{\square,\mathrm{Cu}} = 40\ \mathrm{m}\Omega/\square$)

$$
\begin{aligned}
R &= 0.04\ \Omega/\square \times \frac{1000\ \mu\mathrm{m}}{0.50\ \mu\mathrm{m}} = 80.0\ \Omega,\\
C &= (9.0\times 0.50 + 40)\ \mathrm{aF}/\mu\mathrm{m} \times 1000\ \mu\mathrm{m} = (4.5 + 40)\ \mathrm{fF} = 44.5\ \mathrm{fF},\\
T_D &= \frac{1}{2}(80.0\ \Omega)(44.5\ \mathrm{fF}) = 1.78\ \mathrm{ps}.
\end{aligned}
$$

### Step 5 — Metal 4 ($W = 0.60\ \mu\mathrm{m}$, $R_{\square,\mathrm{Cu}} = 20\ \mathrm{m}\Omega/\square$)

$$
\begin{aligned}
R &= 0.02\ \Omega/\square \times \frac{1000\ \mu\mathrm{m}}{0.60\ \mu\mathrm{m}} = \frac{100}{3}\ \Omega \approx 33.3\ \Omega,\\
C &= (7.0\times 0.60 + 30)\ \mathrm{aF}/\mu\mathrm{m} \times 1000\ \mu\mathrm{m} = (4.2 + 30)\ \mathrm{fF} = 34.2\ \mathrm{fF},\\
T_D &= \frac{1}{2}\left(\frac{100}{3}\ \Omega\right)(34.2\ \mathrm{fF}) = 0.570\ \mathrm{ps}.
\end{aligned}
$$

### Step 6 — Comparison

| Layer | $R$ (Cu) | $C$ | $T_D$ (Cu) | $T_D$ (Al, for reference) |
|---|---|---|---|---|
| metal 1 | 114.3 Ω | 90.5 fF | 5.17 ps | 10.34 ps |
| metal 2 | 88.9 Ω | 56.75 fF | 2.52 ps | 5.04 ps |
| metal 3 | 80.0 Ω | 44.5 fF | 1.78 ps | 3.56 ps |
| metal 4 | 33.3 Ω | 34.2 fF | **0.570 ps** | 1.14 ps |

**Metal 4 gives the minimum delay** (and preserves the aluminum ranking). Copper multiplies every layer's resistance by the same factor $\tfrac12$ while leaving every capacitance unchanged, so in

$$T_D = \frac{1}{2}R_\square L^2\left(C_{pp} + \frac{C_f}{W}\right)$$

every delay is halved. Moreover, moving from metal 1 to metal 4 monotonically reduces (or keeps equal) $R_\square$, reduces $C_{pp}$ and $C_f$, and increases $W$ (reducing $C_f/W$), so metal 4 simultaneously has the lowest resistance per unit length (thickest film, widest minimum width) and the lowest capacitance per unit length (farthest from the substrate).

### Result

**Metal 4** must be used to obtain the minimum delay. With copper the sheet resistances halve ($40\ \mathrm{m}\Omega/\square$ for metals 1–3, $20\ \mathrm{m}\Omega/\square$ for metal 4) and the capacitances remain unchanged, giving distributed-line Elmore delays of **0.570 ps** (metal 4), 1.78 ps (metal 3), 2.52 ps (metal 2), and 5.17 ps (metal 1): all half the aluminum values, with the same ranking.

**Common mistake.** Assuming the capacitances change with the metal. Wire capacitance depends on geometry and dielectric, not on the conductor's resistivity; copper changes only $R$.

**Common mistake.** Thinking that copper's lower resistance could favor a lower layer. The improvement is the same factor for every layer, so the ranking is preserved.

**Common mistake.** Computing the resistance with $W/L$ instead of $L/W$ squares, which makes the long wires appear almost resistance-free.
