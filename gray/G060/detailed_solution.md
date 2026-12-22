# Detailed solution - G060

Figure 1 applies the input at the NMOS source, grounds the gate, and takes the output at the drain. The drain connects to $V_{DD}$ through $R_D$. The transistor’s finite small-signal output resistance $r_o$ connects the drain and source, so the drain voltage affects the current drawn at the input.

### Step 1 — Small-signal parameters

The problem specifies active operation, so use the MOSFET saturation model. To estimate $g_m$, use the square-law bias relation without the channel-length-modulation factor and differentiate at fixed $V_{DS}$:

$$
I_D\approx\tfrac12\mu_n C_{ox}(W/L)V_{ov}^2,\qquad
g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS}}
\approx\mu_n C_{ox}(W/L)V_{ov}
\approx\sqrt{2\mu_n C_{ox}(W/L)I_D}.
$$

Here $V_{ov}=V_{GS}-V_{TH}$ is the gate overdrive and $V_{TH}$ is the threshold voltage. Retain channel-length modulation in the small-signal circuit using $r_o\approx1/(\lambda I_D)$. Substituting the given values gives

$$
\begin{aligned}
g_m &\approx \sqrt{2(200\ \mu\mathrm{A/V^2})(100)(100\ \mu\mathrm A)}
     =2\ \mathrm{mA/V},\\
r_o &\approx \frac{1}{(0.01\ \mathrm{V^{-1}})(100\ \mu\mathrm A)}
     =1\ \mathrm{M\Omega}.
\end{aligned}
$$

These values give $g_mr_o=2000$. The problem neglects body effect, so the small-signal model has no body-effect current term.

### Step 2 — Input resistance with the drain load

Apply a test voltage $v_i$ from source to ground and define $i_i$ as the test current entering the source. The gate and $V_{DD}$ are both at ac ground, so $v_{gs}=-v_i$ and $R_D$ connects the drain to ac ground. Let $v_o$ be the small-signal drain voltage relative to ground.

The controlled current $g_mv_{gs}$ is referenced from drain to source. With $v_{gs}=-v_i$, its contribution to the current from source to drain is $g_mv_i$. The current through $r_o$ in that same direction is $(v_i-v_o)/r_o$. Kirchhoff’s current law at the source and drain gives

$$
i_i=g_mv_i+\frac{v_i-v_o}{r_o},\qquad i_i=\frac{v_o}{R_D}.
$$

Substitute $v_o=i_iR_D$ into the source equation and collect the $i_i$ terms:

$$
i_i\left(1+\frac{R_D}{r_o}\right)=v_i\left(g_m+\frac{1}{r_o}\right).
$$

Taking the ratio gives

$$
R_i=\frac{v_i}{i_i}=\frac{r_o+R_D}{1+g_mr_o}.
$$

When $R_D\ll r_o$ and $g_mr_o\gg1$, this reduces to approximately $1/g_m$. With a larger $R_D$, a given test current produces a larger $v_o$. The higher $v_o$ reduces the signed source-to-drain current through $r_o$ at a given $v_i$, which raises $R_i$.

### Step 3 — $R_D=10\ \mathrm{k\Omega}$

Using the result from Step 2,

$$
R_i=\frac{1\ \mathrm{M\Omega}+10\ \mathrm{k\Omega}}{1+2000}
\approx504.7\ \Omega.
$$

Because $R_D/r_o=0.01$, the result is close to $1/g_m=500\ \Omega$.

### Step 4 — $R_D=1\ \mathrm{M\Omega}$ with a parallel current source

The ideal $100\ \mu\mathrm A$ current source supplies the dc drain current. Its current has no small-signal variation, so the current-source branch is open in the small-signal circuit. The drain load in the Step 2 formula is still $R_D$:

$$
R_i=\frac{1\ \mathrm{M\Omega}+1\ \mathrm{M\Omega}}{1+2000}
\approx999.5\ \Omega\approx1.0\ \mathrm{k\Omega}.
$$

Here $R_D=r_o$ and $g_mr_o\gg1$, giving approximately $2/g_m$. If $R_D$ were increased well beyond $r_o$ in the same small-signal model, $R_i$ would grow approximately as $R_D/(g_mr_o)$.
