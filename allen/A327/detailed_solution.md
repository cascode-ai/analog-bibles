# Detailed solution - A327

In the original current-feedback amplifier of [Fig. 1], $R_1$ converts the input voltage $v_{in}$ into a signal current $v_{in}/R_1$ injected into the low-impedance input node of the current amplifier M1–M4. Replacing $R_1$ with a differential transconductor whose short-circuit output current is $i_o = g_m v_{id}$ with $g_m = 1/R_1$ preserves the signal-current conversion while providing a high-impedance differential input. Below we confirm the required transconductance and closed-loop gain, derive the output current of a current-mirror-loaded differential pair, size all added devices, and verify output resistance and dc compatibility with the $-1.7\ \mathrm{V}$ input node.

### Step 1 — Required transconductance and closed-loop gain

To match the input transconductance $1/R_1$ of the resistor $R_1 = 3.2\ \mathrm{k\Omega}$, we require

$$
g_m = \frac{1}{R_1} = \frac{1}{3.2\ \mathrm{k\Omega}} = 312.5\ \mu\mathrm{S}.
$$

Let $A_o = 0.1$ denote the current gain of the current amplifier M1–M4 and $r_i = 451\ \Omega$ its input resistance. Assuming ideal cascode current-source loads (M5/M7 and M6/M8) and a unity-gain source follower M12 ($v_{out} \approx v_B$, where node B is the drain of M4/M6 and gate of M12), applying KCL at node B gives the feedback current through $R_2$ as $i_{R2} = i_{d4} = A_o i_{in}$, where $i_{in}$ is the small-signal current entering the current amplifier through $R_3$. At the summing node A (where the transconductor output, $R_2$, and $R_3$ meet), KCL with $r_{out} \gg r_i$ gives

$$
i_o = i_{in} + i_{R2} = (1 + A_o)i_{in} \implies i_{in} = \frac{i_o}{1 + A_o}, \qquad i_{R2} = \frac{A_o}{1 + A_o} i_o.
$$

With $v_A = i_{in} r_i$, the output voltage is $v_{out} \approx v_B = v_A - i_{R2} R_2 = i_{in}(r_i - A_o R_2)$. Since $r_i = 451\ \Omega \ll A_o R_2 = 35.2\ \mathrm{k\Omega}$, substituting $i_o = g_m v_{id}$ yields the idealized closed-loop gain

$$
A_v \approx -g_m R_2 \frac{A_o}{1 + A_o} = -(312.5\ \mu\mathrm{S})(352\ \mathrm{k\Omega})\frac{0.1}{1.1} = -10,
$$

with the sign set by which input of the differential pair receives the signal. The amplifier now presents a high-impedance differential input instead of the $3.2\ \mathrm{k\Omega}$ resistive input.

### Step 2 — Output current of a current-mirror-loaded differential pair

Because [Fig. 1] already labels its devices M1–M14, we designate the newly added differential-amplifier transistors **M15–M19**:

- **M15, M16**: p-channel source-coupled input pair biased by tail current $I_{SS}$ (each carrying $I_D = I_{SS}/2$ at $v_{id} = 0$).
- **M17, M18**: 1:1 n-channel current-mirror load, with M17 diode-connected on the M15 side and M18 as the mirror output on the M16 side.
- **M19**: p-channel tail current source supplying $I_{SS}$ from $V_{DD} = +3\ \mathrm{V}$.

The shared drain of M16 and M18 is connected directly to node A (the input node of the current amplifier M1–M4). For a small differential input $v_{id} = v_{G15} - v_{G16}$, the drain currents of the matched p-channel input pair change by $i_{d15} = -g_{m15}v_{id}/2$ and $i_{d16} = +g_{m16}v_{id}/2$ (with $g_{m15} = g_{m16}$). The 1:1 current mirror M17–M18 reflects $i_{d15}$ to M18 ($i_{d18} = i_{d15} = -g_{m15}v_{id}/2$), so the small-signal current injected into node A is the difference $i_{d16} - i_{d18}$, which adds both halves:

$$
i_o = i_{d16} - i_{d18} = \frac{g_{m15}}{2}v_{id} - \left(-\frac{g_{m15}}{2}v_{id}\right) = g_{m15}v_{id},
$$

