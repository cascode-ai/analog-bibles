# Detailed solution - R465

**Approach.** The small-signal gain magnitude of the bulk-driven pair is $|A_v| = g_{mb1}(r_{O1}\parallel r_{O3}) = \eta\,g_{m1}(r_{O1}\parallel r_{O3})$. With the drain currents held constant, $g_{m1}$ and the $r_O$'s do not change, so the gain varies only through $\eta$, which depends on the well-to-source voltage, i.e., on the input common-mode level.

### Step 1 — Gain of the bulk-driven pair at constant current

Assume $M_1$–$M_4$ are matched and biased in saturation, with negligible source–well junction current. Because the sources of $M_1$ and $M_2$ are tied to ac ground ($V_{DD}$) and their gates are at $V_{b1}$ (ac ground for differential signals), each half operates independently. A small increase $v_w$ in the n-well voltage increases $V_{BS}$ and hence $|V_{TH}|$, lowering the PMOS source-to-drain current by $g_{mb}v_w$, where

$$g_{mb} = \eta\,g_m, \qquad \eta = \frac{\partial|V_{TH}|}{\partial V_{BS}} .$$

Each well drives its own drain into $r_{O1}\parallel r_{O3}$, giving $v_{d1}/v_{w1} = -g_{mb1}(r_{O1}\parallel r_{O3})$, and hence a differential gain magnitude (with $v_{in} = v_{w1} - v_{w2}$ and $v_{out} = v_{d1} - v_{d2}$)

$$|A_v| = g_{mb1}(r_{O1}\parallel r_{O3}) = \eta\,g_{m1}(r_{O1}\parallel r_{O3}).$$

To hold the drain currents at their design value $I_D$ as $V_{in,CM}$ varies, $V_{b2}$ can be fixed (so $M_3$ and $M_4$ set $I_D$) while common-mode feedback (CMFB) adjusts $V_{b1}$ so that $V_{SG1,2} - |V_{TH1,2}|$ stays constant and $V_{out,CM}$ remains regulated. (By contrast, fixing $V_{b1}$ and applying CMFB to $V_{b2}$ forces $I_{D3,4}$ to track the changing $I_{D1,2}$ rather than holding $I_D$ constant; see Step 4.) With $I_D$ (and $V_{out,CM}$) constant, $g_{m1} = \sqrt{2\mu_pC_{ox}(W/L)_1I_D}$, $r_{O1} = 1/(\lambda_pI_D)$, and $r_{O3} = 1/(\lambda_nI_D)$ are all constant.

### Step 2 — How $\eta$ depends on the input common-mode level

Using the PMOS body-effect relation (where $V_{BS} = V_B - V_S > 0$ corresponds to reverse bias of the p+ source / n-well junction),

$$|V_{TH}| = |V_{TH0}| + \gamma\left(\sqrt{2|\phi_F| + V_{BS}} - \sqrt{2|\phi_F|}\right),$$

and differentiating with respect to $V_{BS}$:

$$\eta = \frac{\partial|V_{TH}|}{\partial V_{BS}} = \gamma\cdot\frac{1}{2\sqrt{2|\phi_F| + V_{BS}}} = \frac{\gamma}{2\sqrt{2|\phi_F| + V_{BS}}} .$$

The sources are at $V_{DD}$ and the wells at $V_{in,CM}$, so $V_{BS} = V_{in,CM} - V_{DD}$ and

$$\eta = \frac{\gamma}{2\sqrt{2|\phi_F| + V_{in,CM} - V_{DD}}} = \frac{0.4\ \mathrm{V^{1/2}}}{2\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}} = \frac{0.2\ \mathrm{V^{1/2}}}{\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}} .$$

Therefore, at constant $I_D$,

$$|A_v| \propto \eta \propto \frac{1}{\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}} .$$

### Step 3 — Direction and size of the variation

Raising $V_{in,CM}$ increases the reverse bias of the well–source junction and widens the depletion region, so the threshold voltage becomes *less sensitive* to the well voltage: $\eta$ and the gain fall. Lowering $V_{in,CM}$ below $V_{DD}$ (slight forward bias) raises them.

Gain normalized to its value at $V_{in,CM} = V_{DD}$ (computed from unrounded intermediate values, $|A_v|/|A_{v0}| = \eta/\eta_0 = \sqrt{0.8\ \mathrm{V}/(0.8\ \mathrm{V} + V_{BS})}$):

| $V_{in,CM} - V_{DD}$ | $2\lvert\phi_F\rvert + V_{BS}$ | $\eta$ | Relative gain |
|---|---|---|---|
| −0.3 V | 0.5 V | 0.283 | 1.26 |
| −0.2 V | 0.6 V | 0.258 | 1.15 |
| −0.1 V | 0.7 V | 0.239 | 1.07 |
| 0 | 0.8 V | 0.224 | 1.00 |
| +0.5 V | 1.3 V | 0.175 | 0.78 |
| +1.0 V | 1.8 V | 0.149 | 0.67 |

