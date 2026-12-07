# Detailed solution - R058

### General initial condition and KCL

The restored question specifies $V_X(0^-)=V_{DD}$, not a pre-step dc equilibrium or $V_Y(0^-)$. Define the unknown preserved voltage $K=V_{DD}-V_Y(0^-)$, $\beta=\mu_nC_{ox}W/L$ and $[v]_+=\max(v,0)$. KCL at the floating gate and capacitor-voltage continuity give

$$C_1\frac{d(V_X-V_Y)}{dt}=0,\qquad V_X-V_Y=K,\qquad\Delta V_X=\Delta V_Y=\Delta V_{in}.$$

For a constant input after the step, define $z=V_X-V_{DD}-V_{TH}$ and $I_{sat}=\beta[K-V_{TH}]_+^2/2$. In the ideal long-channel model with the specified $\lambda=\gamma=0$, the signed current from $V_{DD}$ to Y and the node equation are

$$I_M=\frac{\beta}{2}\left([K-V_{TH}]_+^2-[z]_+^2\right),\qquad C_2\frac{dz}{dt}=I_{sat}-I_1-\frac{\beta}{2}[z]_+^2.$$

This uses the overdrive at each channel end, so it includes source–drain reversal; the current is not an odd function of $V_{DS}$ with the originally defined $V_{GS}$ held fixed. Once $z(t)$ is found, $V_X=V_{DD}+V_{TH}+z$ and $V_Y=V_X-K$. The model assumes a compliant current sink and negligible junction current; stop any trajectory at a compliance, forward-junction or other device-model boundary rather than extrapolating it indefinitely.
### Negative-step response without assuming equilibrium

$$V_X(0^+)=V_{DD}-V_{TH},\qquad V_Y(0^+)=V_{DD}-K-V_{TH},\qquad z_0=-2V_{TH}.$$

Initially the overdrive at the $V_{DD}$ end is negative. If $K>V_{TH}$, the conducting channel is saturated; otherwise it is off. Either way the common initial slope is $A/C_2$, where $A=I_{sat}-I_1$.

- $A=0$: both voltages stay at the jumped values.
- $A<0$: both decrease linearly while $z\le0$, until compliance or a junction limits the model.
- $A>0$: both first increase linearly. At $t_b=2C_2V_{TH}/A$, $z=0$; subsequently $z=\sqrt{2A/\beta}\tanh[\sqrt{A\beta/2}(t-t_b)/C_2]$, approaching a positive equilibrium.

For the illustrative values $V_{DD}=3\ \mathrm{V}$, $V_{TH}=0.7\ \mathrm{V}$, $I_1=0.1\ \mathrm{mA}$, $\beta=1\ \mathrm{mA/V^2}$ and $C_2=1\ \mathrm{pF}$, choosing $K=1.3\ \mathrm{V}$ gives $A=0.08\ \mathrm{mA}$: X jumps to $2.3\ \mathrm{V}$, Y to $1.0\ \mathrm{V}$, and both initially rise at $0.08\ \mathrm{V/ns}$. They reach $z=0$ at $17.5\ \mathrm{ns}$ and approach $(4.1,2.8)\ \mathrm{V}$ within the ideal model. Therefore horizontal post-step traces require an additional equilibrium condition.

## Conditional example: pre-step dc equilibrium

Only this example assumes that the circuit was at a compliant dc equilibrium before the step. Then $I_{sat}=I_1$ and $K=V_{TH}+\sqrt{2I_1/\beta}$. All constant pre-step traces, numerical waveforms and final values in this section use that extra condition. The figures use $V_{DD}=3\ \mathrm{V}$, $V_{TH}=0.7\ \mathrm{V}$, $I_1=0.1\ \mathrm{mA}$, $\beta=1\ \mathrm{mA/V^2}$ and $C_2=1\ \mathrm{pF}$; the positive-step example additionally uses $V_0=1\ \mathrm{V}$.


Approach. Node X touches only the gate of $M_1$ and capacitor $C_1$, so the charge on $C_1$ cannot change and $V_X - V_Y$ stays equal to $V_{GS1}$. The negative input step is coupled fully to Y through $C_2$, and X follows. Then check the region of $M_1$ after the step: if it is still saturated, it still carries exactly $I_1$, no net current flows into $C_2$, and nothing moves afterwards.

### Step 1 — The initial state

Before $t = 0$, $M_1$ carries $I_1$ with $V_{DS1} = V_{DD} - V_Y = V_{GS1}$, so it is saturated, and with $\lambda = 0$

$$I_1 = \frac{\beta}{2}(V_{GS1} - V_{TH})^2 \quad\Longrightarrow\quad V_{GS1} = V_{TH} + \sqrt{\frac{2I_1}{\beta}} .$$

With the overdrive $V_{ov} = \sqrt{2I_1/\beta}$, initially

$$V_X(0^-) = V_{DD}, \qquad V_Y(0^-) = V_{DD} - V_{GS1} = V_{DD} - V_{TH} - V_{ov} .$$

### Step 2 — Node X floats, so $V_X - V_Y$ is constant

The gate of $M_1$ draws no current (its capacitances are neglected), so the only element that could carry current into X is $C_1$, and that current has nowhere to go:

$$C_1\frac{d(V_X - V_Y)}{dt} = 0 \quad\Longrightarrow\quad V_X(t) - V_Y(t) = V_{GS1}\ \text{for all}\ t .$$

$C_1$ acts as a floating battery: X copies every change of Y, and the gate–source voltage of $M_1$ never changes.

