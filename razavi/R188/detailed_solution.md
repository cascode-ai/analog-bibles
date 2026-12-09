# Detailed solution - R188

### Step 1 — Compare the two branches

Let $X,Y$ be the outputs, $N$ the PMOS-gate midpoint and $P$ the common NMOS source. The resistor current from $X$ to $Y$ is $I_R=(V_X-V_Y)/(R_1+R_2)$, because the PMOS gates draw no current. The output KCL equations give

$$I_{D3}-I_{D4}-(I_{D1}-I_{D2})=2I_R.$$

Suppose $V_X>V_Y$. With their shared gate and source, the PMOS on the higher-output side has the smaller $V_{SD}$, hence $I_{D3}\le I_{D4}$. The matched NMOS with the same gate and source voltages satisfy $I_{D1}\ge I_{D2}$, because $M_1$ has the larger $V_{DS}$. This makes the left-hand side nonpositive, whereas $I_R>0$. The same contradiction with the sides interchanged rules out $V_Y>V_X$.

Thus $V_X=V_Y=V_N$ and $I_R=0$ in every part of the sweep. The shared gate lies at each PMOS's drain voltage, so both behave as diode-connected loads for this common-mode excitation.

### Step 2 — Draw the differential output

$$V_{out}=V_X-V_Y=0,\qquad 0\le V_{in1}=V_{in2}\le V_{DD}.$$

![Zero differential output during the common-mode sweep](/q/R188/solution-transfer.svg)

### Step 3 — Check the common level

When the tail is saturated, each load supplies $I_{SS}/2$. Under the square-law model with $\lambda=0$ and $\gamma=0$, the diode-connected load gives the common voltage.

$$V_X=V_Y=V_{DD}-|V_{THP}|-\sqrt{I_{SS}/\beta_p},\qquad \beta_p=\mu_pC_{ox}(W/L)_{3,4}.$$

With the input pair off, the ideal cutoff model leaves the common absolute voltage undetermined. Its limit from the conducting side is $V_{DD}-|V_{THP}|$. The resistor chain still enforces equality of the outputs.

**Common mistake:** Plotting a single output node as the differential output. The common level can change as the branch currents change, while the difference of the identical branch voltages remains zero.
