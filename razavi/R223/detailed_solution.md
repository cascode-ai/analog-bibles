# Detailed solution - R223

**Approach:** Use the two ideal current sources to determine the branch signal currents. Then use the device equations to find the node voltages that satisfy those currents.

### Step 1 — Bias point and small-signal model

Let P be the common source node. At dc, $I_{D1}=I_1$ and $I_{D1}+I_{D2}=I_{SS}$, so $I_{D2}=I_{SS}-I_1$. Positive branch currents require $0<I_1<I_{SS}$. The gain below uses the saturation small-signal model, which also requires the dc bias to give each device $V_{DS}\ge V_{GS}-V_{TH}$, with $V_{TH}$ evaluated at its body bias. The problem gives no dc voltages to check this headroom numerically.

At the bias point, $g_{mj}$ and $g_{mbj}$ are the gate and body transconductances of $M_j$, and $r_{Oj}$ is its output resistance. The usual first-order estimate $r_{Oj}\simeq1/(\lambda I_{Dj})$ shows why $\lambda>0$ gives a finite resistance for each conducting device.

The constant voltages $V_b$ and $V_{DD}$ are at ac ground, and the ideal current sources are open circuits. With both bulks at ground, $v_{bs1}=v_{bs2}=-v_P$, while $v_{gs1}=v_{in}-v_P$ and $v_{gs2}=-v_P$.

<!-- diagram: diagram-01.cir -->

Take $i_j$ from drain to source. The general current equation $i_j=g_{mj}v_{gsj}+g_{mbj}v_{bsj}+v_{dsj}/r_{Oj}$ then gives

$$
\begin{aligned}
i_1&=g_{m1}(v_{in}-v_P)-g_{mb1}v_P+\frac{v_{out1}-v_P}{r_{O1}},\\
i_2&=-g_{m2}v_P-g_{mb2}v_P+\frac{v_{out2}-v_P}{r_{O2}}.
\end{aligned}
$$

### Step 2 — Solve the branch currents and second output

At $V_{out1}$ the open $I_1$ branch supplies zero signal current, so Kirchhoff’s current law (KCL) gives $i_1=0$. At P the open tail branch takes zero signal current. Hence

$$i_1+i_2=0\quad\Longrightarrow\quad i_2=0.$$

At $V_{out2}$, the resistor supplies $i_2$ from ac ground. Therefore

$$\frac{0-v_{out2}}{R_1}=i_2\quad\Longrightarrow\quad v_{out2}=0,\qquad \frac{V_{out2}}{V_{in}}=0.$$

### Step 3 — Solve the common source voltage and first output

With both $i_2$ and $v_{out2}$ zero, the $M_2$ current equation becomes

$$0=-\left(g_{m2}+g_{mb2}+\frac{1}{r_{O2}}\right)v_P.$$

The coefficient in parentheses is positive for the conducting device, so $v_P=0$. The body-effect terms therefore vanish even though $\gamma>0$.

Substituting $v_P=0$ and $i_1=0$ into the $M_1$ equation gives

$$0=g_{m1}v_{in}+\frac{v_{out1}}{r_{O1}}\quad\Longrightarrow\quad \frac{V_{out1}}{V_{in}}=-g_{m1}r_{O1}.$$

For a positive input increment, the drain voltage of $M_1$ must fall so that the channel-length modulation term cancels the increase $g_{m1}v_{in}$. This gives the inverting intrinsic gain of $M_1$.

**Common mistake:** A standard differential-pair half circuit assumes current steering. Here the two current-source constraints force both branch current increments to zero. Node P is at ac ground by the $M_2$ equation, and $M_1$ sees the full input increment at its gate. The finite $r_{O1}$ supplies the current term that determines the first output.
