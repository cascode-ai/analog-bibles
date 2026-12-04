# Detailed solution - R220

### Ground the right gate and find its source impedance

Let $v_{in}$ denote the small-signal amplitude $V_{in1}$. The matched transistors have the same $g_m$ and finite $r_O$. The ideal tail source is open for the signal, $V_{DD}$ is AC ground, and $\gamma=0$. The drain-to-source current increment of either device is $i_d=g_m v_{gs}+(v_d-v_s)/r_O$.

Apply a test voltage $v_t$ to the source of $M_2$ with its gate at AC ground. Let $i_t$ flow into its source. Then $v_Y=i_tR_D$ and
$$i_t=g_m v_t+\frac{v_t-v_Y}{r_O},\qquad R_S=\frac{v_t}{i_t}=\frac{R_D+r_O}{1+g_mr_O}.$$

<!-- diagram: diagram-01.cir -->

The test current flows through $R_D$, so the drain load enters the source impedance for finite $r_O$.

### Find the left output with the degenerated common-source stage

Drive $M_1$ by $+v_{in}$. Its incremental current $i$ enters $R_S$ at P. Then $v_X=-iR_D$, $v_P=iR_S$ and
$$
i=g_m(v_{in}-iR_S)+\frac{-iR_D-iR_S}{r_O},\qquad
i[R_D+r_O+(1+g_mr_O)R_S]=g_mr_Ov_{in}.
$$

<!-- diagram: diagram-02.cir -->

Since $(1+g_mr_O)R_S=R_D+r_O$, it follows that $v_X=-\tfrac12g_m(R_D\parallel r_O)v_{in}$.

### Find the right output with the common-gate stage

At the open source port of $M_1$ the incremental current is zero, hence $v_X=0$. Its current equation becomes $0=g_m(v_{in}-V_T)-V_T/r_O$. This gives a Thévenin source $V_T=g_mr_Ov_{in}/(1+g_mr_O)$ with series resistance $R_T=R_S$, found by grounding the left gate and applying the same test as for $M_2$.

<!-- diagram: diagram-03.cir -->

The common-gate input resistance is $R_S$, so $v_P=V_TR_S/(R_T+R_S)=V_T/2$. The current through this port and the drain resistor is $v_P/R_S$, giving
$$v_Y=\frac{V_T R_D}{2R_S}=+\tfrac12g_m(R_D\parallel r_O)v_{in}.$$
The source node moves by $V_T/2$ for this single-input drive.

### Add the right-input contribution

Driving only the right gate by $-v_{in}$ interchanges $X$ and $Y$ and reverses the signs of the single-input voltages. It therefore contributes the same increments to $X$ and $Y$ as the left-only drive did, and contributes $-V_T/2$ to P. Adding gives
$$
v_X-v_Y=-2g_m(R_D\parallel r_O)v_{in},\qquad
\frac{v_X-v_Y}{2v_{in}}=-g_m(R_D\parallel r_O).
$$
As $r_O\to\infty$, the source impedance approaches $1/g_m$ and the gain approaches $-g_m R_D$.
