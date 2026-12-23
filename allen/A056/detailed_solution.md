# Detailed solution - A056

Read the drain and source diffusion dimensions from the layout, then evaluate the bottom-plus-sidewall pn-junction capacitance at zero bias, since the transistor is cut off and the drain, source, and substrate are all grounded.

### Step 1 — Area and perimeter of each diffusion

From [Fig. 1] ($1\ \mu\mathrm{m} \times 1\ \mu\mathrm{m}$ grid), the n⁺ active area is $20\ \mu\mathrm{m}$ wide by $22\ \mu\mathrm{m}$ tall, and the polysilicon gate crossing its center is $2\ \mu\mathrm{m}$ long (wide along the drain-to-source direction). The drain and source n⁺ diffusions on either side are therefore identical rectangles of size

$$
\frac{20\ \mu\mathrm{m} - 2\ \mu\mathrm{m}}{2} \times 22\ \mu\mathrm{m} = 9\ \mu\mathrm{m} \times 22\ \mu\mathrm{m},
$$

with area and four-sided perimeter

$$
A = (9\ \mu\mathrm{m})(22\ \mu\mathrm{m}) = 198\ \mu\mathrm{m}^2 = 198\times10^{-12}\ \mathrm{m}^2,
$$

$$
P = 2(9\ \mu\mathrm{m} + 22\ \mu\mathrm{m}) = 62\ \mu\mathrm{m} = 62\times10^{-6}\ \mathrm{m},
$$

where all four sides (including the $22\ \mu\mathrm{m}$ gate-side edge) are counted in the sidewall perimeter as instructed. Because the layout is symmetric, $A_D = A_S = A$ and $P_D = P_S = P$, so $C_{BD} = C_{BS}$ at equal junction bias.

### Step 2 — Junction capacitance at zero bias

In the standard SPICE pn-junction depletion model, each n⁺/p-substrate diffusion junction ($X \in \{D, S\}$) under zero or reverse bias ($V_{BX} = V_B - V_X \le 0$) has a bottom (area) term and a sidewall (perimeter) term:

$$
C_{BX} = \frac{\mathrm{CJ}\cdot A}{(1 - V_{BX}/\mathrm{PB})^{\mathrm{MJ}}} + \frac{\mathrm{CJSW}\cdot P}{(1 - V_{BX}/\mathrm{PB})^{\mathrm{MJSW}}} ,
$$

where $\mathrm{CJ}$ and $\mathrm{CJSW}$ are the zero-bias bottom and sidewall capacitances per unit area and per unit length, $\mathrm{PB}$ is the junction built-in potential, and $\mathrm{MJ}$ and $\mathrm{MJSW}$ are the bottom and sidewall grading coefficients.

Because the transistor is cut off, no inversion channel exists beneath the gate (so no channel-to-bulk capacitance couples to the drain or source) and zero dc current flows through the bulk resistors $R_D$ and $R_S$; hence the internal drain and source nodes on the transistor side of $R_D$ and $R_S$ are at the same ground potential as the external terminals and p-substrate, giving $V_{BD} = V_{BS} = 0$. Both denominators equal $1$, so $\mathrm{PB}$, $\mathrm{MJ}$, and $\mathrm{MJSW}$ are not needed:

$$
\begin{aligned}
C_{BD} = C_{BS} &= \mathrm{CJ}\cdot A + \mathrm{CJSW}\cdot P \\
&= (770\times10^{-6}\ \mathrm{F/m^2})(198\times10^{-12}\ \mathrm{m^2}) + (380\times10^{-12}\ \mathrm{F/m})(62\times10^{-6}\ \mathrm{m}) \\
&= 152.46\ \mathrm{fF} + 23.56\ \mathrm{fF} = 176.02\ \mathrm{fF} \approx 176\ \mathrm{fF}.
\end{aligned}
$$

For a diffusion this large, the bottom (area) component accounts for $152.46/176.02 \approx 86.6\%$ (about $87\%$) of the total junction capacitance.
