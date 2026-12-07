# Detailed solution - R060

**Approach:** Identify the effective source in each experiment, then check channel conduction and each junction bias.

### Bias and current conventions

Use $V_B=V_S=0$ while lowering $V_D$. For the separate body-bias experiment, hold $V_D$ fixed. Analyze the usual active bias $V_D>0$ first and then consider the other drain voltages. Conventional channel current flows from the higher-potential diffusion toward the lower one; conventional forward junction current flows from p-type bulk into n+ diffusion. Electron injection is in the opposite direction.

All channel-current formulas and numerical tables below are illustrative $\lambda=0$ comparisons, not total terminal currents. The table actually gives $\lambda=0.1\ \mathrm{V^{-1}}$; retaining a model factor $1+\lambda V_{DS}$ changes the absolute channel currents but not these polarity conclusions. Forward-body-bias square-root values are only weak-bias model extrapolations and cannot predict a strongly conducting pn junction.

### Step 1 — Decreasing $V_D$ below zero: source and drain exchange roles

In normal operation ($V_D > 0$) $V_{GS} = 1.5$ V and $V_{GS} - V_{TH} = 0.8$ V, so the device is in triode for $V_D < 0.8$ V and saturated above. As $V_D$ goes through zero the current passes through zero, and for $V_D < 0$ the lower-potential terminal, the drain terminal, acts as the source, while the grounded terminal acts as the drain. The current reverses: it now flows from the grounded terminal, through the channel, out of the "drain" terminal.

Use primes for the terminal voltages after the effective source and drain swap.

$V_{GS}'=1.5\,\mathrm V-V_D=1.5\,\mathrm V+|V_D|,\qquad V_{DS}'=|V_D|,\qquad V_{SB}'=V_D.$

**Region:** Triode requires $V_{DS}'<V_{GS}'-V_{TH}$. Substituting gives

$|V_D|<1.5\,\mathrm V+|V_D|-V_{TH}\quad\Longleftrightarrow\quad V_{TH}<1.5\,\mathrm V.$

The threshold starts at 0.7 V and decreases with forward body bias while the channel model applies, so this condition holds.

**Current magnitude:** The triode square law with $\beta=\mu_n C_{ox}W/L$ gives

$|I_D|=\beta\left[(1.5\,\mathrm V-V_{TH})|V_D|+\frac{|V_D|^2}{2}\right].$

The growing gate drive gives the positive quadratic term.

**Body effect:** The effective source is below the grounded body, so $V_{SB}'=V_D<0$. This lowers the threshold further. For $V_D=-0.4\,\mathrm V$,

