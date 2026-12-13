# Detailed solution - R266

### KCL at X and the source of M₂

In Fig. 5.59(e), $C_1$ connects X to the source $S$ of $M_2$, with its positive voltage reference at X. The gate and drain of $M_2$ and the gate of $M_1$ are tied to X. Ignore gate and body-junction currents, and use square-law channel currents with $\lambda\approx0$ and $\beta=\mu_n C_{\rm ox}(W/L)$.

The current $I_{D2}$ entering the source node through the channel must return to X through the capacitor. KCL at X then gives

$$
\frac{V_{DD}-V_X}{R_1}+I_{D2}=I_{D2}
\quad\Longrightarrow\quad V_X=V_{DD}.
$$

This also holds when $M_2$ is off and the loop current is zero.

### Constant voltage at Y and its operating region

The source of $M_1$ is grounded and its gate is at $V_{DD}$. With $V_{DD}=3\,\mathrm V$ and $V_{T0}=0.7\,\mathrm V$, its overdrive is $u=2.3\,\mathrm V$. KCL at the drain gives $(V_{DD}-V_Y)/R_1=I_{D1}$, with no changing quantity in the load line.

For a saturation trial, $V_Y=V_{DD}-R_1\beta u^2/2$. Require $V_Y\ge u$, or $R_1\beta\le 2(V_{DD}-u)/u^2=0.26465\,\mathrm{V^{-1}}$. Above that limit $M_1$ is in triode. Substitute $\beta(uV_Y-V_Y^2/2)$ for $I_{D1}$ and take the root in $[0,u)$:

$$
V_Y=\frac{2V_{DD}}{1+au+\sqrt{(1+au)^2-2aV_{DD}}},\qquad a=R_1\beta.
$$

For $\beta=2.68\,\mathrm{mA/V^2}$ and $R_1=10\,\mathrm{k\Omega}$, $a=26.8\,\mathrm{V^{-1}}$. The triode equation becomes $3\,\mathrm V=62.64V_Y-(13.4\,\mathrm{V^{-1}})V_Y^2$, giving $V_Y=0.04839\,\mathrm V<u$.

![Constant Vₓ and Vᵧ versus time](/q/R266/solution-waveforms.svg)

### Internal capacitor voltage under an illustrative body model

The internal voltage is $v_C=V_X-S=V_{GS2}=V_{DS2}$, initially $V_0$. If $M_2$ starts on, the capacitor discharges through it, raising $S$. For a grounded bulk with a reverse-biased body junction, use $V_T(S)=V_{T0}+\gamma(\sqrt{\Phi+S}-\sqrt{\Phi})$. The diode-connected $M_2$ is saturated when on, so

$$
C_1\frac{dv_C}{dt}
=-\frac{\beta}{2}\big[\max\{v_C-V_T(V_{DD}-v_C),0\}\big]^2.
$$

For example, if one additionally takes $\gamma=0.45\,\mathrm{V}^{1/2}$, $\Phi=0.9\,\mathrm V$, and $V_0=2.00\,\mathrm V$, the endpoint solves $v_C=V_T(3\,\mathrm V-v_C)$ and is $1.0348\,\mathrm V$. With $C_1=10\,\mathrm{pF}$ and the same $\beta$, integrating to $10\,\mathrm{ns}$ gives $v_C\approx1.3947\,\mathrm V$. If $M_2$ starts below threshold, $v_C$ remains at $V_0$. These body-effect parameters are illustrative. The two plotted voltages follow from the two KCL equations without them.
