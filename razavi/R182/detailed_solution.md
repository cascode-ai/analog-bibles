# Detailed solution - R182

### Set up the node equations

Let $X$ and $Y$ be the left and right output nodes, and $P$ their input transistors' common source node. The common input is $V_{in}=V_{in1}=V_{in2}$ and sweeps from 0 to $V_{DD}$. Define $I_R=(V_X-V_Y)/R_1$ as positive from left to right. With PMOS and NMOS branch currents taken as positive toward ground, KCL at the outputs gives

$$
I_{D3}=I_{D1}+I_R,\qquad I_{D4}=I_{D2}-I_R,\qquad
I_{D3}-I_{D4}=I_{D1}-I_{D2}+2I_R.
$$

### Use the device characteristics to compare the two sides

Suppose $V_X>V_Y$. Then $I_R>0$. The diode-connected PMOS load on the left has the smaller $V_{SG}=V_{DD}-V_{\mathrm{node}}$, so $I_{D3}\le I_{D4}$. The two input NMOS devices have the same $V_{GS}=V_{in}-V_P$. At fixed $V_{GS}$, the square-law NMOS current increases with $V_{DS}$ in triode and is flat in saturation or cutoff. Thus the larger drain voltage on the left gives $I_{D1}\ge I_{D2}$. The last node equation would then require $I_{D3}-I_{D4}>0$, in conflict with the PMOS current inequality. Swapping sides also rules out $V_Y>V_X$.

Consequently $V_X=V_Y$, $I_R=0$ and $V_{out}=0\ \mathrm{V}$ over the entire sweep (this monotonicity proof also holds with $\lambda>0$ and $\gamma>0$). This reasoning also covers cutoff, where the individual node voltages may be underdetermined.

![Differential output stays at zero from 0 to VDD common input](/q/R182/solution-vout.svg)

### Optional check on the common output level

Using the square-law model with $\lambda=0$ and $\gamma=0$, with the pair off and no current through the loads, $V_{SG}\le |V_{THP}|$ for both diode-connected PMOS devices. Within the supply rails, the ideal model permits a common level from $V_{DD}-|V_{THP}|$ to $V_{DD}$. When the pair conducts, denote the actual tail current by $I_T$ and the PMOS-load coefficient by $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$. Each load carries $I_T/2$. Inverting its square law gives the common level $V_X=V_Y=V_{DD}-|V_{THP}|-\sqrt{I_T/\beta_p}$. If $M_5$ saturates during the sweep, $I_T$ is constant from then on while it remains saturated. The unspecified bias and sizes prevent assigning numerical boundaries to these common-mode regimes.
