# Detailed solution - R536

**Approach.** The supply-independent bias core has a stable zero-current state. Track how $M_6$, $R_a$, and $R_b$ set $V_X$ as $V_{DD}$ ramps up, noting that $M_5$ conducts only while $V_X > V_{TH}$. Then write the KCL and square-law equations of the start-up branch at the final supply $V_{DD} = 3\ \mathrm{V}$ and enforce $V_X < V_{TH}$ so that $M_5$ turns off in normal operation.

### Step 1 — The degenerate state and the start-up connections

The loop equations of the core ($M_1$–$M_4$, $R_S$) are also satisfied with zero current: with all four transistors off, $M_4$ supplies no current to the diode-connected $M_1$, so the gates of $M_1$/$M_2$ sit at 0 V; $M_2$ draws no current from $M_3$, so the gate of $M_3$/$M_4$ stays near $V_{DD}$, keeping $M_3$/$M_4$ off. A start-up circuit must kick the core out of this degenerate state and then disengage completely.

Label the junction of $R_a$ and $R_b$ as node $N$, which drives the gate of $M_6$. $M_6$ has its drain at $X$ and its source at ground; $M_5$ has its gate at $X$, its source at ground, and its drain at the gate/drain node of $M_3$ (the drain of $M_2$).

### Step 2 — How the start-up works during power-up

**(a) $V_{DD} \le V_{TH}$.** $M_6$ is off, and the gates of $M_5$ and $M_6$ draw no DC current, so no current flows in $R_a$ or $R_b$:

$$V_X = V_N = V_{DD} \le V_{TH}.$$

Both $M_6$ and $M_5$ are off.

**(b) $V_{DD}$ just above $V_{TH}$.** Because $M_5$ and $M_6$ share the same threshold voltage $V_{TH} = 0.7\ \mathrm{V}$, $M_6$ begins to conduct as soon as $V_{DD}$ exceeds $V_{TH}$. However, its square-law current $I_{D6} = \frac{1}{2}\beta_6(V_{GS6}-V_{TH})^2$ grows quadratically with overdrive $V_{GS6}-V_{TH}$, so at small overdrive the resistor drop $I_{D6}R_b$ is much smaller than $V_{GS6}-V_{TH}$:

$$V_X = V_N - I_{D6}R_b = V_{GS6} - I_{D6}R_b > V_{TH}.$$

Thus $M_5$ turns on and pulls the gate of $M_3$/$M_4$ down: $M_3$ and $M_4$ turn on, $M_4$ drives current into $M_1$, and $M_1$/$M_2$ turn on, with $M_2$ pulling current from $M_3$ and reinforcing the turn-on. The core's positive-feedback loop regenerates to its normal operating point; the start-up only initiates it.

**(c) Higher supply (reaching $V_{DD} = 3\ \mathrm{V}$).** As $V_{DD}$ continues rising, $I_{D6}$ grows and the drop $I_{D6}R_b$ eventually overtakes $V_{GS6} - V_{TH}$, pulling $V_X$ below $V_{TH}$ so that $M_5$ turns off. Disengaging $M_5$ is essential: any residual current in $M_5$ adds to $I_{D2}$ in $M_3$, which $M_4$ mirrors into $M_1$, breaking the equality of the two core branch currents and making the bias depend on $V_{DD}$ through $V_X$.

### Step 3 — Equations of the start-up branch at the final supply

Because the gates of $M_5$ and $M_6$ draw zero DC current, the same current $I_{D6}$ flows through $R_a$, $R_b$, and $M_6$ regardless of whether $M_6$ operates in saturation or triode. With $V_N = V_{GS6}$ (source of $M_6$ grounded):

$$I_{D6} = I_{R_a} = \frac{V_{DD} - V_{GS6}}{R_a},$$

and across $R_b$:

$$V_X = V_{GS6} - I_{D6}R_b = V_{GS6} - \frac{R_b}{R_a}\,(V_{DD} - V_{GS6}).$$

