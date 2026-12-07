# Golden Solution - R005

## Reference answer

In the square-law approximation, body bias shifts the curve through the threshold. In the plotted NMOS example, take $\beta=\mu_nC_{ox}W/L$ and neglect CLM. Table 2.1 then gives

$$
V_{TH}(V_{BS})=0.7\ \mathrm V+(0.45\ \mathrm{V^{1/2}})
\left[\sqrt{0.9\ \mathrm V-V_{BS}}-\sqrt{0.9\ \mathrm V}\right],
\qquad V_{SB}=-V_{BS}.
$$

$$
\frac{I_D}{\beta}=\begin{cases}
0,&u\le0,\\
u^2/2,&0<u\le V_{DS},\\
uV_{DS}-V_{DS}^2/2,&u>V_{DS},
\end{cases}\qquad u=V_{GS}-V_{TH}(V_{BS}).
$$

Thus the break points are $V_{GS}=V_{TH}(V_{BS})$ (cutoff → saturation) and $V_{GS}=V_{TH}(V_{BS})+V_{DS}$ (saturation → triode). For example:

| $V_{BS}$ (V) | $V_{TH}$ (V) | $V_{TH}+0.5\ \mathrm V$ (V) |
|---|---|---|
| 0 | 0.700 | 1.200 |
| −1 | 0.893 | 1.393 |
| −2 | 1.039 | 1.539 |
| −3 | 1.162 | 1.662 |

More negative $V_{BS}$ translates each curve to the right; equal 1-V body-bias steps give shrinking shifts of about 0.193, 0.146 and 0.122 V. Above the second boundary the slope of the actual current $I_D$ is $\beta V_{DS}$. The plots choose fixed $V_{DS}=3$ V and 0.5 V; the former has no triode segment over the plotted gate range. Positive $V_{BS}$ lowers threshold but forward-biases the source–bulk junction, limiting this model.

The chosen $V_{DS}$ and $V_{BS}$ values illustrate one NMOS family. For a PMOS, reverse source–body bias means $V_{BS}=V_B-V_S>0$. It raises $|V_{TH}|$, so an $|I_D|$ versus $V_{SG}$ magnitude plot shifts toward larger $V_{SG}$. The two boundaries in that convention are $V_{SG}=|V_{TH}|$ and $V_{SG}=|V_{TH}|+V_{SD}$. The NMOS example uses $\lambda=0$ and the resulting horizontal translations apply to that model.

![Solution curves with axes, regions, boundaries and key values](/q/R005/solution-curves.svg)

## Grading notes

+2: Show the threshold and saturation-to-triode boundaries for the stated polarity and biases and sketch the appropriate curve family. Show how the threshold changes with reverse body bias. The latter boundary may lie outside the plotted sweep. Accept consistent magnitude or signed conventions and a clearly stated approximation or first-order CLM model. Example bias values and numerical thresholds are optional.
 
+1: Correct main trend with one missing boundary or unclear model convention.

0: One correct boundary with an incomplete curve family.

−2: Incorrect working regions, threshold dependence or branch shapes.