$$V_{TH} = V_{TH0} + \gamma\left(\sqrt{2\Phi_F + V_{SB}'} - \sqrt{2\Phi_F}\right) = 0.7 + 0.45\left(\sqrt{0.9 - 0.4} - \sqrt{0.9}\right) = 0.7 + 0.45(0.7071 - 0.9487) = 0.591\ \mathrm{V},$$

$$\frac{|I_D|}{\beta}\approx(1.9-0.59129)(0.4)\ \mathrm{V^2}-\frac{(0.4\ \mathrm{V})^2}{2}=0.4435\ \mathrm{V^2}.$$

| $V_D$ (V) | −0.1 | −0.2 | −0.4 | −0.6 |
|---|---|---|---|---|
| $V_{TH}$ of reversed device (V) | 0.676 | 0.650 | 0.591 | 0.520 |
| $\lvert I_D\rvert/\beta$ (V²) | 0.087 | 0.190 | 0.443 | 0.768 |

### Step 2 — Forward bias of the drain–bulk junction

The p bulk is at 0 V and the n+ drain at $V_D<0$, so the junction is forward biased as soon as $V_D$ becomes negative. In a simple diode model, $I_J=I_s[\exp(|V_D|/(nV_T))-1]$, where $n$ is the ideality factor and $V_T=kT/q$ is thermal voltage. Conventional junction current flows from the bulk to the negative drain; electrons are injected from the n+ drain into the p bulk.

A voltage such as 0.5–0.7 V is only a rough silicon-junction rule of thumb, not a fixed turn-on or dominance threshold. Whether $I_J$ exceeds channel current requires junction area, temperature, diode parameters and the channel dimensions. Table 2.1 gives the leakage current density $J_S$ (JS), so junction area $A$ contributes $J_S A$ to $I_s$. The built-in potential is $P_B=0.9\,\mathrm V$ (PB). The external voltage for a given forward current depends on the diode parameters. Strong forward injection invalidates the simple body-effect extrapolation even before the square-root argument vanishes. Injected carriers can excite a CMOS parasitic latch-up path if the surrounding structure and bias support it.

### Step 3 — Raising the substrate voltage $V_{sub}$ above zero: lower threshold

Take $V_D=1.5\ \mathrm{V}$ for the example and raise $V_{sub}$. The channel model gives a maximum overdrive of about $1.026\ \mathrm{V}$ over the tabulated range, so $V_{DS}=1.5\ \mathrm{V}$ satisfies the saturation criterion. At smaller positive $V_{DS}$ in triode, $I_D=\beta[(V_{GS}-V_{TH})V_{DS}-V_{DS}^2/2]$ also increases as $V_{TH}$ falls. With the source at 0,

$$V_{SB} = 0 - V_{sub} = -V_{sub} < 0 .$$

This forward body bias reverses the body effect: a substrate raised toward the channel potential narrows the depletion layer, so less depletion charge has to be balanced by the gate, and the threshold decreases:

$$
\begin{aligned}
V_{sub} = 0.25\ \mathrm{V}:&\quad V_{TH} = 0.7 + 0.45\left(\sqrt{0.65} - \sqrt{0.9}\right) = 0.7 + 0.45(0.8062 - 0.9487) = 0.636\ \mathrm{V},\\
V_{sub} = 0.5\ \mathrm{V}:&\quad V_{TH} = 0.7 + 0.45\left(\sqrt{0.40} - \sqrt{0.9}\right) = 0.7 + 0.45(0.6325 - 0.9487) = 0.558\ \mathrm{V}.
\end{aligned}
$$

The saturation current $\tfrac12\beta(1.5 - V_{TH})^2$ therefore increases:

| $V_{sub}$ (V) | 0 | 0.25 | 0.5 | 0.7 |
|---|---|---|---|---|
| $V_{TH}$ (V) | 0.700 | 0.636 | 0.558 | 0.474 |
| $I_D/\beta$ (V²), saturation | 0.320 | 0.373 | 0.444 | 0.526 |
| relative to $V_{sub} = 0$ | 1 | 1.17 | 1.39 | 1.64 |

(The 0.7 V entry is a formal channel-model extrapolation, not a reliable prediction under strong junction injection. The current comparison does not determine when junction current dominates.)

At fixed $V_D>0$, the saturation boundary $V_{DS,\mathrm{sat}}=1.5\,\mathrm V-V_{TH}$ rises as the threshold falls. A device initially in saturation enters triode once

$0.8\,\mathrm V<V_D<1.5\,\mathrm V-V_{TH}(V_{sub}).$

For example, $V_D=0.85\,\mathrm V$ starts above the 0.8 V boundary. At $V_{sub}=0.25\,\mathrm V$, the boundary is about 0.864 V, so the channel is in triode. If $V_D=0$, the channel has zero drain-to-source voltage and zero current, and both junctions become forward-biased together as $V_{sub}$ rises above zero. For fixed $V_D<0$, the effective source remains at $V_D$, and positive $V_{sub}$ forward-biases both junctions.

### Step 4 — Source-junction injection and conditional bipolar action

For $V_{sub}>0$, the p bulk is above the n+ source at 0 V, so the source–bulk junction is forward biased immediately. The drain–bulk junction is forward biased only when $V_{sub}>V_D$. Conventional junction currents flow from the bulk toward the corresponding diffusion. The significance of these currents cannot be determined from voltage alone.

The n+ source, p bulk and n+ drain can form a lateral npn. If the source injects electrons and a higher-voltage drain can collect them (for example $V_D>V_{sub}$), bipolar action adds a drain-current component that is not controlled by the MOS gate. The channel component itself remains gate controlled. Latch-up additionally requires the appropriate surrounding CMOS parasitic feedback path; it is not an inevitable consequence of any positive body voltage. Forward body bias may be used within a defined injection-current budget; there is no exact zero-current junction threshold.

### Result

Negative $V_D$ interchanges the effective source and drain and increases reverse triode channel current while the channel approximation applies. The bulk-to-drain junction is forward biased for every $V_D<0$, with conventional junction current into the drain and electron injection into the bulk. Positive $V_{sub}$ lowers threshold in the weak-forward-bias model and can move a marginally saturated device into triode at fixed positive $V_D$. At $V_D=0$ the channel current is zero and both junctions are forward-biased. In general, the source junction is forward biased for $V_{sub}>0$ and the drain junction only for $V_{sub}>V_D$. Significant injection can add a gate-independent bipolar component when collection conditions hold, and can lead to latch-up if the parasitic circuit permits it. Neither a fixed 0.6 V dominance threshold nor inevitable loss of channel gate control follows from the supplied data.

**Common mistake:** Saying the device "turns off" when $V_D$ becomes negative. The lower terminal simply becomes the source, the effective $V_{GS}$ increases, and a growing reverse current flows.

**Common mistake:** Claiming that a positive substrate voltage raises $V_{TH}$. It is a *forward* body bias ($V_{SB} < 0$), which narrows the depletion region and lowers the threshold, so the current increases.

**Common mistake:** Assuming the junctions stay reverse biased. In both experiments an n+/p-substrate junction becomes forward biased, and its exponential current must be assessed separately from the MOS channel current.