Equivalently, viewing $R_a + R_b$ as a series path from $V_{DD}$ to $X$:

$$I_{D6} = \frac{V_{DD} - V_X}{R_a + R_b}, \qquad V_{GS6} = \frac{R_a V_X + R_b V_{DD}}{R_a + R_b}.$$

### Step 4 — The condition $V_X < V_{TH}$

**1. General form in terms of $V_{GS6}$ (valid in both saturation and triode).** Requiring $V_X < V_{TH}$ gives

$$V_{GS6} - \frac{R_b}{R_a}(V_{DD} - V_{GS6}) < V_{TH}.$$

Substituting $V_{DD} = 3\ \mathrm{V}$ and $V_{TH} = 0.7\ \mathrm{V}$ yields

$$\boxed{\frac{R_b}{R_a}\,(3\ \mathrm{V} - V_{GS6}) > V_{GS6} - 0.7\ \mathrm{V}}$$

Equivalently:
- $I_{D6}R_b > V_{GS6} - V_{TH}$ (with $I_{D6} = (V_{DD}-V_{GS6})/R_a$): the drop across $R_b$ must exceed the overdrive of $M_6$.
- $V_{GS6} < V_{TH} + \dfrac{R_b}{R_a + R_b}(V_{DD} - V_{TH})$.

**2. Saturation-region forms in terms of $I_{D6}$, $\beta_6$, and $g_{m6}$.** $M_6$ is in saturation when $V_{DS6} \ge V_{GS6} - V_{TH}$, i.e., $V_{GD6} = V_{GS6} - V_X = I_{D6}R_b \le V_{TH}$. Under this condition, $V_{GS6} - V_{TH} = \sqrt{2I_{D6}/\beta_6}$ and $g_{m6} = \sqrt{2\beta_6 I_{D6}}$, so squaring $I_{D6}R_b > \sqrt{2I_{D6}/\beta_6}$ (with $I_{D6} > 0$) gives

$$I_{D6}^2R_b^2 > \frac{2I_{D6}}{\beta_6} \quad\Longrightarrow\quad I_{D6} > \frac{2}{\beta_6R_b^2} \quad\Longleftrightarrow\quad g_{m6}R_b > 2.$$

Note that $M_6$ does *not* have to stay in saturation for $V_X < V_{TH}$ to hold: if $I_{D6}R_b > V_{TH}$, $M_6$ enters triode and can pull $V_X$ even lower, but the saturation-only formulas $I_{D6} > 2/(\beta_6 R_b^2)$ and $g_{m6}R_b > 2$ are no longer equivalent to $V_X < V_{TH}$.

**3. Explicit parameter-only condition in terms of $(V_{DD}, V_{TH}, R_a, R_b, \beta_6)$.** We can eliminate the unknown internal bias quantities $V_{GS6}$ and $I_{D6}$ cleanly by comparing the resistor current $I_R(V_X) = (V_{DD}-V_X)/(R_a+R_b)$ with $M_6$'s drain current $I_{D6}(V_{GS6}(V_X), V_X)$ at the boundary $V_X = V_{TH}$. Because $I_R(V_X)$ strictly decreases with $V_X$ while $V_{GS6}(V_X)$ and hence $I_{D6}$ strictly increase with $V_X$, the unique operating point satisfies $V_X < V_{TH}$ if and only if $I_{D6}\big|_{V_X = V_{TH}} > I_R\big|_{V_X = V_{TH}}$. At $V_X = V_{TH}$,

$$I_R(V_{TH}) = \frac{V_{DD} - V_{TH}}{R_a + R_b}, \qquad V_{GS6}(V_{TH}) - V_{TH} = \frac{R_b}{R_a + R_b}(V_{DD} - V_{TH}).$$

