# Detailed solution - R319

### 1. Apply a test voltage at X

<!-- diagram: diagram-01.cir -->

The gate and bulk are held at ac ground. Thus $v_{gs}=v_{bs}=-v_X$, and the dependent drain-to-source current is $-(g_m+g_{mb})v_X$. Equivalently $(g_m+g_{mb})v_X$ flows from X to Y. The test current $i_X$ entering X reaches Y through this controlled current and through $r_O$. Since $R_1$ is the only path from Y to ac ground, $v_Y=i_XR_1$. The exact input current equation is

$$
i_X=(g_m+g_{mb})v_X+\frac{v_X-i_XR_1}{r_O}.
$$

Collecting $i_X$ gives $i_X(1+R_1/r_O)=v_X(g_m+g_{mb}+1/r_O)$. Taking $v_X/i_X$ gives

$$
R_{in}=\frac{R_1+r_O}{1+(g_m+g_{mb})r_O}.
$$

### 2. Verify with Miller's theorem

Let $G_m=g_m+g_{mb}$. From the test-current result and $v_Y=i_XR_1$, the positive gain is $A_v=(1+G_mr_O)R_1/(R_1+r_O)$. The current through $r_O$ at X is $(v_X-v_Y)/r_O=v_X(1-A_v)/r_O$. Hence the Miller conductance at X is

$$
\frac{1-A_v}{r_O}=\frac{1-G_mR_1}{R_1+r_O}.
$$

Adding the controlled-source conductance $G_m$ gives $(1+G_mr_O)/(R_1+r_O)$, the same input conductance. The Miller contribution vanishes for $G_mR_1=1$ and is negative for $G_mR_1>1$. The total conductance is positive for finite $R_1$.

At $R_1=0$, the result is $r_O\parallel 1/G_m$. At fixed finite $r_O$, the limit $R_1\to\infty$ gives an open small-signal input because there is no current return at Y. If $G_mr_O\gg1$, $R_{in}\simeq1/G_m+R_1/(G_mr_O)$.
