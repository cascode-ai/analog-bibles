# Detailed solution - R238

**Approach:** Assume all four NMOS devices operate in saturation with their bulks grounded. With the drain of $M_3$ at $V_X$, the output branch is an exact copy of the reference branch, so $I_{out} = I_{REF} = 100\ \mu\mathrm{A}$ even with channel-length modulation (the prompt's "$300\ \mu\mathrm{A}$" is a known textbook erratum, explained in Step 1). Raising that drain by $1\ \mathrm{V}$ changes the current by approximately $\Delta V/R_{out}$, where $R_{out}$ is the output resistance of the cascode $M_3$–$M_2$. Derive $R_{out}$ including the body effect of $M_3$, compute the process parameters and allowed bias range from Table 2.1, and verify the $1\ \mathrm{V}$ step with the large-signal square law.

### Step 1 — Nominal current and textbook erratum note

$M_3$ ($60/0.5$, gate at $V_b$) stacked on $M_2$ ($20/0.5$, gate at X) mirrors $M_0$ ($60/0.5$) stacked on $M_1$ ($20/0.5$) with identical device sizes and gate voltages. When the drain of $M_3$ equals $V_X$ (the drain of $M_0$), the two branches obey identical equations, so $V_B = V_A$ and

$$I_{out,\mathrm{nom}} = I_{REF} = 100\ \mu\mathrm{A},$$

with zero channel-length-modulation error because each device sees the same $V_{DS}$ as its counterpart. Because $(W/L)_1=(W/L)_2=20/0.5$ sets the $1:1$ current mirror ratio (the $60/0.5$ cascode devices $M_0,M_3$ carry the same branch current and do not multiply $I_{out}$ by $3$), the textbook wording "from $300\ \mu\mathrm{A}$" is a known print erratum; the true nominal reference value is $100\ \mu\mathrm{A}$.

### Step 2 — Output resistance of the cascode

$V_X$ and $V_b$ do not move with the output, so both gates are at ac ground. $M_2$ ($v_{gs2} = 0$) acts as $r_{O2}$ from B to ground; $M_3$ has $v_{gs3} = -v_B$ and, with its bulk grounded, $v_{bs3} = -v_B$. A test voltage $v_t$ at the drain D of $M_3$ drives $i_t$ into the drain.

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

### Step 3 — Process parameters, nominal $V_B$ range, and small-signal estimate

Compute $\mu_n C_{ox}$ from Table 2.1 (`UO` $=350\ \mathrm{cm^2/(V\cdot s)}=0.035\ \mathrm{m^2/(V\cdot s)}$, `TOX` $=9\times10^{-9}\ \mathrm{m}$, with $\varepsilon_{ox}=3.9\,\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$):

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}\approx3.837\ \mathrm{mF/m^2},\qquad
\mu_n C_{ox}\approx(0.035\ \mathrm{m^2/V/s})(3.837\ \mathrm{mF/m^2})\approx134.3\ \mu\mathrm{A/V^2}.
$$

Using the standard textbook rounded value $\mu_n C_{ox}=134\ \mu\mathrm{A/V^2}$ (retaining $134.3\ \mu\mathrm{A/V^2}$ changes $g_{m3}$ by only $0.1\%$) gives $k_i=\mu_n C_{ox}(W/L)_i$: $k_3=k_0=134\ \mu\mathrm{A/V^2}\times120=16.08\ \mathrm{mA/V^2}$ and $k_2=k_1=134\ \mu\mathrm{A/V^2}\times40=5.36\ \mathrm{mA/V^2}$.

