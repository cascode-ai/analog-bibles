# Detailed solution - R190

### Step 1 — Compare the two branches

Call the left output $A$ (the drain of $M_3$) and the lower end of $R_1$ node $B$ (the drain of $M_1$ and gate of $M_3$). Use $A'$ and $B'$ on the right. The gate draws no DC current, so a current $I$ flows through $M_3$, $R_1$ and $M_1$ in the left branch. The branch formulas below use the long-channel square law with channel-length modulation neglected ($\lambda=0$). With the standard connection, the PMOS sources and bulks are both tied to $V_{DD}$, so body effect leaves their thresholds unchanged. With $M_3$ saturated,

$$V_B=V_{DD}-|V_{THP}|-\sqrt{2I/\beta_p},
\qquad V_A=V_B+IR_1,\qquad \beta_p=\mu_pC_{ox}(W/L)_{3,4}.$$

If $M_3$ is in triode, its square law instead gives $V_B=V_{DD}-|V_{THP}|-\sqrt{2I/\beta_p+(IR_1-|V_{THP}|)^2}$. The two expressions join at $IR_1=|V_{THP}|$. In both regions the load relation makes $V_B$ fall with $I$. At a fixed common source voltage and gate voltage, the NMOS current is nondecreasing in its drain voltage $V_B$. These two relations therefore select at most one conducting current for each side.

With matched branches and equal inputs the same equations apply on both sides, including when one of the device models changes region. The current in either conducting branch is $I=I_{D5}/2$ by KCL at the common source. Equal branch currents give $V_A=V_{A'}$. Including channel-length modulation and body effect preserves the symmetry of the matched branch equations and hence the zero-output symmetric solution.

### Step 2 — Draw the differential output

$$V_{out}=V_A-V_A'=0,\qquad 0\le V_{in1}=V_{in2}\le V_{DD}.$$

![Zero differential output during the common-mode sweep](/q/R190/solution-transfer.svg)

### Step 3 — Check the common level

Use the same $\lambda=0$ square-law approximation as in Step 1. When the tail and the PMOS loads are saturated, let $I_{SS}$ be the tail current and insert $I=I_{SS}/2$ into the branch relation.

$$V_A=V_{A'}=V_{DD}-|V_{THP}|-\sqrt{I_{SS}/\beta_p}+\frac{I_{SS}R_1}{2}.$$

The graph follows the symmetric operating solution. In hard cutoff the two branches may each have a floating common-level node with zero current. At turn-on the symmetric solution takes the conducting-branch limit $V_{DD}-|V_{THP}|$. Independently stored charge on the two isolated sides can leave their voltages individually undetermined in the ideal cutoff model.

**Common mistake:** Plotting a single output node as the differential output. The common level can change as the branch currents change, while the difference of the identical branch voltages remains zero.
