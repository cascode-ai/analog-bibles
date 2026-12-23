# Detailed solution - R469

**Approach.** Label the upper input terminal (gates of $M_1, M_1'$) as $V_{in1}$, the lower input terminal (gates of $M_2, M_2'$) as $V_{in2}$, the $M_1$/$M_3$ drain ($M_5$ gate) as node X, and the $M_2$/$M_4$ drain ($M_6$ gate) as node Y. Each output receives two signal currents: one from the slow path (input pair → X or Y → CS device $M_5$ or $M_6$) and one directly from the fast pair $M_1'$/$M_2'$, whose drains are tied to the outputs. Find each current, check from the cross-connection that they add in phase, multiply by the output resistance, then examine which devices limit the output range.

### Step 1 — Slow path: current delivered to $V_{out1}$

Apply a differential input $v_{in} = v_{in1} - v_{in2}$ with $v_{g1} = v_{g1'} = +v_{in}/2$ and $v_{g2} = v_{g2'} = -v_{in}/2$; by symmetry, both tail nodes are virtual grounds for differential signals. KCL at node X (the gate of $M_5$ draws no current):

$$
\begin{aligned}
g_{m1}v_{sg1} &= \frac{v_X}{r_{O1}\parallel r_{O3}}, \qquad v_{sg1} = -\frac{v_{in}}{2}\\
v_X &= -g_{m1}(r_{O1}\parallel r_{O3})\frac{v_{in}}{2} .
\end{aligned}
$$

$M_5$ (source grounded) pulls $g_{m5}v_X$ out of $V_{out1}$, so it effectively *pushes in*

$$i_{slow} = -g_{m5}v_X = g_{m1}(r_{O1}\parallel r_{O3})\,g_{m5}\,\frac{v_{in}}{2} .$$

The two inversions make the slow path non-inverting from $V_{in1}$ to $V_{out1}$.

### Step 2 — Fast path: current delivered to $V_{out1}$

