# Golden Solution - R256

## Reference answer

Let $V_{GS}(I)=V_{TH0}+\sqrt{2I/\beta}$ and let $V_{TH3}(x)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+x}-\sqrt{2|\phi_F|})$ be the threshold of $M_3$.

- With $M_3$ on, $I=I_{D2}=I_{D1}$ and $V_X=V_{GS}(I)$, $V_Y=V_{DD}-R_1I$. The equation for $I$ is $I=I_{REF}+\beta[V_Y-V_X-V_{TH3}(V_X)]^2/2$. At zero reference current the loop still conducts.
- $M_3$ cuts off when $V_{DD}-R_1I_{REF}=V_{GS}(I_{REF})+V_{TH3}(V_{GS}(I_{REF}))$. Then $V_X=V_{GS}(I_{REF})$ and $V_Y=V_{DD}-R_1I_{REF}$ until $V_Y=V_X-V_{TH0}$.
- In triode, $V_X=V_{GS}(I_{REF})$ still holds. Solve $(V_{DD}-V_Y)/R_1=\beta[(V_X-V_{TH0})V_Y-V_Y^2/2]$ for $0\le V_Y<V_X-V_{TH0}$. The ideal-model $V_Y$ then decreases toward zero.

![Piecewise node voltage curves V_X and V_Y](/q/R256/solution-node-voltages.svg)

## Grading notes

- +2: Self-biased conduction through $M_3$ at small $I_{REF}$ with $V_Y=V_X+V_{GS3}$, finite $M_3$ cutoff, the mirror expressions after cutoff, and the large-current triode region of $M_1$.
- +1: Both $M_3$ on and off regions identified, but the triode limit or cutoff characterization missing.
- 0: Only the $M_3$-off mirror line given and $M_3$ assumed off throughout.
- -2 (if asserted as fact): $M_3$ conducts at large $I_{REF}$ and pulls X toward $V_{DD}$, $V_Y$ rises with $I_{REF}$, or $M_3$ is treated as a PMOS or diode load.