### Step 3 — The jump at $t = 0$

At $t = 0$, $V_{in}$ drops by $V_0 = V_{TH}$. Finite currents cannot change the voltage across $C_2$ instantly, and no charge can pass through $C_1$ to the floating node X, so the full step appears at Y, and X follows:

$$V_Y(0^+) = V_Y(0^-) - V_{TH} = V_{DD} - V_{GS1} - V_{TH}, \qquad V_X(0^+) = V_{DD} - V_{TH} .$$

### Step 4 — Region of $M_1$ after the step

Just after the step:

$$
\begin{aligned}
V_{GS1} &= V_X - V_Y\quad\text{(unchanged)},\\
V_{DS1} &= V_{DD} - V_Y(0^+) = V_{GS1} + V_{TH} .
\end{aligned}
$$

Since

$$V_{GS1} + V_{TH} \;>\; V_{GS1} \;>\; V_{GS1} - V_{TH},$$

$M_1$ remains saturated, with even more margin than before: its source moved down while its drain stayed at $V_{DD}$. With $\lambda = 0$ its current depends only on the unchanged $V_{GS1}$:

$$I_{M1} = \frac{\beta}{2}(V_{GS1} - V_{TH})^2 = I_1 .$$

### Step 5 — KCL at node Y: nothing moves after the step

For $t > 0$, $V_{in}$ is constant, so the current flowing from $C_2$ into Y is $C_2\,d(V_{in} - V_Y)/dt = -C_2\,dV_Y/dt$, and $C_1$ carries none (Step 2). KCL at node Y, with $I_{M1} = I_1$:

$$I_{M1} - C_2\frac{dV_Y}{dt} = I_1 \quad\Longrightarrow\quad C_2\frac{dV_Y}{dt} = I_{M1} - I_1 = 0 \quad\Longrightarrow\quad \frac{dV_Y}{dt} = 0 .$$

$M_1$ supplies exactly what $I_1$ draws, so $C_2$ is neither charged nor discharged, and Y (and with it X) stays at its post-step value indefinitely: no resistor or other dc path can pull the nodes back.

This assumes the current source $I_1$ still has enough voltage across it to operate, i.e. $V_Y(0^+) = V_{DD} - 2V_{TH} - V_{ov}$ stays above the minimum voltage that $I_1$ needs.

### Step 6 — The waveforms

| Time | $V_X$ | $V_Y$ |
|---|---|---|
| $t < 0$ | $V_{DD}$ | $V_{DD} - V_{TH} - \sqrt{2I_1/\beta}$ |
| $t > 0$ (constant) | $V_{DD} - V_{TH}$ | $V_{DD} - 2V_{TH} - \sqrt{2I_1/\beta}$ |

![Negative-step waveform of $V_X$](/q/R058/solution-vx.svg)

![Negative-step waveform of $V_Y$](/q/R058/solution-vy.svg)

Both are step functions: flat, a sudden drop of exactly $V_{TH}$ at $t = 0$, then flat again, always $V_{GS1}$ apart.

Numerical illustration (assumed values: $V_{DD} = 3$ V, $V_{TH} = 0.7$ V, $\beta = 1\ \mathrm{mA/V^2}$, $I_1 = 0.1$ mA):

$$V_{ov} = \sqrt{\frac{2(0.1\ \mathrm{mA})}{1\ \mathrm{mA/V^2}}} = 0.447\ \mathrm{V}, \qquad V_{GS1} = 0.7 + 0.447 = 1.147\ \mathrm{V}.$$

$V_X$: 3 V before, 2.3 V after. $V_Y$: 1.853 V before, 1.153 V after. $M_1$'s $V_{DS}$ grows from 1.147 V to 1.847 V, still far above $V_{ov} = 0.447$ V.

Contrast with a positive step. A positive step larger than $V_{TH}$ would raise Y toward $V_{DD}$ and squeeze $V_{DS1}$ below $V_{ov}$, pushing $M_1$ into triode; the current deficit would then discharge $C_2$. A negative step only increases $V_{DS1}$, so $M_1$ stays saturated and the nodes stay where the step puts them. (With a nonzero $\lambda$, the larger $V_{DS1}$ would make $M_1$ carry slightly more than $I_1$ and Y would creep up slowly; with $\lambda = 0$ it is exactly constant.)

### Result

At $t = 0$ both nodes drop by $V_{TH}$ and then stay constant:

$$V_X = V_{DD} - V_{TH}, \qquad V_Y = V_{DD} - V_{GS1} - V_{TH} = V_{DD} - 2V_{TH} - \sqrt{2I_1/\beta}\qquad(t > 0).$$

Reason: $C_1$ cannot discharge (node X has no current path), so $V_{GS1}$ is unchanged. $M_1$, whose $V_{DS}$ has increased to $V_{GS1} + V_{TH}$, stays saturated and carries exactly $I_1$ ($\lambda = 0$), so no net current flows into $C_2$ and the voltages do not change.

Common mistake. Keeping $V_X$ at $V_{DD}$. X is connected only to $C_1$ and an insulated gate, so the voltage across $C_1$ is fixed and X must follow Y down.

Common mistake. Predicting a recovery toward the original voltages. $M_1$ is saturated with an unchanged $V_{GS}$, so it delivers exactly $I_1$, and nothing can supply the net current needed to recharge $C_2$.

Common mistake. Making the nodes move in opposite directions or by different amounts. With X floating, $C_1$ is only a level shifter, so both nodes move by the same $V_{TH}$, in the same direction.
