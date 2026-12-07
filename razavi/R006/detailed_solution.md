# Detailed solution - R006

**Approach:** Use the diode connection to identify the operating region, then obtain current and gate transconductance from the body-effect threshold. Derivatives explain the curve shapes.

### Step 1 — Terminal voltages and operating region

The $V_X$ terminal is always below 3 V and is the source; the bulk is grounded:

$$V_{GS}=V_{DS}=V_{DD}-V_X,\qquad V_{SB}=V_X,\qquad I_X=I_D.$$

With gate and drain tied and a positive threshold, conduction implies $V_{DS}\ge V_{GS}-V_{TH}$, hence saturation.

### Step 2 — Body-effect threshold

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\right).$$

Substituting the given parameters gives (voltages in V in numerical expressions):

$$V_{TH}(V_X)=0.7+0.45\left(\sqrt{0.9+V_X}-\sqrt{0.9}\right).$$

As the source rises, source–bulk reverse bias increases and the threshold rises from 0.700 V to about 0.970 V.

### Step 3 — Current and gate transconductance

Let $\beta=\mu_n C_{ox}W/L$ and $u=V_{GS}-V_{TH}$. The first-order CLM model in saturation gives
$$I_D=\tfrac12\beta u^2(1+\lambda V_{DS}),\qquad
g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS},\,V_{SB}}=\beta u(1+\lambda V_{DS}).$$
The arrow gives $I_X=I_D$. Use $\lambda=0.1\ \mathrm{V^{-1}}$ and the terminal voltages above. At $V_X=1.5$ V, $V_{TH}=0.9702$ V, $u=0.5298$ V and $1+\lambda V_{DS}=1.15$. This gives $I_X/\beta=0.1614\ \mathrm{V^2}$ and $g_m/\beta=0.6092$ V. Since $u$ decreases and is still positive at 1.5 V, the transistor conducts in saturation throughout.

### Step 4 — Sweep slope and endpoints

As the source voltage rises, both $V_{GS}$ and $V_{DS}$ fall and $V_{SB}$ rises. Write $F=1+\lambda(3-V_X)$ with voltages in volts. Differentiating the sweep gives
$$-\frac{d I_X}{dV_X}=\beta u F\left(1+\frac{\gamma}{2\sqrt{2|\phi_F|+V_X}}\right)+\tfrac12\beta\lambda u^2=g_m+g_{mb}+g_{ds}.$$
Here $g_{mb}$ is the derivative with respect to $V_{BS}$ at fixed $V_{GS},V_{DS}$, and $g_{ds}$ is the derivative with respect to $V_{DS}$ at fixed $V_{GS},V_{SB}$. Both $u$ and $F$ decrease, so both plotted quantities decrease. At $V_X=0$, $u=2.3$ V and $F=1.30$, giving $I_X/\beta=3.4385\ \mathrm{V^2}$ and $g_m/\beta=2.990$ V. Setting $u=0$ gives cutoff near 1.9652 V, beyond the requested sweep.

![Current and gate transconductance curves](/q/R006/solution-curves.svg)
