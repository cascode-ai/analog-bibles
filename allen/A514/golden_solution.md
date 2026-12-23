# Golden Solution - A514

## Reference answer

10001100.

Stage inputs (units of $V_{REF}$): 0.1 → 1; −0.8 → 0; −0.6 → 0; −0.2 → 0; 0.6 → 1; 0.2 → 1; −0.6 → 0; −0.2 → 0 (the next residue would be $V_8/V_{REF} = 0.6$).
Check: $V_{analog} = V_{REF}(\frac{1}{2} - \frac{1}{4} - \frac{1}{8} - \frac{1}{16} + \frac{1}{32} + \frac{1}{64} - \frac{1}{128} - \frac{1}{256}) = \frac{25}{256}V_{REF} = 0.09765625V_{REF}$ ($\approx 0.09766V_{REF}$), and $\frac{25}{256} + \frac{0.6}{256} = 0.09765625 + 0.00234375 = 0.1$ exactly.

## Grading notes

+2: 10001100 with the residues. +1: correct word without residues. 0: correct method with a slip in the last bits (e.g., 10001101). −2 (asserted as fact): a word from another algorithm (e.g., straight binary of 0.1, 00011001) or with the add/subtract rule reversed.
