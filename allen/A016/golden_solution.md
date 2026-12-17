# Golden Solution - A016

## Reference answer

In a self-aligned silicon-gate process ($t_{\mathrm{poly}} = 8000\text{ \AA} = 0.8\ \mu\mathrm{m}$), a $7^\circ$ off-perpendicular source/drain implant tilted along the channel shadows one gate edge and makes the source and drain diffusions asymmetric:

$$
w_{\mathrm{sh}} = t_{\mathrm{poly}}\tan 7^\circ = (0.8\ \mu\mathrm{m})(0.1228) = 0.0982\ \mu\mathrm{m} \approx 0.098\ \mu\mathrm{m}.
$$

- Beam-facing side: ions land right up to the gate edge, so $0.07\ \mu\mathrm{m}$ lateral outdiffusion yields a $\approx 0.07\ \mu\mathrm{m}$ gate–diffusion overlap (larger overlap capacitance $C_{GS}$ or $C_{GD}$ on that side).
- Shadowed side: ions land no closer than $0.0982\ \mu\mathrm{m}$ to the gate edge, so after $0.07\ \mu\mathrm{m}$ outdiffusion the junction stops $0.0982 - 0.07 = 0.0282\ \mu\mathrm{m} \approx 0.028\ \mu\mathrm{m}$ outside the gate edge, leaving an ungated lightly doped gap in series (high series resistance / poor conduction and source–drain orientation dependence).
- Channel geometry: metallurgical channel length $L_{\mathrm{met}} = L - 0.07 + 0.0282 \approx L - 0.042\ \mu\mathrm{m}$, shifted toward the shadowed side. (A tilt purely parallel to the gate stripe, along the gate width, does not shadow the source/drain edges.)
- Remedies: multi-step rotated wafer implants, tilting along the gate width, thinner polysilicon, or identical layout orientation for matched devices.

![Cross-section of a 0.8 µm polysilicon gate under a 7° tilted S/D implant, showing a 0.07 µm overlap on the beam-facing side and a 0.098 µm shadow leaving a 0.028 µm ungated gap on the shadowed side](/q/A016/solution-cross-section.svg)

## Grading notes

+2: shadow width ≈ 0.098 µm (0.8 µm × tan 7°, ±0.005 µm), net gap ≈ 0.028 µm between the gate edge and the diffusion on the shadowed side after the 0.07 µm outdiffusion, ≈ 0.07 µm overlap on the other side, and the resulting asymmetry of the two diffusions (illustrated with a labeled cross-section). Electrical consequences (series resistance or poor conduction through the ungated gap, unequal overlap capacitances) are welcome but not required, since the question asks only for the impact on the diffusions. +1: correct geometry with a small arithmetic slip, or the numbers right but the asymmetry (overlap on one side, gap on the other) not stated. 0: shadowing recognized qualitatively without the numbers, or numbers right with a wrong consequence stated as a possibility. −2 (asserted as fact): both sides affected equally, the 7° tilt said to have no effect, or the shadow computed with sin/cos in a way that gives a clearly wrong size (e.g. ≈ 0.8 µm).
