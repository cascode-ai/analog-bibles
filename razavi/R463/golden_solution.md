# Golden Solution - R463

## Reference answer

$|A_v| = g_{mb1}(r_{O1}\parallel r_{O3}) = \eta\,g_{m1}(r_{O1}\parallel r_{O3})$, with $\eta = \dfrac{\gamma}{2\sqrt{2|\phi_F| + V_{BS}}} = \dfrac{0.2\ \mathrm{V^{1/2}}}{\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}}$ and $V_{BS} = V_{in,CM} - V_{DD}$ (well-to-source voltage, assuming $M_1$–$M_4$ are matched and biased in saturation with negligible source–well diode conduction). For $V_{in,CM} = V_{DD}$ ($V_{BS} = 0$): $\eta = 0.4/(2\sqrt{0.8}) \approx 0.224$ ($\approx 0.22$), so the gain is only about one fifth of that of a gate-driven pair with the same devices.

- With the gate fixed, the bulk controls the current only through the threshold voltage: $|V_{TH}| = |V_{TH0}| + \gamma\left(\sqrt{2|\phi_F| + V_{BS}} - \sqrt{2|\phi_F|}\right)$, so the body transconductance is $g_{mb} = \eta g_m$ with $\eta = \partial|V_{TH}|/\partial V_{BS}$.
- Raising the well voltage raises $|V_{TH}|$ and lowers the source-to-drain current, so each half behaves like a bulk-driven common-source stage with transconductance $g_{mb1}$ and load $r_{O1}\parallel r_{O3}$ (inverting from each well to its own drain: $v_{d1}/v_{w1} = -g_{mb1}(r_{O1}\parallel r_{O3})$). Defining $v_{in} = v_{w1} - v_{w2}$ and $v_{out} = v_{d1} - v_{d2}$ gives $A_v = -g_{mb1}(r_{O1}\parallel r_{O3})$ (magnitude $|A_v| = g_{mb1}(r_{O1}\parallel r_{O3})$).
- There is no tail current source: the sources of $M_1$ and $M_2$ are tied to AC ground ($V_{DD}$), so the half-circuit result holds for each side directly.

## Grading notes

+2: $|A_v| = g_{mb1}(r_{O1}\parallel r_{O3})$ (or signed $A_v = -g_{mb1}(r_{O1}\parallel r_{O3})$ with stated input/output polarity) with $g_{mb} = \eta g_m$ and $\eta = \gamma/(2\sqrt{2|\phi_F| + V_{in,CM} - V_{DD}})$ written correctly (substituting the PMOS data gives $\eta = 0.2\ \mathrm{V^{1/2}}/\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}$, or $\eta \approx 0.22$ at $V_{in,CM} = V_{DD}$ and $\approx 0.2\text{–}0.3$ near $V_{DD}$). +1: $g_{mb1}(r_{O1}\parallel r_{O3})$ without expressing $\eta$ in terms of $V_{in,CM}$, or $\eta$ with a minor algebraic, sign, or numerical slip. 0: correct bulk-driven structure ($g_{mb1}$ or $\eta g_{m1}$) but the load taken as $r_{O1}$ or $r_{O3}$ alone. -2 (asserted as fact): gain written as $g_{m1}(r_{O1}\parallel r_{O3})$ (as if gate-driven), $\eta$ claimed $> 1$, or a tail current source assumed and the bulk treated as AC ground.
