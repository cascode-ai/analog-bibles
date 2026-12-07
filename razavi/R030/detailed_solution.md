# Detailed solution - R030

**Approach:** Convert the capacitor voltages to node voltages, test cutoff, and use KCL to check whether either voltage changes.

### Initial voltages and cutoff

Take each capacitor voltage as its upper plate voltage minus its lower plate voltage. Label the junction of $C_1$ and $C_2$ as S. Since $C_2$ goes from S to ground and $C_1$ goes from X to S,

$$V_S(0)=3\ \mathrm{V},\qquad V_X(0)-V_S(0)=1\ \mathrm{V},\qquad V_X(0)=4\ \mathrm{V}.$$

The lower channel terminal is S. The gate is at 2 V and the bulk is grounded, so $V_{GS}=-1\ \mathrm{V}$ and $V_{SB}=3\ \mathrm{V}$. The Level 1 body-effect equation is

$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2\Phi_F+V_{SB}}-\sqrt{2\Phi_F}\right).$

Use $V_{TH0}=0.7\,\mathrm V$, $\gamma=0.45\,\mathrm{V^{1/2}}$, $2\Phi_F=0.9\,\mathrm V$, and $V_{SB}=3\,\mathrm V$ to get

$$V_{TH}=0.7\ \mathrm{V}+(0.45\ \mathrm{V}^{1/2})\big(\sqrt{0.9\ \mathrm{V}+3\ \mathrm{V}}-\sqrt{0.9\ \mathrm{V}}\big)\approx1.162\ \mathrm{V}.$$

Since $V_{GS}<V_{TH}$, the channel is cut off. The $\lambda$ factor affects conducting current only. Both body junctions are reverse biased.

### Why the voltages stay fixed

Take $I_X$ positive from X into the channel as drawn. Define $i_{C1}=C_1\,d(V_X-V_S)/dt$ from X toward S. Neglect unshown capacitances and terminal leakage. In this ideal model $I_G=I_B=0$, so the current entering the transistor from X also leaves the transistor into S. Applying KCL at X and S gives

$$I_X+i_{C1}=0,\qquad C_2\frac{dV_S}{dt}=I_X+i_{C1}=0.$$

Thus $C_2$ holds S at its initial 3 V. With $I_X=0$, $i_{C1}=0$ as well, so $V_X-V_S$ stays at 1 V. The initial cutoff condition remains satisfied for the entire ideal waveform.

$$V_X(t)=4\ \mathrm{V},\qquad I_X(t)=0\qquad(t\ge0).$$

If the unlabeled $C_1$ polarity is reversed while $C_2$ retains the stated convention, $V_X(0)=2\,\mathrm V$ and X becomes the lower-potential channel terminal. Then $V_{GS}=0<V_{TH}$, so the current still vanishes and $V_X$ stays at 2 V.

Real reverse leakage can change the voltages over time. The ideal result has no discharge time constant.

![Node X voltage versus time](/q/R030/solution-vx.svg)

![Transistor branch current versus time](/q/R030/solution-ix.svg)
