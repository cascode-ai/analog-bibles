# Detailed solution - G281

Treat the op-amp gain $a_v$ as the reference controlled source. Each quantity then needs three simple circuits: the circuit with $a_v=0$ (giving $d$ or the passive port resistance), the return ratio $\mathcal{R}$ obtained by breaking the controlled source, and, for the port resistances, $\mathcal{R}$ with the port shorted and opened (Blackman's impedance formula).

### Step 1 — Small-signal models and the emitter-node resistance

The op amp is modeled as $R_i$ between its inputs, producing $v_x=v_+-v_-$ across $R_i$, and a Thevenin output $a_vv_x$ in series with $R_o$. The $npn$ transistor is an emitter follower biased by an ideal current source, so with $r_o=\infty$ and $r_b=0$ its hybrid-$\pi$ parameters are
$$
g_m=\frac{I_C}{V_T}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=\frac{1}{52}\ \mathrm{S}\approx 19.23\ \mathrm{mS},\qquad
r_\pi=\frac{\beta_0}{g_m}=(52\ \Omega)\beta_0=5.2\ \mathrm{k\Omega}\quad (\beta_0=100).
$$
Looking into the emitter with the base driven through a resistance $R_s$, the base current is $1/(\beta_0+1)$ of the emitter current, so the emitter sees $(R_s+r_\pi)/(\beta_0+1)$. With the base driven from the op-amp output resistance ($R_s=R_o$, controlled source $a_vv_x$ set to zero):
$$
Z_e=\frac{R_o+r_\pi}{\beta_0+1}=\frac{10\ \mathrm{k\Omega}+(52\ \Omega)\beta_0}{\beta_0+1}=\frac{10\ \mathrm{k\Omega}+5.2\ \mathrm{k\Omega}}{101}=150.5\ \Omega \quad (\beta_0=100).
$$
(Unrounded intermediate value: $Z_e = 150.495\ \Omega$.)

### Step 2 — Return ratio $\mathcal{R}$ (loop transmission)

Set $v_i=0$, so the non-inverting input is grounded and $R_i$ connects the output node to ground. Replace $a_vv_x$ by an independent test voltage source $v_t$. The emitter follower driven from $v_t$ through $R_o$ and loaded by $R_i$ (the ideal bias current source is an open circuit) obeys $v_t=i_b(R_o+r_\pi)+(\beta_0+1)i_bR_i$, so
$$
v_o=v_t\,\frac{(\beta_0+1)R_i}{(\beta_0+1)R_i+R_o+r_\pi}=v_t\,\frac{R_i}{R_i+Z_e}=0.99985\,v_t \quad (\beta_0=100).
$$
Since $v_+=0$ and $v_-=v_o$, the controlling voltage is $v_x=v_+-v_-=-v_o$, and the returned voltage is $v_r=a_vv_x$:
$$
\mathcal{R}=-\frac{v_r}{v_t}=a_v\frac{(\beta_0+1)R_i}{(\beta_0+1)R_i+R_o+r_\pi}=a_v\frac{R_i}{R_i+Z_e}=1000\times 0.9998495=999.85 \quad (\beta_0=100).
$$
This is the loop transmission (return ratio) of the negative-feedback loop; it falls short of $a_v=1000$ only by the tiny loading attenuation of the emitter follower driving $R_i$.

### Step 3 — Closed-loop gain $v_o/v_i$

$A_\infty$ is the gain as $a_v\to\infty$: finite output voltage forces $v_x\to 0$, so $v_o=v_i$ and $A_\infty=1$.

The direct feedthrough $d$ is the gain with $a_v=0$. Then the op-amp output is simply $R_o$ to ground, and $v_i$ drives $R_i$ in series with the emitter-node resistance $Z_e$ to ground, forming a voltage divider:
$$
d=\frac{Z_e}{R_i+Z_e}=\frac{R_o+r_\pi}{(\beta_0+1)R_i+R_o+r_\pi}=\frac{150.495\ \Omega}{1\ \mathrm{M\Omega}+150.495\ \Omega}=1.505\times 10^{-4} \quad (\beta_0=100).
$$
Substituting into the return-ratio gain formula:
$$
\frac{v_o}{v_i}=A_\infty\frac{\mathcal{R}}{1+\mathcal{R}}+\frac{d}{1+\mathcal{R}}
=\frac{\mathcal{R}+d}{1+\mathcal{R}}
=\frac{a_v(\beta_0+1)R_i+R_o+r_\pi}{(1+a_v)(\beta_0+1)R_i+R_o+r_\pi}.
$$
At $\beta_0=100$:
$$
\frac{v_o}{v_i}=\frac{999.85}{1000.85}+\frac{1.505\times 10^{-4}}{1000.85}=0.99900085+1.503\times 10^{-7}=0.99900 .
$$
The feedthrough contribution ($1.50\times 10^{-7}$) is negligible compared with the feedback term.

### Step 4 — Input resistance $R_{in}$

Blackman's impedance formula is
$$
R_{\mathrm{port}}=R_{\mathrm{port}}(a_v{=}0)\,\frac{1+\mathcal{R}_{sc}}{1+\mathcal{R}_{oc}},
$$
where $\mathcal{R}_{sc}$ and $\mathcal{R}_{oc}$ are the return ratios with the port shorted and opened, respectively.

- With $a_v=0$, the input sees $R_i$ in series with the emitter node: $R_{in}(a_v{=}0)=R_i+Z_e$.
- Input port shorted ($v_+$ grounded): this is the circuit of Step 2, so $\mathcal{R}_{sc}=\mathcal{R}$.
- Input port open ($v_+$ floating): no current can flow in $R_i$, so $v_x=0$ for any $v_t$, giving $\mathcal{R}_{oc}=0$.

Therefore, using $\mathcal{R}=a_vR_i/(R_i+Z_e)$,
$$
R_{in}=(R_i+Z_e)(1+\mathcal{R})=(1+a_v)R_i+Z_e=(1+a_v)R_i+\frac{R_o+r_\pi}{\beta_0+1}.
$$
At $\beta_0=100$:
$$
R_{in}=(1.0001505\ \mathrm{M\Omega})(1000.8495)=1001.00\ \mathrm{M\Omega}\approx 1.00\ \mathrm{G\Omega}\ (\approx 1.0\ \mathrm{G\Omega}).
$$

### Step 5 — Output resistance $R_{out}$

Set $v_i=0$ ($v_+$ grounded) and examine the output port at $v_o$:

- With $a_v=0$, the output node sees $Z_e$ in parallel with $R_i$ to ground: $R_{out}(a_v{=}0)=Z_e\|R_i=150.47\ \Omega\approx 150.5\ \Omega$ ($\beta_0=100$).
- Output port shorted ($v_o=0$): $v_-=0$ forces $v_x=0$, so $\mathcal{R}_{sc}=0$.
- Output port open (unloaded): this is the normal circuit of Step 2, so $\mathcal{R}_{oc}=\mathcal{R}$.

Therefore,
$$
R_{out}=\frac{Z_e\|R_i}{1+\mathcal{R}}=\frac{Z_e R_i}{(1+a_v)R_i+Z_e}=\frac{R_i(R_o+r_\pi)}{(1+a_v)(\beta_0+1)R_i+R_o+r_\pi}.
$$
At $\beta_0=100$:
$$
R_{out}=\frac{150.47\ \Omega}{1000.85}=0.1503\ \Omega\approx 0.150\ \Omega .
$$

### Summary and sanity check

In terms of $\beta_0$ (with $r_\pi=(52\ \Omega)\beta_0$ and $Z_e=[10\ \mathrm{k\Omega}+(52\ \Omega)\beta_0]/(\beta_0+1)$):
- $\mathcal{R} = a_v\dfrac{(\beta_0+1)R_i}{(\beta_0+1)R_i+R_o+r_\pi} \approx 999.85$ ($\beta_0=100$),
- $\dfrac{v_o}{v_i} = \dfrac{a_v(\beta_0+1)R_i+R_o+r_\pi}{(1+a_v)(\beta_0+1)R_i+R_o+r_\pi} \approx 0.99900$ ($\beta_0=100$),
- $R_{in} = (1+a_v)R_i + \dfrac{R_o+r_\pi}{\beta_0+1} \approx 1001\ \mathrm{M\Omega} \approx 1.00\ \mathrm{G\Omega}$ ($\beta_0=100$),
- $R_{out} = \dfrac{R_i(R_o+r_\pi)}{(1+a_v)(\beta_0+1)R_i+R_o+r_\pi} \approx 0.150\ \Omega$ ($\beta_0=100$).

Because $R_i = 1\ \mathrm{M\Omega} \gg Z_e$, $\mathcal{R}$, $v_o/v_i$, and $R_{in}$ are nearly independent of $\beta_0$ (approaching $a_v$, $a_v/(1+a_v)$, and $(1+a_v)R_i$), whereas $R_{out} \approx Z_e/(1+a_v)$ depends strongly on $\beta_0$ through $Z_e$.
