# Golden Solution - R156

## Reference answer

Let $\Delta V=V_{in1}-V_{in2}$, $\Delta I=I_{D1}-I_{D2}$ and $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$. The two-device saturation solution applies because $|\Delta V|=50\ \mathrm{mV}<\sqrt{2I_{SS}/\beta}\approx386\ \mathrm{mV}$, the full-steering threshold.

$$
\begin{aligned}
\Delta I &= \frac{\beta}{2}\Delta V\sqrt{\frac{4I_{SS}}{\beta}-\Delta V^2}
           \approx 0.182\ \mathrm{mA},\\
I_{D1}&=\frac{I_{SS}+\Delta I}{2}\approx 0.591\ \mathrm{mA},\\
I_{D2}&=\frac{I_{SS}-\Delta I}{2}\approx 0.409\ \mathrm{mA}.
\end{aligned}
$$

## Grading notes

- +2 for 0.59 mA and 0.41 mA within $\pm2\%$, using the square-law large-signal relation or an equivalent exact solution.
- +1 for giving the small-signal estimate (0.592 mA and 0.408 mA) as the answer, or for a numerical slip within $\pm5\%$.
- 0 for the correct method with incorrect numerical results outside those criteria.
- −2 for asserting that 50 mV fully steers the tail current, giving a split from an incorrect relation such as $\Delta I=\beta\Delta V^2$, or giving currents whose sum differs from 1 mA.
