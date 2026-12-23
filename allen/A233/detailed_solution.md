# Detailed solution - A233

Find the output resistance as the parallel combination of the cascoded n-channel branch and the simple p-channel load, decide which one dominates, and then insert the strong-inversion saturation scaling at fixed $W/L$: $g_m = \sqrt{2K'(W/L)I_D} \propto \sqrt{I_D}$ and $g_{ds} = \lambda I_D \propto I_D$ ($r_{ds} = 1/(\lambda I_D) \propto I_D^{-1}$). We first write the small-signal expressions neglecting body effect, and verify at each step that including M2's body effect ($g_{mbs2}$) leaves the final results unchanged.

### Step 1 — Output resistance

Set $v_{\mathrm{IN}} = 0$ and apply a test current $i_t$ into the drain of the cascode M2 (whose gate is at ac ground, so $v_{gs2} = -v_1$). With $v_{\mathrm{IN}} = 0$, M1 reduces to $r_{ds1}$ to ground, so all of $i_t$ flows through $r_{ds1}$ and sets $v_1 = i_t r_{ds1}$. The current flowing downward through $r_{ds2}$ is $i_t - g_{m2}v_{gs2} = i_t + g_{m2}v_1$, giving a drain voltage $v_t = v_1 + r_{ds2}(i_t + g_{m2}v_1)$ and hence a branch resistance

$$
R_N = \frac{v_t}{i_t} = r_{ds1} + r_{ds2} + g_{m2}r_{ds1}r_{ds2} \approx g_{m2}r_{ds1}r_{ds2}.
$$

(Including M2's body effect with its bulk at ac ground replaces $g_{m2}$ by $g_{m2}+g_{mbs2} = (1+\eta_2)g_{m2}$, making $R_N$ even larger.)

Looking up into the drain of the current-source load M3 (gate fixed at $V_{GG3}$, hence ac ground) gives $r_{ds3}$. The output resistance is

$$
R_{out} = r_{ds3} \parallel R_N .
$$

The ratio of the two branch resistances is

$$
\frac{R_N}{r_{ds3}} \approx g_{m2}r_{ds2}\,\frac{r_{ds1}}{r_{ds3}} = g_{m2}r_{ds2}\,\frac{\lambda_P}{\lambda_N} \gg 1,
$$

because the intrinsic gain $g_{m2}r_{ds2}$ is large (typically of order $10^2$ in strong inversion) and $\lambda_P$, $\lambda_N$ are comparable (with the book's standard data $\lambda_P = 0.05\ \mathrm{V^{-1}} > \lambda_N = 0.04\ \mathrm{V^{-1}}$; body effect makes the ratio larger still). Hence the simple load sets the output resistance:

$$
R_{out} \approx r_{ds3} = \frac{1}{\lambda_PI_D}.
$$

### Step 2 — Voltage gain

To find the short-circuit transconductance $G_m = i_{out,\mathrm{sc}}/v_{\mathrm{IN}}$, short the output node to ac ground ($v_{\mathrm{OUT}} = 0$). Then $v_{ds2} = v_{gs2} = -v_1$, so M2 draws $i_{d2} = -(g_{m2}+g_{ds2})v_1$ downward from the shorted output to node 1. KCL at node 1 gives $g_{m1}v_{\mathrm{IN}} + g_{ds1}v_1 = -(g_{m2}+g_{ds2})v_1$, so

$$
G_m = \frac{i_{d2}}{v_{\mathrm{IN}}} = g_{m1}\,\frac{g_{m2}+g_{ds2}}{g_{m2}+g_{ds1}+g_{ds2}} \approx g_{m1},
$$

since $g_{m2} \gg g_{ds1}, g_{ds2}$ (including $g_{mbs2}$ replaces $g_{m2}$ by $g_{m2}+g_{mbs2}$ and moves $G_m$ even closer to $g_{m1}$). Combining $G_m$ and $R_{out}$ gives

$$
A_v = -G_m R_{out} \approx -g_{m1}\big(r_{ds3} \parallel g_{m2}r_{ds1}r_{ds2}\big) \approx -\frac{g_{m1}}{g_{ds3}}
= -\frac{\sqrt{2K'_N(W_1/L_1)I_D}}{\lambda_PI_D} = -\sqrt{\frac{2K'_NW_1}{L_1I_D\lambda_P^2}} .
$$

(Equivalently, decomposing through node $v_1$ using $R_{s2} = (r_{ds2}+r_{ds3})/(1+g_{m2}r_{ds2})$ in [Fig. 1] gives $A_v = (v_1/v_{\mathrm{IN}})(v_{\mathrm{OUT}}/v_1) = [-g_{m1}(r_{ds1}\parallel R_{s2})](r_{ds3}/R_{s2}) = -g_{m1}r_{ds3}\,[r_{ds1}/(r_{ds1}+R_{s2})]$, which reduces to the exact same $-G_m R_{out}$ and approximates to $-g_{m1}r_{ds3}$ because $r_{ds1} \gg R_{s2}$.)

### Step 3 — Dominant pole

The output node combines the largest resistance $R_{out} \approx r_{ds3}$ with the fixed load capacitance $C_{out}$ (the total output capacitance, dominated by the stated load capacitance), so it sets the dominant pole:

$$
|p_1| \approx \frac{1}{R_{out}C_{out}} \approx \frac{g_{ds3}}{C_{out}} = \frac{\lambda_PI_D}{C_{out}} .
$$

At dc, looking into M2's source sees $R_{s2} = (r_{ds2}+r_{ds3})/(1+g_{m2}r_{ds2}) \approx (1+r_{ds3}/r_{ds2})/g_{m2}$; however, at frequencies well above $|p_1|$, $C_{out}$ shunts the output node to ac ground, reducing the resistance at the cascode node $v_1$ to $r_{ds1}\parallel [1/(g_{m2}+g_{ds2})] \approx 1/g_{m2}$ (or $1/(g_{m2}+g_{mbs2})$ with body effect). With the small parasitic capacitance $C_1$ at node 1 (which includes $C_{gd1}$ shown in [Fig. 1], since an ideal voltage source $v_{\mathrm{IN}}$ is an ac ground for the poles; $C_{gd1}$ adds only a high-frequency right-half-plane zero at $g_{m1}/C_{gd1}$), the non-dominant pole is $|p_2| \approx g_{m2}/C_1$. It lies higher than $|p_1|$ by about $g_{m2}R_{out}C_{out}/C_1 \gg 1$ and rises as $\sqrt{I_D}$.

### Step 4 — Scaling with $I_D$

$$
|A_v| \propto \frac{I_D^{1/2}}{I_D} = I_D^{-1/2}, \qquad R_{out} \propto I_D^{-1}, \qquad |p_1| \propto I_D .
$$

(Consequently, the gain–bandwidth product scales as $|A_v|\cdot|p_1| \approx g_{m1}/C_{out} \propto I_D^{1/2}$.) Because the simple load limits the output resistance, this cascode stage scales exactly like a current-source-loaded inverter; the cascode only removes $r_{ds1}$ from the output. The cascode-limited scalings ($R_{out} \propto I_D^{-3/2}$, $|A_v| \propto I_D^{-1}$, $|p_1| \propto I_D^{3/2}$) would apply only if $R_N \ll r_{ds3}$, i.e. $\lambda_P \ll \lambda_N/(g_{m2}r_{ds2})$, which would require a load device far longer than the input devices and does not hold here.
