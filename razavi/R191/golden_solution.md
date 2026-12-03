# Golden solution - R191

## Reference answer

The differential transfer is inverting and odd about $V_{in1}=1.5\ \mathrm{V}$. With the tail and PMOS current sources saturated at balance, each diode carries $I_{SS}/2-I_P$. The slope per volt of $V_{in1}-V_{in2}$ is $-g_{m1}/g_{m3}$, with $g_{m3}=\sqrt{2\beta_p(I_{SS}/2-I_P)}$.

Let $B_D=V_{DD}-|V_{THP}|$ and $B_P=V_{b1}+|V_{THP}|$. If $B_P>B_D$, as drawn in the example, the weaker-side diode turns off at $|I_{D1}-I_{D2}|=I_{SS}-2I_P$. Its output steps across $B_P-B_D$ in the ideal model and then tends toward $V_{DD}$ as the PMOS source enters triode. If $B_P\le B_D$, the cutoff has no finite step and the detailed shape follows the applicable load regions.

With full steering and adequate headroom, the off side sits at $V_{DD}$, and the conducting side sits at $B_D-\sqrt{2(I_{SS}-I_P)/\beta_p}$. Thus $V_{out}=\pm[|V_{THP}|+\sqrt{2(I_{SS}-I_P)/\beta_p}]$, positive at low $V_{in1}$.

![Differential transfer and magnified diode cutoff transitions](/q/R191/solution-vout.svg)

## Grading notes

- +2: Inverting curve centred at equal inputs, centre slope $-g_{m1}/g_{m3}$ using the reduced diode current, and correct cutoff behaviour and end levels. In the nominal step case, identifies cutoff when the current imbalance reaches $I_{SS}-2I_P$ and the subsequent rise of the weak-side node toward $V_{DD}$.
- +1: Correct central region and ends, with the diode cutoff transition omitted.
- 0: Plain diode-load curve, for example with ends at $\pm\sqrt{2I_{SS}/\beta_p}$, and no role for $M_5$ or $M_6$.
- -2 (asserted as fact): A non-inverting curve, a gain of $g_{m1}(r_{O1}\parallel r_{O5})$ from treating the two PMOS devices as the sole loads, or a $2.2\ \mathrm{V}$ high-side ceiling.
