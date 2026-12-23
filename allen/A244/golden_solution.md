# Golden Solution - A244

## Reference answer

Add two voltage-controlled voltage sources (VCVS) in series with an input of the ideal op amp—conveniently next to $V_{OS}$ and $v_1/\mathrm{CMRR}$ on the inverting ($v_2$) branch of [Fig. 1], with the same polarity (`+` on the left toward $v_2$, `−` on the right toward the ideal op amp)—of values $v_{dd}/\mathrm{PSRR}^+$ and $v_{ss}/\mathrm{PSRR}^-$, where $v_{dd}$ and $v_{ss}$ (denoted $V_{dd}$ and $V_{ss}$ in the problem statement) are the small-signal variations of $V_{DD}$ and $V_{SS}$. (If placed in series with the noninverting $v_1$ branch instead, reverse the polarity to `−` left / `+` right for the same positive output sign.)

![Modified nonideal op-amp model incorporating PSRR+ and PSRR- as input-referred voltage-controlled voltage sources in series with the inverting input](/q/A244/solution-01.svg)

- With the signal inputs grounded ($v_1 = v_2 = 0$), $v_{ss} = 0$, ideal zero-impedance input sources, unloaded output (no drop across $R_{out}$), and DC offset/noise/bias currents neglected, KVL gives $v_+ = 0$ and $v_- = -v_{dd}/\mathrm{PSRR}^+$, so $v_{id} = v_+ - v_- = v_{dd}/\mathrm{PSRR}^+$ and $v_{out} = A_v v_{dd}/\mathrm{PSRR}^+$. Thus $v_{out}/v_{dd} = A_v/\mathrm{PSRR}^+ = A_{dd}$, reproducing the supply gain implied by $\mathrm{PSRR}^+ = A_v/A_{dd}$; likewise $v_{out}/v_{ss} = A_v/\mathrm{PSRR}^- = A_{ss}$ for $v_{ss}$.
- The two sources are input-referred, like $V_{OS}$ and $v_1/\mathrm{CMRR}$. Reversing a source's polarity (or carrying the sign in $\mathrm{PSRR}^\pm$) accounts for a negative supply gain, and for frequency-dependent rejection with open-loop gain $A_v(s)$ the sources become $v_{dd}/\mathrm{PSRR}^+(s)$ and $v_{ss}/\mathrm{PSRR}^-(s)$.
- By superposition (ideal voltage inputs, unloaded output, noise and bias currents omitted, with the $v_1/\mathrm{CMRR}$ approximation): $v_{out} \approx A_v\left[v_1 - v_2 + \dfrac{v_1}{\mathrm{CMRR}} + V_{OS} + \dfrac{v_{dd}}{\mathrm{PSRR}^+} + \dfrac{v_{ss}}{\mathrm{PSRR}^-}\right]$.

(Equivalently, output-referred sources $A_{dd}v_{dd} = (A_v/\mathrm{PSRR}^+)v_{dd}$ and $A_{ss}v_{ss} = (A_v/\mathrm{PSRR}^-)v_{ss}$ can be placed in series with the ideal op amp's output before $R_{out}$, preserving equivalence under both loading and feedback, though the input-referred form matches the structure of [Fig. 1].)

## Grading notes

+2: two supply-controlled voltage sources $v_{dd}/\mathrm{PSRR}^+$ and $v_{ss}/\mathrm{PSRR}^-$ (or $V_{dd}/\mathrm{PSRR}^+(s)$, $V_{ss}/\mathrm{PSRR}^-(s)$) placed in series with an input (or an equivalent output-referred pair $A_v v_{dd}/\mathrm{PSRR}^+$, $A_v v_{ss}/\mathrm{PSRR}^-$ in series with the ideal op amp output before $R_{out}$), with a check that this reproduces the PSRR definition. +1: correct placement and scaling but only one supply treated, or both supplies stated without verifying against the definition. 0: idea of a supply-dependent source without specifying the correct $1/\mathrm{PSRR}^\pm$ scaling (other than explicitly asserting the inverted scaling below). −2 (asserted as fact): source value $v_{dd}\cdot\mathrm{PSRR}$ (inverted scaling), or modeling PSRR by changing $R_{out}$ or $R_{id}$.
