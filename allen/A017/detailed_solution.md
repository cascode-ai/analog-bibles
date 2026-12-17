# Detailed solution - A017

The question asks whether the step sequence of Section 2.1 can place a heavy $\mathrm{n}^+$ or $\mathrm{p}^+$ diffusion in silicon that ends up beneath thin gate oxide and polysilicon. We trace which implants reach a silicon region covered by polysilicon before and after polysilicon deposition.

### Step 1 — Implants before polysilicon deposition

Prior to polysilicon deposition, the given flow includes only the n-well and p-well implants (with drive-in), the STI sequence with field implants, and thin gate-oxide growth. Those implants use relatively light doses tailored for well doping and field isolation. Because no heavy source/drain-level implant occurs before the thin gate oxide is grown and covered by polysilicon, the silicon under a future polysilicon feature is still lightly doped when the polysilicon is deposited.

### Step 2 — Implants after polysilicon patterning

All higher-dose active-area implants come after polysilicon deposition, patterning, and etching: first the $\mathrm{n}^-$ and $\mathrm{p}^-$ LDD implants, then nitride sidewall spacer formation, and finally the masked heavy $\mathrm{n}^+$ and $\mathrm{p}^+$ source/drain implants. In a silicon-gate CMOS process, the patterned polysilicon lines and their nitride spacers act as a self-aligned implant mask that blocks these implanted ions from reaching the silicon underneath. Consequently, heavily doped diffusions form only in the exposed active regions beside the polysilicon, while silicon covered by polysilicon is shielded from every heavy dose.

### Step 3 — Conclusion

No. With the given process flow, any silicon located under thin gate oxide and polysilicon remains a lightly doped channel or well region set only by the well and field implants. One can form a thin-oxide structure with polysilicon on top—for instance, an accumulation-mode MOS capacitor using polysilicon over an n-well—but its bottom plate is lightly doped well silicon rather than a heavily doped diffusion.

Lateral outdiffusion of the LDD and source/drain dopants during annealing does extend a narrow heavily doped sliver slightly under each polysilicon edge (the gate–source/drain overlap), yet that is merely a small edge parasitic rather than an area poly-over-diffusion structure.

### Step 4 — Process modification required

To fabricate polysilicon over a heavily doped diffusion separated by a thin oxide (such as a linear poly-over-diffusion capacitor with a low-resistance bottom plate), the process would have to add a dedicated mask and a heavy implant prior to polysilicon deposition—either before growing the thin oxide or implanted through the thin oxide. Because Section 2.1's baseline CMOS flow lacks that step, the structure cannot be created.