- **Case A ($M_6$ saturated at $V_X = V_{TH}$):** $V_{GS6}(V_{TH}) - V_{TH} \le V_{TH}$, i.e., $\dfrac{R_b}{R_a + R_b}(V_{DD} - V_{TH}) \le V_{TH}$ (for $V_{DD} = 3\ \mathrm{V}$, $V_{TH} = 0.7\ \mathrm{V}$: $R_b/R_a \le \frac{0.7}{1.6} = \frac{7}{16} = 0.4375$). Requiring $\frac{1}{2}\beta_6[V_{GS6}(V_{TH}) - V_{TH}]^2 > I_R(V_{TH})$ and dividing by $(V_{DD}-V_{TH})/(R_a+R_b) > 0$ gives

$$\beta_6 \frac{R_b^2}{R_a + R_b}(V_{DD} - V_{TH}) > 2 \quad\Longleftrightarrow\quad \beta_6 \frac{R_b^2}{R_a + R_b} > \frac{2}{2.3\ \mathrm{V}} \approx 0.870\ \mathrm{V}^{-1}.$$

  *(This exact boundary condition holds even if $M_6$ subsequently enters triode at the actual operating point $V_X < V_{TH}$.)*

- **Case B ($M_6$ in triode at $V_X = V_{TH}$):** $\dfrac{R_b}{R_a + R_b}(V_{DD} - V_{TH}) > V_{TH}$ (here $R_b/R_a > 0.4375$). Requiring $\beta_6\big[(V_{GS6}(V_{TH}) - V_{TH})V_{TH} - \frac{1}{2}V_{TH}^2\big] > I_R(V_{TH})$ gives

$$(\beta_6 R_b V_{TH} - 1)(V_{DD} - V_{TH}) > \frac{1}{2}\beta_6(R_a + R_b)V_{TH}^2.$$

  This shows the fundamental necessary condition $\beta_6 R_b V_{TH} > 1$: if $\beta_6 R_b V_{TH} \le 1$, then $V_X$ can never fall below $V_{TH}$ for any $V_{DD}$ (as $V_{DD} \to \infty$, $V_X \to 1/(\beta_6 R_b) \ge V_{TH}$).

**Numerical example.** Suppose $V_{GS6} = 0.9\ \mathrm{V}$ at $V_{DD} = 3\ \mathrm{V}$ (overdrive $0.2\ \mathrm{V}$). Then

$$\frac{R_b}{R_a} > \frac{0.9 - 0.7}{3 - 0.9} = \frac{0.2}{2.1} = \frac{2}{21} \approx 0.0952.$$

Choosing $R_b/R_a = 0.2$ (which satisfies $0.2 \le 0.4375$, Case A) gives $V_X = 0.9 - 0.2 \times 2.1 = 0.48\ \mathrm{V} < 0.7\ \mathrm{V}$, with $I_{D6}R_b = 0.42\ \mathrm{V} \le 0.7\ \mathrm{V}$ keeping $M_6$ saturated. From $I_{D6}R_b = \frac{1}{2}\beta_6 R_b(0.2\ \mathrm{V})^2 = 0.42\ \mathrm{V}$ we get $\beta_6 R_b = 21\ \mathrm{V}^{-1}$, $g_{m6}R_b = 4.2 > 2$, and $\beta_6 \frac{R_b^2}{R_a+R_b}(2.3\ \mathrm{V}) = 21 \times \frac{0.2}{1.2} \times 2.3 = 8.05 > 2$.

### Step 5 — Design remark: the start-up window

While $M_6$ remains in saturation ($I_{D6}R_b \le V_{TH}$),

$$V_X - V_{TH} = \sqrt{\frac{2I_{D6}}{\beta_6}} - I_{D6}R_b.$$

