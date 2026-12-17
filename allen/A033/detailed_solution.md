# Detailed solution - A033

Start from the first-order parallel-plate expression for an integrated CMOS capacitor, $C = \varepsilon A / t_{ox}$, where $\varepsilon$ is the dielectric permittivity, $t_{ox}$ is the dielectric thickness, and $A$ is the effective plate overlap area. Every factor in this equation is subject to fabrication tolerances, and physical effects omitted by the ideal parallel-plate model introduce additional deviations.

### Step 1 — Dielectric variation (first main source)

The insulator thickness $t_{ox}$ and permittivity $\varepsilon$ vary across a wafer (oxide thickness gradients) and from run to run because oxidation or deposition rates, temperature profiles, and film composition cannot be reproduced with zero tolerance. Both quantities directly alter the unit-area capacitance $C' = \varepsilon / t_{ox}$, scaling the entire capacitor value by the same relative percentage (typically accounting for most of the $\pm 10\%\text{–}20\%$ absolute process tolerance).

### Step 2 — Plate-area and edge variation (second main source)

The fabricated plate area $A$ equals the drawn layout area only to first order. Photolithography exposure variations, etch undercut (over-etching), and line-edge roughness shift every edge of the smaller (area-defining) plate. For a rectangular plate of drawn dimensions $W \times L$ experiencing an inward edge shift (undercut) $\Delta$ on each side ($|\Delta| \ll W, L$), the actual area is

$$
A_{\text{actual}} = (W - 2\Delta)(L - 2\Delta) \approx WL - 2\Delta(W + L).
$$

Because the area error $-2\Delta(W + L)$ is proportional to the perimeter $2(W + L)$, its fractional impact is larger for small capacitors. (This is why precision matched capacitor arrays are built from identical unit cells that share the same perimeter-to-area ratio.)

### Step 3 — Additional error sources

- Fringing and parasitic capacitance: Non-uniform fringing electric fields around the plate perimeter, together with stray capacitances from the plates and routing leads to the substrate or adjacent interconnects, add capacitance beyond the ideal parallel-plate estimate $\varepsilon A / t_{ox}$.
- Voltage and temperature coefficients: Semiconducting plates (such as polysilicon, diffusion, or n-well plates) form thin depletion layers whose width varies with applied bias voltage, while permittivity and physical dimensions drift with temperature, making $C$ depend on operating bias and temperature.
- Mask misalignment: If the overlap area is bounded by edges from two separate mask layers rather than having the bottom plate completely enclose the top plate, layer-to-layer alignment error changes the overlap area $A$.

Stating and briefly explaining any two of the mechanisms above satisfies the problem; Steps 1 and 2 (dielectric thickness/permittivity variation and lithographic/etch area variation) are the two primary CMOS fabrication error sources.
