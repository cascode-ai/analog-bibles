# Detailed solution — G075

The 85% specification sets the ratio of device strength to tail current. The transconductance at balance sets their product.

### Model and large-signal transfer

The two matched NMOS sources are tied to a common tail current sink of value $I_{\text{TAIL}}$. Define $V_{id}=V_{G1}-V_{G2}$, $\Delta I_d=I_{d1}-I_{d2}$, and $k=k'_nW/L_{\text{eff}}$ for each device. Neglect body effect and channel-length modulation as specified. Assume the drain voltages allow each conducting device to satisfy $V_{DS}\ge V_{GS}-V_t$, so the given saturation square law applies.

Let $v_i=V_{GSi}-V_t$ be the overdrive of device $i$. When both devices conduct, they have $v_1,v_2\ge0$, including the boundary at which one reaches cutoff. By the square law, current conservation at the common source, and cancellation of the common source voltage and threshold in the gate-voltage difference,
$$
I_{di}=\frac{k}{2}v_i^2,\qquad
\frac{k}{2}(v_1^2+v_2^2)=I_{\text{TAIL}},\qquad
v_1-v_2=V_{id}.
$$
Use $(v_1+v_2)^2=2(v_1^2+v_2^2)-(v_1-v_2)^2$ to find the sum of the overdrives. Taking the nonnegative square root and factoring the difference of the squared overdrives gives
$$
v_1+v_2=\sqrt{\frac{4I_{\text{TAIL}}}{k}-V_{id}^2},\qquad
\Delta I_d=\frac{k}{2}(v_1-v_2)(v_1+v_2)
=\frac{k}{2}V_{id}\sqrt{\frac{4I_{\text{TAIL}}}{k}-V_{id}^2}.
$$
Both overdrives are nonnegative when $v_1+v_2\ge|v_1-v_2|$, or $|V_{id}|\le\sqrt{2I_{\text{TAIL}}/k}$. At equality the lower-gate device reaches cutoff. Beyond that point the higher-gate device carries the entire tail current. The maximum positive differential output current is therefore $I_{\text{TAIL}}$.

### Apply the 85% specification

At the specified positive input, put $u=kV_{id}^2/(4I_{\text{TAIL}})$. Dividing the transfer equation by $I_{\text{TAIL}}$ gives
$$
\frac{\Delta I_d}{I_{\text{TAIL}}}=2\sqrt{u(1-u)}=0.85,\qquad
0\le u\le\frac12 .
$$
Squaring gives $4u(1-u)=0.85^2$. Only the smaller root lies in the range where both devices conduct. Use that root to find the ratio $r=k/I_{\text{TAIL}}$.
$$
u=\frac{1-\sqrt{1-0.85^2}}{2}\approx0.23661,\qquad
r=\frac{4u}{V_{id}^2}
\approx\frac{4(0.23661)}{(0.2\,\mathrm V)^2}=23.66\,\mathrm{V^{-2}}.
$$

### Apply the transconductance specification

At $V_{id}=0$, the derivative of the large-signal transfer equals the factor multiplying $V_{id}$ evaluated at zero. Thus the balance-point differential transconductance is
$$
g_{m0}=\left.\frac{d\Delta I_d}{dV_{id}}\right|_{0}
=\frac{k}{2}\sqrt{\frac{4I_{\text{TAIL}}}{k}}
=\sqrt{kI_{\text{TAIL}}}=1.0\,\mathrm{mA/V}.
$$
This also equals the transconductance of one device biased at $I_{\text{TAIL}}/2$. With a small symmetric differential drive, the gate voltages move by equal and opposite amounts, so the common source is stationary to first order. The two opposite current changes add when taking their difference.

Using $k=rI_{\text{TAIL}}$ in the expression for $g_{m0}$ gives
$$
I_{\text{TAIL}}=\frac{g_{m0}}{\sqrt r}
\approx\frac{1.0\,\mathrm{mA/V}}{\sqrt{23.66\,\mathrm{V^{-2}}}}
=205.6\,\mu\mathrm A,\qquad
k=g_{m0}\sqrt r\approx4.864\,\mathrm{mA/V^2}.
$$

### Size each device and verify the operating points

The process corrections apply to the drawn length. Using the effective length in $k=k'_nW/L_{\text{eff}}$ gives
$$
L_{\text{eff}}=L_{\text{drwn}}-2L_d-X_d
=1\,\mu\mathrm m-2(0.09\,\mu\mathrm m)-0=0.82\,\mu\mathrm m,
$$
$$
\frac{W}{L_{\text{eff}}}
=\frac{k}{k'_n}
\approx\frac{4.864\,\mathrm{mA/V^2}}{194\,\mu\mathrm{A/V^2}}
=25.07,\qquad
W=\frac{k}{k'_n}L_{\text{eff}}
\approx25.07(0.82\,\mu\mathrm m)=20.56\,\mu\mathrm m.
$$

At balance the per-device current is $I_{\text{TAIL}}/2\approx102.8\,\mu\mathrm A$. The square law gives $v_1=v_2=\sqrt{I_{\text{TAIL}}/k}\approx0.206\,\mathrm V$, so the single-device slope $kv_1$ is about $1.0\,\mathrm{mA/V}$. Full current steering occurs at $|V_{id}|=\sqrt{2I_{\text{TAIL}}/k}\approx0.291\,\mathrm V$. The specified $0.2\,\mathrm V$ is within the two-device conduction range and gives $\Delta I_d/I_{\text{TAIL}}=2\sqrt{u(1-u)}\approx0.850$ with the calculated $u$.

Use a tail current of about $206\,\mu\mathrm A$ and a width of about $20.6\,\mu\mathrm m$ for each transistor at the drawn length of $1\,\mu\mathrm m$.
