# Detailed solution - G057

### Step 1 — Small-signal model at the bias point

In Fig. 1 the input drives the emitter, the base is grounded, and the output is at the collector. The DC supply $V_{CC}$ is AC ground, so $R_C$ connects the collector to AC ground in the small-signal circuit. Use the forward-active hybrid-$\pi$ model at the given bias point. Neglecting $r_b$ means the internal base is grounded. Neglecting $r_o$ means omitting the collector-to-emitter resistance branch.

In forward-active operation, $I_C$ varies exponentially with $V_{BE}$, so the transistor transconductance is the slope of that relation at the bias point. The base-emitter small-signal resistance $r_\pi$ follows from the current gain $\beta_0$.
$$
g_m=\left.\frac{\partial I_C}{\partial V_{BE}}\right|_{\mathrm{bias}}
=\frac{I_C}{V_T}
=\frac{250\ \mu\mathrm A}{26\ \mathrm{mV}}
\approx 9.615\ \mathrm{mA/V},\qquad
r_\pi=\frac{\beta_0}{g_m}
\approx\frac{200}{9.615\ \mathrm{mA/V}}
\approx 20.8\ \mathrm{k\Omega}.
$$

Let $v_i$ and $v_o$ be the emitter and collector signal voltages relative to ground. The signal voltage across $r_\pi$ is $v_{be}=v_b-v_i=-v_i$. The controlled source carries the signed current $i_c=g_mv_{be}$, referenced from collector to emitter.

### Step 2 — Input resistance

Apply a test voltage $v_i$ at the emitter, and define $i_i$ as the current entering the amplifier from the test source. The current leaving the emitter toward the grounded base is $v_i/r_\pi$. With the collector-to-emitter reference direction for $i_c$, Kirchhoff's current law at the emitter gives
$$
i_i+i_c=\frac{v_i}{r_\pi}
\qquad\Longrightarrow\qquad
i_i=\frac{v_i}{r_\pi}-g_mv_{be}
=\left(\frac{1}{r_\pi}+g_m\right)v_i.
$$

Using $1/r_\pi=g_m/\beta_0$ and defining $\alpha_0=\beta_0/(\beta_0+1)$, the input resistance is
$$
R_i=\frac{v_i}{i_i}
=\frac{1}{g_m+1/r_\pi}
=\frac{\beta_0}{\beta_0+1}\frac{1}{g_m}
=\frac{\alpha_0}{g_m}.
$$

Thus $R_i=(200/201)(26\ \mathrm{mV}/250\ \mu\mathrm A)\approx 103.5\ \Omega$. The $g_m$ term dominates the input conductance because $1/r_\pi=g_m/200$. This gives the close approximation $R_i\approx 1/g_m=104\ \Omega$.

### Step 3 — Transconductance

Short the output to AC ground to measure the short-circuit transconductance. With $v_o=0$, both ends of $R_C$ are at AC ground, so the resistor carries zero signal current. Define $i_o$ as the current delivered by the amplifier into the external short. At the collector, Kirchhoff's current law gives $i_o+i_c=0$, so
$$
G_m=\left.\frac{i_o}{v_i}\right|_{v_o=0}
=\frac{-g_mv_{be}}{v_i}
=g_m\approx 9.62\ \mathrm{mA/V}.
$$

With the external short removed and the output unloaded, the collector voltage is $v_o=-R_Ci_c=g_mR_Cv_i$. A positive $v_i$ decreases the current entering the collector, so $v_o$ rises. The unloaded voltage gain is $g_mR_C\approx 96.2\ \mathrm{V/V}$.

### Step 4 — Output resistance

Set the input voltage to zero for the output-resistance test. Then $v_{be}=0$ and the controlled-source current vanishes. With the $r_o$ branch omitted, a test voltage $v_o$ drives current into the circuit only through $R_C$. Calling this current $i_{\mathrm{test}}$ gives
$$
i_{\mathrm{test}}=\frac{v_o}{R_C},\qquad
R_o=\frac{v_o}{i_{\mathrm{test}}}=R_C=10\ \mathrm{k\Omega}.
$$
