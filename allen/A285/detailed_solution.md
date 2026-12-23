# Detailed solution - A285

Both supplies and the bias battery ride on $v_{ground}$, so the whole op amp moves with it. Shifting every node voltage by $-v_{ground}$ returns the supplies and bias to ac ground; in that frame the ground disturbance appears instead as a signal of $-v_{ground}$ on the grounded input and on the bottom of $C_L$. Solve the two-node model in the shifted frame and add $v_{ground}$ back.

### Step 1 — Shifted frame and feedback polarity

In [Fig. 1], M4 is diode-connected and the first-stage output is taken at the M1/M3 drain (bridging across to the gate of M6 and $C_c$). A positive increment at the M1 gate pulls the M1/M3 drain down and turns PMOS M6 on harder, raising $v_{out}$; thus M1 is the noninverting input ($+$) and M2 is the inverting input ($-$), confirming negative unity-gain feedback from $v_{out}$ to the M2 gate. By symmetry of the matched pairs, the first-stage output conductance at the M1/M3 drain equals the problem's given $G_I = g_{ds1}+g_{ds3} = g_{ds2}+g_{ds4}$.

Define $v'=v-v_{ground}$ for every node. Because $V_{DD}$, $V_{SS}$, and $V_{BIAS}$ are dc batteries tied to the moving rails ($v_{dd}=v_{ss}=v_{bias}=v_{ground}$ in small signal), in the shifted frame $v'_{dd}=v'_{ss}=v'_{bias}=0$ (so M5 and M7 have $v'_{gs}=0$), and

- the M1 gate (noninverting input, at signal ground) is at $v'_{g1}=-v_{ground}$;
- the M2 gate (inverting input, tied to the output) is at $v'_{g2}=v'_{out}=v_{out}-v_{ground}$;
- the bottom of $C_L$ is at $-v_{ground}$, so the current leaving the output node through $C_L$ is $sC_L\left(v'_{out}-(-v_{ground})\right)=sC_L(v'_{out}+v_{ground})=sC_Lv_{out}$.

The differential input of the op amp is therefore

$$
v_{id}=v'_{g1}-v'_{g2}=-v_{ground}-v'_{out}=-v_{out}.
$$

### Step 2 — Node equations

Let $V_1$ denote the first-stage output voltage in the shifted frame. In the two-node small-signal model (with $v'_{dd}=v'_{ss}=0$), the first stage pulls current $g_{mI}v_{id}$ out of node $V_1$ and the PMOS second stage M6 pulls current $g_{mII}V_1$ out of the output node (giving positive open-loop dc gain $A_v(0)=g_{mI}g_{mII}/(G_IG_{II})$). Applying KCL at the first-stage output node and at the output node gives

$$
\begin{aligned}
(G_I+sC_c)V_1-sC_cv'_{out}+g_{mI}v_{id}&=0,\\
G_{II}v'_{out}+sC_L(v'_{out}+v_{ground})+sC_c(v'_{out}-V_1)+g_{mII}V_1&=0 .
\end{aligned}
$$

### Step 3 — Transfer function

Substituting $v_{id}=-v_{ground}-v'_{out}$ into the first-stage equation and solving for $V_1$ yields

$$
V_1=\frac{(g_{mI}+sC_c)v'_{out}+g_{mI}v_{ground}}{G_I+sC_c}.
$$

Substituting $V_1$ into the output equation $(g_{mII}-sC_c)V_1+(G_{II}+sC_c+sC_L)v'_{out}+sC_Lv_{ground}=0$ and multiplying through by $(G_I+sC_c)$ cancels the $\pm s^2C_c^2$ terms and gives

$$
\frac{v'_{out}}{v_{ground}}=-\frac{g_{mI}g_{mII}+s(C_LG_I-C_cg_{mI})+s^2C_cC_L}{D(s)},
$$

where the denominator is the exact closed-loop follower characteristic polynomial:

$$
D(s)=g_{mI}g_{mII}+G_IG_{II}+s\left[C_c(g_{mII}-g_{mI}+G_I+G_{II})+C_LG_I\right]+s^2C_cC_L.
$$

Adding $v_{ground}$ back via $v_{out}/v_{ground}=1+v'_{out}/v_{ground}$ cancels the $g_{mI}g_{mII}$, $sC_LG_I$, $-sC_cg_{mI}$, and $s^2C_cC_L$ terms in the numerator, leaving

$$
\frac{v_{out}}{v_{ground}}=\frac{G_IG_{II}+sC_c(g_{mII}+G_I+G_{II})}{g_{mI}g_{mII}+G_IG_{II}+s\left[C_c(g_{mII}-g_{mI}+G_I+G_{II})+C_LG_I\right]+s^2C_cC_L}.
$$

### Step 4 — Low-frequency gain and roots

At dc ($s=0$),

$$
\frac{v_{out}}{v_{ground}}(0)=\frac{G_IG_{II}}{g_{mI}g_{mII}+G_IG_{II}}\approx\frac{G_IG_{II}}{g_{mI}g_{mII}}=\frac1{A_v(0)},
$$

in phase with $v_{ground}$. Setting the numerator to zero gives the exact LHP zero, which for $g_{mII}\gg G_I,G_{II}$ is

$$
z=-\frac{G_IG_{II}}{C_c(g_{mII}+G_I+G_{II})}\approx-\frac{G_IG_{II}}{g_{mII}C_c}=-|p_1|=-\frac{GB}{A_v(0)},
$$

the open-loop dominant pole of the op amp.

For $g_{mI},g_{mII}\gg G_I,G_{II}$ (and $C_cg_{mII}\gg C_LG_I$), the denominator simplifies to

$$
D(s)\approx s^2C_cC_L+sC_c(g_{mII}-g_{mI})+g_{mI}g_{mII},
$$

which is identical to the closed-loop denominator of the unity-gain follower (and hence gives the same roots as the zeros of the follower-measured $\mathrm{PSRR}^+=(1+A_v)/A_{dd}$). Its roots are real if and only if $|p_2|/GB\ge 4/(1-g_{mI}/g_{mII})^2$, where $GB=g_{mI}/C_c$ and $|p_2|=g_{mII}/C_L$. When $g_{mII}\gg g_{mI}$ and the poles are widely spaced ($|p_2|\gg GB$), $D(s)$ factors approximately as $g_{mI}g_{mII}(1+sC_c/g_{mI})(1+sC_L/g_{mII})$, giving

$$
p_A\approx-\frac{g_{mI}}{C_c}=-GB,\qquad p_B\approx-\frac{g_{mII}}{C_L}=-|p_2| .
$$

(In typical designs with moderate phase margin where $|p_2|/GB<4/(1-g_{mI}/g_{mII})^2$, the quadratic instead gives a complex-conjugate pair with natural frequency $\omega_n=\sqrt{GB\cdot|p_2|}$ and $2\zeta\omega_n\approx(g_{mII}-g_{mI})/C_L$.) Under the widely-spaced-pole approximation,

$$
\frac{v_{out}}{v_{ground}}\approx\frac1{A_v(0)}\cdot\frac{1+s/|p_1|}{(1+s/GB)(1+s/|p_2|)} .
$$

### Step 5 — Frequency-response shape and transistor-level note

The magnitude response has a band-pass shape:

- **$\omega \ll |p_1|$**: constant at $1/A_v(0)$ — high loop gain holds $v_{out}$ close to the quiet input at M1, suppressing ground noise.
- **$|p_1| \ll \omega \ll GB$**: rises at $+20$ dB/decade (approximately $s/GB$) as the open-loop gain rolls off.
- **$GB \ll \omega \ll |p_2|$**: flat at $\approx g_{mII}/(g_{mII}-g_{mI})\approx 1$ ($0$ dB) — the feedback loop has opened while $C_c$ shorts M6's gate to its drain, so the output rides almost unattenuated with the moving supplies.
- **$\omega \gg |p_2|$**: falls at $-20$ dB/decade (approximately $|p_2|/s$) as $C_L$ shunts the output node to signal ground against M6's effective conductance $g_{mII}$.

**Transistor-level note.** The two-node model neglects the finite output conductance $g_{ds5}$ of tail transistor M5. In a full transistor-level small-signal model, $g_{ds5}$ creates a first-stage common-mode gain $A_{cm1}\approx -g_{ds5}/(2g_{m3})$ and an overall two-stage open-loop common-mode gain $A_{cm}=A_{cm1}A_2\approx +g_{ds5}g_{m6}/[2g_{m3}(g_{ds6}+g_{ds7})]$. Because the shifted-frame inputs carry a common-mode component $v'_{icm}=(v'_{g1}+v'_{g2})/2=v_{out}/2-v_{ground}$, solving $v_{out}-v_{ground}=A_v(0)(-v_{out})+A_{cm}(v_{out}/2-v_{ground})$ scales the low-frequency gain to $(1-A_{cm})/(1+A_v(0)-A_{cm}/2)\approx(1-A_{cm})/A_v(0)$ (typically $\approx 0.5\text{--}0.6$ times the two-node value). Since the $sC_cg_{mII}$ numerator term is essentially unaffected, the zero moves by the same factor to $z\approx -(1-A_{cm})|p_1|$ (and crosses into the RHP if $A_{cm}>1$), while the closed-loop poles are virtually unchanged.