Find the allowed range of $V_B=V_A$ that keeps all four transistors saturated at $I_{REF}=100\ \mu\mathrm{A}$:
- The nominal overdrives are $V_{ov1,2}\approx\sqrt{2I_{REF}/k_1}\approx0.193\ \mathrm{V}$ and $V_{ov0,3}\approx\sqrt{2I_{REF}/k_0}\approx0.112\ \mathrm{V}$, giving $V_X\approx V_{TH0}+V_{ov1}\approx0.893\ \mathrm{V}$.
- Keeping $M_1,M_2$ saturated requires $V_B=V_A\ge V_{ov1}\approx0.193\ \mathrm{V}$.
- Keeping $M_0,M_3$ saturated at $V_{D3}=V_X$ requires $V_{DS0}=V_X-V_A\ge V_{ov0}$, i.e., $V_B=V_A\le V_X-V_{ov0}\approx0.782\ \mathrm{V}$.

Thus the nominal bias point lies in $V_B\approx0.19\text{–}0.78\ \mathrm{V}$. Using the usual first-order saturation parameters,

$$
g_{m3}\approx\sqrt{2k_0 I_{REF}}=1.793\ \mathrm{mS},\qquad
r_{O2}\approx r_{O3}\approx\frac{1}{\lambda I_{REF}}=100\ \mathrm{k}\Omega,\qquad
\frac{g_{mb3}}{g_{m3}}=\frac{\gamma}{2\sqrt{2|\phi_F|+V_B}}.
$$

For $V_B=0.2\ \mathrm{V}$, $g_{mb3}/g_{m3}=0.215$, giving $R_{out}\approx21.98\ \mathrm{M}\Omega$ and $\Delta I_{out}\approx(1\ \mathrm{V})/R_{out}=45.5\ \mathrm{nA}$ ($0.0455\%$ of $100\ \mu\mathrm{A}$). Near $V_B=0.78\ \mathrm{V}$ the ratio is $0.174$, giving $R_{out}\approx21.25\ \mathrm{M}\Omega$ and $\Delta I_{out}\approx47.1\ \mathrm{nA}$. Omitting $g_{mb3}$ gives $R_{out}\approx18.13\ \mathrm{M}\Omega$ and $55.1\ \mathrm{nA}$. Node B rises by only $r_{O2}\Delta I_{out}\approx4.6\ \mathrm{mV}$ in the $0.2\ \mathrm{V}$ case, so the cascode absorbs almost the entire $1\ \mathrm{V}$ step.

### Step 4 — Check the $1\ \mathrm{V}$ step with the square law

For a finite step, retain $(1+\lambda V_{DS})$ in the saturation current. With source voltage $s$ above the grounded bulk, use the threshold below. At a chosen $V_b$, solve for $V_A,V_X$ in the reference branch, then for $V_B$ in the output branch:

$$
\begin{aligned}
I_{REF}
 &=\frac{k_1}{2}(V_X-V_{TH}(0))^2(1+\lambda V_A)\\
 &=\frac{k_0}{2}[V_b-V_A-V_{TH}(V_A)]^2[1+\lambda(V_X-V_A)],\\
I_{out}
 &=\frac{k_1}{2}(V_X-V_{TH}(0))^2(1+\lambda V_B)\\
 &=\frac{k_0}{2}[V_b-V_B-V_{TH}(V_B)]^2[1+\lambda(V_X+1\ \mathrm{V}-V_B)] .
\end{aligned}
$$

$$
V_{TH}(s)=V_{TH}(0)+\gamma\left(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|}\right),\qquad
\Delta I_{out}=I_{REF}\frac{\lambda(V_B-V_A)}{1+\lambda V_A}.
$$

For example, at $V_b=1.4\ \mathrm{V}$ the equations give $V_A\approx0.48749\ \mathrm{V}$, $V_X\approx0.88862\ \mathrm{V}$, and $V_B\approx0.49158\ \mathrm{V}$. The $M_2$ and $M_3$ drain-source voltages are about $0.492\ \mathrm{V}$ and $1.397\ \mathrm{V}$, well above their overdrives of about $0.189\ \mathrm{V}$ and $0.1045\ \mathrm{V}$. The resulting rise is $39.0\ \mathrm{nA}$. Checking the bias endpoints where $M_1$ or $M_0$ reaches its saturation boundary gives about $38\ \mathrm{nA}$ and $40\ \mathrm{nA}$, respectively.
