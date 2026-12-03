# Detailed solution - R204

**Approach:** In the differential half circuit the tail node P is a virtual ground. The key is the cross-coupled load: the gate of $M_3$ is driven by the *opposite* output, which moves by $-v_X$ for a differential signal, so seen from X, $M_3$ is a negative resistance $-1/g_{m3}$. KCL at X gives the gain, whose sign then needs interpreting.

### Step 1 — Small-signal model of the half circuit

Let $v_d=v_{in1}-v_{in2}$.

Call the left output (drains of $M_1$, $M_3$; gate of $M_4$) X and the right output (drains of $M_2$, $M_4$; gate of $M_3$) Y. With $v_{in1} = +v_d/2$, $v_{in2} = -v_d/2$, symmetry gives $v_Y = -v_X$, and P stays at ac ground. At X:

- $M_1$ (gate at $v_d/2$, source at ac ground): the current leaving X through $M_1$ is $g_{m1}v_d/2 + v_X/r_{O1}$.
- $M_3$ (source at ac ground, drain at X, gate at Y): its drain-to-source current, leaving X, is
$$g_{m3}v_{gs3} + \frac{v_{ds3}}{r_{O3}} = g_{m3}v_Y + \frac{v_X}{r_{O3}} = -g_{m3}v_X + \frac{v_X}{r_{O3}} .$$

The term $-g_{m3}v_X$ has the "wrong" sign: when X rises, $M_3$ pushes *more* current into X. So it acts as a resistance $-1/g_{m3}$ from X to ac ground.

<!-- diagram: diagram-01.cir -->

### Step 2 — KCL at X and the gain

The currents leaving X sum to zero:

$$g_{m1}\frac{v_d}{2} + \frac{v_X}{r_{O1}} - g_{m3}v_X + \frac{v_X}{r_{O3}} = 0 .$$

Solving:

$$
\begin{aligned}
v_X\left(\frac{1}{r_{O1}} + \frac{1}{r_{O3}} - g_{m3}\right) &= -g_{m1}\frac{v_d}{2}\\
v_X &= -\frac{g_{m1}}{\dfrac{1}{r_{O1}} + \dfrac{1}{r_{O3}} - g_{m3}}\cdot\frac{v_d}{2}.
\end{aligned}
$$

With $v_{out} = v_X - v_Y = 2v_X$:

$$A_v = \frac{v_{out}}{v_{in1} - v_{in2}} = -\frac{g_{m1}}{\dfrac{1}{r_{O1}} + \dfrac{1}{r_{O3}} - g_{m3}} = -g_{m1}\left[r_{O1}\,\Big\|\,r_{O3}\,\Big\|\left(-\frac{1}{g_{m3}}\right)\right].$$

### Step 3 — Check with the full two-node equations

Without assuming $v_Y = -v_X$, KCL at X and at Y give:

$$
\begin{aligned}
&g_{m1}\frac{v_d}{2} + \frac{v_X}{r_{O1}} + g_{m3}v_Y + \frac{v_X}{r_{O3}} = 0,\\
-&g_{m1}\frac{v_d}{2} + \frac{v_Y}{r_{O1}} + g_{m3}v_X + \frac{v_Y}{r_{O3}} = 0.
\end{aligned}
$$

Subtracting gives $g_{m1}v_d + (v_X - v_Y)(1/r_{O1} + 1/r_{O3} - g_{m3}) = 0$, the same differential gain. Adding gives $(v_X + v_Y)(1/r_{O1} + 1/r_{O3} + g_{m3}) = 0$, so $v_X + v_Y = 0$: for common-mode signals the cross-coupled pair looks like a pair of diodes ($+g_{m3}$), for differential signals like a negative resistance ($-g_{m3}$).

### Step 4 — Gain and differential stability

Let $G_{\rm net}=1/r_{O1}+1/r_{O3}-g_{m3}$. With capacitance $C>0$ at each output and zero input increment, the differential disturbance satisfies $C\,dv_X/dt=-G_{\rm net}v_X$.

- For $G_{\rm net}>0$, the disturbance decays and the differential gain is $-g_{m1}/G_{\rm net}$. Its magnitude becomes large as $G_{\rm net}$ approaches zero from above.
- For $G_{\rm net}=0$, the first-order restoring term is zero and the linear DC gain equation is singular.
- For $G_{\rm net}<0$, the disturbance grows exponentially. The algebra gives a formal positive gain, and the symmetric bias is unstable and regenerative.

For example, take $g_{m1}=1\ \mathrm{mS}$ and $r_{O1}=r_{O3}=50\ \mathrm{k}\Omega$, giving $0.04\ \mathrm{mS}$ of positive conductance. With $g_{m3}=0.03\ \mathrm{mS}$, $G_{\rm net}=0.01\ \mathrm{mS}$ and $A_v=-100\ \mathrm{V/V}$. With $g_{m3}=1\ \mathrm{mS}$, $G_{\rm net}=-0.96\ \mathrm{mS}$ and the formal gain is $+1.04\ \mathrm{V/V}$.

**Common mistake:** Treating the cross-coupled devices as diode loads, $-g_{m1}(r_{O1}\parallel r_{O3}\parallel 1/g_{m3})$. The gate is at the *opposite* output, which moves the other way for differential signals, so the sign of the $g_{m3}$ term flips.

**Common mistake:** Treating $M_3$/$M_4$ as current sources, $-g_{m1}(r_{O1}\parallel r_{O3})$. Their gates are driven by the outputs, so their transconductance enters the load.

**Common mistake:** Presenting the result as a large stable gain without checking the sign of the denominator. When $g_{m3}(r_{O1}\parallel r_{O3}) > 1$, the circuit is a latch, not an amplifier.
