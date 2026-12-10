# Golden solution - R258

## Reference answer

Assume matched pairs ($M_1=M_2$ with $\beta_{12}$ and $M_3=M_4$ with $\beta_{34}$, where $\beta=\mu_n C_{ox}(W/L)$), fixed gate bias $V_b>V_{TH0}$, grounded bulks, default $V_{DD}=3\ \mathrm{V}$, $I_{REF}\ge0$, and neglect Table 2.1 channel-length modulation ($\lambda=0$) for the first-order sketch. With $M_3$ and $M_4$ saturated, $I_{out}=I_{REF}$ and the equal source voltages $V_A=V_B$ fall as the reference current rises. They satisfy

$$V_A+V_{TH}(V_A)=V_b-\sqrt{2I_{REF}/\beta_{34}}.$$

Here $V_{TH}(V_A)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+V_A}-\sqrt{2|\phi_F|})$ includes body effect with Table 2.1 values $V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$, and $2|\phi_F|=0.9\ \mathrm{V}$.

$$
V_X=
\begin{cases}
V_{TH0}+\sqrt{2I_{REF}/\beta_{12}},&V_A\ge\sqrt{2I_{REF}/\beta_{12}},\\
V_{TH0}+\dfrac{I_{REF}}{\beta_{12}V_A}+\dfrac{V_A}{2},&0<V_A<\sqrt{2I_{REF}/\beta_{12}}.
\end{cases}
$$

$V_X$ rises and steepens after the lower pair enters triode. The ideal $V_X$ diverges as $V_A\to0^+$. If a higher $V_b$ puts $M_4$ in triode, the source voltages may separate and the two stack equations must be solved separately. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) introduces only a small, cascode-attenuated second-order mismatch between $V_A$ and $V_B$ (and between $I_{out}$ and $I_{REF}$) without changing the qualitative shapes.

![Output current and all three node voltages for a low-voltage bias](/q/R258/solution-sweep.svg)

## Grading notes

- +2: Gives the unity current transfer, falling equal source voltages and the two $V_X$ regions for a saturated upper pair, including the lower-pair boundary. A correct high-bias analysis is optional.
- +1: Four curves correct but no breakpoint, body effect omitted, or a correct parametric analysis with the usual shapes unstated. Also give +1 for an otherwise correct case analysis contradicted by its own summary.
- 0: Two correct curves with the others missing or wrong, or gives a large current mismatch under the normal saturated-upper bias in the first-order $\lambda=0$ model (ignoring cascode shielding).
- -2 (asserted as fact): Gives rising source voltages with the upper pair saturated, constant output current independent of $I_{REF}$, linear $V_X$, unequal $V_A,V_B$ under the $\lambda=0$ model when both upper devices are saturated (ignoring cascode shielding; small second-order $\lambda\ne0$ differences are acceptable if explained), or misreads a gate connection.
