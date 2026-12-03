# Detailed solution - R196

### Step 1 — Construct the symmetric operating branch

Let $X$ and $Y$ be the left and right outputs, and $P$ the common NMOS source. Apply $V_{in1}=V_{in2}=V_{in,CM}$. At a candidate symmetric point $V_X=V_Y=V_O$, matched $M_1$ and $M_2$ carry identical current, $I_{D5}/2$ by KCL at $P$. The opposite output drives each PMOS gate. Since the outputs are equal, both PMOS have $V_{SG}=V_{SD}=V_{DD}-V_O$ and supply identical currents. Both output KCL equations therefore reduce to the same branch equation.

On the symmetric branch, the requested plot is

$$V_{out}=V_X-V_Y=0,\qquad 0\le V_{in1}=V_{in2}\le3\ \mathrm V.$$

![The symmetric zero-output branch during a common-mode sweep](/q/R196/solution-transfer.svg)

### Step 2 — Check the common level

When the branch current is positive, each PMOS is saturated in this DC solution. With $\lambda$ neglected for the DC bias estimate and $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$, the square law gives

$$V_O=V_{DD}-|V_{THP}|-\sqrt{I_{D5}/\beta_p}.$$

When the tail is saturated, substitute $I_{D5}=I_{SS}$. In hard cutoff the absolute output voltages can float. The zero line follows the symmetric solution and uses equal initial conditions.

### Step 3 — Test differential stability

Hold the common input fixed and perturb the two outputs by $v_X$ and $v_Y=-v_X$. The source node is at AC virtual ground by symmetry. As $Y$ falls, $M_3$ injects additional current $g_{m3}v_X$ into $X$. The two local output conductances drain $(g_{ds1}+g_{ds3})v_X$. For node capacitance $C$ this gives

$$C\frac{dv_X}{dt}=\bigl(g_{m3}-g_{ds1}-g_{ds3}\bigr)v_X.$$

The differential perturbation grows if $g_{m3}>g_{ds1}+g_{ds3}$ and decays if the inequality is reversed. At a saturated bias $g_{dsk}=1/r_{Ok}$. The corresponding loop-gain magnitude is $[g_{m3}(r_{O1}\parallel r_{O3})]^2$. If the input NMOS enters triode, use its actual $g_{ds1}$ in the stability test.

For an example saturated bias, take $\beta_p=0.2\ \mathrm{mA/V^2}$, $I_{D5}=0.20$ mA and $\lambda=0.05\ \mathrm{V^{-1}}$ for both output devices. At $I_D=I_{D5}/2$, $g_{m3}=\sqrt{2\beta_p I_D}=0.20$ mS and $g_{ds1}+g_{ds3}\approx2\lambda I_D=0.010$ mS. This point is differentially unstable. In a regenerative regime, mismatch or noise can select a latched state. The sign and final voltages cannot be determined from the common input alone.
