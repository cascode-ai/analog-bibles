# Detailed solution - A098

All four transistors carry the same current $I$. Using the saturation square-law model with $\lambda = 0$ and no body effect, write each gate–source voltage as $V_T$ plus an overdrive that depends on the device's $W/L$, follow the gate voltages up the left stack and down through M4, and the overdrives cancel.

### Step 1 — Left branch: M1 and M3

For a saturated n-channel MOSFET with negligible channel-length modulation ($\lambda = 0$),

$$
I_D = \frac{1}{2}K'\left(\frac{W}{L}\right)(V_{GS} - V_T)^2 \implies V_{GS} = V_T + \sqrt{\frac{2I_D}{K'(W/L)}}.
$$

Define the overdrive of a $W/L = 4$ device at current $I$:

$$
V_{ON} = \sqrt{\frac{2I}{K'(4)}}.
$$

M1 and M3 are diode-connected ($V_{DS} = V_{GS} > V_{GS} - V_T$ for $V_T > 0$, so both are automatically saturated whenever $I > 0$) and carry $I$, giving

$$
V_{GS1} = V_{GS3} = V_T + V_{ON}, \qquad V_{G1} = V_{GS1} = V_T + V_{ON}, \qquad V_{G3} = V_{GS1} + V_{GS3} = 2V_T + 2V_{ON}.
$$

### Step 2 — Right branch: M2 and M4

M2 has the same aspect ratio as M1 ($(W/L)_2 = (W/L)_1 = 4$), the same $K'$ and $V_T$, and the same gate–source voltage ($V_{GS2} = V_{G1} - 0 = V_{GS1}$). Being saturated with $\lambda = 0$, it forms a 1:1 current mirror with M1 and carries $I_{D2} = I$. With no external load current drawn at the open $V_{REF}$ node, M4 is in series with M2 and carries $I_{D4} = I_{D2} = I$ as well, but its $W/L$ is $1$, a quarter of the others, so its saturation overdrive is twice as large:

$$
V_{GS4} = V_T + \sqrt{\frac{2I}{K'(1)}} = V_T + 2\sqrt{\frac{2I}{K'(4)}} = V_T + 2V_{ON}.
$$

### Step 3 — Output voltage

M4's gate is tied to M3's gate ($V_{G4} = V_{G3}$), and $V_{REF}$ is its source:

$$
V_{REF} = V_{G4} - V_{GS4} = \big(2V_T + 2V_{ON}\big) - \big(V_T + 2V_{ON}\big) = V_T.
$$

The output equals the common threshold voltage of the devices, independent of $I$ and of the 5 V supply (provided all transistors remain saturated and $\lambda$ and the body effect are negligible).

### Step 4 — Validity and second-order remarks

For M2 to remain saturated, we require $V_{DS2} \ge V_{GS2} - V_T$, i.e., $V_{REF} = V_T \ge V_{ON}$, which bounds the bias current from above:

$$
I \le \frac{K'(4)V_T^2}{2} = 2K'V_T^2,
$$

giving $107.8\ \mu\mathrm{A} \approx 108\ \mu\mathrm{A}$ for typical parameters $K' = 110\ \mu\mathrm{A/V^2}$ and $V_T = 0.7\ \mathrm{V}$.

For M4 to remain saturated, we require $V_{DS4} \ge V_{GS4} - V_T$, equivalently

$$
V_{D4} \ge V_{G4} - V_T = \big(2V_T + 2V_{ON}\big) - V_T = V_T + 2V_{ON}.
$$

With $V_{D4} = 5\ \mathrm{V}$ and M2 already saturated ($V_{ON} \le V_T$), the right-hand side is at most $3V_T$ ($2.1\ \mathrm{V} < 5\ \mathrm{V}$ for $V_T = 0.7\ \mathrm{V}$), so M4 remains saturated with ample margin whenever $3V_T \le 5\ \mathrm{V}$. (At the M2 saturation edge, $V_{G3} = 4V_T = 2.8\ \mathrm{V}$ also leaves $2.2\ \mathrm{V}$ below the 5 V rail for a practical current source.)

If the body effect were included (with all bulks grounded), M1 and M2 both have grounded sources so $V_{T1} = V_{T2} = V_{T0}$; thus $I_{D2} = I_{D4} = I$ still holds and the $2V_{ON}$ overdrives still cancel, yielding $V_{REF} = V_{T1} + V_{T3} - V_{T4}$. Because $V_{S3} = V_{T1} + V_{ON}$ lies above $V_{S4} = V_{REF}$ for any $I > 0$ (assuming $V_{REF} \ge V_{S3}$ would imply $V_{T4} \ge V_{T3}$ and contradict $V_{REF} \le V_{T1} < V_{S3}$), we have $V_{T3} > V_{T4}$, so $V_{REF}$ sits slightly above $V_{T1}$ and acquires a weak dependence on $I$.
