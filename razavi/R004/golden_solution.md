# Golden Solution - R004

## Reference answer

For an NMOS at a chosen body bias and fixed $V_{DS}>0$, define $\beta=\mu_nC_{ox}(W/L)$ and use the corresponding $V_{TH}$. The square-law model without CLM gives
$$
I_D=\begin{cases}
0,&V_{GS}\le V_{TH},\\
\tfrac12\beta(V_{GS}-V_{TH})^2,&V_{TH}<V_{GS}\le V_{TH}+V_{DS},\\
\beta[(V_{GS}-V_{TH})V_{DS}-\tfrac12V_{DS}^2],&V_{GS}>V_{TH}+V_{DS}.
\end{cases}
$$
The region order as $V_{GS}$ increases is cutoff → saturation → triode. Turn-on occurs at $V_{GS}=V_{TH}$. The saturation condition $V_{DS}\ge V_{GS}-V_{TH}$ places the second boundary at $V_{GS}=V_{TH}+V_{DS}$.

All curves follow the same saturation parabola, then leave it along straight triode lines with slopes $\beta V_{DS}$. At the second boundary, both branches give $I_D=\beta V_{DS}^2/2$ and slope $\beta V_{DS}$, so the join is tangent, not a kink. Larger $V_{DS}$ extends the parabolic segment and gives a steeper line; its curve is never lower than a smaller-$V_{DS}$ curve.

The plotted 0–3 V gate sweep uses a zero-body-bias NMOS, with $V_{TH}=0.7$ V.

| $V_{DS}$ (V) | Second boundary $V_{GS}$ (V) | Boundary $I_D/\beta$ (V²) |
|---|---|---|
| 0.2 | 0.9 | 0.020 |
| 0.5 | 1.2 | 0.125 |
| 1.0 | 1.7 | 0.500 |

For a PMOS, use $V_{SG}$, $V_{SD}>0$ and $|V_{TH}|$ in the same magnitude relations. The signed PMOS drain current is negative when current entering the drain is positive. The plotted NMOS family uses $\lambda=0$. A nonzero Table 2.1 $\lambda$ changes the saturation magnitude and may separate the saturation branches.

![Transfer curve family with turn-on and saturation-to-triode boundaries](/q/R004/solution-curves.svg)

The vertical axis is normalized because $\beta$ is not specified. For $V_{DS}\ge2.3$ V, the conducting part of the plotted 0–3 V sweep is entirely saturated. For $V_{DS}=0$, $I_D=0$ for every gate voltage.

## Grading notes

+2: Show the threshold and saturation-to-triode boundaries for the stated polarity and biases and sketch the appropriate curve family. The latter boundary may lie outside the plotted sweep. Accept consistent magnitude or signed conventions and a clearly stated approximation or first-order CLM model. Example bias values and numerical thresholds are optional.
 
+1: Correct main trend with one missing boundary or unclear model convention.

0: One correct boundary with an incomplete curve family.

−2: Incorrect working regions, threshold dependence or branch shapes.
