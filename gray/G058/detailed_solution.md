# Detailed solution - G058

### Step 1 — Set up the output-resistance test

In Fig. 1 the base is grounded, the emitter is the input, and the collector is the output. To find the small-signal output resistance, set the independent input current source to zero. An ideal current source set to zero is an open circuit, so the input branch carries zero incremental current. Treat $R_C$ as an open circuit as specified, and neglect $r_b$ and $r_\mu$.

In the T model of Fig. 2, $r_e$ connects the emitter to the grounded base. Add $r_o$ between the emitter and collector. Let $v_e$ be the emitter voltage relative to ground. The controlled source remains active and its reference arrow points from ground into the collector, with signed current $g_mv_e$.

Apply a test voltage $v_x$ from the collector to ground and let $i_x$ be the test current entering the collector. The resistance seen by the test source is $R_o=v_x/i_x$.

### Step 2 — Relate the test current to the emitter voltage

With the input branch open, the current entering the emitter through $r_o$ must equal the current leaving through $r_e$. Kirchhoff's current law at the emitter gives

$$
\frac{v_x-v_e}{r_o}=\frac{v_e}{r_e}
\quad\Longrightarrow\quad
v_e=v_x\frac{r_e}{r_o+r_e}.
$$

At the collector, the signed test current and controlled-source current enter the node, and the current through $r_o$ is counted as leaving. Using the emitter equation to eliminate the $r_o$ branch current gives

$$
i_x+g_mv_e=\frac{v_x-v_e}{r_o}
\quad\Longrightarrow\quad
i_x=\frac{v_e}{r_e}-g_mv_e
   =v_e\left(\frac{1}{r_e}-g_m\right).
$$

### Step 3 — Use the T-model parameter relations

The small-signal current gains are $\beta_0$ for common emitter and $\alpha_0=\beta_0/(\beta_0+1)$ for common base. With $r_e=\alpha_0/g_m$ and $r_\pi=\beta_0/g_m$, the difference in the current expression becomes

$$
\frac{1}{r_e}
=\frac{g_m}{\alpha_0}
=g_m+\frac{g_m}{\beta_0}
=g_m+\frac{1}{r_\pi},
\qquad
i_x=\frac{v_e}{r_\pi}.
$$

Because $g_mv_e=\alpha_0(v_e/r_e)$, the controlled source supplies a fraction $\alpha_0$ of the current through $r_o$ at the collector node. The test source supplies the remaining fraction $1-\alpha_0$, equal in magnitude to the incremental base-terminal current. This cancellation accounts for the high output resistance.

### Step 4 — Calculate the output resistance

Substitute the emitter voltage from Step 2 into $i_x=v_e/r_\pi$. Using $r_\pi/r_e=\beta_0/\alpha_0=\beta_0+1$ gives

$$
R_o=\frac{v_x}{i_x}
=\frac{r_\pi(r_o+r_e)}{r_e}
=(\beta_0+1)(r_o+r_e)
=(\beta_0+1)r_o+r_\pi.
$$

If $r_o\gg r_e$, then $R_o\approx(\beta_0+1)r_o$. If $\beta_0\gg1$ as well, then $R_o\approx\beta_0r_o$.

For example, take a collector bias current $I_C=250\,\mu\mathrm{A}$, Early voltage $V_A=130\,\mathrm{V}$, and $\beta_0=200$. Using the usual Early-effect approximation $r_o\approx V_A/I_C$ gives $r_o\approx(130\,\mathrm{V})/(250\,\mu\mathrm{A})=520\,\mathrm{k}\Omega$. With $r_e\ll r_o$, the first approximation above gives $R_o\approx201(520\,\mathrm{k}\Omega)\approx105\,\mathrm{M}\Omega$.
