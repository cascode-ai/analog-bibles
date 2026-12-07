# Detailed solution - R038

**Approach:** Discharge the initially charged series capacitors while the input is low. After that state settles, apply the rising edge at $t=t_1$. The floating gate makes both capacitors lose equal charge; their ratio determines the pre-edge endpoint.

### 1. Model, initial voltages and equal-charge loss

Call the input terminal S and the floating gate G. Define the indicated voltages

$$V_{C1}=V_G-V_S,\qquad V_{C2}=V_X-V_G,\qquad r=\frac{C_1}{C_2}>0.$$

Use the ideal long-channel square law with $\lambda=0$, negligible leakage, no gate current and no capacitance beyond $C_1,C_2$. Define channel strength $\mu_nC_{ox}(W/L)$ in $\mathrm{A/V^2}$, where $\mu_n$ is mobility, $C_{ox}$ is oxide capacitance per area and $W/L$ is device width-to-length ratio, and set

$$\tau_1=\frac{C_1}{(2.3\,\mathrm V)\mu_nC_{ox}(W/L)}.$$

The table's nonzero $\lambda$ changes time dependence; the plotted analytic curves omit it explicitly. The pre-edge source is held at $V_S=V_{in}=0$, so with grounded bulk $V_{SB}=0$ and $V_{TH}=0.7\,\mathrm V$ even when body effect is retained. Assume the low-input interval is long enough for the chosen ratio to settle.

At the initial time, both capacitor voltages are 3 V, so

$$V_G(0)=3\,\mathrm V,\qquad V_X(0)=6\,\mathrm V.$$

Let $I_D$ flow from X to S. X-node KCL gives $C_2\dot V_{C2}=-I_D$. Gate-charge conservation gives $C_1\dot V_{C1}-C_2\dot V_{C2}=0$. Thus

$$C_1\dot V_{C1}=C_2\dot V_{C2}=-I_D.$$

Both capacitors lose the same charge $\Delta q(t)=\int_0^t I_D\,dt$, not the same voltage unless they are equal:

$$V_{GS}=3\,\mathrm V-\frac{\Delta q}{C_1},\quad
V_{DG}=3\,\mathrm V-\frac{\Delta q}{C_2},\quad
V_X=6\,\mathrm V-\Delta q\left(\frac1{C_1}+\frac1{C_2}\right).$$

### 2. Low input: saturation discharge and its boundary

Define $u=V_{GS}-0.7\,\mathrm V$ and $d=V_{DS}=V_X$ during the low interval. Initially $u=2.3\,\mathrm V$, $d=6\,\mathrm V>u$, so the channel is saturated:

$$I_D=\frac{\mu_nC_{ox}(W/L)}2u^2,\qquad
\frac{du}{dt}=-\frac{\mu_nC_{ox}(W/L)}{2C_1}u^2.$$

Integration gives

$$u(t)=\frac{(2.3\,\mathrm V)\,2\tau_1}{t+2\tau_1},\qquad
V_X(t)=6\,\mathrm V-(2.3\,\mathrm V)(1+r)\frac{t}{t+2\tau_1}.$$

This expression is valid only as long as $d\ge u$. Equal-charge loss makes that inequality

$$3.7\,\mathrm V-r\frac{\Delta q}{C_1}\ge0.$$

If saturation persists to zero overdrive, $\Delta q/C_1\to2.3\,\mathrm V$, so the ratio boundary is

$$r_c=\frac{3.7}{2.3}=\frac{37}{23}=1.60869565.$$

For $r\le r_c$ the channel stays saturated during its finite-time discharge and approaches

$$V_X(t_1^-)\simeq(3.7-2.3r)\,\mathrm V,\quad
V_{C1}\to0.7\,\mathrm V,\quad V_{C2}\to(3-2.3r)\,\mathrm V.$$

The error falls as $1/t$. Equality gives a zero pre-edge X limit: with $r=r_c$, $d=(1+r_c)u>u$ whenever $u>0$, so the critical case still has an algebraic saturation tail.

### 3. Large ratio: triode discharge to zero

For $r>r_c$, the device reaches $d=u$ before cutoff. The boundary charge, voltage and time are

$$\frac{\Delta q_b}{C_1}=\frac{3.7\,\mathrm V}{r},\qquad
d_b=V_{X,b}=\left(2.3-\frac{3.7}{r}\right)\mathrm V,$$

$$t_b=2\tau_1
\frac{(3.7\,\mathrm V)/r}{2.3\,\mathrm V-(3.7\,\mathrm V)/r}.$$

Afterward use the full triode law and the same charge balance:

