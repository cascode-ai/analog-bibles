# Detailed solution - G026

### 1. Set the common bias and device parameters

With $V_{SB}=0$, $V_t=V_{t0}=0.60\ \mathrm V$. Define $V_{ov}=V_{GS}-V_t$, $K=(k'/2)(W/L)$ and $V_c=\mathcal E_cL$. The parameters give

$$
K=\tfrac12(194\ \mu\mathrm{A/V^2})(2/0.5)=388\ \mu\mathrm{A/V^2},\qquad
V_c=(1.5\times10^6\ \mathrm{V/m})(0.5\times10^{-6}\ \mathrm m)=0.750\ \mathrm V.
$$

Both models give $I_D=0$ from $V_{GS}=0$ to $0.60$ V. The analysis below is for $V_{ov}>0$.

### 2. Calculate the direct current with velocity saturation

Use the chapter's drift-speed law $v_d=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$ through $\mathcal E=\mathcal E_c$, capped at $v_{scl}=\mu_n\mathcal E_c/2$ above that field. Here $\mu_n$ is mobility, $\mathcal E=dV/dy$ is the longitudinal field magnitude, $V(y)$ is the channel potential measured from the source, and $k'=\mu_n C_{ox}$ with $C_{ox}$ the oxide capacitance per area. In the low-field branch, rearrange $I_D=WC_{ox}(V_{ov}-V)v_d$ and integrate across the channel to obtain

$$
I_D(L+V_{DS}/\mathcal E_c)=k'W(V_{ov}V_{DS}-V_{DS}^2/2).
$$

The drain reaches the critical field first because its inversion charge is smallest. At $v_a=V_{DS(act)}$ the local current is $I_D=WC_{ox}(V_{ov}-v_a)v_{scl}=KV_c(V_{ov}-v_a)$. Equate this to the integrated expression at $v_a$ and divide by $K$:

$$
2V_{ov}v_a-v_a^2=(V_c+v_a)(V_{ov}-v_a)
\quad\Longrightarrow\quad
v_a=\frac{V_cV_{ov}}{V_c+V_{ov}},\qquad
I_{\rm dir}=\frac{KV_{ov}^2}{1+V_{ov}/V_c}.
$$

The largest onset in the sweep occurs at $V_{ov}=2.4$ V and is $0.5714$ V. Since the applied $V_{DS}=3$ V is higher, the conducting device is saturated throughout the sweep. With $\lambda=0$ its current is the onset value above.

### 3. Solve the series-source-resistance circuit

Fig. 1.41 puts $R_{SX}$ between the ideal square-law transistor's internal source and the external source S. Its gate and drain connect directly to G and D. The resistor carries $I_D$, so the internal overdrive is $w=V'_{GS}-V_t=V_{ov}-I_D R_{SX}$. The equivalent circuit uses a fixed threshold. Since $V'_{DS}=V_{DS}-I_D R_{SX}$, the saturation margin is $V'_{DS}-w=V_{DS}-V_{ov}\ge0.60$ V throughout conduction.

In saturation the circuit equation is $I_D=K(V_{ov}-I_D R_{SX})^2$. Expanding it and dropping the term $K(I_D R_{SX})^2$ gives $I_D\approx KV_{ov}^2/(1+2KV_{ov}R_{SX})$. Matching that approximation to the direct saturation formula determines $R_{SX}=1/(2KV_c)=1/(\mathcal E_c k'W)=1.718\ \mathrm{k\Omega}$.

For the actual circuit calculation keep the full square. Substituting $I_{\rm fig}=Kw^2$ into $V_{ov}=w+I_{\rm fig}R_{SX}$ gives

$$
V_{ov}=w+\frac{w^2}{2V_c},\qquad
w=V_c\left(\sqrt{1+2V_{ov}/V_c}-1\right)>0.
$$

### 4. Compare currents and locate the 10% boundary

At $V_{GS}=2.0$ V, $V_{ov}=1.4$ V. Direct substitution gives $I_{\rm dir}=(388\ \mu\mathrm{A/V^2})(1.4\ \mathrm V)^2/(1+1.4/0.750)=265.3\ \mu\mathrm A$. The circuit root is $w=0.8817$ V, giving $I_{\rm fig}=(388\ \mu\mathrm{A/V^2})(0.8817\ \mathrm V)^2=301.6\ \mu\mathrm A$.

| $V_{GS}$ (V) | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 |
|---|---|---|---|---|---|
| Direct current (µA) | 40.5 | 142.9 | 265.3 | 396.4 | 532.1 |
| Fig. 1.41 current (µA) | 41.8 | 155.4 | 301.6 | 467.2 | 645.9 |
| Relative error | 3.2% | 8.8% | 13.7% | 17.8% | 21.4% |

For $V_{ov}>0$, define $z=w/V_c$, so $V_{ov}/V_c=z+z^2/2$. Using $I_{\rm dir}$ as the denominator, substitution gives

$$
\frac{I_{\rm fig}-I_{\rm dir}}{I_{\rm dir}}
=\frac{1+z+z^2/2}{(1+z/2)^2}-1
=\left(\frac{z}{z+2}\right)^2.
$$

This error increases with $z$, and $z$ increases with $V_{GS}$. At 10%, $z=2\sqrt{0.10}/(1-\sqrt{0.10})=0.9250$. Hence $V_{GS}=0.60\ \mathrm V+V_c(z+z^2/2)=1.6145\ \mathrm V$. The conducting interval within tolerance is $0.60\ \mathrm V<V_{GS}\le 1.6145\ \mathrm V$ to the stated precision. On $0\le V_{GS}\le0.60$ V, both currents are zero and agree exactly; percentage error there is undefined.
