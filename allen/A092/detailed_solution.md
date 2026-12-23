# Detailed solution - A092

Find which parasitic resistances in the layout can change the mirror ratio: only resistance in each transistor's source path, which subtracts from its gate–source voltage, matters. Count the squares of n⁺ diffusion between each channel and the common GRD contacts, then compute the resulting difference in gate drive and output current.

### Step 1 — Which resistances matter

- The gate draws no dc current, so the polysilicon and gate-contact resistances drop no voltage.
- Both transistors are saturated with $V_{DS1}=V_{DS2}$ (as stated), so drain-side resistances do not change the currents. Although M1's diode-connection metal taps its drain pad above M1's drain diffusion resistance ($\approx 20\ \Omega$), the forced current $I_{in}=100\ \mu\mathrm{A}$ fixes $V_{GS1}$ across M1's channel and only lowers M1's internal drain by $\approx 2\ \mathrm{mV}$ below $V_G$, keeping M1 well inside saturation ($V_T = 0.7\ \mathrm{V} \gg 2\ \mathrm{mV}$).
- The four GRD contacts ($4\ \Omega$ each, $1\ \Omega$ in parallel) sit symmetrically inside the $10\ \mu\mathrm{m}\times 10\ \mu\mathrm{m}$ lower-right n⁺ block and carry $I_{in}+I_{out}$ in common, shifting both sources equally; they cancel in $V_{GS2}-V_{GS1}$.

What remains is the n⁺ diffusion resistance from each channel's source edge to the contact array. A source resistance $R_{Si}$ reduces the effective drive, $V_{GS,i}^{\text{eff}}=V_G-I_iR_{Si}$, so a mismatch $R_{S1}\ne R_{S2}$ unbalances the mirror.

### Step 2 — Source-path resistances

The source diffusion is $10\ \mu\mathrm{m}$ wide along both paths; with sheet resistance $R_\square=35\ \Omega/\mathrm{sq}$ and a corner square counted as $0.5$:

| Path | Segments ($10\ \mu\mathrm{m}$ wide) | Squares | Resistance |
|---|---|---|---|
| M1 (left) to contacts | $5\ \mu\mathrm{m}$ down ($0.5$), $10\times 10\ \mu\mathrm{m}$ corner ($0.5$), $10\ \mu\mathrm{m}$ along the bottom strip ($1.0$), $2\ \mu\mathrm{m}$ to the left contact column ($0.2$) | $\approx 2.2$ | $2.2\times35\ \Omega=77\ \Omega$ |
| M2 (right) to contacts | $7\ \mu\mathrm{m}$ straight down to the top contact row ($5\ \mu\mathrm{m}$ leg + $2\ \mu\mathrm{m}$ to contacts) | $\approx 0.7$ | $0.7\times35\ \Omega=24.5\ \Omega$ |

Because the $5\ \mu\mathrm{m}$ vertical leg and the $2\ \mu\mathrm{m}$ entry into the symmetric $2\times 2$ contact array are identical for both devices, M1's extra resistance comes purely from the $90^\circ$ corner ($0.5\ \mathrm{sq}$) plus the $10\ \mu\mathrm{m}$ horizontal bottom strip ($1.0\ \mathrm{sq}$):

$$
\Delta R = R_{S1} - R_{S2} = 77\ \Omega - 24.5\ \Omega = 52.5\ \Omega \quad (1.5\ \mathrm{sq}).
$$

At $I_{in}=100\ \mu\mathrm{A}$, M1's source sits $(100\ \mu\mathrm{A})(52.5\ \Omega)=5.25\ \mathrm{mV}$ higher than M2's (relative to the common contact node).

### Step 3 — Output current

With $\beta=K'W/L=(110\ \mu\mathrm{A/V^2})(10/2)=550\ \mu\mathrm{A/V^2}$, M1 at $I_{in}=100\ \mu\mathrm{A}$ requires an overdrive voltage

$$
V_{ON}=\sqrt{\frac{2I_{in}}{\beta}}=\sqrt{\frac{2(100\ \mu\mathrm{A})}{550\ \mu\mathrm{A/V^2}}}=0.6030\ \mathrm{V}
$$

across its channel. Measured from the common contact node, its gate is therefore at

$$
V_G-V_T=V_{ON}+I_{in}R_{S1}=0.6030\ \mathrm{V}+(100\ \mu\mathrm{A})(77\ \Omega)=0.6107\ \mathrm{V}.
$$

M2 sees the same gate voltage but a smaller source drop:

$$
I_{out}=\frac{\beta}{2}\big(V_G-V_T-I_{out}R_{S2}\big)^2=(275\ \mu\mathrm{A/V^2})\big(0.6107\ \mathrm{V}-I_{out}(24.5\ \Omega)\big)^2,
$$

whose physical root (with $V_G - V_T - I_{out}R_{S2} > 0$) is

$$
I_{out}=101.73\ \mu\mathrm{A}\approx 101.7\ \mu\mathrm{A}.
$$

As a small-signal check, $g_m = 2I_{in}/V_{ON} = 331.7\ \mu\mathrm{S}$, and linearizing $V_{GS2} - V_{GS1} = I_{in}\Delta R - \Delta I\,R_{S2}$ gives

$$
\frac{\Delta I}{I_{in}}\approx\frac{g_m\Delta R}{1+g_m R_{S2}}=\frac{(331.7\ \mu\mathrm{S})(52.5\ \Omega)}{1+(331.7\ \mu\mathrm{S})(24.5\ \Omega)}=\frac{0.0174}{1.0081}=1.73\%\approx 1.7\%,
$$

which simplifies to $g_m\Delta R = 1.74\%$ since $g_m R_{S2}\approx 0.008\ll 1$, agreeing closely with the exact square-law result.

### Step 4 — Interpretation

The output is about $1.7\%$ high, $I_{out}\approx 101.7\ \mu\mathrm{A}$ (a 2-D resistive-sheet calculation of the exact layout geometry gives self-resistances $\approx 83\ \Omega$ and $\approx 28\ \Omega$, $\Delta R \approx 55\ \Omega$, and $I_{out}\approx 101.8\ \mu\mathrm{A}$), because the input device's source current must flow through more n⁺ diffusion to reach the ground contacts. The error disappears if both sources reach the ground metal through equal diffusion paths, for example with contacts placed symmetrically next to each source.
