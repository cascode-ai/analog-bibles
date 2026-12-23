# Golden Solution - A508

## Reference answer

10101001.

Stage inputs $V_{i-1}/V_{REF}$ (and voltages for $V_{REF} = 5\text{ V}$) with bits: $V_0/V_{REF} = 0.3215$ (1.6075 V) → 1; $V_1/V_{REF} = -0.357$ (−1.785 V) → 0; $V_2/V_{REF} = 0.286$ (1.430 V) → 1; $V_3/V_{REF} = -0.428$ (−2.140 V) → 0; $V_4/V_{REF} = 0.144$ (0.720 V) → 1; $V_5/V_{REF} = -0.712$ (−3.560 V) → 0; $V_6/V_{REF} = -0.424$ (−2.120 V) → 0; $V_7/V_{REF} = 0.152$ (0.760 V) → 1 (the next residue would be $V_8/V_{REF} = -0.696$, or −3.480 V).

Check: $V_{analog} = V_{REF}\sum_{i=1}^{8} b_{i-1}2^{-i} = \frac{83}{256}V_{REF} = 0.32421875V_{REF} \approx 0.32422V_{REF}$ (1.621 V), and $\frac{83}{256} + \frac{-0.696}{256} = 0.3215$ exactly; the difference from the input $0.3215V_{REF}$ (1.6075 V) is $0.00272V_{REF}$ (0.0136 V), within $\frac{1}{2}\text{ LSB} = V_{REF}/2^8 = 0.00391V_{REF}$ (1 LSB $= 2V_{REF}/2^8 = 0.00781V_{REF}$).

## Grading notes

+2: 10101001 with the residues (±0.002 $V_{REF}$, or ±0.01 V). +1: correct word without residues, or a displayed-value slip that changes no bit. 0: correct method with one arithmetic slip changing a later bit. −2 (asserted as fact): a word from another algorithm (e.g., straight binary of 0.3215, 01010010) or with the add/subtract rule reversed.
