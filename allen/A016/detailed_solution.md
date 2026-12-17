# Detailed solution - A016

In a standard self-aligned silicon-gate MOS process, the patterned polysilicon gate acts as the mask for the source/drain ion implant, so the implanted edges are set by where ions reach the silicon surface beside the gate. Given a polysilicon thickness of $t_{\mathrm{poly}} = 8000\text{ \AA} = 0.8\ \mu\mathrm{m}$ and a beam tilted $7^\circ$ off the wafer normal in the plane along the channel (perpendicular to the gate stripe), the thick gate casts a shadow on one side only. (A tilt purely parallel to the gate stripe, along the gate width, would not shadow the source/drain edges.) We compute the shadow width from the gate thickness and tilt angle, then apply the $0.07\ \mu\mathrm{m}$ lateral outdiffusion to locate each junction relative to its gate edge.

### Step 1 — Shadow cast by the polysilicon gate

Take the ion beam travelling downward and toward the right at $7^\circ$ off the vertical normal. A grazing ray touching the top-right corner of the gate descends through $t_{\mathrm{poly}} = 0.8\ \mu\mathrm{m}$ while shifting horizontally by $t_{\mathrm{poly}}\tan 7^\circ$, so no implanted ions land closer than this distance to the right gate edge:

$$
w_{\mathrm{sh}} = t_{\mathrm{poly}}\tan 7^\circ = (0.8\ \mu\mathrm{m})(0.1228) = 0.0982\ \mu\mathrm{m} \approx 0.098\ \mu\mathrm{m}.
$$

On the left (beam-facing) side, ions reach the silicon surface right up to the gate edge because the polysilicon blocks only ions that strike the gate itself.

### Step 2 — Junction positions after lateral outdiffusion

During annealing, the implanted dopant diffuses laterally by $0.07\ \mu\mathrm{m}$ from the point of ion impact:

- Beam-facing side (left): the as-implanted edge lies at the left gate edge ($x = 0$), so after outdiffusion the junction extends $0.07\ \mu\mathrm{m}$ under the gate, creating a $0.07\ \mu\mathrm{m}$ gate–diffusion overlap.
- Shadowed side (right): the as-implanted edge lies $0.0982\ \mu\mathrm{m}$ outside the right gate edge, so after $0.07\ \mu\mathrm{m}$ lateral outdiffusion toward the gate the junction still stops outside the gate edge by

$$
x_{\mathrm{gap}} = 0.0982\ \mu\mathrm{m} - 0.07\ \mu\mathrm{m} = 0.0282\ \mu\mathrm{m} \approx 0.028\ \mu\mathrm{m},
$$

leaving an ungated gap with zero gate overlap.

Between the two diffused junctions, the metallurgical channel length is therefore

$$
L_{\mathrm{met}} = L - 0.07\ \mu\mathrm{m} + 0.0282\ \mu\mathrm{m} = L - 0.0418\ \mu\mathrm{m} \approx L - 0.042\ \mu\mathrm{m},
$$

and the channel region is offset toward the shadowed side. The slightly tilted penetration path of the ions inside silicon adds only a negligible further lateral shift compared with the $0.8\ \mu\mathrm{m}$ gate shadow.

### Step 3 — Cross-section illustration

![Cross-section of a 0.8 µm polysilicon gate under a 7° tilted S/D implant, showing a 0.07 µm overlap on the beam-facing side and a 0.098 µm shadow leaving a 0.028 µm ungated gap on the shadowed side](/q/A016/solution-cross-section.svg)

In the 1:1 scale cross-section above, the dashed contours represent the as-implanted dopant boundaries and the solid contours represent the final junctions after $0.07\ \mu\mathrm{m}$ outdiffusion; an example gate length of $L = 0.5\ \mu\mathrm{m}$ is chosen solely for drawing the gate width.

### Step 4 — Impact on the transistor and remedies

The source and drain diffusions are asymmetric. On the shadowed side, a $\approx 0.028\ \mu\mathrm{m}$ strip of lightly doped substrate/well silicon remains outside the gate between the inversion channel and that diffusion. Because the gate controls this gap only through weak fringing fields, an inversion layer cannot connect reliably to the shadowed diffusion, introducing a large series resistance (or preventing normal strong-inversion conduction) and making electrical behavior depend on which terminal serves as source and which as drain. On the beam-facing side, the full $0.07\ \mu\mathrm{m}$ overlap remains, producing a larger overlap capacitance ($C_{GS}$ or $C_{GD}$) than on the shadowed side.

Practical remedies include splitting the implant into multiple steps with rotated wafer orientations (e.g., four $90^\circ$ quadrant rotations) so opposite gate edges receive equal exposure, orienting the tilt parallel to the gate width rather than along the channel, using thinner polysilicon (or sidewall-spacer / LDD architectures tailored for tilted implants), and laying out matched transistors with the same orientation.
