# Golden Solution - A017

## Reference answer

No. In this flow the heavy ($\mathrm{n}^+/\mathrm{p}^+$) source/drain doping is implanted only after the polysilicon has been deposited and patterned, and the polysilicon (together with its nitride sidewall spacers) acts as an implant mask blocking the ions, so the silicon under any polysilicon never receives a heavy dose. The gate is self-aligned: heavily doped diffusions form only beside the polysilicon, never under it.

- The only silicon beneath thin gate oxide and polysilicon is the channel/well region, doped only by the light well and field implants (for example, an accumulation-mode capacitor of polysilicon over an n-well has a lightly doped bottom plate).
- Lateral spread of the LDD and source/drain dopants places a narrow heavily doped sliver under each gate edge (gate overlap), which is only a small edge parasitic rather than a usable poly-over-diffusion structure.
- Creating polysilicon over a heavily doped diffusion separated by thin oxide (such as a poly-to-diffusion capacitor with a low-resistance bottom plate) requires an extra mask and a heavy implant performed before polysilicon deposition (before or through the thin oxide), which Section 2.1's flow does not include.

## Grading notes

+2: "no", because the source/drain (heavy) implant comes after the polysilicon is defined and the polysilicon blocks it (self-aligned gate), with the remark that an extra implant step before the poly would be needed. Mentioning the small overlap under the gate edges is a plus, not required. +1: correct conclusion with the reason only partly stated (e.g. "poly masks the implant" without noting the order of the steps). 0: an answer that says it depends on adding a step without committing, but gives the correct mechanism. −2 (asserted as fact): "yes, the n⁺ implant can be placed under the poly in this flow", or "yes, the n-well under the poly is a heavily doped diffusion".
