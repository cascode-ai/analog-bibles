# Detailed solution - R238

**Approach:** With the drain of $M_3$ at $V_X$, the output branch is an exact copy of the reference branch, so $I_{out} = I_{REF}$ even with channel-length modulation. Raising that drain by 1 V changes the current by approximately $\Delta V/R_{out}$, where $R_{out}$ is the output resistance of the cascode $M_3$–$M_2$. Compute $R_{out}$ with the body effect of $M_3$.

### Step 1 — The nominal current

$M_3$ (60/0.5, gate at $V_b$) on $M_2$ (20/0.5, gate at X) mirrors $M_0$ on $M_1$ with the same sizes and gate voltages. If the drain of $M_3$ is at $V_X$, the drain voltage of $M_0$, the two branches satisfy identical equations, so $V_B = V_A$ and

$$I_{out,nom} = I_{REF} = 100\ \mu\mathrm{A},$$

with no channel-length-modulation error, since every device sees the same $V_{DS}$ as its counterpart.

### Step 2 — Output resistance of the cascode

$V_X$ and $V_b$ do not move with the output, so both gates are at ac ground. $M_2$ ($v_{gs2} = 0$) is just $r_{O2}$ from B to ground; $M_3$ has $v_{gs3} = -v_B$ and, with its bulk grounded, $v_{bs3} = -v_B$. A test voltage $v_t$ at the drain D of $M_3$ drives $i_t$ into the drain.

<!-- diagram: diagram-01.cir -->

All of $i_t$ flows through $r_{O2}$, so $v_B = i_tr_{O2}$, and the current through $M_3$ is

$$i_t = g_{m3}(-v_B) + g_{mb3}(-v_B) + \frac{v_t - v_B}{r_{O3}} = -(g_{m3} + g_{mb3})r_{O2}i_t + \frac{v_t - i_tr_{O2}}{r_{O3}} .$$

Multiplying by $r_{O3}$ and collecting $i_t$:

$$
\begin{aligned}
i_tr_{O3} &= -(g_{m3} + g_{mb3})r_{O3}r_{O2}i_t + v_t - i_tr_{O2},\\
v_t &= i_t\left[r_{O3} + r_{O2} + (g_{m3} + g_{mb3})r_{O3}r_{O2}\right] ,
\end{aligned}
$$

$$R_{out} = \frac{v_t}{i_t} = \left[1 + (g_{m3} + g_{mb3})r_{O3}\right]r_{O2} + r_{O3} .$$

A rise at B reduces both $v_{gs3}$ and $v_{bs3}$, opposing the increase in current.

### Step 3 — Estimate the current rise

Let $k_i=\mu_n C_{ox}(W/L)_i$, with $k_3=k_0=16.08\ \mathrm{mA/V^2}$ and $k_2=k_1=5.36\ \mathrm{mA/V^2}$. At the nominal bias, $V_B$ is about 0.19–0.78 V. Using the usual first-order saturation parameters,

$$
g_{m3}\approx\sqrt{2k_0 I_{REF}}=1.793\ \mathrm{mS},\qquad
r_{O2}\approx r_{O3}\approx\frac{1}{\lambda I_{REF}}=100\ \mathrm{k}\Omega,\qquad
\frac{g_{mb3}}{g_{m3}}=\frac{\gamma}{2\sqrt{2|\phi_F|+V_B}}.
$$

For $V_B=0.2$ V, $g_{mb3}/g_{m3}=0.215$. The test-circuit expression gives $R_{out}\approx21.98$ MΩ, so $\Delta I_{out}\approx(1\ \mathrm V)/R_{out}=45.5$ nA, or $0.0455\%$ of the nominal current. Near $V_B=0.78$ V the ratio is 0.174 and the estimate becomes 47.1 nA. Omitting $g_{mb3}$ gives $R_{out}\approx18.13$ MΩ and 55.1 nA. B rises by only $r_{O2}\Delta I_{out}\approx4.6$ mV in the 0.2 V example, so the cascode absorbs most of the 1 V change.

### Step 4 — Check the 1 V step with the square law

For a finite step, retain $(1+\lambda V_{DS})$ in the saturation current. With source voltage $s$ above the grounded bulk, use the threshold below. At a chosen $V_b$, solve for $V_A,V_X$ in the reference branch, then for $V_B$ in the output branch.

$$
\begin{aligned}
I_{REF}
 &=\frac{k_1}{2}(V_X-V_{TH}(0))^2(1+\lambda V_A)\\
 &=\frac{k_0}{2}[V_b-V_A-V_{TH}(V_A)]^2[1+\lambda(V_X-V_A)],\\
I_{out}
 &=\frac{k_1}{2}(V_X-V_{TH}(0))^2(1+\lambda V_B)\\
 &=\frac{k_0}{2}[V_b-V_B-V_{TH}(V_B)]^2[1+\lambda(V_X+1\ \mathrm V-V_B)] .
\end{aligned}
$$

$$
V_{TH}(s)=V_{TH}(0)+\gamma\left(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|}\right),\qquad
\Delta I_{out}=I_{REF}\frac{\lambda(V_B-V_A)}{1+\lambda V_A}.
$$

For example, at $V_b=1.4$ V the equations give $V_A\approx0.48749$ V, $V_X\approx0.88862$ V, and $V_B\approx0.49158$ V. The $M_2$ and $M_3$ drain-source voltages are about 0.492 V and 1.397 V, above their overdrives of about 0.189 V and 0.1045 V. The resulting rise is 39.0 nA. Checking the bias endpoints where $M_1$ or $M_0$ reaches its saturation boundary gives about 38 and 40 nA, respectively.
