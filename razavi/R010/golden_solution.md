# Golden Solution - R010

## Reference answer

$V_{GS}=0.9\,\mathrm V$, $V_{DS}=0.5\,\mathrm V$ and $V_{SB}=1.0\,\mathrm V-V_X$. Let $\beta=\mu_n C_{ox}W/L$, with $\mu_n C_{ox}\simeq134.3\,\mu\mathrm{A/V^2}$ and unspecified $W/L$. The body effect gives
$$V_{OV}=V_{GS}-V_{TH},\qquad
V_{TH}=0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})
  \left(\sqrt{1.9\,\mathrm V-V_X}-\sqrt{0.9\,\mathrm V}\right).$$

On $0\le V_X\le1\,\mathrm V$, the square-law model gives $0<V_{OV}\le0.200\,\mathrm V<V_{DS}$, so the channel is saturated. The channel-length modulation factor is $1+\lambda V_{DS}=1.05$.
$$
\frac{I_X}{\beta}=\tfrac12 V_{OV}^2(1+\lambda V_{DS}),\qquad
\frac{g_m}{\beta}=V_{OV}(1+\lambda V_{DS}).
$$

Both curves rise with increasing slope. At $V_X=1\,\mathrm V$, the normalized values are $0.02100\,\mathrm{V^2}$ and $0.2100\,\mathrm V$. The plot uses the gate derivative $g_m$ at fixed drain and body bias. The current sweep slope is $g_{mb}$ in the channel model.

Above 1 V the source–body junction is forward-biased, and above 1.5 V the drain–body junction is also forward-biased. The dashed curves between 1 and 1.5 V extend the channel model conditional on negligible junction current. The supplied data leave the total drain current and its gate derivative undetermined at high body bias.

![Current and gate transconductance curves](/q/R010/solution-curves.svg)

## Grading notes

- +2 for both correct curves, the forward-bias thresholds and the limits of the channel model. Accept expressions scaled by $\beta$ or $W/L$. For quantitative checks, allow ±5% relative to the channel-model values. A qualitative sketch that neglects $\lambda$ earns full credit if the two shapes and boundaries are correct. It omits the constant factor of 1.05. Credit a correctly identified $g_{mb}$ as supporting work.
- +1 for correct main regions and trends with one numerical or model error.
- 0 for one curve or a partial sweep.
- −2 for an incorrect essential operating region, current direction or curve trend.
