# Golden Solution - R167


**Model assumptions.** Define \(\beta=\mu_nC_{ox}(W/L)\). Use equal thresholds, an ideal tail current source, saturated square-law devices with sufficient drain headroom, and omit channel-length modulation in this hand model (\(\lambda=0\)).

## Reference answer

Let $\Delta V=V_{in1}-V_{in2}$ and $v=\Delta V/\sqrt{I_{SS}/\beta}$. With each conducting device obeying the saturation square law, the curves are

$$
I_{D1}=I_{SS}
\begin{cases}
0,& v\le-1,\\
(\sqrt{2}\,v+\sqrt{3-v^2})^2/9,& -1<v<\sqrt{2},\\
1,& v\ge\sqrt{2},
\end{cases}
\qquad I_{D2}=I_{SS}-I_{D1}.
$$

At zero differential input the overdrives are equal, so the widths set the split, $I_{D1}=I_{SS}/3$ and $I_{D2}=2I_{SS}/3$. Applying the square law to each device at $I_{SS}/2$ gives

$$
\Delta V_{\mathrm{eq}}
=\sqrt{\frac{2(I_{SS}/2)}{\beta}}
 -\sqrt{\frac{2(I_{SS}/2)}{2\beta}}
=\left(1-\frac{1}{\sqrt{2}}\right)\sqrt{\frac{I_{SS}}{\beta}}.
$$

![Normalized branch currents versus differential input](/q/R167/solution-steering.svg)

## Grading notes

Sketch and crossing value carry equal weight.

- +2 for a crossing at about $0.29\sqrt{I_{SS}/\beta}$ or an equivalent form such as $(\sqrt{2}-1)\sqrt{I_{SS}/(2\beta)}$, with $V_{in1}>V_{in2}$. The sketch shows $I_{D2}=2I_{D1}$ at zero input and complete steering at $-\sqrt{I_{SS}/\beta}$ and $+\sqrt{2I_{SS}/\beta}$, or clearly shows the asymmetric transition and the right-shifted crossing.
- +1 for the correct value and a roughly correct sketch, such as a symmetric shape shifted horizontally.
- 0 for only one part correct.
- −2 for asserting equal currents at zero input, a negative crossing, or $I_{D1}=2I_{D2}$ at zero input.
