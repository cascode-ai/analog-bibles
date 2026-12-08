# Detailed solution - R120

**Approach:** The circuit is an NMOS cascode ($M_1$ under $M_2$) whose PMOS load $M_3$ is not an ordinary current source: its gate is driven by the cascode node $X$. Write KCL at $X$ and at the output and solve; a $G_mR_{out}$ view then explains the $(g_{m2} - g_{m3})$ factor in the result.

### Step 1 — Small-signal model

Call the node between $M_1$ and $M_2$ (which also drives the gate of $M_3$) node $X$. $V_{b1}$ and $V_{DD}$ are ac grounds and $\gamma = 0$. With the unknowns $v_X$ and $v_{out}$:

- $M_1$: $v_{gs1} = v_{in}$; a controlled source $g_{m1}v_{in}$ from $X$ to ground, with $r_{O1}$ from $X$ to ground.
- $M_2$: $v_{gs2} = -v_X$; a controlled source $-g_{m2}v_X$ from out (drain) to $X$ (source), with $r_{O2}$ between out and $X$.
- $M_3$: $v_{gs3} = v_X$ (source at ac ground); a controlled source $g_{m3}v_X$ from out (drain) to ac ground, with $r_{O3}$ from out to ac ground.

<!-- diagram: diagram-01.cir -->

Name two branch currents:

$$i_2 \equiv \text{current from out down through } M_2 \text{ into } X = -g_{m2}v_X + \frac{v_{out} - v_X}{r_{O2}},$$

$$i_3 \equiv \text{current from } V_{DD} \text{ through } M_3 \text{ into out} = -g_{m3}v_X - \frac{v_{out}}{r_{O3}}$$