This is positive only while $0 < I_{D6} < 2/(\beta_6 R_b^2)$ (the crossover occurs in saturation provided $\beta_6 R_b V_{TH} \ge 2$), attaining a peak of $1/(2\beta_6 R_b)$ at $I_{D6} = 1/(2\beta_6 R_b^2)$ (provided $\beta_6 R_b V_{TH} \ge 1/2$). Thus $M_5$ conducts only in a low-$V_{DD}$ window (e.g., $0.70\ \mathrm{V} < V_{DD} < 1.27\ \mathrm{V}$ in the numerical example above). This window must overlap the supply range where the bias core can sustain a non-zero operating point: because $M_1$ and $M_3$ sit in opposite branches rather than stacked in series, the core can already start once $V_{DD} > \max(V_{THn}, |V_{THp}|)$ (and reaches full saturation once $V_{DD} \ge \max(V_{GS1} + |V_{ov3}|,\, |V_{GS3}| + V_{ov1})$). Taking $R_a$ large relative to $R_b$ makes $I_{D6}$ rise slowly with $V_{DD}$ (widening the start-up window in $V_{DD}$) while limiting the static current of the $R_a$–$R_b$–$M_6$ branch.

### Result

**Operation.** The bias core can remain stuck in its zero-current state. During power-up, for $V_{DD} \le V_{TH}$, $M_6$ is off and $V_X = V_N = V_{DD} \le V_{TH}$. Just above $V_{DD} = V_{TH}$, $M_6$ turns on quadratically, so $I_{D6}R_b < V_{GS6} - V_{TH}$ and $V_X > V_{TH}$; $M_5$ turns on and draws current from the gate/drain node of $M_3$ (the drain of $M_2$). $M_3$/$M_4$ turn on, $M_4$ drives $M_1$, $M_1$/$M_2$ turn on, and the core's positive-feedback loop settles at its normal operating point. As $V_{DD}$ rises to 3 V, $M_6$ conducts $I_{D6} = (V_{DD} - V_{GS6})/R_a$ through $R_a$ and $R_b$ and pulls $X$ down to $V_X = V_{GS6} - I_{D6}R_b < V_{TH}$, turning $M_5$ off so it no longer disturbs the core.

**Condition** at the final supply ($V_{DD} = 3\ \mathrm{V}$, $V_{TH} = 0.7\ \mathrm{V}$):

$$V_X = V_{GS6} - \frac{R_b}{R_a}(V_{DD} - V_{GS6}) < V_{TH} \quad\Longleftrightarrow\quad \frac{R_b}{R_a}(3\ \mathrm{V} - V_{GS6}) > V_{GS6} - 0.7\ \mathrm{V},$$

equivalently $I_{D6}R_b > V_{GS6} - V_{TH}$ with $I_{D6} = (V_{DD}-V_{GS6})/R_a$ (valid in both saturation and triode). When $M_6$ is in saturation ($I_{D6}R_b \le V_{TH}$), this becomes $I_{D6} > 2/(\beta_6 R_b^2)$ or $g_{m6}R_b > 2$. Eliminating $V_{GS6}$ and $I_{D6}$ directly gives $\beta_6 \frac{R_b^2}{R_a + R_b}(V_{DD} - V_{TH}) > 2$ when $R_b/R_a \le \frac{7}{16} = 0.4375$, and $(\beta_6 R_b V_{TH} - 1)(V_{DD} - V_{TH}) > \frac{1}{2}\beta_6(R_a + R_b)V_{TH}^2$ when $R_b/R_a > 0.4375$.

**Common mistake.** Saying that $M_5$ injects current into the gate of $M_1$, or that it stays on permanently. $M_5$ *pulls* the $M_3$/$M_4$ gate node down to turn on the PMOS mirror, and must be off in steady state.

**Common mistake.** Reading $M_6$ as diode-connected (gate at $X$). Its gate is at $N$, which is why the drop $I_{D6}R_b$ can pull $X$ *below* $V_{GS6}$ and hence below $V_{TH}$.

**Common mistake.** Demanding $V_X > V_{TH}$ in steady state "so that the start-up stays ready". A conducting $M_5$ adds a supply-dependent current to $M_3$ and spoils the reference.
