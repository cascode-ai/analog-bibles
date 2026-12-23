# Detailed solution - R607

**Approach.** Rewrite the gain in terms of bias quantities, $|A_v| = 2IR_D/(V_{GS} - V_{TH})$. The gain can then be raised in only two ways, by reducing the overdrive or by increasing the DC drop $IR_D$, and each degrades linearity through a different mechanism: the first at the input (voltage-to-current conversion), the second at the output (headroom and the triode region).

### Step 1 — The gain in terms of overdrive and load drop

With $V_{ov} = V_{GS} - V_{TH}$ and $I = \tfrac12\mu_nC_{ox}(W/L)V_{ov}^2$, $\mu_nC_{ox}(W/L) = 2I/V_{ov}^2$ and

$$|A_v| = \mu_nC_{ox}\frac{W}{L}V_{ov}R_D = \frac{2I}{V_{ov}^2}V_{ov}R_D = \frac{2\,IR_D}{V_{ov}},$$

for the common-source (CS) stage and for each side of the pair ($I = I_{SS}/2$). The only two knobs are:

1. **lower $V_{ov}$** (e.g. a larger $W/L$ at the same current, or less current at the same $IR_D$);
2. **larger $IR_D$** (a larger $R_D$, or more current through it).

### Step 2 — Effect 1: a smaller overdrive makes the input transistor less linear

The distortion of the voltage-to-current conversion is set by the input swing *relative to the overdrive*.

**CS stage.** With $V_{GS} = V_{GS0} + V_m\cos\omega t$:

$$I_D = \tfrac12\mu_nC_{ox}\tfrac{W}{L}(V_{ov} + V_m\cos\omega t)^2 = \text{DC} + \mu_nC_{ox}\tfrac{W}{L}V_{ov}V_m\cos\omega t + \tfrac14\mu_nC_{ox}\tfrac{W}{L}V_m^2\cos2\omega t,$$

so

$$\mathrm{HD2} = \frac{V_m}{4V_{ov}}.$$

**Differential pair.** With a differential input $V_{in} = V_m\cos\omega t$ ($V_m \ll V_{ov}$), the even harmonics cancel, and the cubic term of $\Delta I = kV_{ov}V_{in}\sqrt{1 - V_{in}^2/(4V_{ov}^2)} \approx kV_{ov}V_{in} - kV_{in}^3/(8V_{ov})$ (with $k = \mu_nC_{ox}W/L$) gives

$$\mathrm{HD3} = \frac{V_m^2}{32V_{ov}^2},$$

while the linear input range, $\sqrt2V_{ov}$ (where one transistor turns off), shrinks as $V_{ov}$ falls.

**Trade-off in one line.** With $V_{ov} = 2IR_D/|A_v|$:

$$\mathrm{HD2}_{\mathrm{CS}} = \frac{|A_v|\,V_m}{8\,IR_D}, \qquad \mathrm{HD3}_{\mathrm{pair}} = \frac{|A_v|^2V_m^2}{128\,(IR_D)^2}.$$

For a given $IR_D$ and input amplitude, the distortion grows in proportion to the gain (CS) or to its square (pair). Example: with $IR_D = 1$ V and $V_m = 20$ mV, a CS stage with $V_{ov} = 0.4$ V has $|A_v| = 5$ and HD2 = 1.25 %; lowering the overdrive to 0.2 V doubles the gain to 10 but also doubles HD2 to 2.5 %. At a small overdrive the slope $g_m$ changes rapidly across the swing.

### Step 3 — Effect 2: a larger $IR_D$ squeezes the output headroom

The drain sits at

$$V_{D} = V_{DD} - IR_D,$$

which falls as $IR_D$ grows, while the output swing $|A_v|V_m = 2IR_DV_m/V_{ov}$ grows in proportion to $IR_D$.

The transistor stays saturated while $V_D \ge V_G - V_{TH}$. In the CS stage the worst moment is the gate at its peak ($V_{GS0} + V_m$) with the drain at its trough ($V_{DD} - IR_D - |A_v|V_m$):

$$V_{DD} - IR_D - |A_v|V_m \;\ge\; V_{ov} + V_m .$$

For the pair (each gate swinging by $\pm V_m/2$ about $V_{in,CM}$, each drain by $\pm|A_v|V_m/2$ about $V_{DD} - IR_D$):

$$V_{DD} - IR_D - \frac{|A_v|V_m}{2} \;\ge\; V_{in,CM} + \frac{V_m}{2} - V_{TH}.$$

Raising $IR_D$ eats into the left side twice: the DC drop grows, and so does the output excursion. Once the inequality fails, the transistor enters the **triode region** at the output peaks, the incremental gain collapses, and the output waveform is flattened: severe distortion.

Denoting the peak output swing by $V_{\mathrm{out},p} = |A_v|V_m$ (differential peak swing in the pair) and combining $|A_v| = 2IR_D/V_{ov}$ with the CS-stage headroom bound $IR_D \le V_{DD} - V_{ov} - (V_{\mathrm{out},p} + V_m)$:

$$|A_v| \le \frac{2\,(V_{DD} - V_{ov} - V_{\mathrm{out},p} - V_m)}{V_{ov}},$$

and analogously for the differential pair with $V_{in,CM} - V_{TH}$ in place of $V_{ov}$ in the numerator and $(V_{\mathrm{out},p} + V_m)/2$ in place of $V_{\mathrm{out},p} + V_m$. Thus, within a given supply, a higher gain leaves less room for a linear output swing, and raising $R_D$ alone eventually drives the device into triode.

### Step 4 — Summary of the two mechanisms

| way to raise $\lvert A_v\rvert = 2IR_D/V_{ov}$ | where linearity suffers | symptom |
|---|---|---|
| smaller $V_{ov}$ (larger $W/L$ or less current) | input: V-to-I conversion | HD2 $= V_m/(4V_{ov})$ (CS), HD3 $= V_m^2/(32V_{ov}^2)$ (pair), narrower input range |
| larger $IR_D$ (larger $R_D$) | output: headroom | lower drain bias, larger output swing, transistor driven into triode at the peaks |

### Result

Since $|A_v| = g_mR_D = 2IR_D/(V_{GS} - V_{TH})$, the gain can be increased only by:

1. **Reducing the overdrive** (larger $W/L$ at fixed current). The input swing then becomes a larger fraction of $V_{GS} - V_{TH}$, so the voltage-to-current conversion becomes more nonlinear: HD2 $= V_m/[4(V_{GS} - V_{TH})]$ in the CS stage and HD3 $= V_m^2/[32(V_{GS} - V_{TH})^2]$ in the pair, whose linear input range ($\approx\sqrt2(V_{GS} - V_{TH})$) also shrinks.
2. **Increasing $R_D$ (the drop $IR_D$).** The drain bias $V_{DD} - IR_D$ falls while the output swing $|A_v|V_m$ grows, so at the output peaks the drain approaches $V_G - V_{TH}$ and the transistor enters the triode region, causing heavy distortion. For a fixed supply, more gain leaves less room for a linear output swing.

**Common mistake.** Believing that a lower overdrive improves linearity because it gives more gain. Open-loop the opposite holds: the input device's distortion is set by $V_m/V_{ov}$, which grows as $V_{ov}$ is lowered.

**Common mistake.** Thinking that a larger $R_D$ moves the transistor further from the triode region. It *lowers* the DC drain voltage and *enlarges* the output swing, both bringing the drain closer to $V_G - V_{TH}$.
