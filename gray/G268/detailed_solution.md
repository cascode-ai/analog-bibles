# Detailed solution - G268

The emitter resistor $R_E$ carries the output current and develops a voltage $v_f = R_E i_o$ that subtracts from the input in the base–emitter loop: series–series (local) feedback. Treat the transistor (with $r_b$ and the loading of $R_E$ in the input loop) as the basic transconductance amplifier $a$, take $f=R_E$, and apply $A=a/(1+T)$; the input and output resistances are multiplied by $1+T$. Each result is verified against direct hybrid-$\pi$ nodal analysis (including finite $r_o$).

### Step 1 — Small-signal parameters

$$
g_m=\frac{I_C}{V_T}=\frac{1\ \mathrm{mA}}{26\ \mathrm{mV}}=38.46\ \mathrm{mA/V},\qquad r_\pi=\frac{\beta}{g_m}=3.90\ \mathrm{k\Omega},\qquad r_o=\frac{V_A}{I_C}=80\ \mathrm{k\Omega}.
$$

### Step 2 — Basic amplifier, feedback factor and loop transmission

The feedback network is $R_E$ alone, with $z_{11f}=z_{22f}=z_{12f}=R_E$. In the basic amplifier the input loop contains $r_b$, $r_\pi$, and the loading $z_{11f}=R_E$, so the error voltage $v_i=v_s-f i_o$ drops across $r_b+r_\pi+R_E$ and the controlling voltage across $r_\pi$ is $v_\pi=v_i\,r_\pi/(r_b+r_\pi+R_E)$. With the collector at ac ground ($z_L\to 0$) and $r_o$ neglected in $a$,

$$
a=\frac{g_m}{1+(r_b+R_E)/r_\pi}=\frac{38.46\ \mathrm{mA/V}}{1+400/3900}=34.88\ \mathrm{mA/V}\approx 34.9\ \mathrm{mA/V},\qquad f=R_E=200\ \Omega,
$$

$$
T=af=(34.88\ \mathrm{mA/V})(200\ \Omega)=6.977\approx 6.98.
$$

(Neglecting the $(r_b+R_E)/r_\pi$ loading term would give the rough estimate $g_mR_E=7.69\approx 7.7$. Including finite $r_o=80\ \mathrm{k\Omega}$ yields an exact $g_m$ return ratio of $\mathcal{R}=g_m\dfrac{r_\pi}{r_b+r_\pi}\Big/\!\left(\dfrac{1}{R_E}+\dfrac{1}{r_b+r_\pi}+\dfrac{1}{r_o}\right)=6.960\approx 6.96$, within $0.25\%$.)

### Step 3 — Transconductance

Using unrounded intermediate values ($a=34.884\ \mathrm{mA/V}$, $1+T=7.977$),

$$
\frac{i_o}{v_s}=\frac{a}{1+T}=\frac{34.88\ \mathrm{mA/V}}{7.977}=4.373\ \mathrm{mA/V}\approx 4.37\ \mathrm{mA/V}.
$$

Directly, from $v_s=i_b(r_b+r_\pi)+(\beta+1)i_bR_E$ and $i_o=\beta i_b$: $i_o/v_s=\beta/[r_b+r_\pi+(\beta+1)R_E]=150/(34.3\ \mathrm{k\Omega})=4.37\ \mathrm{mA/V}$, i.e. $1/(228.7\ \Omega)\approx 1/(229\ \Omega)$, close to the ideal $1/R_E=5\ \mathrm{mA/V}$. Retaining finite $r_o=80\ \mathrm{k\Omega}$ in the full nodal solution gives $4.372\ \mathrm{mA/V}$ ($-0.03\%$).

### Step 4 — Input impedance

Series mixing multiplies the loaded input resistance $R_{ia}=r_b+r_\pi+R_E=4.30\ \mathrm{k\Omega}$ by $1+T$:

$$
R_{in}=(1+T)(r_b+r_\pi+R_E)=(7.977)(4.30\ \mathrm{k\Omega})=34.3\ \mathrm{k\Omega},
$$

matching the direct result $r_b+r_\pi+(\beta+1)R_E=34.3\ \mathrm{k\Omega}$ (retaining finite $r_o=80\ \mathrm{k\Omega}$ with the collector at ac ground gives $34.22\ \mathrm{k\Omega}$, within $0.22\%$).

### Step 5 — Output impedance

With $v_s=0$ (base grounded), series sampling multiplies the collector resistance of the basic amplifier ($R_{oa}=r_o+R_E\approx r_o$) by $1+T$:

$$
R_{out}\approx r_o\left(1+\frac{g_mR_E}{1+(r_b+R_E)/r_\pi}\right)=(80\ \mathrm{k\Omega})(7.977)=638.1\ \mathrm{k\Omega}\approx 0.64\ \mathrm{M\Omega}.
$$

Exact hybrid-$\pi$ nodal analysis (equivalently Blackman's theorem, with $R_{out}(g_m{=}0)=r_o+R_E\|(r_b+r_\pi)$, $\mathcal{R}_{sc}=6.960$, and $\mathcal{R}_{oc}=0$) gives

$$
R_{out}=R_E\|(r_b+r_\pi)+r_o\left(1+\frac{g_mR_E}{1+(r_b+R_E)/r_\pi}\right)=191\ \Omega+638.1\ \mathrm{k\Omega}=638.3\ \mathrm{k\Omega}\approx 0.64\ \mathrm{M\Omega}.
$$

Here $R_E\ll r_b+r_\pi$, so $T\ll \beta$ and the base-current ceiling $(\beta+1)r_o\approx 12.1\ \mathrm{M\Omega}$ does not limit the result.
