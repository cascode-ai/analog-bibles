# Golden Solution - A507

## Reference answer

111001.

Stage inputs $V_{i-1}/V_{REF}$ (and voltages for $V_{REF} = 5\text{ V}$) with bits:
- $V_0/V_{REF} = 0.8$ (4 V) $> 0$ → 1; $V_1/V_{REF} = 1.6 - 1 = 0.6$ (3 V) → 1; $V_2/V_{REF} = 1.2 - 1 = 0.2$ (1 V) → 1; $V_3/V_{REF} = 0.4 - 1 = -0.6$ (−3 V) → 0; $V_4/V_{REF} = -1.2 + 1 = -0.2$ (−1 V) → 0; $V_5/V_{REF} = -0.4 + 1 = 0.6$ (3 V) → 1 (the next residue would be $V_6/V_{REF} = 1.2 - 1 = 0.2$, or 1 V).
- Check: $V_{analog} = V_{REF}\sum_{i=1}^{6} b_{i-1}2^{-i} = V_{REF}\left(\frac{1}{2} + \frac{1}{4} + \frac{1}{8} - \frac{1}{16} - \frac{1}{32} + \frac{1}{64}\right) = \frac{51}{64}V_{REF} = 0.796875V_{REF} = 3.984375\text{ V} \approx 3.984\text{ V}$, and $\frac{51}{64} + \frac{0.2}{64} = 0.8$ exactly; the difference from the $0.8V_{REF}$ (4 V) input is $0.003125V_{REF}$ ($0.015625\text{ V}$), well within $\frac{1}{2}\text{ LSB} = V_{REF}/2^6 = 0.015625V_{REF} = 0.078125\text{ V}$ (where $1\text{ LSB} = 2V_{REF}/2^6 = V_{REF}/32 = 0.03125V_{REF} = 0.15625\text{ V}$).

## Grading notes

+2: 111001 with the stage-by-stage residues (in units of $V_{REF}$ or in volts). +1: correct word with no residues shown, or residues with a transcription slip that does not change any bit. 0: correct method with one arithmetic slip that changes a later bit. −2 (asserted as fact): a word from a different algorithm (e.g., the straight binary code of 0.8, 110011) or with the add/subtract rule reversed.
