# Detailed solution - R664

**Approach.** For each quantity that constant-field scaling controls (oxide field, $C_{ox}$, drain current, transconductance, capacitances and delay, threshold voltage, gate control), compare its scaling factor under ideal scaling with the factor obtained when $t_{ox}$ is held constant. The oxide becomes *safer*, but the device loses most of the benefits of a thinner oxide.

### Step 1 — Reference: what ideal scaling keeps constant

Ideal scaling divides $t_{ox}$ and all voltages by the same $\alpha > 1$, so the oxide electric field $E_{ox} \approx V_{GS}/t_{ox}$ changes by $(1/\alpha)/(1/\alpha) = 1$, i.e., it stays unchanged, and

$$C_{ox} = \frac{\epsilon_{ox}}{t_{ox}}$$

rises by $\alpha$. Here $t_{ox}$ is the only dimension left unscaled.

### Step 2 — Oxide field: breakdown is no longer a concern

$$E_{ox} \approx \frac{V_{GS}}{t_{ox}} \;\longrightarrow\; \frac{V_{GS}/\alpha}{t_{ox}} = \frac{E_{ox}}{\alpha}.$$

The oxide field **falls by $\alpha$**, so breakdown is no problem at all: the oxide is simply thicker than it needs to be. The penalty appears in every device parameter that depends on $C_{ox}$.

### Step 3 — Oxide capacitance, drain current and transconductance

$C_{ox} = \epsilon_{ox}/t_{ox}$ stays **constant** instead of rising by $\alpha$. In the long-channel saturation model (mobility $\mu$ taken constant),

$$I_D = \frac{1}{2}\,\mu C_{ox}\,\frac{W}{L}\,(V_{GS} - V_{TH})^2,$$

$W/L$ is unchanged ($(1/\alpha)/(1/\alpha) = 1$), $(V_{GS} - V_{TH})^2$ scales as $(1/\alpha)^2 = 1/\alpha^2$ (assuming $V_{TH}$ can still be brought down by $\alpha$; see Step 5), and $C_{ox}$ scales by $\alpha$ ideally but by $1$ here:

$$\text{ideal: } I_D \to \alpha\cdot 1\cdot\frac{1}{\alpha^2}\,I_D = \frac{I_D}{\alpha}, \qquad t_{ox}\text{ fixed: } I_D \to 1\cdot 1\cdot\frac{1}{\alpha^2}\,I_D = \frac{I_D}{\alpha^2}.$$

The drive current drops by $\alpha^2$ instead of $\alpha$. Likewise, with $g_m = \mu C_{ox}(W/L)(V_{GS} - V_{TH})$,

$$\text{ideal: } g_m \to \alpha\cdot 1\cdot\frac{1}{\alpha}\,g_m = g_m, \qquad t_{ox}\text{ fixed: } g_m \to 1\cdot 1\cdot\frac{1}{\alpha}\,g_m = \frac{g_m}{\alpha}.$$

(The same scaling factors hold in velocity saturation, where $I_D \approx W C_{ox}(V_{GS}-V_{TH})v_{\text{sat}}$ and $g_m \approx W C_{ox} v_{\text{sat}}$.) Thus $g_m$ falls by $\alpha$ instead of staying constant; for example, the input impedance $1/g_m$ of a common-gate stage rises by $\alpha$, and as shown in Step 6, the intrinsic gain $g_mr_O$ suffers as well.

### Step 4 — Capacitances and speed

**Gate capacitance** $C_G \approx WLC_{ox}$:

$$\text{ideal: } \frac{1}{\alpha}\cdot\frac{1}{\alpha}\cdot\alpha = \frac{1}{\alpha}, \qquad t_{ox}\text{ fixed: } \frac{1}{\alpha}\cdot\frac{1}{\alpha}\cdot 1 = \frac{1}{\alpha^2}.$$

**Junction and wiring capacitances** do not involve $t_{ox}$. Local interconnect capacitance scales by $1/\alpha$ (all linear dimensions divided by $\alpha$). For reverse-biased source/drain junctions, under the standard ideal-scaling approximation ($V_R \gg \phi_0$, so the junction depletion width scales as $\sqrt{(1/\alpha)/\alpha} = 1/\alpha$), the junction area scales as $1/\alpha^2$ while capacitance per unit area scales as $\alpha$, giving $C_j \propto 1/\alpha$. (Even if the non-scaling built-in potential $\phi_0$ is retained so $C_j$ shrinks somewhat faster, toward $1/\alpha^{3/2}$, $C_j$ still does not contain $C_{ox}$, so fixing $t_{ox}$ incurs the same factor-of-$\alpha$ delay penalty relative to ideal scaling.)

**Delay** $\tau \approx CV_{DD}/I_D$ (with $C_{\text{par}} \propto 1/\alpha$ for wiring and standard-approximation junctions):

