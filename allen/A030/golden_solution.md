# Golden Solution - A030

## Reference answer

The MiM capacitor (a) is best suited. With equal capacitance per unit area removing the usual area advantage of the MOS capacitor, high-frequency shunting to ground ($Z(j\omega) = R_s + 1/(j\omega C)$) is governed by equivalent series resistance $R_s$ and capacitance stability:

- Series resistance (primary reason): both MiM plates are metal, giving a very small $R_s$ (high $Q = 1/(\omega R_s C)$) so $|Z|$ stays low up to very high frequencies. In the accumulation MOS capacitor (b), the bottom plate is a lightly doped n-well ($\sim 1\ \mathrm{k\Omega/\square}$, only partly lowered by the surface accumulation layer) contacted only through edge $\mathrm{n^+}$ diffusions; this lateral distributed resistance sets a high-frequency impedance floor.
- Voltage dependence: the MOS capacitor keeps its full oxide capacitance only while the polysilicon-to-well bias maintains surface accumulation; signal swings toward depletion reduce $C$. The MiM capacitance is nearly voltage independent ($\sim 50$ ppm/V).
- Bottom-plate parasitics: because one terminal is grounded, the plate with the larger parasitic (Metal 4 bottom plate in (a), or the n-well-to-substrate junction in (b)) can be tied to ground in either case, giving (b) no compensating advantage here.

## Grading notes

+2: chooses the MiM capacitor (a) and justifies it mainly by the low series resistance (high $Q$) of the metal plates versus the resistive n-well bottom plate of (b); the bias/voltage dependence of (b) and the parasitic argument are pluses. +1: MiM chosen with a correct but secondary reason only (voltage coefficient, linearity) and no mention of series resistance. 0: (b) chosen on the correct observation that its large bottom-plate parasitic is harmless when the n-well is grounded, without weighing the n-well series resistance; or MiM chosen with no valid reason. −2 (asserted as fact): (b) chosen because it has higher capacitance per unit area (contradicting the stated assumption), or claims such as the MiM capacitor having a larger series resistance than the n-well plate.
