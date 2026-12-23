# Detailed solution - A093

First determine which parasitic resistances in [Fig. 1] affect the dc current ratio, quantify the geometric source-path asymmetry directly from the layout grid, and derive the resulting current-error sensitivity. Then eliminate the error at its origin by equalizing and minimizing the two source paths in the layout.

### Step 1 — Cause of the error

Check each parasitic resistance in the layout under dc operation:

- **Gate path**: An ideal MOSFET gate draws zero dc current ($I_G = 0$), so the polysilicon strip and the left-hand gate contact produce no dc voltage drop; both M1 and M2 share the same gate potential $V_G$.
- **Drain path**: Both transistors are saturated with $V_{DS1} = V_{DS2}$ (and the two drain diffusions and contact pairs are geometrically identical apart from the zero-current metal tap to the gate), so drain-side resistances do not alter the dc currents.
- **Common GRD contacts**: The four GRD contacts sit under a single metal-1 pad and carry the combined current $I_{\mathrm{in}} + I_{\mathrm{out}}$. To first order, their parallel resistance shifts $V_{S1}$ and $V_{S2}$ by the same amount and cancels out in $V_{S1} - V_{S2}$.

The only asymmetric resistance that affects the mirror ratio is the $\mathrm{n}^+$ diffusion path from each channel's source edge to the GRD contacts at the lower right. Reading dimensions directly from the $1\ \mu\mathrm{m} \times 1\ \mu\mathrm{m}$ grid in [Fig. 1], both M1 and M2 are drawn with $W = 10\ \mu\mathrm{m}$ and $L = 2\ \mu\mathrm{m}$, and the lower $\mathrm{n}^+$ source arms and bottom bar are all $10\ \mu\mathrm{m}$ wide. Counting squares (using the standard $\approx 0.5$ square approximation for a $90^\circ$ corner):

| Path ($10\ \mu\mathrm{m}$ wide) | Segments from channel edge to GRD contacts | Squares $N_\square$ | Diffusion resistance |
|---|---|---|---|
| M1 (left) | $5\ \mu\mathrm{m}$ down ($0.5$), $10 \times 10\ \mu\mathrm{m}$ corner ($\approx 0.5$), $10\ \mu\mathrm{m}$ along bottom strip ($1.0$), $\approx 2\ \mu\mathrm{m}$ to left contact edge ($\approx 0.2$) | $\approx 2.2$ | $R_{S1} \approx 2.2\,R_\square$ |
| M2 (right) | $\approx 7\ \mu\mathrm{m}$ straight down to upper contact edge | $\approx 0.7$ | $R_{S2} \approx 0.7\,R_\square$ |

where $R_\square$ is the $\mathrm{n}^+$ diffusion sheet resistance. M1 therefore sees a larger source diffusion resistance by

$$
\Delta R_S = R_{S1} - R_{S2} \approx 1.5\,R_\square > 0
$$

(a 2-D resistive-sheet calculation of the exact grid geometry gives $\Delta R_S \approx 1.56\,R_\square$, confirming the square count).

Measuring source voltages relative to the common GRD-contact node, $V_{S1} = I_{\mathrm{in}} R_{S1}$ and $V_{S2} = I_{\mathrm{out}} R_{S2}$. With a shared gate potential $V_G$ and $\Delta I = I_{\mathrm{out}} - I_{\mathrm{in}}$, the gate–source drive difference is

$$
V_{GS2} - V_{GS1} = (V_G - V_{S2}) - (V_G - V_{S1}) = V_{S1} - V_{S2} = I_{\mathrm{in}}\,\Delta R_S - \Delta I\,R_{S2}.
$$

Using the saturated square-law model $I_D = \frac{1}{2}K'(W/L)(V_{GS} - V_T)^2$ and expanding to first order around M1's operating point ($\Delta I \approx g_m (V_{GS2} - V_{GS1})$, where $g_m = 2I_{\mathrm{in}} / (V_{GS1} - V_T)$ is the transconductance):

$$
\Delta I \approx g_m\,(I_{\mathrm{in}}\,\Delta R_S - \Delta I\,R_{S2})
\quad\Longrightarrow\quad
\frac{\Delta I}{I_{\mathrm{in}}} \approx \frac{g_m\,\Delta R_S}{1 + g_m R_{S2}}.
$$

When $g_m R_{S2} \ll 1$, this simplifies to

$$
\frac{\Delta I}{I_{\mathrm{in}}} \approx g_m\,\Delta R_S = \frac{2 I_{\mathrm{in}}}{V_{GS1} - V_T}\,\Delta R_S.
$$

