# Golden solution - R258

## Reference answer

With $M_3$ and $M_4$ saturated, $I_{out}=I_{REF}$ and the equal source voltages $V_A=V_B$ fall as the reference current rises. They satisfy

$$V_A+V_{TH}(V_A)=V_b-\sqrt{2I_{REF}/\beta_{34}}.$$

Here $V_{TH}(V_A)$ includes body effect, and $\beta_{12}$ and $\beta_{34}$ are $\mu_n C_{ox}(W/L)$ for the lower and upper pairs.

$$
V_X=
\begin{cases}
V_{TH0}+\sqrt{2I_{REF}/\beta_{12}},&V_A\ge\sqrt{2I_{REF}/\beta_{12}},\\
V_{TH0}+\dfrac{I_{REF}}{\beta_{12}V_A}+\dfrac{V_A}{2},&0<V_A<\sqrt{2I_{REF}/\beta_{12}}.
\end{cases}
$$

$V_X$ rises and steepens after the lower pair enters triode. The ideal $V_X$ diverges as $V_A\to0^+$. If a higher $V_b$ puts $M_4$ in triode, the source voltages may separate and the two stack equations must be solved separately.

![Output current and all three node voltages for a low-voltage bias](/q/R258/solution-sweep.svg)

## Grading notes

- +2: Gives the unity current transfer, falling equal source voltages and the two $V_X$ regions for a saturated upper pair, including the lower-pair boundary. A correct high-bias analysis is optional.
- +1: Four curves correct but no breakpoint, body effect omitted, or a correct parametric analysis with the usual shapes unstated. Also give +1 for an otherwise correct case analysis contradicted by its own summary.
- 0: Two correct curves with the others missing or wrong, or gives a current mismatch under the normal saturated-upper bias.
- -2 (asserted as fact): Gives rising source voltages with the upper pair saturated, constant output current independent of $I_{REF}$, linear $V_X$, unequal $V_A,V_B$ when both upper devices are saturated, or misreads a gate connection.