($i_3$ is the negative of $M_3$'s drain-to-source current $g_{m3}v_X + v_{out}/r_{O3}$).

### Step 2 — The two KCL equations

At the output (unloaded), $i_3 = i_2$:

$$-g_{m3}v_X - \frac{v_{out}}{r_{O3}} = -g_{m2}v_X + \frac{v_{out} - v_X}{r_{O2}}. \tag{1}$$

At $X$, $i_2 = g_{m1}v_{in} + v_X/r_{O1}$; combined with $i_2 = i_3$:

$$-g_{m3}v_X - \frac{v_{out}}{r_{O3}} = g_{m1}v_{in} + \frac{v_X}{r_{O1}}. \tag{2}$$

### Step 3 — Solve for the gain

Rearrange equation (1) to express $v_{out}$ in terms of $v_X$. Define $K=1+(g_{m2}-g_{m3})r_{O2}$.

$$v_{out}=\frac{r_{O3}K}{r_{O2}+r_{O3}}v_X. \tag{3}$$

By solving for $v_{out}$ first, (3) also applies when $K=0$. Substitute (3) into equation (2).

$$g_{m1}v_{in}=-v_X\left(g_{m3}+\frac{1}{r_{O1}}+\frac{K}{r_{O2}+r_{O3}}\right).$$

Use $r_{O1}(r_{O2}+r_{O3})$ as the common denominator. After inserting $K$, the two terms involving $g_{m3}r_{O1}r_{O2}$ cancel, giving the numerator

$$
\begin{aligned}
&(r_{O2}+r_{O3})(1+g_{m3}r_{O1})+r_{O1}K\\
&=r_{O1}+r_{O2}+r_{O3}+g_{m2}r_{O1}r_{O2}+g_{m3}r_{O1}r_{O3}.
\end{aligned}
$$

Solve for $v_X$, then use (3) to obtain the gain.

$$A_v = \frac{v_{out}}{v_{in}} = -\frac{g_{m1}r_{O1}r_{O3}\left[1 + (g_{m2} - g_{m3})r_{O2}\right]}{r_{O1} + r_{O2} + r_{O3} + g_{m2}r_{O1}r_{O2} + g_{m3}r_{O1}r_{O3}}.$$

If the gate of $M_3$ is tied to AC ground, its controlled-source term is zero. Setting that term to zero in the gain expression gives

$$A_v=-g_{m1}\frac{(1+g_{m2}r_{O2})r_{O1}}{R_c}\left(r_{O3}\parallel R_c\right),\qquad R_c=(1+g_{m2}r_{O2})r_{O1}+r_{O2}.$$

This is the usual cascode with load $r_{O3}$. The factor multiplying $g_{m1}$ before the parallel resistance tends to 1 when $r_{O2}\ll (1+g_{m2}r_{O2})r_{O1}$.

### Step 4 — Large-$g_mr_O$ approximation

When $r_{O1}+r_{O2}+r_{O3}\ll r_{O1}(g_{m2}r_{O2}+g_{m3}r_{O3})$ and $|g_{m2}-g_{m3}|r_{O2}\gg1$, the transconductance terms dominate the denominator and $K\approx (g_{m2}-g_{m3})r_{O2}$. The approximation is

$$A_v \approx -\frac{g_{m1}r_{O1}r_{O3}(g_{m2} - g_{m3})r_{O2}}{r_{O1}(g_{m2}r_{O2} + g_{m3}r_{O3})} = -\frac{g_{m1}(g_{m2} - g_{m3})\,r_{O2}r_{O3}}{g_{m2}r_{O2} + g_{m3}r_{O3}}.$$

The exact gain is negative for $K>0$, zero for $K=0$, and positive for $K<0$. Near $g_{m3}=g_{m2}+1/r_{O2}$, retain the $1$ in $K$.

### Step 5 — Interpretation as $A_v = -G_mR_{out}$

With the output shorted and $r_{O1}+r_{O2}\ll g_{m2}r_{O1}r_{O2}$, $X$ moves by $v_X \approx -g_{m1}v_{in}/g_{m2}$. $M_2$ pulls $M_1$'s signal current, $\approx g_{m1}v_{in}$, *out* of the output, while $M_3$'s falling gate makes it push an extra $\approx g_{m3}g_{m1}v_{in}/g_{m2}$ *into* the output. With $|g_{m2}-g_{m3}|r_{O2}\gg1$ as well, the net transconductance is $G_m \approx g_{m1}(1 - g_{m3}/g_{m2}) = g_{m1}(g_{m2} - g_{m3})/g_{m2}$. Exactly, $G_m = g_{m1}r_{O1}[1 + (g_{m2} - g_{m3})r_{O2}]/R_c$, where $R_c = r_{O1} + r_{O2} + g_{m2}r_{O1}r_{O2}$ is the resistance looking down into the cascode.

Output resistance. A test voltage $v_x$ drives $v_x/R_c$ down the cascode, raising $X$ by $r_{O1}v_x/R_c$; the rising gate of $M_3$ cuts its current by $g_{m3}r_{O1}v_x/R_c$, which the test source must also supply. With $r_{O3}$:

$$\frac{1}{R_{out}} = \frac{1}{r_{O3}} + \frac{1 + g_{m3}r_{O1}}{R_c}\quad\Longrightarrow\quad R_{out} = r_{O3}\,\Big\|\,\frac{R_c}{1 + g_{m3}r_{O1}}.$$

The product $-G_mR_{out}$ reproduces the exact gain from Step 3. With $r_{O1}+r_{O2}\ll g_{m2}r_{O1}r_{O2}$ and $g_{m3}r_{O1}\gg1$, the output resistance becomes $R_{out}\approx r_{O3}\parallel(g_{m2}r_{O2}/g_{m3})$.

### Result

$$A_v = -\frac{g_{m1}r_{O1}r_{O3}\left[1 + (g_{m2} - g_{m3})r_{O2}\right]}{r_{O1} + r_{O2} + r_{O3} + g_{m2}r_{O1}r_{O2} + g_{m3}r_{O1}r_{O3}},$$

For the approximation, require $r_{O1}+r_{O2}+r_{O3}\ll r_{O1}(g_{m2}r_{O2}+g_{m3}r_{O3})$ and $|g_{m2}-g_{m3}|r_{O2}\gg1$.

$$A_v \approx -\frac{g_{m1}(g_{m2} - g_{m3})\,r_{O2}r_{O3}}{g_{m2}r_{O2} + g_{m3}r_{O3}}.$$

For comparison, with a fixed gate bias on $M_3$, the ordinary cascode gives $-g_{m1}r_{O1}(1+g_{m2}r_{O2})(r_{O3}\parallel R_c)/R_c$. If $r_{O1}+r_{O2}\ll g_{m2}r_{O1}r_{O2}$, this is approximately $-g_{m1}[r_{O3}\parallel(g_{m2}r_{O1}r_{O2})]$. If also $R_c\gg r_{O3}$, it reduces to $-g_{m1}r_{O3}$. With the actual gate connection, $v_X$ drives $M_3$ and changes both $G_m$ and $R_{out}$.

**Common mistake:** The sign of $M_3$'s contribution. When $v_{in}$ rises, $X$ *falls* and the PMOS conducts *more*, opposing $M_2$'s pull-down; writing $+g_{m3}v_X$ for the current into the output turns $(g_{m2} - g_{m3})$ into $(g_{m2} + g_{m3})$.

**Common mistake:** Reading the output at $X$, or connecting $M_3$'s gate to the output or to $V_{DD}$. The output is the common drain of $M_2$ and $M_3$, and for $g_{m2} > g_{m3}$ the stage is inverting.
