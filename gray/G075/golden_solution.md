# Golden solution — G075

## Reference answer

The required tail current is $I_{\text{TAIL}}\approx206\,\mu\mathrm A$. Use two matched NMOS devices, each with $W\approx20.6\,\mu\mathrm m$ and $L_{\text{drwn}}=1\,\mu\mathrm m$.

The two sources share the tail current, so $I_{d1}+I_{d2}=I_{\text{TAIL}}$. Let $k=k'_nW/L_{\text{eff}}$ and $\Delta I_d=I_{d1}-I_{d2}$. With enough drain voltage for the conducting devices to remain in saturation, the given square law gives
$$
\Delta I_d=\frac{k}{2}V_{id}\sqrt{\frac{4I_{\text{TAIL}}}{k}-V_{id}^2},
\qquad |V_{id}|\le\sqrt{\frac{2I_{\text{TAIL}}}{k}}.
$$
At the boundary one device reaches cutoff. Beyond it the other carries the full tail current, so the maximum positive $\Delta I_d$ is $I_{\text{TAIL}}$.

For the specified positive input, let $u=kV_{id}^2/(4I_{\text{TAIL}})$. Then $2\sqrt{u(1-u)}=0.85$ gives
$$
u=\frac{1-\sqrt{1-0.85^2}}{2}=0.23661,\qquad
\frac{k}{I_{\text{TAIL}}}=\frac{4u}{(0.2\,\mathrm V)^2}=23.66\,\mathrm{V^{-2}}.
$$
The root satisfies $u\le1/2$, the range of the transfer formula. At balance, $g_{m0}=\left.d\Delta I_d/dV_{id}\right|_{0}=\sqrt{kI_{\text{TAIL}}}=1.0\,\mathrm{mA/V}$. Thus $I_{\text{TAIL}}=g_{m0}/\sqrt{k/I_{\text{TAIL}}}\approx205.6\,\mu\mathrm A$ and $k=g_{m0}^2/I_{\text{TAIL}}\approx4.864\,\mathrm{mA/V^2}$.

With $L_{\text{eff}}=L_{\text{drwn}}-2L_d-X_d=0.82\,\mu\mathrm m$, the dimensions follow from
$$
\frac{W}{L_{\text{eff}}}=\frac{k}{k'_n}\approx25.07,\qquad
W=\frac{k}{k'_n}L_{\text{eff}}
\approx\frac{4.864\,\mathrm{mA/V^2}}{194\,\mu\mathrm{A/V^2}}(0.82\,\mu\mathrm m)
\approx20.6\,\mu\mathrm m.
$$

## Grading notes

- +2 for $I_{\text{TAIL}}$ in the range 200–212 µA and $W$ in the range 20–21 µm, or $W/L_{\text{eff}}\approx25$ with $L_{\text{eff}}=0.82\,\mu\mathrm m$, obtained using the correct large-signal characteristic and balance-point transconductance $g_{m0}=\sqrt{kI_{\text{TAIL}}}$. Award +2 for any design that meets both specifications with correct supporting calculations.
- +1 for the correct tail current and required aspect ratio but $W=25\,\mu\mathrm m$ from using $L_{\text{eff}}=1\,\mu\mathrm m$, or for one slip.
- 0 for a correct method with errors in both results, or when only one specification is met.
- −2 if the answer asserts as correct any of the following claims. The second specification can be evaluated with the small-signal relation $g_{m0}(0.2\,\mathrm V)=0.85I_{\text{TAIL}}$ (giving about 235 µA), the pair has $g_{m0}=\sqrt{2kI_{\text{TAIL}}}$, or the root $u>1/2$ applies.