| Node dominated by | Ideal scaling | $t_{ox}$ fixed |
|---|---|---|
| gate capacitance | $\dfrac{(1/\alpha)(1/\alpha)}{1/\alpha} = \dfrac{1}{\alpha}$ | $\dfrac{(1/\alpha^2)(1/\alpha)}{1/\alpha^2} = \dfrac{1}{\alpha}$ |
| junction/wiring capacitance | $\dfrac{(1/\alpha)(1/\alpha)}{1/\alpha} = \dfrac{1}{\alpha}$ | $\dfrac{(1/\alpha)(1/\alpha)}{1/\alpha^2} = 1$ |

Gate-loaded nodes still speed up by $\alpha$ (because $C_{ox}$ cancels between $C_G$ and $I_D$), but nodes loaded by junctions and interconnect **stop getting faster** ($\alpha$ times slower than under ideal scaling): the current has dropped by $\alpha^2$ while their capacitance has dropped only by $\alpha$. Since parasitics are a large part of real loads, much of the speed benefit of scaling is lost.

### Step 5 — Threshold voltage and body effect

$$V_{TH} = \phi_{MS} + 2\phi_F + \frac{Q_{dep}}{C_{ox}}, \qquad Q_{dep} = \sqrt{4q\epsilon_{si}|\phi_F|N_{sub}}.$$

- With $N_{sub} \to \alpha N_{sub}$ and $|\phi_F| = (kT/q)\ln(N_{sub}/n_i)$ changing only logarithmically, $Q_{dep}$ grows by about $\sqrt{\alpha}$, while the corresponding channel depletion depth
  $$W_{dep} = \frac{Q_{dep}}{qN_{sub}} = \sqrt{\frac{4\epsilon_{si}|\phi_F|}{qN_{sub}}}$$
  shrinks by about $\sqrt{\alpha}$ (i.e., $W_{dep}$ scales as $\approx 1/\sqrt{\alpha}$, not $1/\alpha$).
- Ideal scaling: $Q_{dep}/C_{ox} \to \sqrt{\alpha}/\alpha = 1/\sqrt{\alpha}$, so this term shrinks.
- $t_{ox}$ fixed: $Q_{dep}/C_{ox} \to \sqrt{\alpha}/1 = \sqrt{\alpha}$, so this term **grows**.

The higher substrate doping now pushes $V_{TH}$ *up*; scaling $V_{TH}$ by $1/\alpha$ requires a separate threshold-adjust implant (otherwise $V_{GS} - V_{TH}$ shrinks by more than $\alpha$, making $I_D$ and $g_m$ fall even faster than in Step 3). The body-effect coefficient

$$\gamma = \frac{\sqrt{2q\epsilon_{si}N_{sub}}}{C_{ox}}$$

grows by $\sqrt{\alpha}$ (instead of falling by $\sqrt{\alpha}$): the bulk competes more strongly with the gate.

### Step 6 — Weaker gate control: subthreshold slope and short-channel effects

**Subthreshold slope.** The slope factor is $\zeta = 1 + C_d/C_{ox}$ and the subthreshold swing is $S = (\ln 10)\,\zeta kT/q \approx 2.3\,\zeta kT/q$ per decade. From Step 5, the channel depletion depth $W_{dep}$ scales as $\approx 1/\sqrt{\alpha}$, so $C_d = \epsilon_{si}/W_{dep}$ grows by $\approx \sqrt{\alpha}$ while $C_{ox}$ does not:

$$\text{ideal: } \frac{C_d}{C_{ox}} \to \frac{\sqrt{\alpha}}{\alpha}\,\frac{C_d}{C_{ox}} = \frac{1}{\sqrt{\alpha}}\,\frac{C_d}{C_{ox}}, \qquad t_{ox}\text{ fixed: } \frac{C_d}{C_{ox}} \to \frac{\sqrt{\alpha}}{1}\,\frac{C_d}{C_{ox}} = \sqrt{\alpha}\,\frac{C_d}{C_{ox}}.$$

Thus $C_d/C_{ox}$ grows by $\approx \sqrt{\alpha}$ ($\alpha$ times worse than under ideal scaling), so $S$ degrades; if $V_{TH}$ is still lowered by $\alpha$ via threshold adjustment, the off-state leakage at $V_{GS} = 0$ grows even more sharply than under ideal scaling.

**Short-channel effects.** $L$ shrinks by $\alpha$ while the gate stays at the same distance $t_{ox}$ from the channel ($L/t_{ox}$ falls by $\alpha$ instead of staying constant), so the drain's field reaches relatively farther into the channel. Using the bulk-MOSFET electrostatic scale length $\lambda \approx \sqrt{(\epsilon_{si}/\epsilon_{ox})\,t_{ox}W_{dep}}$ (short-channel effects grow roughly as $e^{-L/2\lambda}$) with $W_{dep}$ scaling as $\approx 1/\sqrt{\alpha}$ from Step 5:

