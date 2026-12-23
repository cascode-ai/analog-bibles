# Detailed solution - G285

Resistor $R_2$ senses the output voltage and returns a current to the inverting-input node, where it sums with the small-signal input current $i_i$ (corresponding to source $I_i$). This is shunt-shunt feedback, so the op amp (together with $R_1$ at the input) and $R_2$ form two two-ports connected in parallel at both ports and described by $y$-parameters. Absorbing the feedback network's loading admittances $y_{11f}$ and $y_{22f}$ into a transresistance basic amplifier $a=v_o/i_i$, and taking $f=y_{12f}$, gives $T=af$.

### Step 1 — $y$-parameters of the feedback network

Port 1 of the feedback network is the inverting-input node to ground ($v_1=v_-$), port 2 is the output to ground ($v_2=v_o$), with port currents $i_1$ and $i_2$ entering ports 1 and 2 respectively, and the feedback network is $R_2$ alone. From $i_1=y_{11}v_1+y_{12}v_2$ and $i_2=y_{21}v_1+y_{22}v_2$, with $i_{1f}=(v_1-v_2)/R_2$ and $i_{2f}=(v_2-v_1)/R_2$, shorting the opposite port gives
$$
y_{11f}=y_{22f}=\frac{1}{R_2}=10\ \mu\mathrm{S},\qquad
f=y_{12f}=\left.\frac{i_{1f}}{v_2}\right|_{v_1=0}=-\frac{1}{R_2}=-10^{-5}\ \mathrm{S}.
$$
The feed-forward term $y_{21f}=\left.i_{2f}/v_1\right|_{v_2=0}=-1/R_2=-10\ \mu\mathrm{S}$ is neglected in the standard unilateral split; Step 3 checks its effect.

### Step 2 — Loaded basic amplifier $a$

The loaded basic amplifier consists of the op amp (plus $R_1$ on the input side) shunted by $y_{11f}$ ($1/y_{11f}=R_2$ to ground, found by shorting port 2) across its input and by $y_{22f}$ ($1/y_{22f}=R_2$ to ground, found by shorting port 1) across its output. All of $i_i$ flows into the parallel combination at the inverting node:
$$
R_1\|R_2\|R_i=200\ \mathrm{k\Omega}\|100\ \mathrm{k\Omega}\|50\ \mathrm{k\Omega}=\frac{200}{7}\ \mathrm{k\Omega}\approx 28.57\ \mathrm{k\Omega},
\qquad v_-=i_i\left(\frac{200}{7}\ \mathrm{k\Omega}\right).
$$
Let $v_x=v_+-v_-$ denote the differential input voltage of the op amp. Since the non-inverting input is grounded ($v_+=0$), $v_x=-v_-$. The controlled voltage source $a_vv_x$ drives the output loading resistance $1/y_{22f}=R_2$ through $R_o$:
$$
v_o=a_vv_x\frac{R_2}{R_2+R_o}=a_vv_x\frac{100\ \mathrm{k\Omega}}{1.1\ \mathrm{M\Omega}}=\frac{1}{11}\,a_vv_x\approx 0.09091\,a_vv_x.
$$
Combining unrounded expressions gives the transresistance of the loaded basic amplifier:
$$
a=\frac{v_o}{i_i}=-\left(\frac{200}{7}\ \mathrm{k\Omega}\right)(1000)\left(\frac{1}{11}\right)=-\frac{200}{77}\ \mathrm{M\Omega}\approx -2.597\ \mathrm{M\Omega}.
$$

### Step 3 — Loop gain, feed-forward check, and return ratio

$$
T=af=\left(-\frac{200}{77}\ \mathrm{M\Omega}\right)\left(-10^{-5}\ \mathrm{S}\right)=\frac{2000}{77}\approx 25.97\approx 26.0.
$$
The closed-loop transresistance from the unilateral two-port model is $a/(1+T)=-\frac{200\,000}{2077}\ \mathrm{k\Omega}\approx -96.29\ \mathrm{k\Omega}\approx -96.3\ \mathrm{k\Omega}$, close to the ideal $1/f=-R_2=-100\ \mathrm{k\Omega}$; a direct nodal solution of the full circuit gives $-\frac{18\,000}{187}\ \mathrm{k\Omega}\approx -96.26\ \mathrm{k\Omega}$.

To check the neglected feed-forward, compare the forward short-circuit transadmittances under the inward port-current convention. With $v_2=0$ and controlled source $a_vv_x=-a_vv_1$, the op amp's output current into port 2 is $i_{2a}=[v_2-(-a_vv_1)]/R_o=(v_2+a_vv_1)/R_o$, so
$$
y_{21a}=\left.\frac{i_{2a}}{v_1}\right|_{v_2=0}=+\frac{a_v}{R_o}=+1\ \mathrm{mS},
\qquad y_{21f}=-\frac{1}{R_2}=-10\ \mu\mathrm{S}.
$$
Because $y_{21f}$ opposes $y_{21a}$, keeping both gives $y_{21a}+y_{21f}=0.99\ \mathrm{mS}$, scaling $a$ by $0.99$ to $-\frac{18}{7}\ \mathrm{M\Omega}\approx -2.571\ \mathrm{M\Omega}$ and giving $T=\frac{180}{7}\approx 25.71\approx 25.7$ (within 1% of the unilateral value, and reproducing the exact closed-loop transresistance $-96.26\ \mathrm{k\Omega}$).

The return ratio of the controlled source $a_v$ is a different quantity. With $I_i$ opened and all loading kept, replacing $a_vv_x$ by a test voltage $v_t$ yields $v_-=v_t(R_1\|R_i)/(R_o+R_2+R_1\|R_i)$, so
$$
\mathcal{R}=a_v\frac{R_1\|R_i}{R_o+R_2+R_1\|R_i}=1000\times\frac{40\ \mathrm{k\Omega}}{1.14\ \mathrm{M\Omega}}=\frac{2000}{57}\approx 35.1.
$$
In $y$-parameter form (with $y_{11a}=1/R_1+1/R_i$ and $y_{22a}=1/R_o$), $\mathcal{R}=-y_{12f}y_{21a}/[(y_{11a}+y_{11f})(y_{22a}+y_{22f})-y_{12f}y_{21f}]$. Its passive ($a_v=0$) denominator includes $-y_{12f}y_{21f}$, which the unilateral two-port split drops (and which, if $y_{21f}$ is kept in $a$, enters the numerator of $af$ rather than its denominator). The requested $y$-parameter loop gain is $T=af\approx 26.0$, with $a\approx -2.60\ \mathrm{M\Omega}$ and $f=-10^{-5}\ \mathrm{S}$.
