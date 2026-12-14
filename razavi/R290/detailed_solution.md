# Detailed solution - R290

### Upper limit and PMOS sizing

The PMOS source and bulk are at $V_{DD}=3\ \mathrm V$, and its drain is the output. The NMOS source and bulk are grounded and its drain shares the output, so both devices carry $I_D$ in DC. Use the long-channel saturation square law with channel-length modulation neglected for sizing.

The PMOS saturation condition is $V_{DD}-V_{out}=V_{SD}\ge V_{ov,P}$, where $V_{ov,P}=V_{SG}-|V_{TP}|$. The upper endpoint fixes $V_{ov,P}=3.0\ \mathrm V-2.6\ \mathrm V=0.40\ \mathrm V$. The corresponding gate bias is $V_{DD}-|V_{TP}|-V_{ov,P}=3.0-0.8-0.4=1.8\ \mathrm V$.

With $\epsilon_{ox}\simeq3.9\epsilon_0$, the table gives $C_{ox}=\epsilon_{ox}/t_{ox}\simeq3.84\ \mathrm{fF/\mu m^2}$, $\mu_pC_{ox}\simeq38.4\ \mathrm{\mu A/V^2}$ and $\mu_nC_{ox}\simeq134\ \mathrm{\mu A/V^2}$. Inverting $I_D=\tfrac12\mu_pC_{ox}(W/L)_P V_{ov,P}^2$ gives

$$
(W/L)_P=\frac{2(1\ \mathrm{mA})}{(38.4\ \mathrm{\mu A/V^2})(0.40\ \mathrm V)^2}\simeq326 .
$$

If $L_P=0.5\ \mu\mathrm m$ is chosen, $W_P\simeq163\ \mu\mathrm m$.

### Lower limit and peak-to-peak swing

In the same model the PMOS supplies constant current while saturated. The NMOS overdrive is fixed by that current, and the lower endpoint occurs at $V_{DS1}=V_{ov,1}$. The source is at ground, so

$$
V_{out,\min}=V_{ov,1}
=\sqrt{\frac{2I_D}{\mu_n C_{ox}(W/L)_1}}
=\sqrt{\frac{2(1\ \mathrm{mA})}{(134\ \mathrm{\mu A/V^2})(100)}}
\simeq0.386\ \mathrm V .
$$

The available swing is $V_{out,\max}-V_{out,\min}=2.6-0.386\simeq2.21\ \mathrm{V_{pp}}$. Both devices are saturated within this range. To use the range symmetrically, its midpoint is approximately 1.49 V.

### If channel-length modulation is included in sizing

At fixed overdrive the PMOS current gains the factor $1+\lambda_P V_{SD}$, so divide the square-law aspect ratio by this factor at the output level where $I_D=1$ mA is specified. For example, if 1 mA is required at the upper endpoint, $V_{SD}=0.40\ \mathrm V$ gives a ratio of about $326/1.08\simeq302$. If 1 mA instead refers to a quiescent output of 1.5 V, $V_{SD}=1.5\ \mathrm V$ gives $326/1.30\simeq251$. The current then varies during the swing. Let $V_Q$ be the output at which 1 mA is specified. At the NMOS boundary, $V_{ov,1}=V_{out,\min}=v$. Equate the two saturation currents:

$$
\tfrac12\mu_nC_{ox}(W/L)_1v^2(1+\lambda_n v)
=I_D\,\frac{1+\lambda_P(V_{DD}-v)}{1+\lambda_P(V_{DD}-V_Q)} .
$$

Let $k_n=\tfrac12\mu_nC_{ox}(W/L)_1\simeq6.72\ \mathrm{mA/V^2}$ and $D_Q=1+\lambda_P(V_{DD}-V_Q)$. Substituting $I_D=1\ \mathrm{mA}$, $\lambda_n=0.1\ \mathrm{V^{-1}}$, $\lambda_P=0.2\ \mathrm{V^{-1}}$, and $V_{DD}=3\ \mathrm V$, then dividing by $k_n$, rearranges the condition into the cubic

$$
0.1v^3+v^2+\frac{0.2\,I_D}{k_n D_Q}\,v-\frac{1.6\,I_D}{k_n D_Q}=0.
$$

For $V_Q=1.5\ \mathrm V$ ($D_Q=1.30$), this becomes $0.1v^3+v^2+0.0229v-0.1833=0$; starting from $v_0=0.386\ \mathrm V$ and iterating numerically gives $v\simeq0.409\ \mathrm V$ and a swing of $2.6-0.409\simeq2.19\ \mathrm{V_{pp}}$. For $V_Q=2.6\ \mathrm V$ ($D_Q=1.08$), it becomes $0.1v^3+v^2+0.0276v-0.2206=0$, giving $v\simeq0.447\ \mathrm V$ and $2.15\ \mathrm{V_{pp}}$.
