# Detailed solution - G054

### Step 1 — Circuit model and small-signal parameters

Assume the npn transistor operates in the forward-active region at the given dc collector current $I_C$. In Fig. 1, the emitter is grounded, the base is driven by the input voltage source, and the collector is connected to $V_{CC}$ through $R_C$. The output voltage is measured from the collector to ground.

For the low-frequency small-signal circuit, the ideal dc supply $V_{CC}$ becomes ac ground. In the hybrid-π model, $r_\pi$ is the base-emitter resistance, $r_o$ is the collector-emitter resistance due to the Early effect, and a controlled current source $g_mv_{be}$ is directed from collector to emitter. Since $r_b=0$ and the emitter is grounded, the small-signal base-emitter voltage is $v_{be}=v_i$.

The transistor transconductance $g_m$ and input resistance parameter $r_\pi$ at the specified bias are

$$
g_m=\frac{I_C}{V_T}
=\frac{250\ \mu\mathrm{A}}{26\ \mathrm{mV}}
=9.62\ \mathrm{mA/V},
$$

$$
r_\pi=\frac{\beta_0}{g_m}
=\frac{200}{9.62\ \mathrm{mA/V}}
=20.8\ \mathrm{k\Omega}.
$$

Using the usual Early-effect approximation, the transistor output resistance is

$$
r_o\approx\frac{V_A}{I_C}
=\frac{130\ \mathrm{V}}{250\ \mu\mathrm{A}}
=520\ \mathrm{k\Omega}.
$$

### Step 2 — Input resistance

Let $i_i$ be the small-signal input current entering the base. The input current flows through $r_\pi$ to ground, so Ohm's law gives

$$
i_i=\frac{v_{be}}{r_\pi}=\frac{v_i}{r_\pi}.
$$

The input resistance is the ratio of input voltage to input current.

$$
R_i=\frac{v_i}{i_i}=r_\pi=20.8\ \mathrm{k\Omega}.
$$

### Step 3 — Transconductance

The stage transconductance is measured with the small-signal output shorted to ground ($v_o=0$). Define $i_o$ as the small-signal current entering the amplifier at the collector output port, supplied by the external short or test source.

Applying Kirchhoff's current law at the collector gives

$$
i_o=g_mv_{be}+\frac{v_o}{R_C}+\frac{v_o}{r_o}.
$$

With $v_o=0$, no small-signal current flows through $R_C$ or $r_o$. Thus $i_o=g_mv_i$, and the short-circuit transconductance is

$$
G_m=\left.\frac{i_o}{v_i}\right|_{v_o=0}
=g_m=9.62\ \mathrm{mA/V}.
$$

### Step 4 — Output resistance

Set the small-signal input voltage source to zero and apply a test voltage $v_o$ at the collector. Since $v_i=0$, $v_{be}=0$ and the controlled current source carries zero current.

From the collector current equation in Step 3, the test current is

$$
i_o=\frac{v_o}{R_C}+\frac{v_o}{r_o}.
$$

The output resistance is therefore

$$
R_o=\left.\frac{v_o}{i_o}\right|_{v_i=0}
=\left(\frac{1}{R_C}+\frac{1}{r_o}\right)^{-1}
=R_C\parallel r_o.
$$

Substituting the specified $R_C$ and the value of $r_o$ from Step 1 gives

$$
R_o=\frac{(20\ \mathrm{k\Omega})(520\ \mathrm{k\Omega})}
{20\ \mathrm{k\Omega}+520\ \mathrm{k\Omega}}
\approx19.3\ \mathrm{k\Omega}.
$$

Since $r_o$ is 26 times $R_C$, the finite transistor output resistance reduces the stage output resistance relative to $R_C$ by about 4%.

### Results

$$
R_i=20.8\ \mathrm{k\Omega},\qquad
G_m=9.62\ \mathrm{mA/V},\qquad
R_o\approx19.3\ \mathrm{k\Omega}.
$$
