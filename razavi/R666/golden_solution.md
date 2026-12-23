# Golden Solution - R666

## Reference answer

All capacitors must be scaled up by a factor of 4.
- $kT/C$ noise: $\overline{v_n^2} = kT/C$, so $v_{n,rms} = \sqrt{kT/C}$ (for a switched-capacitor amplifier, total output $kT/C$-type noise scales as $\overline{v_{n,out}^2} \propto kT/C$ when all capacitors scale uniformly).
- Halving $v_{n,rms}$ requires reducing $\overline{v_n^2}$ by a factor of 4, hence $C \times 4$ (sampling, feedback, and load capacitors alike). Their ratios, and hence the closed-loop gain and feedback factor, are preserved.

## Grading notes

- +2: All capacitors scaled up by $4\times$ ($C \times 4$), derived from $\overline{v_n^2} = kT/C$ (or $v_{n,rms} = \sqrt{kT/C}$) and the requirement that the rms noise voltage be halved.
- +1: Correct $C \times 4$ scaling with thin or incomplete reasoning.
- 0: Correct $kT/C$ relation ($\overline{v_n^2} = kT/C$ or $v_{n,rms} = \sqrt{kT/C}$) written explicitly, with the right scaling direction (capacitance increased), but an algebraic/arithmetic slip in the factor (e.g., $C \times 2$ or $C \times \sqrt{2}$).
- -2 (asserted as fact): $C \times 2$ or $C \times \sqrt{2}$ asserted without the correct $kT/C$ relation (e.g., treating rms noise voltage as $\propto 1/C$, a wrong noise model), or asserting that capacitors should be reduced (e.g., $C / 2$ or $C / 4$).
