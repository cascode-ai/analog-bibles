# Reference answer - R021

## Reference answer

For $0\le V_{in}\le1\,\mathrm V$, the source is at 1 V and the gate at 2 V. Thus $V_{GS}=1\,\mathrm V$, $V_{SB}=1\,\mathrm V-V_{in}$ and $V_{DS}=V_{out}-1\,\mathrm V$. Use Table 2.1, $\beta=\mu_nC_{ox}W/L$, and $\lambda=0.1\,\mathrm{V^{-1}}$. Body effect lowers $V_{TH}$ from 0.893 V to 0.700 V, increasing $V_{OV}=V_{GS}-V_{TH}$.

$$\frac{3\,\mathrm V-V_{out}}{R_1}=
\begin{cases}
\dfrac{\beta}{2}V_{OV}^2(1+\lambda V_{DS}), & V_{DS}\ge V_{OV},\\
\beta\left(V_{OV}V_{DS}-\dfrac{V_{DS}^2}{2}\right)(1+\lambda V_{DS}), & 0<V_{DS}<V_{OV}.
\end{cases}$$

The output falls. At $V_{in}=0$ and 1 V the saturation limits on $\beta R_1$ are 329.6 and $36.68\,\mathrm{V^{-1}}$, respectively. For $\beta R_1=10\,\mathrm{V^{-1}}$, the corresponding outputs are 2.932 and 2.483 V.

Above $V_{in}=1\,\mathrm V$ the source–body junction is forward-biased. The drain–body junction is reverse-biased while $V_{in}<V_{out}$ and forward-biased when $V_{in}>V_{out}$. Collector current can pull the output down, while forward current into the output can pull it up. Junction data are needed to draw this part quantitatively.

![Transfer curves](/q/R021/solution-vout.svg)

## Grading notes

+2: Correct terminal voltages, body effect, load equation, region check, falling sketch and junction limit. Accept coherent hand sketches with stated $\lambda=0$ or the usual triode law without the modulation factor.

+1: Correct trend with one condition, equation or plot element missing.

0: Partial terminal or junction reasoning, with no consistent transfer sketch.

−2: Treat $V_{in}$ as the gate input, claim a load-independent output, or assert an unconditional full-range curve.