where the single-device transconductance in saturation (square-law model, neglecting channel-length modulation in $g_m$) is

$$
g_m = g_{m15} = \sqrt{2K'_P\left(\frac{W}{L}\right)_{15}\left(\frac{I_{SS}}{2}\right)} = \sqrt{K'_P\left(\frac{W}{L}\right)_{15} I_{SS}}.
$$

Here $v_{G15}$ acts as the inverting input ($v_{out}/v_{G15} \approx -10$) and $v_{G16}$ acts as the non-inverting input ($v_{out}/v_{G16} \approx +10$). Because the current-amplifier input resistance ($r_i = 451\ \Omega$) is much smaller than the differential stage's output resistance (Step 4), the transconductor output is effectively short-circuited for small signals.

### Step 3 — Bias current and device sizing

Solving $g_m = \sqrt{K'_P (W/L)_{15} I_{SS}}$ for the $(W/L)I_{SS}$ product with $K'_P = 50\ \mu\mathrm{A/V^2}$:

$$
\left(\frac{W}{L}\right)_{15} I_{SS} = \frac{g_m^2}{K'_P} = \frac{(312.5\ \mu\mathrm{S})^2}{50\ \mu\mathrm{A/V^2}} = 1.953\ \mathrm{mA}.
$$

Choose a tail bias current $I_{SS} = 100\ \mu\mathrm{A}$ ($I_D = 50\ \mu\mathrm{A}$ in each input branch). Then $(W/L)_{15} = (W/L)_{16} = 1.953\ \mathrm{mA}/(100\ \mu\mathrm{A}) = 19.53 \approx 20$, so we pick $W_{15} = W_{16} = 20\ \mu\mathrm{m}$ with $L = 1\ \mu\mathrm{m}$. The resulting transconductance is

$$
g_{m15} = \sqrt{(50\ \mu\mathrm{A/V^2})(20)(100\ \mu\mathrm{A})} = 316.2\ \mu\mathrm{S},
$$

within $+1.2\%$ of the $312.5\ \mu\mathrm{S}$ target.

For the remaining devices (all with $L = 1\ \mu\mathrm{m}$):
- **Mirror load M17, M18**: choose $W_{17}/L_{17} = W_{18}/L_{18} = 5\ \mu\mathrm{m}/1\ \mu\mathrm{m}$ (compact while keeping overdrive modest at $50\ \mu\mathrm{A}$).
- **Tail current source M19**: choose $W_{19}/L_{19} = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$ carrying $I_{SS} = 100\ \mu\mathrm{A}$ (keeping $V_{ov19} < 0.5\ \mathrm{V}$ and matching the $100\ \mu\mathrm{A}$ p-channel bias devices in Fig. 1).

| Device | Role | $W/L$ ($\mu\mathrm{m}/\mu\mathrm{m}$) | Bias current |
|---|---|---|---|
| M15, M16 | p-channel input pair | 20/1 | $50\ \mu\mathrm{A}$ each |
| M17, M18 | n-channel current-mirror load | 5/1 | $50\ \mu\mathrm{A}$ each |
| M19 | p-channel tail current source | 20/1 | $100\ \mu\mathrm{A}$ |

*(Alternative topology note: An n-channel input pair would require $(W/L)I_{SS} = g_m^2/K'_N = (312.5\ \mu\mathrm{S})^2/(110\ \mu\mathrm{A/V^2}) = 0.888\ \mathrm{mA}$, e.g., $W/L = 9\ \mu\mathrm{m}/1\ \mu\mathrm{m}$ at $I_{SS} = 100\ \mu\mathrm{A}$ giving $g_m = 314.6\ \mu\mathrm{S}$. However, as shown in Step 4, its input common-mode level would have to stay below $-1.0\ \mathrm{V}$; the p-channel pair lets the inputs operate around $0\ \mathrm{V}$.)*

### Step 4 — Output resistance and dc compatibility

**Output resistance and finite-impedance gain check.** With $r_{ds} = 1/(\lambda I_D)$ at $I_D = 50\ \mu\mathrm{A}$, the transconductor output resistance is $r_{out} = r_{ds16}\|r_{ds18}$:

$$
r_{out} = \frac{1}{(\lambda_N + \lambda_P)(50\ \mu\mathrm{A})} = \frac{1}{(0.04 + 0.05)\ \mathrm{V^{-1}}\cdot(50\ \mu\mathrm{A})} = 222\ \mathrm{k\Omega} \gg r_i = 451\ \Omega,
$$

so more than $99.8\%$ of $i_o$ enters the summing node rather than shunting through $r_{out}$. Including both finite $r_i$ and $r_{out}$ in the exact nodal equation gives

$$
A_v = g_m \frac{r_{out}(r_i - A_o R_2)}{(1 + A_o)r_{out} + r_i} = -9.85 \quad (g_m = 312.5\ \mu\mathrm{S}), \qquad -9.97 \quad (g_m = 316.2\ \mu\mathrm{S}),
$$

confirming the idealized $-10$ design gain.

**DC current balance and saturation checks.** At $v_{id} = 0$, M16 sources $50\ \mu\mathrm{A}$ and M18 sinks $50\ \mu\mathrm{A}$, so the net quiescent dc current injected into node A is nominally zero (leaving the bias of M1–M4 undisturbed; channel-length modulation causes less than $1\ \mu\mathrm{A}$ mismatch). Using $V_{ov} = \sqrt{2I_D/[K'(W/L)]}$ and $|V_T| = 0.7\ \mathrm{V}$ with supplies $\pm 3\ \mathrm{V}$:

- **M17, M18 (n-channel mirror, $5/1$, $50\ \mu\mathrm{A}$)**: $V_{ov} = \sqrt{2(50\ \mu\mathrm{A})/[(110\ \mu\mathrm{A/V^2})(5)]} = 0.43\ \mathrm{V}$, $V_{GS} = 1.13\ \mathrm{V}$. Thus $V_{D17} = -3\ \mathrm{V} + 1.13\ \mathrm{V} = -1.87\ \mathrm{V}$, while M18's drain sits at the current-amplifier input node ($-1.7\ \mathrm{V}$), giving $V_{DS18} = -1.7\ \mathrm{V} - (-3\ \mathrm{V}) = 1.30\ \mathrm{V} > V_{ov} = 0.43\ \mathrm{V}$: saturated.
- **M15, M16 (p-channel input pair, $20/1$, $50\ \mu\mathrm{A}$)**: $V_{ov} = \sqrt{2(50\ \mu\mathrm{A})/[(50\ \mu\mathrm{A/V^2})(20)]} = 0.32\ \mathrm{V}$, $V_{SG} = 1.02\ \mathrm{V}$. With the inputs near $0\ \mathrm{V}$, the common source sits at $V_S \approx +1.02\ \mathrm{V}$, so $V_{SD15} \approx 2.89\ \mathrm{V}$ and $V_{SD16} \approx 2.72\ \mathrm{V}$, both far above $V_{ov} = 0.32\ \mathrm{V}$: saturated.
- **M19 (p-channel tail source, $20/1$, $100\ \mu\mathrm{A}$)**: $V_{ov} = \sqrt{2(100\ \mu\mathrm{A})/[(50\ \mu\mathrm{A/V^2})(20)]} = 0.45\ \mathrm{V}$. With $V_S \approx +1.02\ \mathrm{V}$, $V_{SD19} \approx 3\ \mathrm{V} - 1.02\ \mathrm{V} = 1.98\ \mathrm{V} > 0.45\ \mathrm{V}$: saturated with ample headroom.
- **Input common-mode range (ICMR)**: For M16 to stay saturated, $V_{IN,\mathrm{cm}} \ge V_{D16} - |V_{TP}| = -1.7\ \mathrm{V} - 0.7\ \mathrm{V} = -2.4\ \mathrm{V}$; for M19 to stay saturated, $V_{IN,\mathrm{cm}} \le V_{DD} - V_{ov19} - V_{SG15} = 3.0 - 0.45 - 1.02 \approx +1.54\ \mathrm{V}$, comfortably encompassing $0\ \mathrm{V}$. By contrast, with an n-channel input pair whose output drain sits at $-1.7\ \mathrm{V}$, saturation requires $V_{IN,\mathrm{cm}} \le V_D + V_{TN} = -1.7\ \mathrm{V} + 0.7\ \mathrm{V} = -1.0\ \mathrm{V}$.