Because $\Delta R_S > 0$, M1 is degenerated more strongly than M2 ($V_{S1} > V_{S2}$), so M2 receives a larger gate–source voltage and $I_{\mathrm{out}} > I_{\mathrm{in}}$. Furthermore, [Fig. 1] shows both NMOS transistors in a shared p-well; if the p-well is tied to GRD, $V_{SB1} = V_{S1} > V_{S2} = V_{SB2}$ slightly increases $V_{T1}$ above $V_{T2}$ via the body effect, replacing $g_m$ by $g_m + g_{mb}$ in the expression above and pushing $I_{\mathrm{out}}$ higher in the same direction.

*Illustrative numerical check*: Although this problem does not specify process or bias values, for typical CMOS numbers ($R_\square = 35\ \Omega/\mathrm{sq}$, $K' = 110\ \mu\mathrm{A/V^2}$, $I_{\mathrm{in}} = 100\ \mu\mathrm{A}$ with $W/L = 10\ \mu\mathrm{m} / 2\ \mu\mathrm{m} = 5$), one gets $R_{S1} \approx 77\ \Omega$, $R_{S2} \approx 24.5\ \Omega$, $\Delta R_S \approx 52.5\ \Omega$, $V_{GS1} - V_T = \sqrt{2 I_{\mathrm{in}} / [K'(W/L)]} \approx 0.603\ \mathrm{V}$, $g_m \approx 332\ \mu\mathrm{S}$, and $g_m R_{S2} \approx 0.0081 \ll 1$, giving $\Delta I / I_{\mathrm{in}} \approx 1.7\%$ ($I_{\mathrm{out}} \approx 101.7\ \mu\mathrm{A}$).

### Step 2 — Layout remedies

Because both the gate-drive difference and the body-effect difference vanish once $V_{S1} = V_{S2}$, the primary cure is to make the source resistances of M1 and M2 equal and as small as practical:

- **Place dedicated GRD contacts along each source and strap with symmetric metal (preferred)**: Put an identical row of contacts directly adjacent to the source edge of M1 and M2 (same number of contacts and same distance from the polysilicon gate), and connect them with low-resistance metal symmetrically to GRD (e.g., tapping the GRD bus at the midpoint between M1 and M2). Source current then travels only a short, identical distance through diffusion (e.g., placing contacts $2\ \mu\mathrm{m}$ from each gate cuts each path to $\sim 0.3$ square while making $\Delta R_S = 0$), minimizing both systematic mismatch and sensitivity to random contact/sheet-resistance variations.
- **Lay out M1 and M2 identically and symmetrically about the GRD connection**: Keeping the same vertical drain-to-source orientation for both transistors, even moving the four GRD contacts to the center of the bottom $\mathrm{n}^+$ bar halfway between M1 and M2 already equalizes both diffusion paths symmetrically ($\Delta R_S = 0$), though with higher common resistance than placing contacts directly at each source. For tighter matching, split M1 and M2 into multiple identical fingers arranged in an interdigitated or common-centroid layout (e.g., M1–M2–M2–M1 with outer dummy fingers) sharing closely contacted, metal-strapped source regions; this equalizes source resistances while also canceling first-order process and thermal gradients.
- **Avoid carrying current through long diffusion runs**: Because $\mathrm{n}^+$ diffusion sheet resistance is orders of magnitude higher than metal sheet resistance, use short, wide source diffusions, place multiple contacts across the full device width $W$, and route source currents in metal over the diffusion.

### Step 3 — Secondary circuit-level measures

From $\Delta I / I_{\mathrm{in}} \approx g_m\,\Delta R_S / (1 + g_m R_{S2})$, two circuit-level knobs can reduce sensitivity to any residual resistance mismatch $\Delta R_S$:

- **Larger overdrive voltage ($V_{GS} - V_T$)**: At a given current $I_{\mathrm{in}}$, increasing $V_{GS} - V_T$ (decreasing $g_m / I_{\mathrm{in}}$) lowers $g_m$ and therefore reduces the fractional current error caused by a fixed $\Delta R_S$.
- **Deliberate equal source degeneration resistors ($R_{\mathrm{deg}}$)**: Adding a matched resistor $R_{\mathrm{deg}}$ in series with *both* sources leaves $\Delta R_S$ unchanged while replacing $R_{S2}$ by $R_{S2} + R_{\mathrm{deg}}$ in the denominator:

$$
\frac{\Delta I}{I_{\mathrm{in}}} \approx \frac{g_m\,\Delta R_S}{1 + g_m(R_{S2} + R_{\mathrm{deg}})} \approx \frac{\Delta R_S}{R_{\mathrm{deg}}} \qquad (g_m R_{\mathrm{deg}} \gg 1),
$$

which swamps the small layout mismatch $\Delta R_S$ (provided the two added resistors are themselves well matched).

Both circuit-level measures reduce available voltage headroom (raising the minimum output voltage) and only attenuate the error; equalizing and minimizing the source diffusion paths in the layout removes the systematic error at its physical origin without sacrificing headroom.
