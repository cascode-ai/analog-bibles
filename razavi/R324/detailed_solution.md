# Detailed solution - R324

**Approach:** Take $C_1>0$ and first consider the stable case $0<R_1<\infty$. First show that with the main input zeroed, everything in the circuit except $C_1$ forms a linear, source-free, memoryless one-port between the capacitor terminals A and B, which is completely characterized by a frequency-independent resistance $R_1$; combining $R_1$ in parallel with $C_1$ gives $V_X(s)/I_X(s) = R_1/(1 + R_1C_1s)$ with pole $-1/(R_1C_1)$. Then confirm via both the source-free natural response and the nodal admittance determinant that the main transfer function shares this exact pole.

### Step 1 — The rest of the circuit reduces to a resistance $R_1$

Let $C_1$ connect between nodes A and B, with $V_X = V_A - V_B$, and let $I_{\text{rest}}$ be the current entering terminal A of the remaining network (and returning from B). Setting the main input to zero replaces an independent input voltage source with a short circuit (as shown at the left port of Fig. 1) and an independent input current source with an open circuit.

Seen from port A–B with $C_1$ removed, the remaining network is a one-port that:

1. contains no independent sources, so its open-circuit (Thevenin) voltage is zero;
2. is linear, so port voltage is proportional to port current;
3. contains no energy-storage elements (only resistors and controlled sources), so its branch equations do not involve $s$ and the proportionality constant is independent of frequency.

Therefore its port constitutive relation is simply

$$V_X = R_1\,I_{\text{rest}},$$

Here $R_1$ is the resistance seen by the capacitor with the main input zeroed. Keep the controlled sources active when finding it.

### Step 2 — Driving-point impedance $V_X(s)/I_X(s)$

Reconnect $C_1$ across A–B and inject the parallel test current source $I_X$ (labelled $I_{in}$ in Fig. 1, entering node A from node B). By KCL at node A, $I_X$ splits between capacitor $C_1$ and the resistive one-port $R_1$:

$$I_X(s) = C_1s\,V_X(s) + I_{\text{rest}}(s) = C_1s\,V_X(s) + \frac{V_X(s)}{R_1} = V_X(s)\,\frac{1 + R_1C_1s}{R_1}.$$

Solving for the impedance across $C_1$ gives

$$\frac{V_X(s)}{I_X(s)} = \frac{R_1}{1 + R_1C_1s} = R_1 \parallel \frac{1}{C_1s},$$

which has a single pole at

$$s_p = -\frac{1}{R_1C_1},\qquad |\omega_p| = \frac{1}{R_1C_1}.$$

### Step 3 — Why the main transfer function shares this pole

- Time-domain view: When all independent sources (both the main input and $I_X$) are zero, the circuit reduces to $C_1$ discharging into $R_1$:

$$C_1\frac{dV_X}{dt} = -\frac{V_X}{R_1}\quad\Longrightarrow\quad V_X(t) = V_X(0)\,e^{-t/(R_1C_1)}.$$

Because the resistive/controlled-source subnetwork is memoryless, every internal branch voltage and current is a constant multiple of $V_X(t)$, so the network possesses a single natural frequency $s_p = -1/(R_1C_1)$.

- Frequency-domain view: Let $\mathbf u$ have entries $+1,-1$ at A and B and zero elsewhere, omitting any grounded entry. Since $V_X=\mathbf u^T\mathbf V$, the capacitor adds $sC_1\mathbf u\mathbf u^T$ to the nodal matrix. This update has rank one. Every added column is proportional to $\mathbf u$, so determinant terms using two such columns vanish. The determinant is at most linear in $s$. By Cramer's rule it is the common denominator before cancellation. The test impedance already exhibits its only root $s_p$. The main transfer function retains it when the input excites the mode and the output observes it.

### Step 4 — Illustrative example with a controlled source

<!-- diagram: diagram-01.cir -->

Consider a common-source stage with gate resistance $R_S$, drain resistance $R_D$, and a single capacitor $C_{GD}$ between gate (A) and drain (B). Shorting the input voltage source, removing $C_{GD}$, and injecting $I_X$ into gate A from drain B gives $V_G = I_XR_S$ and $-V_D/R_D = g_mV_G + I_X \Rightarrow V_D = -R_DI_X(1 + g_mR_S)$, so $V_X = V_G - V_D = I_X[R_S + R_D(1 + g_mR_S)]$. Thus $R_1 = R_S + R_D + g_mR_SR_D$, giving $\omega_p = 1/[(R_S + R_D + g_mR_SR_D)C_{GD}]$, matching the exact denominator of $\dfrac{(C_{GD}s - g_m)R_D}{1 + (R_S + R_D + g_mR_SR_D)C_{GD}s}$.

### Result

With the main input zeroed, the source-free resistive/controlled-source network seen by $C_1$ reduces to a constant resistance $R_1$, so

$$\frac{V_X(s)}{I_X(s)} = R_1 \parallel \frac{1}{C_1s} = \frac{R_1}{1 + R_1C_1s},$$

yielding the single pole $s_p = -1/(R_1C_1)$ ($|\omega_p| = 1/(R_1C_1)$), which is the unique natural frequency shared by the main transfer function (barring pole–zero cancellation).

For other cases use the port conductance $G=1/R_1$. From $I_X=(G+sC_1)V_X$ we obtain $s_p=-G/C_1$. For $R_1<0$ the pole is in the right half-plane, the natural response grows, and $|s_p|=1/(|R_1|C_1)$. An open port has $G=0$, so $1/(sC_1)$ has a pole at the origin. A short clamps $V_X=0$, leaving no independent capacitor state.

**Common mistake:** Leaving the main input source active (e.g. opening an input voltage source instead of shorting it) when evaluating $R_1$.

**Common mistake:** Overlooking cancellation. The natural mode of a fixed network is unchanged, but a particular input or output can hide it from the transfer function.

**Common mistake:** Equating $R_1$ to a single passive resistor without accounting for controlled sources via a test source across A–B.