$$I_D=\mu_nC_{ox}(W/L)(ud-d^2/2),\qquad
\dot d=-I_D\left(\frac1{C_1}+\frac1{C_2}\right).$$

Eliminating the charge gives $u=u_f+d/(1+r)$, where

$$u_f=2.3\,\mathrm V-\frac{6\,\mathrm V}{1+r}>0.$$

Consequently

$$\dot d=-\frac{\mu_nC_{ox}(W/L)}{C_1}
\left[(1+r)u_f d+\frac{1-r}{2}d^2\right].$$

An explicit continuation, starting at $d_b$ and $t_b$, is

$$T_{\mathrm{tri}}=\frac{C_1}{\mu_nC_{ox}(W/L)(1+r)u_f},$$

$$
d(t)=\frac{d_b e^{-(t-t_b)/T_{\mathrm{tri}}}}
{1+\dfrac{(1-r)d_b}{2(1+r)u_f}
[1-e^{-(t-t_b)/T_{\mathrm{tri}}}]}.
$$

It approaches $V_X=0$ exponentially with positive final overdrive. For example, $r=2$ gives $t_b/\tau_1=8.222222$, $d_b=0.45\,\mathrm V$, $u_f=0.3\,\mathrm V$ and $T_{\mathrm{tri}}/\tau_1=2.555556$. Both current laws agree at $d=u$, as do their first partial derivatives for this $\lambda=0$ model.

### 4. Rising edge and post-edge hold

At the ideal edge, X-node impulse KCL gives $C_2\Delta V_{C2}=0$ because channel current is finite. Gate impulse KCL then gives $C_1\Delta V_{C1}=C_2\Delta V_{C2}=0$. Since S rises by 3 V,

$$\Delta V_G=\Delta V_X=\Delta V_S=+3\,\mathrm V.$$

After the pre-edge state has settled,

$$V_X(t_1^+)\simeq
\begin{cases}
(6.7-2.3r)\,\mathrm V,&r\le37/23,\\
3\,\mathrm V,&r>37/23.
\end{cases}$$

For $r\le r_c$, $V_{GS}\simeq0.7\,\mathrm V$, hence the fixed-threshold model carries zero channel current. Restoring the table's reverse body bias at $V_S=3\,\mathrm V$ raises $V_{TH}$ to about 1.16177 V and turns it off more firmly.

For $r>r_c$, $V_X=V_S=3\,\mathrm V$, so $V_{DS}=0$ and $I_D=0$ regardless of whether the channel is on. Under fixed threshold, $V_{GS}=3\,\mathrm V-6\,\mathrm V/(1+r)>0.7\,\mathrm V$. Thus this branch is not universally cutoff: the hold can result from equal drain/source potentials. For example, $r=3$ gives $V_{GS}=1.5\,\mathrm V$, still above even the body-shifted threshold, but $V_{DS}=0$.

All capacitor voltages therefore remain constant after the settled rising edge in the ideal leakage-free model.

![Series-capacitor discharge, bootstrap and hold](/q/R038/solution-vx.svg)

The graph compares $r=1$ and $r=2$, explicitly illustrative ratios. Equal capacitors give $6\to1.4\to4.4\,\mathrm V$, then a flat 4.4 V hold. The large-ratio example gives $6\to0\to3\,\mathrm V$, then a flat 3 V hold. Independent panels distinguish the finite discharge curve from the later settled-edge approximation; no finite pulse width is invented.

### 5. Parameter and model limits

The initial 3 V capacitor voltages evolve during the low interval. They cannot be reapplied at $t_1$ to predict a 9 V peak. Finite waiting times leave residual current; the exact flat hold assumes H1's settled pre-edge state.

Using the table's $\lambda=0.1\,\mathrm{V^{-1}}$ multiplies each conducting-branch current by $1+\lambda d$. For example, the initial current changes from $(2.645\,\mathrm{V^2})\mu_nC_{ox}(W/L)$ to $(4.232\,\mathrm{V^2})\mu_nC_{ox}(W/L)$. This positive factor changes the timing but not the ideal ratio boundary or zero-current limits. The plot uses $\lambda=0$.

Actual gate/body and drain/body capacitances provide extra capacitive paths and generally change the +3 V bootstrap. Leakage changes the long-term hold. The device dimensions, junction geometry, capacitor values and edge slew needed for a full numerical transient are not specified.

**Common mistake:** Treat the floating gate as fixed at 3 V during discharge.

**Common mistake:** Use the post-edge body threshold to calculate a discharge that has already occurred while the source was grounded.

**Common mistake:** Call every zero-current held state “cutoff”; the large-ratio branch may have an on channel with zero drain–source voltage.
