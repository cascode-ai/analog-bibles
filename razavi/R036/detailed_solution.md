# Detailed solution - R036

**Approach:** Allow the initial low-input state to evolve before the input rises. Use $t=0$ for the specified capacitor initial condition and $t=t_1$ for the later rising edge; assume the pre-edge state has settled, as requested in H1.

### 1. Model and initial condition

Define $V_{C1}=V_{in}-V_X=V_{GS}$, positive on the gate plate. The channel-strength factor $\mu_nC_{ox}(W/L)$ has units $\mathrm{A/V^2}$; $\mu_n$ is mobility, $C_{ox}$ is oxide capacitance per area, and $W/L$ is device width-to-length ratio. Set

$$\tau=\frac{C_1}{(2.3\,\mathrm V)\mu_nC_{ox}(W/L)}.$$

The analytic waveform uses the ideal fixed-threshold square law, $V_{TH}=0.7\,\mathrm V$, with body effect and channel-length modulation omitted ($\gamma=\lambda=0$ in this approximation). Neglect gate current, body-junction current, leakage and unshown capacitances in both intervals. These simplify the nonzero Table 2.1 parameters rather than replacing their stated values. A long low-input interval, $t_1\gg\tau$, is assumed for the settled-edge sketch.

Initially $V_{in}=0$ and $V_{C1}=3\,\mathrm V$, hence

$$V_X(0)=V_{in}(0)-V_{C1}(0)=-3\,\mathrm V.$$

This is an initial state, not the pre-edge steady state.

### 2. Low input: saturation charging toward −0.7 V

Before $t_1$, the gate is at 0 V and the drain at 3 V. X is the lower-potential source:

$$V_{GS}=-V_X,\qquad V_{DS}=3\,\mathrm V-V_X,\qquad V_{GD}=-3\,\mathrm V.$$

At the initial point $V_{GS}=3\,\mathrm V>V_{TH}$. The saturation inequality is

$$3\,\mathrm V-V_X\ge -V_X-0.7\,\mathrm V,$$

so it holds throughout conduction. The drain supplies current to X through the channel. Since the input plate is fixed,

$$C_1\frac{dV_X}{dt}=
\frac{\mu_nC_{ox}(W/L)}{2}(-V_X-0.7\,\mathrm V)^2.$$

Integration from $V_X(0)=-3\,\mathrm V$ gives

$$\frac{1}{-V_X(t)-0.7\,\mathrm V}-\frac{1}{2.3\,\mathrm V}
=\frac{\mu_nC_{ox}(W/L)}{2C_1}t,$$

$$V_X(t)=-3\,\mathrm V+(2.3\,\mathrm V)\frac{t}{t+2\tau}
=-0.7\,\mathrm V-\frac{(4.6\,\mathrm V)\tau}{t+2\tau}.$$

For example, $V_X(2\tau)=-1.85\,\mathrm V$ and $V_X(20\tau)=-0.909091\,\mathrm V$. The slope decreases, with a $1/t$ tail. In the settled limit,

$$V_X(t_1^-)\simeq-0.7\,\mathrm V,\qquad V_{C1}(t_1^-)\simeq0.7\,\mathrm V.$$

### 3. Rising edge: bootstrap by 3 V

An ideal edge transfers no impulse of charge through the finite channel current. With no other capacitive path at X, $V_{C1}$ is continuous:

$$\Delta V_X=\Delta V_{in}=+3\,\mathrm V,\qquad
V_X(t_1^+)\simeq-0.7\,\mathrm V+3\,\mathrm V=2.3\,\mathrm V.$$

The capacitor is now storing 0.7 V, not its initial 3 V. Its direct gate–source connection means that $V_{GS}$ is unchanged by the input edge.

### 4. After the edge: zero-current hold

In the settled ideal limit, $V_G=V_D=3\,\mathrm V$, $V_X=2.3\,\mathrm V$, so

$$V_{GS}=V_{DS}=0.7\,\mathrm V,\qquad I_D=0,\qquad
V_X(t)=2.3\,\mathrm V\quad(t>t_1).$$

The ideal square-law channel is at threshold, with zero current; it does not start a new rise from 0 V. For a finite low-input duration the exact pre-edge value remains below −0.7 V, so

$$V_X(t_1^+)=2.3\,\mathrm V-\frac{(4.6\,\mathrm V)\tau}{t_1+2\tau}.$$

That finite-duration case retains positive overdrive and continues charging. The flat post-edge trace specifically uses H1's settled-before-edge approximation, not a claim of finite-time exact settling.

![Low-input charging, settled rising edge and hold](/q/R036/solution-vx.svg)

The left panel samples the exact low-input charging law. The right panel assumes the later pre-edge state is settled. The axes are independent; the edge is not assigned to the left panel's final finite time.

### 5. Scope of the ideal result

With grounded bulk, the negative X interval forward biases the source–body junction. The fixed-threshold channel law intentionally excludes this current; the reverse-bias body-effect formula must not be extrapolated to $V_X=-3\,\mathrm V$. A full Table 2.1 transient needs junction geometry, device size, capacitance and input-edge data.

For the same stipulated post-edge value $V_X=2.3\,\mathrm V$, the table's reverse-bias body effect gives

$$V_{TH}(2.3\,\mathrm V)=0.7\,\mathrm V+
(0.45\,\mathrm{V^{1/2}})[\sqrt{3.2\,\mathrm V}-\sqrt{0.9\,\mathrm V}]
\simeq1.0781\,\mathrm V>V_{GS}=0.7\,\mathrm V.$$

Thus this state remains off if that effect alone is restored after the edge. This does not establish an unchanged 2.3 V result when junction effects are also restored during the negative pre-edge interval. Parasitic capacitances can reduce the bootstrap step and leakage can change the held voltage over time.

**Common mistake:** Reapply $V_{C1}=3\,\mathrm V$ at $t_1$ and infer a jump to 0 V. The initial charge has already evolved.

**Common mistake:** Add a post-edge source-follower rise to 1.965 V after assuming the pre-edge state settled in the stated ideal model. Those are different initial/model assumptions.

**Common mistake:** Treat a fixed −0.7 V diode clamp as given data. The −0.7 V above is the channel-threshold limiting result of the explicit ideal approximation.
