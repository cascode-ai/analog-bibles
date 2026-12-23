# Golden Solution - A327

## Reference answer

Required transconductance: $g_m = 1/R_1 = 1/(3.2\ \mathrm{k\Omega}) = 312.5\ \mu\mathrm{S}$. One complete design (labeling the added devices M15–M19 to avoid collision with M1–M14 in Fig. 1): a p-channel source-coupled input pair M15–M16 with $W/L = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$ biased by a p-channel tail current source M19 ($I_{SS} = 100\ \mu\mathrm{A}$, $W/L = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$), loaded by an n-channel current mirror M17–M18 ($W/L = 5\ \mu\mathrm{m}/1\ \mu\mathrm{m}$), with the output node (the shared drain of M16 and mirror output M18) tied to the current-amplifier input node.

- **Output current and transconductance**: With a 1:1 current-mirror load, the two differential drain-current increments $\pm g_{m15}v_{id}/2$ add at the output node, giving short-circuit output current $i_o = g_{m15}v_{id}$, where $g_{m15}$ is the transconductance of one input device at $I_D = I_{SS}/2$:
  $$g_m = g_{m15} = \sqrt{2K'_P\left(\frac{W}{L}\right)\left(\frac{I_{SS}}{2}\right)} = \sqrt{K'_P\left(\frac{W}{L}\right)I_{SS}}.$$
- **Sizing**: Setting $g_m = 312.5\ \mu\mathrm{S}$ gives
  $$\left(\frac{W}{L}\right)I_{SS} = \frac{g_m^2}{K'_P} = \frac{(312.5\ \mu\mathrm{S})^2}{50\ \mu\mathrm{A/V^2}} = 1.953\ \mathrm{mA}.$$
  Choosing $I_{SS} = 100\ \mu\mathrm{A}$ ($I_D = 50\ \mu\mathrm{A}$ per branch) gives $W/L = 19.53 \approx 20$, i.e., $W/L = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$ ($g_m = 316.2\ \mu\mathrm{S}$, within $+1.2\%$ of target). Mirror load M17–M18: $W/L = 5\ \mu\mathrm{m}/1\ \mu\mathrm{m}$; tail source M19: $W/L = 20\ \mu\mathrm{m}/1\ \mu\mathrm{m}$. (An n-channel input pair would require $(W/L)I_{SS} = g_m^2/K'_N = 0.888\ \mathrm{mA}$, e.g., $W/L \approx 9$ at $100\ \mu\mathrm{A}$, giving $g_m = 314.6\ \mu\mathrm{S}$.)
- **Closed-loop gain**: With current-amplifier gain $A_o = 0.1$, the injected current $i_o = g_m v_{id}$ replaces $v_{in}/R_1$ (for $r_i \ll A_o R_2$ and $r_{out} \gg r_i$):
  $$A_v = -g_m R_2 \frac{A_o}{1+A_o} = -(312.5\ \mu\mathrm{S})(352\ \mathrm{k\Omega})\frac{0.1}{1.1} = -10$$
  (inverting at the diode-side gate M15, non-inverting at M16), now with a high-impedance differential input.
- **Checks**:
  - Output resistance: $r_{out} = r_{ds16}\|r_{ds18} = 1/[(\lambda_N + \lambda_P)(50\ \mu\mathrm{A})] = 1/[(0.09\ \mathrm{V^{-1}})(50\ \mu\mathrm{A})] = 222\ \mathrm{k\Omega} \gg 451\ \Omega$, so virtually all of $i_o$ enters the current amplifier (including finite $r_i = 451\ \Omega$ and $r_{out} = 222\ \mathrm{k\Omega}$ gives $A_v = -9.85$ at $312.5\ \mu\mathrm{S}$, or $-9.97$ at $316.2\ \mu\mathrm{S}$).
  - DC compatibility: At $v_{id} = 0$, the p-channel and n-channel branches each carry $50\ \mu\mathrm{A}$, injecting nominally zero dc current into the current-amplifier input node. With that node at $-1.7\ \mathrm{V}$, M18 has $V_{DS} = 1.3\ \mathrm{V} > V_{ov} = 0.43\ \mathrm{V}$ (saturated); with inputs near $0\ \mathrm{V}$, the common source sits at $+1.02\ \mathrm{V}$, so M15–M16 have $V_{SD} \approx 2.7$–$2.9\ \mathrm{V} > V_{ov} = 0.32\ \mathrm{V}$ (saturated) and tail source M19 has $V_{SD} \approx 1.98\ \mathrm{V} > V_{ov} = 0.45\ \mathrm{V}$ (saturated). An n-channel input pair would require the input common-mode level to stay below about $-1.0\ \mathrm{V}$ to keep the output-side input transistor saturated.

## Grading notes

Accept any valid current-mirror-loaded differential-pair design achieving $g_m = 312.5\ \mu\mathrm{S}$ ($\pm 5\%$) using the correct full single-device transconductance $g_m = \sqrt{K'(W/L)I_{SS}}$ with consistent bias current and device sizes.

- **+2**: Correct target $g_m = 1/R_1 = 312.5\ \mu\mathrm{S}$, correct $g_m = \sqrt{K'(W/L)I_{SS}}$ expression, a consistent set of bias current and device sizes, and the mirror-output drain connected to the current-amplifier input node; dc compatibility, input common-mode range, or output-resistance checks are a plus.
- **+1**: Correct target $g_m$ and valid design procedure with a factor-of-$\sqrt{2}$ slip in the $g_m$ expression (e.g., substituting $I_{SS}$ instead of $I_{SS}/2$), or missing device-level sizing details for the mirror load or tail source.
- **0**: Correct target $g_m = 1/R_1 = 312.5\ \mu\mathrm{S}$ only, without consistent device sizing.
- **−2 (asserted as fact)**: Using $g_m = 1/(2R_1)$, evaluating $1/R_1$ with the wrong $R_1$ value (e.g., $10\ \mathrm{k\Omega}$), or taking the current-mirror-loaded pair's output current as $g_m v_{id}/2$ and sizing accordingly.
