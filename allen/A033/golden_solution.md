# Golden Solution - A033

## Reference answer

Any two of the following sources of error (the first two are the dominant fabrication errors in $C = \varepsilon A / t_{ox}$):

- Dielectric variation: insulator (oxide) thickness $t_{ox}$ and permittivity $\varepsilon$ vary across the wafer and from run to run, directly shifting the capacitance per unit area $\varepsilon / t_{ox}$.
- Plate-area (edge) variation: photolithography and etching (such as etch undercut and edge roughness) shift the edges of the defining plate from its drawn dimensions; this perimeter-dependent error is relatively larger for small capacitors.
- Fringing and parasitic capacitances: edge fringing fields and stray capacitances from the plates or leads to the substrate and nearby interconnects add capacitance not captured by the parallel-plate design formula.
- Voltage and temperature dependence: carrier depletion in polysilicon or well/diffusion plates (voltage coefficient) and temperature drift of permittivity/dimensions (temperature coefficient) shift capacitance under operating conditions.
- Mask misalignment: if overlap area is bounded by edges on two different mask layers rather than one enclosed plate, layer-to-layer misalignment alters the effective overlap area.

## Grading notes

+2: two valid, distinct sources with a brief explanation (oxide/dielectric thickness variation and area/edge variation are the expected pair; parasitic/fringing, voltage or temperature coefficient also count). +1: two sources named without explanation, or one well explained and one vague. 0: only one valid source. −2 (asserted as fact): sources that do not affect a capacitor's value presented as the main errors (e.g. "metal resistivity", "transistor threshold"), or the claim that capacitance is independent of oxide thickness.
