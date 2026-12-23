# Golden Solution - R465

## Reference answer

The gain is proportional to $\eta = \gamma/(2\sqrt{2|\phi_F| + V_{in,CM} - V_{DD}})$, so it decreases as $V_{in,CM}$ rises (more reverse bias on the source–well junction) and increases as $V_{in,CM}$ falls below $V_{DD}$. The dependence is inverse square-root.

- $|A_v| = \eta\,g_{m1}(r_{O1}\parallel r_{O3})$ (signed $A_v = -\eta\,g_{m1}(r_{O1}\parallel r_{O3})$ for $v_{in} = v_{w1} - v_{w2}$ and $v_{out} = v_{d1} - v_{d2}$); at constant drain current (e.g., with $V_{b2}$ fixed to set $I_D$ and CMFB acting on $V_{b1}$), $g_{m1}$ and the $r_O$'s are fixed, so $|A_v| \propto 1/\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}$.
- Numbers: $\eta = 0.2\ \mathrm{V^{1/2}}/\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}$ gives $\eta \approx 0.283$ ($\approx 0.28$, $+26\,\%$ relative to $V_{DD}$) at $V_{in,CM} = V_{DD} - 0.3\ \mathrm{V}$ (valid only while the slightly forward-biased source–well junction current is negligible), $0.224$ ($\approx 0.22$) at $V_{DD}$, and $0.175$ ($\approx 0.18$, $-22\,\%$ relative to $V_{DD}$) at $V_{DD} + 0.5\ \mathrm{V}$ (if an input above $V_{DD}$ is available): roughly a $20\text{–}26\,\%$ gain change over $300\text{–}500\ \mathrm{mV}$ (local sensitivity $-0.625\ \mathrm{V^{-1}}$, or about $-6.25\,\%$ per $100\ \mathrm{mV}$, at $V_{DD}$).
- Because the gain depends on the well voltage, large differential input swings modulate each half's incremental gain and produce harmonic distortion.
- (Outside the question's constant-current condition: if $V_{SG}$ is fixed and CMFB acts on $V_{b2}$ so $I_{D3} = I_{D1} = I_D$ varies with $V_{in,CM}$, raising $V_{in,CM}$ also raises $|V_{TH}|$ and lowers $|V_{OV}|$ and $I_D$; $g_{m1}(r_{O1}\parallel r_{O3}) \propto 1/|V_{OV}|$ then rises and opposes the drop in $\eta$, giving $d\ln|A_v|/dV_{in,CM} = -1/(2X) + \gamma/(2\sqrt{X}\,|V_{OV}|)$ with $X = 0.8\ \mathrm{V} + V_{in,CM} - V_{DD}$, so the net trend reverses for $|V_{OV}| < \gamma\sqrt{X}$, e.g., $|V_{OV}| < 0.36\ \mathrm{V}$ at $V_{in,CM} = V_{DD}$.)

## Grading notes

+2: gain $\propto \eta$ and $\eta$ decreasing with increasing reverse well bias, so the gain falls as $V_{in,CM}$ rises (inverse square-root dependence). +1: correct direction without the functional form, or correct form with the direction misstated in a side remark only. 0: says the gain depends on CM through the body effect but gives no direction. -2 (asserted as fact): gain independent of the input CM level, or gain increasing as the well is reverse-biased more (under the constant-current condition).