$$\text{ideal: } \lambda \to \sqrt{\frac{1}{\alpha}\cdot\frac{1}{\sqrt{\alpha}}}\,\lambda = \frac{\lambda}{\alpha^{3/4}} \;\Longrightarrow\; \frac{L}{\lambda} \to \frac{1}{\alpha^{1/4}}\,\frac{L}{\lambda},$$

$$t_{ox}\text{ fixed: } \lambda \to \sqrt{1\cdot\frac{1}{\sqrt{\alpha}}}\,\lambda = \frac{\lambda}{\alpha^{1/4}} \;\Longrightarrow\; \frac{L}{\lambda} \to \frac{1}{\alpha^{3/4}}\,\frac{L}{\lambda}.$$

(Even in the idealized Dennard depletion limit $W_{dep} \propto 1/\alpha$, or using the junction-depth scale length $\sqrt{(\epsilon_{si}/\epsilon_{ox})\,t_{ox}x_j}$ with $x_j \propto 1/\alpha$, $L/\lambda$ scales as $1$ under ideal scaling and as $1/\sqrt{\alpha}$ with $t_{ox}$ fixed.) In every case, keeping $t_{ox}$ fixed reduces $L/\lambda$ by an extra factor of $\sqrt{\alpha}$ relative to ideal scaling, so threshold roll-off, drain-induced barrier lowering (DIBL), and punch-through become markedly worse, degrading the intrinsic gain $g_mr_O$ (and output resistance at a given bias current).

### Step 7 — Summary table

| Quantity | Ideal scaling | $t_{ox}$ not scaled |
|---|---|---|
| Oxide field $E_{ox} \approx V_{GS}/t_{ox}$ | $1$ | $1/\alpha$ (safer) |
| $C_{ox}$ | $\alpha$ | $1$ |
| $I_D$ (with $V_{TH} \to V_{TH}/\alpha$) | $1/\alpha$ | $1/\alpha^2$ |
| $g_m$ (with $V_{TH} \to V_{TH}/\alpha$) | $1$ | $1/\alpha$ |
| Gate capacitance $C_G$ | $1/\alpha$ | $1/\alpha^2$ |
| Delay, gate-loaded node | $1/\alpha$ | $1/\alpha$ |
| Delay, junction/wire-loaded node ($C \propto 1/\alpha$) | $1/\alpha$ | $1$ ($\alpha\times$ worse) |
| $Q_{dep}/C_{ox}$ term of $V_{TH}$ ($\phi_F \approx \text{const}$) | $\approx 1/\sqrt{\alpha}$ | $\approx \sqrt{\alpha}$ |
| Body-effect coefficient $\gamma$ | $1/\sqrt{\alpha}$ | $\sqrt{\alpha}$ |
| Subthreshold cap ratio $C_d/C_{ox}$ ($\phi_F \approx \text{const}$) | $\approx 1/\sqrt{\alpha}$ | $\approx \sqrt{\alpha}$ ($\alpha\times$ worse) |
| Gate control vs. drain ($L/\lambda$, channel $W_{dep} \sim \alpha^{-1/2}$) | $\approx \alpha^{-1/4}$ | $\approx \alpha^{-3/4}$ ($\sqrt{\alpha}\times$ worse) |

### Result

Keeping $t_{ox}$ constant makes the oxide field fall by $\alpha$, so breakdown is not an issue. But $C_{ox}$ no longer increases, and the device loses the benefits of scaling:

- the drive current falls by about $\alpha^2$ (instead of $\alpha$) and $g_m$ by about $\alpha$ (instead of staying constant), so nodes dominated by junction and wiring capacitance no longer speed up;
- the depletion term $Q_{dep}/C_{ox}$ of $V_{TH}$ and the body-effect coefficient $\gamma$ grow by $\sqrt{\alpha}$ instead of shrinking, so $V_{TH}$ needs separate adjustment;
- gate control weakens: $C_d/C_{ox}$ grows so the subthreshold slope worsens, and short-channel effects ($V_{TH}$ roll-off, DIBL, punch-through, lower $g_mr_O$) grow because the gate is now relatively far from a much shorter channel.

That is why $t_{ox}$ must be scaled along with $L$, and why oxide breakdown (rather than convenience) sets the limit on how thin it can be made.

**Common mistake.** Claiming that the oxide breaks down, or that its field increases. The thickness is kept constant while the voltages are divided by $\alpha$, so the field *decreases*.

**Common mistake.** Stating vaguely that "the current scaling is not obtained" without the direction. Because $C_{ox}$ does not grow, $I_D$ and $g_m$ come out *smaller* than with ideal scaling, by a factor of $\alpha$.

**Common mistake.** Forgetting the threshold voltage and short-channel behaviour. The higher doping was meant to be balanced by a larger $C_{ox}$; without it, the depletion charge dominates $V_{TH}$ and $\gamma$, and the drain gains influence over the channel.
