# Detailed solution - A030

A shunt capacitor works only if its impedance to ground stays small at the frequencies to be removed. Since both capacitors have the same capacitance per unit area, area is no longer a differentiator; compare the properties that set the high-frequency impedance and its stability: series resistance, voltage dependence and parasitics.

### Step 1 — What limits a shunt capacitor at high frequency

A real capacitor behaves approximately as its capacitance $C$ in series with an equivalent series resistance $R_s$:

$$
Z(j\omega)=R_s+\frac{1}{j\omega C},\qquad |Z|\to R_s\ \text{for}\ \omega\gg\frac{1}{R_sC}.
$$

Above the corner frequency $1/(2\pi R_sC)$ the impedance stops falling and levels off at $R_s$, so the capacitor no longer shunts effectively. A good high-frequency shunt needs a small $R_s$ (a high quality factor $Q=1/(\omega R_sC)$) and a capacitance that does not change with the node voltage.

### Step 2 — Series resistance

MiM capacitor (a): Both plates are metal, the bottom plate being Metal 4 itself and the top plate a dedicated metal layer contacted from Metal 5 (with low-resistance interconnect layers far above the substrate). The metal sheet resistance is a few tens of $\mathrm{m\Omega/\square}$ or less, so $R_s$ is very small and the capacitor keeps shunting up to very high frequencies.

Accumulation MOS capacitor (b): The top plate is polysilicon (typically silicided, a few to tens of $\Omega/\square$), while the bottom plate is the lightly doped n-well, with sheet resistance of the order of $1\ \mathrm{k\Omega/\square}$, reduced only partly by the thin electron accumulation layer under the gate oxide. Because the n-well is contacted only through the $\mathrm{n^+}$ diffusions at its edges (outside the polysilicon gate), current must flow laterally along the resistive well under the gate. This distributed resistance in series with $C$ sets a much higher floor on the impedance to ground at high frequency.

### Step 3 — Voltage dependence and parasitics

The MOS capacitor has its full gate-oxide capacitance only while the polysilicon-to-well voltage keeps the n-well surface accumulated. Signal swing or bias shifting toward depletion puts a depletion capacitance in series with the oxide capacitance and lowers $C$, making the shunt signal dependent. The MiM capacitance is nearly voltage independent (of the order of $50$ ppm/V).

Bottom-plate parasitics matter little here: in a grounded shunt, the plate with the larger parasitic capacitance to substrate—the Metal 4 bottom plate in (a), or the n-well with its large well-to-$\mathrm{p^-}$-substrate junction capacitance in (b)—can be tied directly to ground while the top plate connects to the internal signal node. That is why MOS capacitors are popular for grounded supply/node bypassing when chip area is the main concern, because their thin gate oxide normally gives a much higher capacitance per unit area. Under the stated equal capacitance per unit area, that advantage disappears.

### Step 4 — Conclusion

The MiM capacitor (a) is better suited for shunting high-frequency signals from the internal node to ground: its metal plates give a much lower series resistance so its impedance keeps falling to much higher frequencies, and its capacitance does not vary with the signal voltage. With equal capacitance per unit area, the accumulation MOS capacitor (b) offers no compensating benefit.
