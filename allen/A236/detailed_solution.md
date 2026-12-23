# Detailed solution - A236

Write the source follower's small-signal output-node equation including M1's body effect, channel-length modulation, and all relevant capacitances to obtain the transfer function, low-frequency gain $A_v$, output resistance $R_{out}$, and output pole $|p|$. Then substitute the strong-inversion saturation expressions $g_m \propto I_D^{1/2}$ and $g_{ds} = \lambda I_D$ at fixed geometry and fixed source–bulk voltage $V_{SB1}$.

### Step 1 — Small-signal model, gain, output resistance, and pole

Because the output is loaded only by a fixed capacitance $C_L$, no dc current leaves the output node, so M1 and M2 carry the same dc drain current $I_{D1} = I_{D2} = I_D$.

In the small-signal equivalent circuit:

- **M1** has its gate driven by the ideal source $v_{in}$, its drain at $V_{DD}$ (ac ground), its bulk at $V_{SS}$ (ac ground), and its source at $v_{out}$, giving $v_{gs1} = v_{in} - v_{out}$, $v_{bs1} = -v_{out}$, and $v_{ds1} = -v_{out}$.
- **M2** has its gate at fixed $V_{GG2}$ (ac ground) and its source and bulk at $V_{SS}$ (ac ground), giving $v_{gs2} = v_{bs2} = 0$, so M2 contributes only its drain–source conductance $g_{ds2}$ from $v_{out}$ to ac ground.
- **Capacitances**: $C_1 = C_{gs1}$ bridges input and output, while $C_2 = C_L + C_{bs1} + C_{bd2} + C_{gd2}$ shunts $v_{out}$ to ac ground. ($C_{gd1}$ and $C_{gb1}$ lie across the ideal source $v_{in}$ to ac ground and do not affect $v_{out}/v_{in}$; $C_{bd1}$, $C_{gs2}$, $C_{gb2}$, and $C_{bs2}$ lie between ac grounds.)

Applying KCL at $v_{out}$:

$$
(g_{m1}+sC_1)(v_{in}-v_{out})=(g_{mbs1}+g_{ds1}+g_{ds2}+sC_2)\,v_{out},
$$

which solves to the small-signal transfer function

$$
H(s)=\frac{v_{out}(s)}{v_{in}(s)}=\frac{g_{m1}+sC_1}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}+s(C_1+C_2)}.
$$

Evaluating $H(s)$ at low frequency ($s=0$) yields the voltage gain

$$
A_v=\frac{g_{m1}}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}}.
$$

To find the low-frequency output resistance $R_{out}$, set $v_{in}=0$ and inject a test current $i_t$ into $v_{out}$ (at $s=0$): $(g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2})\,v_{out}=i_t$, so

$$
R_{out}=\frac{v_{out}}{i_t}=\frac{1}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}}\approx\frac{1}{g_{m1}+g_{mbs1}}.
$$

With $v_{in}$ driven by an ideal voltage source, $H(s)$ has a single (dominant) pole at the output node and a left-half-plane zero:

$$
|p|=\frac{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}}{C_1+C_2}\approx\frac{g_{m1}+g_{mbs1}}{C_1+C_2},\qquad |z|=\frac{g_{m1}}{C_1}.
$$

Whenever $C_2/C_1 > \eta_1$ (the typical case since $C_2$ includes $C_L$), $|z| > |p|$, so the output pole sets the high-frequency roll-off.

### Step 2 — Current dependence of small-signal parameters and capacitances

In strong-inversion saturation with fixed $W/L$ ratios (and standard hand-analysis approximations $1+\lambda V_{DS} \approx 1$; note also that holding $V_{SB1} = V_{OUT}-V_{SS}$ fixed fixes both $V_{DS2} = V_{SB1}$ and $V_{DS1} = V_{DD}-V_{OUT}$, so the $(1+\lambda V_{DS})$ factors are constants anyway):

$$
g_{m1}=\sqrt{2K'_N\frac{W_1}{L_1}I_D}\propto I_D^{1/2},\qquad
g_{mbs1}=\eta_1g_{m1},\quad \eta_1=\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB1}}},\qquad
g_{ds1}+g_{ds2}=(\lambda_1+\lambda_2)I_D .
$$

- Because $V_{SB1}$ is held constant, $\eta_1$ is independent of $I_D$, so $g_{mbs1} \propto I_D^{1/2}$.
- The total capacitance $C_1+C_2$ is also independent of $I_D$: $C_L$ is fixed; in strong-inversion saturation at fixed geometry, $C_{gs1} = \frac{2}{3}W_1L_1C_{ox}+C_{GS0}W_1$ and $C_{gd2} = C_{GD0}W_2$ do not vary with $I_D$; and because $V_{SB1} = V_{OUT}-V_{SS} = V_{DB2}$ is fixed, the source–bulk and drain–bulk junction capacitances $C_{bs1}$ and $C_{bd2}$ are constant as well.

### Step 3 — Scaling laws

Dividing numerator and denominator of $A_v$ by $g_{m1}$ and using $(g_{ds1}+g_{ds2})/g_{m1}=(\lambda_1+\lambda_2)I_D/\sqrt{2K'_N(W_1/L_1)I_D}$,

$$
A_v=\frac{1}{1+\eta_1+(\lambda_1+\lambda_2)\sqrt{\dfrac{I_DL_1}{2K'_NW_1}}}\approx\frac{1}{1+\eta_1}.
$$

With overdrive voltage $V_{OV1} = V_{GS1}-V_{T1} = \sqrt{2I_DL_1/(K'_NW_1)}$, the channel-length-modulation term equals $(g_{ds1}+g_{ds2})/g_{m1} = (\lambda_1+\lambda_2)V_{OV1}/2 \ll 1+\eta_1$ throughout strong-inversion saturation. Hence the gain is essentially independent of $I_D$ (set by the body effect), decreasing only slightly as $I_D$ rises because the small $g_{ds}/g_m$ term grows as $I_D^{1/2}$.

Because the output conductance is dominated by $(1+\eta_1)g_{m1}\propto I_D^{1/2}$ and $C_1+C_2$ is constant,

$$
R_{out}\approx\frac{1}{(1+\eta_1)g_{m1}}\propto I_D^{-1/2},\qquad
|p|\approx\frac{(1+\eta_1)g_{m1}}{C_1+C_2}\propto I_D^{1/2}.
$$

Unlike a common-source or cascode gain stage (where increasing $I_D$ lowers $R_{out} \propto I_D^{-1}$ and degrades $|A_v|$), the follower trades no gain for bandwidth: more current lowers the output resistance as $I_D^{-1/2}$ and raises the (high-frequency) output pole as $I_D^{1/2}$ while keeping the gain near $1/(1+\eta_1)$.