$V_{out1}$ is tied to the drain of $M_2'$, whose gate moves by $-v_{in}/2$; its source-gate voltage rises by $v_{in}/2$, so using $g_{m2'} = g_{m1'}$ (by symmetry $M_1' = M_2'$) it pushes more current into $V_{out1}$:

$$i_{fast} = g_{m1'}\,\frac{v_{in}}{2}.$$

This has the **same sign** as $i_{slow}$, which is the purpose of the cross-connection: if $M_1'$ fed $V_{out1}$, the fast path would subtract from the slow one.

### Step 3 — Output resistance and gain

On one side, $M_1$ draws $g_{m1}v_{in}/2$ out of X, which has $r_{O1}\parallel r_{O3}$ to ground; at $V_{out1}$, $M_5$ pulls $g_{m5}v_X$, $M_2'$ injects $g_{m1'}v_{in}/2$, and $r_{O5}$, $r_{O7}$ (fixed gate), and $r_{O2'} = r_{O1'}$ ($M_2'$, source at a virtual ground) connect to ac ground.

<!-- diagram: diagram-01.cir -->

KCL at $V_{out1}$:

$$
\begin{aligned}
i_{slow} + i_{fast} &= \frac{v_{out1}}{r_{O5}\parallel r_{O7}\parallel r_{O1'}}\\
v_{out1} &= \left[g_{m1}(r_{O1}\parallel r_{O3})\,g_{m5} + g_{m1'}\right](r_{O5}\parallel r_{O7}\parallel r_{O1'})\,\frac{v_{in}}{2} .
\end{aligned}
$$

By symmetry $v_{out2} = -v_{out1}$, so

$$A_v = \frac{v_{out1} - v_{out2}}{v_{in}} = \left[g_{m1}(r_{O1}\parallel r_{O3})\,g_{m5} + g_{m1'}\right](r_{O5}\parallel r_{O7}\parallel r_{O1'}).$$

The slow path's transconductance is $g_{m5}$ times the first-stage gain $g_{m1}(r_{O1}\parallel r_{O3})$, typically 20–50, so at low frequency the fast path adds only a few percent:

$$A_v \approx g_{m1}g_{m5}(r_{O1}\parallel r_{O3})(r_{O5}\parallel r_{O7}\parallel r_{O1'}).$$

Its value appears at high frequencies, where the slow path has rolled off (pole at X) and the fast path still delivers $g_{m1'}$ to the output. The extra $r_{O1'}$ slightly *lowers* the output resistance compared with a plain two-stage design.

### Step 4 — Output swing: which devices limit it?

**Lower end.** $M_5$ (source grounded) needs $V_{out} \ge V_{OD5}$ (similarly $M_6$ on the $V_{out2}$ side); the PMOS devices $M_2'$ and $M_7$ remain deeper in saturation as $V_{out}$ drops. So $V_{out,min} = V_{OD5}$.

**Upper end, two candidates.**

1. $M_7$ (source at $V_{DD}$): $V_{out} \le V_{DD} - |V_{OD7}|$.
2. $M_2'$ (drain at $V_{out1}$, gate at $V_{in2} \approx V_{in,CM}$ since the high differential gain keeps $|v_{in}|$ very small across the output swing):
$$V_{out} \le V_{in,CM} + |V_{TH1'}| .$$

The fast pair's own tail current source needs headroom $|V_{OD,tail'}|$, requiring $V_{in,CM} \le V_{DD} - |V_{GS1'}| - |V_{OD,tail'}|$. Using $|V_{GS1'}| = |V_{TH1'}| + |V_{OD1'}|$:

$$V_{in,CM} + |V_{TH1'}| \le V_{DD} - |V_{OD1'}| - |V_{OD,tail'}| .$$

This is below the $M_7$ bound unless $|V_{OD7}|$ exceeds $|V_{OD1'}| + |V_{OD,tail'}|$ (unusual), and lower still for any input CM below its maximum. Hence

$$V_{out,max} \approx \min\left(V_{DD} - |V_{OD7}|,\; V_{in,CM} + |V_{TH1'}|\right),$$

normally set by **$M_1'$ and $M_2'$**: tying the fast pair's drains to the outputs makes the output swing depend on the input CM level, the price of the feedforward path.

### Result

$$|A_v| = \left[g_{m1}(r_{O1}\parallel r_{O3})\,g_{m5} + g_{m1'}\right](r_{O5}\parallel r_{O7}\parallel r_{O1'}),$$

with the slow and fast transconductances adding in phase thanks to the cross-connected drains ($M_2'$ to $V_{out1}$, $M_1'$ to $V_{out2}$).

The upper output swing is typically limited by the **fast-path transistors $M_1'$ and $M_2'$**. Their drains sit at the outputs while their gates sit near the input CM level, so an output cannot rise above about $V_{in,CM} + |V_{TH1'}|$ without pushing them into triode. This is usually below the $V_{DD} - |V_{OD7}|$ limit of the PMOS loads $M_7$/$M_8$. The lower limit is $V_{OD5}$ (set by $M_5$/$M_6$).

**Common mistake.** Missing the cross-connection and subtracting the fast-path current, $[g_{m1}(r_{O1}\parallel r_{O3})g_{m5} - g_{m1'}]$. $M_2'$ (gate at $V_{in2}$) feeds $V_{out1}$ precisely so that its current rises when the slow path pushes $V_{out1}$ up.

**Common mistake.** Letting the fast pair's drains feed X/Y, which would multiply $g_{m1'}$ by the second-stage gain. They connect directly to the outputs, where they also add $r_{O1'}$ in parallel.

**Common mistake.** Concluding that $M_5$–$M_8$ alone set the swing. The fast-pair devices hang on the outputs, and $V_{out} \le V_{in,CM} + |V_{TH1'}|$ is usually the tighter upper limit.
