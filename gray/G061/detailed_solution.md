# Detailed solution - G061

The npn transistor is connected as an emitter follower. The source drives the base through $R_S$, the collector is tied to $V_{CC}$, and the emitter drives $R_L$ connected to $-V_{EE}$. Take $v_o$ at the emitter relative to ground. For small signals about the given bias point, the dc BIAS source has zero incremental voltage and both supply rails are ac ground. Use the hybrid-$\pi$ model with $r_b$ and $r_o$ neglected.

### Step 1 — Small-signal parameters

The transconductance $g_m$ relates the incremental collector current to the base-to-emitter voltage. The resistance $r_\pi$ is the small-signal resistance between base and emitter.

$$
g_m=\frac{I_C}{V_T}
=\frac{1\ \mathrm{mA}}{26\ \mathrm{mV}}
\approx38.46\ \mathrm{mA/V},
\qquad
r_\pi=\frac{\beta_0}{g_m}
=5.2\ \mathrm{k\Omega}.
$$

### Step 2 — Input resistance looking into the base

Take $i_b$ as positive into the base, and let $v_b$ be the base voltage relative to ac ground. The voltage across $r_\pi$ is $v_{be}=i_b r_\pi$. The small-signal collector current is $g_m v_{be}=\beta_0 i_b$, so the current leaving the emitter and flowing through $R_L$ is $(\beta_0+1)i_b$. The voltage from the base to ac ground is the sum of the drops across $r_\pi$ and $R_L$.

$$
v_b=i_b r_\pi+(\beta_0+1)i_bR_L.
$$

The input port is at the base, so $R_S$ is outside the resistance being measured.

$$
R_i=\frac{v_b}{i_b}=r_\pi+(\beta_0+1)R_L
=5.2\ \mathrm{k\Omega}+100.5\ \mathrm{k\Omega}
=105.7\ \mathrm{k\Omega},
$$

where $(\beta_0+1)R_L=201(500\ \Omega)=100.5\ \mathrm{k\Omega}$.

### Step 3 — Voltage gain including $R_S$ and $R_L$

From the source, $R_S$ is in series with the base input resistance. The output is the voltage across $R_L$, so

$$
i_b=\frac{v_s}{R_S+R_i},
\qquad
v_o=(\beta_0+1)i_bR_L.
$$

Substituting $i_b$ and using the input resistance from Step 2 gives

$$
\frac{v_o}{v_s}
=\frac{(\beta_0+1)R_L}{R_S+r_\pi+(\beta_0+1)R_L}
=\frac{100.5\ \mathrm{k\Omega}}
{5\ \mathrm{k\Omega}+5.2\ \mathrm{k\Omega}+100.5\ \mathrm{k\Omega}}
\approx0.908.
$$

The gain is positive and slightly below one because the denominator contains the numerator plus the positive series resistances $R_S$ and $r_\pi$.

### Step 4 — Output resistance including $R_L$

Set $v_s=0$ by shorting the ideal signal source. The base is then connected to ac ground through $R_S$. Apply a test voltage $v_x$ from the emitter to ac ground, and define $i_x$ as the test current flowing from the output node into the transistor's emitter. The load branch is still connected and carries its own current.

The base–emitter loop gives

$$
v_x+i_b(R_S+r_\pi)=0,
\qquad
i_b=-\frac{v_x}{R_S+r_\pi}.
$$

At the emitter, Kirchhoff's current law gives $i_x+i_b+g_m v_{be}=0$ with the stated current directions. Since $g_m v_{be}=\beta_0 i_b$,

$$
i_x=-(\beta_0+1)i_b
=\frac{(\beta_0+1)v_x}{R_S+r_\pi}.
$$

The resistance $R_e$ looking into the transistor branch is therefore

$$
R_e=\frac{v_x}{i_x}
=\frac{R_S+r_\pi}{\beta_0+1}
=\frac{10.2\ \mathrm{k\Omega}}{201}
\approx50.75\ \Omega.
$$

The test source also supplies $v_x/R_L$ to the load. Both branches have the same voltage $v_x$, so they are in parallel at the output port.

$$
R_o=\frac{v_x}{i_x+v_x/R_L}
=R_e\parallel R_L
\approx50.75\ \Omega\parallel500\ \Omega
\approx46.1\ \Omega.
$$

### Results

$$
\boxed{R_i=105.7\ \mathrm{k\Omega}},\qquad
\boxed{\frac{v_o}{v_s}\approx0.908},\qquad
\boxed{R_o\approx46.1\ \Omega}.
$$