For example, at $V_{in,CM} = V_{DD} - 0.3\ \mathrm{V}$:

$$\eta = \frac{0.4\ \mathrm{V^{1/2}}}{2\sqrt{0.8\ \mathrm{V} - 0.3\ \mathrm{V}}} = \frac{0.2\ \mathrm{V^{1/2}}}{\sqrt{0.5\ \mathrm{V}}} \approx 0.283, \qquad \frac{\eta}{\eta_0} = \sqrt{\frac{0.8}{0.5}} \approx 1.26 .$$

The negative entries correspond to a slightly forward-biased source–well junction, usable only while its junction current stays negligible (a few hundred millivolts at most). The positive entries ($V_{in,CM} > V_{DD}$) apply only if an input level above $V_{DD}$ is available (reverse-biasing the source–well junction while $V_{b1}$ keeps $M_1, M_2$ in saturation).

The logarithmic sensitivity is

$$\frac{d\ln|A_v|}{dV_{in,CM}} = -\frac{1}{2\left(2|\phi_F| + V_{in,CM} - V_{DD}\right)},$$

which equals $-1/(2\times 0.8\ \mathrm{V}) = -0.625\ \mathrm{V^{-1}}$ at $V_{in,CM} = V_{DD}$: about $-6.25\,\%$ of gain per $100\ \mathrm{mV}$, giving $+26\,\%$ at $V_{DD} - 0.3\ \mathrm{V}$ and $-22\,\%$ at $V_{DD} + 0.5\ \mathrm{V}$ relative to $V_{DD}$ (roughly a $20\text{–}26\,\%$ change over $300\text{–}500\ \mathrm{mV}$).

### Step 4 — Consequences

- The amplifier's gain accuracy depends on where the input CM level sits.
- For a large differential input, each well swings over a sizeable range around $V_{in,CM}$, so each half's incremental gain changes with its own instantaneous well voltage, causing harmonic distortion.
- (Outside the constant-current assumption: if $V_{SG}$ is fixed and CMFB acts on $V_{b2}$ so $I_{D3} = I_{D1} = I_D$ varies with $V_{in,CM}$, raising $V_{in,CM}$ also raises $|V_{TH}|$ and lowers $|V_{OV}| = V_{SG} - |V_{TH}|$ and $I_D$. Because $g_{m1}(r_{O1}\parallel r_{O3}) = \frac{2I_D}{|V_{OV}|}\cdot\frac{1}{(\lambda_p+\lambda_n)I_D} = \frac{2}{(\lambda_p+\lambda_n)|V_{OV}|} \propto 1/|V_{OV}|$, we have $|A_v| \propto \eta/|V_{OV}|$. With $X = 0.8\ \mathrm{V} + V_{in,CM} - V_{DD}$ and $d|V_{OV}|/dV_{in,CM} = -d|V_{TH}|/dV_{BS} = -\eta$,
  $$\frac{d\ln|A_v|}{dV_{in,CM}} = -\frac{1}{2X} + \frac{\eta}{|V_{OV}|} = -\frac{1}{2X} + \frac{\gamma}{2\sqrt{X}\,|V_{OV}|}.$$
  Thus the rise in $g_{m1}(r_{O1}\parallel r_{O3})$ opposes the drop in $\eta$, and for small overdrives $|V_{OV}| < \gamma\sqrt{X}$—e.g., $|V_{OV}| < 0.4\sqrt{0.8} \approx 0.36\ \mathrm{V}$ at $V_{in,CM} = V_{DD}$—the net trend actually reverses and $|A_v|$ increases with $V_{in,CM}$.)

### Result

$$|A_v| = \eta\,g_{m1}(r_{O1}\parallel r_{O3}), \qquad \eta = \frac{\gamma}{2\sqrt{2|\phi_F| + V_{in,CM} - V_{DD}}},$$

so at constant drain current the gain varies as $1/\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}$. It **decreases** as $V_{in,CM}$ rises (more reverse bias on the well) and **increases** as $V_{in,CM}$ falls below $V_{DD}$: $\eta \approx 0.283$ ($\approx 0.28$, $+26\,\%$) at $V_{DD} - 0.3\ \mathrm{V}$, $0.224$ ($\approx 0.22$) at $V_{DD}$, and $0.175$ ($\approx 0.18$, $-22\,\%$) at $V_{DD} + 0.5\ \mathrm{V}$, a change of roughly $20\text{–}26\,\%$ over $300\text{–}500\ \mathrm{mV}$.

**Common mistake.** Concluding that the gain is independent of the input CM level because the currents are constant. Constant currents fix $g_m$ and $r_O$, but $\eta$ still depends on the well-to-source voltage.

**Common mistake.** Getting the direction wrong because more reverse bias increases $|V_{TH}|$. The gain depends on the *slope* $\partial|V_{TH}|/\partial V_{BS}$, which falls as the reverse bias grows.
