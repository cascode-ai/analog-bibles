# Detailed solution - G029

In weak inversion (subthreshold operation), the drain current depends exponentially on the gate–source voltage, so the transconductance $g_m$ is proportional to $I_D/(nV_T)$. The unity-current-gain frequency $f_T$ then follows from the standard small-signal definition: $g_m$ divided by $2\pi$ times the total gate capacitance.

### Step 1 — Subthreshold transconductance

In the subthreshold region, the $n$-channel MOSFET drain current is modeled by

$$
I_D=\frac{W}{L}I_t\exp\!\left(\frac{V_{GS}-V_t}{nV_T}\right)\left(1-e^{-V_{DS}/V_T}\right),
$$

where $V_T=kT/q$ is the thermal voltage (taken as $V_T\approx 26\ \mathrm{mV}$ at room temperature $T\approx 300\ \mathrm K$), $V_t$ is the threshold voltage, $I_t$ is a process-dependent current scale, and $n>1$ is the subthreshold slope factor.

At $V_{DS}=1\ \mathrm V$, $V_{DS}/V_T\approx 38.5$, so $1-e^{-V_{DS}/V_T}=1-e^{-38.5}\approx 1$ to better than $10^{-16}$. The drain current is therefore independent of $V_{DS}$ (in weak-inversion saturation), and differentiating with respect to $V_{GS}$ gives

$$
g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{I_D}{nV_T}
=\frac{10\times 10^{-9}\ \mathrm A}{1.5(26\times 10^{-3}\ \mathrm V)}
=2.564\times 10^{-7}\ \mathrm{A/V}\approx 0.256\ \mu\mathrm{A/V}.
$$

Physically, the factor $n>1$ accounts for capacitive voltage division between the gate oxide capacitance and the depletion-layer capacitance: only a fraction $1/n$ of an increment in $V_{GS}$ appears across the surface potential.

### Step 2 — Unity-current-gain frequency $f_T$

With the drain, source, and body at ac ground, an input gate voltage $v_{gs}$ draws small-signal gate current $i_g=j\omega(C_{gs}+C_{gd}+C_{gb})v_{gs}$ and produces a short-circuit drain current $i_d\approx g_m v_{gs}$ (neglecting the small high-frequency feedthrough term $-j\omega C_{gd}v_{gs}$). Setting $|i_d/i_g|=1$ yields the unity-current-gain frequency:

$$
f_T=\frac{g_m}{2\pi(C_{gs}+C_{gd}+C_{gb})}
=\frac{2.564\times 10^{-7}\ \mathrm S}{2\pi(10\times 10^{-15}\ \mathrm F)}
=4.08\times 10^6\ \mathrm{Hz}=4.08\ \mathrm{MHz}\approx 4.1\ \mathrm{MHz}.
$$

Using $V_T=25.85\ \mathrm{mV}$ at $300\ \mathrm K$ gives $g_m=0.258\ \mu\mathrm{A/V}$ and $f_T=4.10\ \mathrm{MHz}$, within 0.6%. Even with a small total gate capacitance of $10\ \mathrm{fF}$, the nanoampere bias current limits $f_T$ to a few megahertz.
