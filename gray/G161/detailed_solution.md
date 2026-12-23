# Detailed solution - G161

With a pure common-mode input ($V_{I1} = V_{I2} = V_{IC}$) and a matched input pair ($(W/L)_1 = (W/L)_2$), $M_1$ and $M_2$ each carry half the tail current $I_{D5}/2$, which fixes their overdrive voltage $V_{ov1} = V_{ov2}$ (and, neglecting body effect, fixes $V_{GS1} = V_{t1} + V_{ov1}$). Raising or lowering $V_{IC}$ moves the common-source node $V_S$ with it. To ensure that all five first-stage transistors ($M_1$–$M_5$) operate in the active region, we check the p-channel current-mirror load ($M_3$, $M_4$), the tail current source ($M_5$), and the input differential pair ($M_1$, $M_2$).

### Step 1 — Active-region check for the p-channel mirror load ($M_3$, $M_4$)

$M_3$ is a diode-connected enhancement-mode p-channel transistor ($V_{t3} < 0$, $V_{ov3} = V_{GS3} - V_{t3} < 0$) with its source at $V_{DD}$ and drain current $|I_{D3}| = I_{D5}/2$. Its gate and drain sit at

$$
V_{D1} = V_{D3} = V_{G3} = V_{DD} + V_{GS3} = V_{DD} - |V_{GS3}| = V_{DD} - |V_{t3}| - |V_{ov3}|,
$$

which is independent of $V_{IC}$. Since $V_{DS3} = V_{GS3} = V_{t3} + V_{ov3} < V_{ov3}$ (equivalently $|V_{DS3}| = |V_{t3}| + |V_{ov3}| > |V_{ov3}|$), $M_3$ stays in the active region whenever it conducts.

$M_4$ has its source at $V_{DD}$, its gate at $V_{G3} = V_{DD} - |V_{GS3}|$, and its drain tied to the gate of $M_6$. While the second stage ($M_6$, $M_7$) operates in the active region with $|I_{D6}| = I_{D7}$, the gate of $M_6$ is held at $V_{D2} = V_{D4} = V_{G6} = V_{DD} - |V_{GS6}|$, also independent of $V_{IC}$. Thus $M_4$ stays in the active region provided $|V_{DS4}| = |V_{GS6}| \ge |V_{ov4}| = |V_{ov3}|$. Under the zero-systematic-offset sizing condition below, $|V_{GS6}| = |V_{GS3}| = |V_{t3}| + |V_{ov3}| > |V_{ov3}|$, so $M_4$ is automatically active. Hence neither $M_3$ nor $M_4$ constrains $V_{IC}$.

### Step 2 — Lower limit: tail source $M_5$

The common-source node of $M_1$ and $M_2$ sits at $V_S = V_{IC} - V_{GS1} = V_{IC} - V_{t1} - V_{ov1}$. The n-channel tail current source $M_5$, with its source at $-V_{SS}$, stays in the active region while $V_{DS5} \ge V_{ov5}$:

$$
V_{IC} - V_{t1} - V_{ov1} - (-V_{SS}) \ge V_{ov5} \;\Rightarrow\; V_{IC} \ge -V_{SS} + V_{t1} + V_{ov1} + V_{ov5}.
$$

### Step 3 — Upper limit: input pair ($M_1$, $M_2$) against the mirror and second stage

An enhancement-mode n-channel transistor operates in the active region while $V_{DS} \ge V_{ov} = V_{GS} - V_t$, equivalently $V_{GD} \le V_t$. For $M_1$, with $V_{G1} = V_{IC}$ and $V_{D1} = V_{DD} - |V_{t3}| - |V_{ov3}|$,

$$
V_{IC} - \left(V_{DD} - |V_{t3}| - |V_{ov3}|\right) \le V_{t1} \;\Rightarrow\; V_{IC} \le V_{DD} - |V_{t3}| - |V_{ov3}| + V_{t1}
$$

(equivalently $V_{IC} \le V_{DD} + V_{t3} + V_{ov3} + V_{t1}$ under the signed p-channel convention $V_{t3}, V_{ov3} < 0$).

For $M_2$, the drain is the gate of $M_6$ at $V_{D2} = V_{DD} - |V_{GS6}|$, giving the companion condition $V_{IC} \le V_{DD} - |V_{GS6}| + V_{t2}$. In general, the upper limit is the smaller of the two:

$$
V_{IC} \le \min\!\left\{V_{DD} - |V_{GS3}| + V_{t1},\; V_{DD} - |V_{GS6}| + V_{t2}\right\}.
$$

When the current mirror is matched ($(W/L)_3 = (W/L)_4$) and the op amp is designed for zero systematic offset,

$$
\frac{(W/L)_6}{(W/L)_4} = 2\frac{(W/L)_7}{(W/L)_5},
$$

the bias-current ratio $I_{D7}/I_{D5} = (W/L)_7/(W/L)_5$ and $I_{D4} = I_{D5}/2$ make the current densities $I_{D6}/(W/L)_6$ and $I_{D4}/(W/L)_4$ equal, so $|V_{GS6}| = |V_{GS4}| = |V_{GS3}|$. With $V_{t1} = V_{t2}$ (matched input pair sharing the same source), the two upper-limit conditions coincide.

### Step 4 — Common-mode input range and body-effect check

Combining Steps 2 and 3 (under zero systematic offset),

$$
-V_{SS} + V_{t1} + V_{ov1} + V_{ov5} \le V_{IC} \le V_{DD} - |V_{t3}| - |V_{ov3}| + V_{t1}.
$$

Compared with the original p-input op amp ($-V_{SS} + V_{t3} + V_{ov3} - |V_{t1}| \le V_{IC} \le V_{DD} - |V_{t1}| - |V_{ov1}| - |V_{ov5}|$), the range is shifted toward the positive supply.

Body effect helps at the upper end: in a standard n-well process, the bodies of $M_1$ and $M_2$ are tied to $-V_{SS}$ (while $M_3$, $M_4$, $M_6$ have sources tied to $V_{DD}$ and $M_5$ has its source tied to $-V_{SS}$, so $V_{SB} = 0$ for them). Both boundary expressions remain exact when $V_{t1}$ is evaluated at the corresponding source-body voltage $V_{SB1}$:

- At the lower limit, $V_S = -V_{SS} + V_{ov5}$, so $V_{SB1} = V_{ov5}$ is small and $V_{t1}$ is close to its zero-bias value.
- At the upper saturation boundary of $M_1$ ($V_{DS1} = V_{ov1}$), $V_S = V_{D1} - V_{ov1}$, so $V_{SB1} = V_{DD} + V_{SS} - |V_{t3}| - |V_{ov3}| - V_{ov1}$ is large, increasing $V_{t1}$ and raising the upper limit (which can even reach or exceed $V_{DD}$).
