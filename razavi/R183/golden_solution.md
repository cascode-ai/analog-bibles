# Golden solution - R183

## Reference answer

Define $V_{out}=V_X-V_Y$ (left minus right output) and take the complementary differential sweep $V_{in2}=V_{DD}-V_{in1}$ as $V_{in1}$ varies from $0$ to $V_{DD}$. Let $I_{SS}$ be the saturated tail current of $M_5$ and $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$. For the nominal bias $2I_P=I_{SS}$, the symmetric sketch has a steep inverting transition at $V_{in1}=V_{DD}/2$ and opposite end levels. Here $I_P$ is the saturated current of each source-degenerated PMOS load under the ideal square-law model ($\lambda=0$, $\gamma=0$):

$$I_P=\tfrac12\beta_p(V_{DD}-R_1 I_P-V_{b2}-|V_{THP}|)^2.$$

At the low-input end $M_1$ is off, $V_X=V_{DD}$, and the other branch pulls $V_Y$ low with $M_2$ and $M_5$ in triode. The opposite end follows by symmetry. After $M_1$ turns on, the left output falls and the right output rises.

With finite output resistances at a saturated balance point (neglecting body effect), the differential-input gain is $-g_{m1}\{r_{O1}\parallel[R_1+r_{O3}(1+g_{m3}R_1)]\}$, producing a steep but continuous transition. In the idealized square-law model ($\lambda=0$, $\gamma=0$) adopted for the DC plot, infinite output resistances make equal saturated branch currents compatible with a range of admissible output voltages. The graph shows that range and one admissible sketch with a vertical transition at balance. The symmetric value there is zero.

If $2I_P\ne I_{SS}$, the current mismatch changes the operating regions and the central gain. The nominal graph uses illustrative device and bias values.

![Nominal differential transfer and admissible range of the ideal model](/q/R183/solution-vout.svg)

## Grading notes

- +2: High-gain inverting transition near equal inputs for nominal bias (accept the mirror sign if the student explicitly defines $V_{out}=V_Y-V_X$), with the off-side output at $V_{DD}$ and the other output pulled low because the load cannot source $I_{SS}$. Connects the steep transition to the high output resistance. A correct comparison of the bias cases including the nominal case also earns full credit.
- +1: Correct high-gain shape with incorrect end levels, such as $\pm I_{SS}R_1$ for nominal bias, or a correct analysis restricted to a stated non-nominal bias.
- 0: Correct polarity with an unexplained moderate-gain S-curve. Zero at equal inputs is correct for the symmetric solution.
- -2 (asserted as fact): Uses $g_{m1}R_1$ because $R_1$ is treated as the drain load, treats $M_3$ and $M_4$ as diode-connected, gives a non-inverting curve under the defined polarity $V_{out}=V_X-V_Y$, or limits the high output to $V_{DD}-|V_{THP}|$.
