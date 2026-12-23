# Detailed solution - G331

Turn off $V_i$, replace the controlled source $a_v(s)v_x$ with an independent source $a_v(s)v_t$, and compute the $v_x$ returned through the resistive divider; then $\mathscr{R}=-v_x/v_t$. With $C_{\text{in}}=0$ the divider is a constant $1/2$, so $\mathscr{R}$ is $a_v/2$ and crosses unity at about half the frequency where $|a_v|$ does.

### Step 1 — Return ratio

With $V_i=0$, the left end of the $100\ \mathrm{k\Omega}$ input resistor is shorted to ground. Replacing the voltage-controlled voltage source $a_v(s)v_x$ with an independent test voltage source $a_v(s)v_t$ drives the $100\ \mathrm{k\Omega}$ feedback resistor, and with $C_{\text{in}}=0$ (an open circuit) the inverting node sits at the midpoint of two equal resistors:
$$
v_{\text{node}}=a_v(s)v_t\,\frac{100\ \mathrm{k\Omega}}{100\ \mathrm{k\Omega}+100\ \mathrm{k\Omega}}=\frac{a_v(s)v_t}{2} .
$$
Because $v_x$ has its $+$ terminal at ground and its $-$ terminal at the inverting node, $v_x=-v_{\text{node}}$ and
$$
\mathscr{R}(s)=-\frac{v_x}{v_t}=\frac{a_v(s)}{2}=\frac{500}{(1+s/100)(1+s/10^6)} .
$$
The positive low-frequency value $\mathscr{R}(0)=500>0$ confirms negative feedback.

### Step 2 — Frequency where $|\mathscr{R}|=1$

Between the two poles, $100\ \mathrm{rad/s}\ll\omega\ll10^6\ \mathrm{rad/s}$, the first pole factor is approximately $j\omega/100$ and the second is approximately $1$, so
$$
|\mathscr{R}(j\omega)|\approx\frac{500\times100\ \mathrm{rad/s}}{\omega}=1
\quad\Rightarrow\quad \omega\approx5.0\times10^4\ \mathrm{rad/s}\quad \left(f=\frac{\omega}{2\pi}\approx7.96\ \mathrm{kHz}\right).
$$
To check the effect of both poles exactly, set the exact magnitude to unity:
$$
|\mathscr{R}(j\omega)|=\frac{500}{\sqrt{1+(\omega/100)^2}\sqrt{1+(\omega/10^6)^2}}=1
\quad\Rightarrow\quad \left(1+\frac{\omega^2}{10^4}\right)\left(1+\frac{\omega^2}{10^{12}}\right)=500^2 .
$$
Solving this quadratic in $\omega^2$ yields $\omega=4.994\times10^4\ \mathrm{rad/s}\approx4.99\times10^4\ \mathrm{rad/s}$, or $f=7.95\ \mathrm{kHz}$. The second pole at $10^6\ \mathrm{rad/s}$ lowers the crossover frequency by only $0.12\%$.

### Step 3 — Comparison with $|a_v|=1$

By the same single-pole approximation in $100\ \mathrm{rad/s}\ll\omega\ll10^6\ \mathrm{rad/s}$,
$$
|a_v(j\omega)|\approx\frac{1000\times100\ \mathrm{rad/s}}{\omega}=1
\quad\Rightarrow\quad \omega\approx1.0\times10^5\ \mathrm{rad/s}\quad (f\approx15.9\ \mathrm{kHz}).
$$
Solving the exact equation $(1+\omega^2/10^4)(1+\omega^2/10^{12})=1000^2$ gives $\omega=9.951\times10^4\ \mathrm{rad/s}\approx9.95\times10^4\ \mathrm{rad/s}$, or $f=15.8\ \mathrm{kHz}$ (a $0.49\%$ reduction from the second pole).

Comparing the two crossover frequencies,
$$
\frac{\omega_{|\mathscr{R}|=1}}{\omega_{|a_v|=1}}=\frac{4.994\times10^4}{9.951\times10^4}=0.502\approx\frac{1}{2}.
$$
Thus the return ratio crosses unity at about half the unity-gain frequency of the op amp: because both crossovers fall in the $-20\ \mathrm{dB/dec}$ dominant-pole roll-off region, scaling the gain by the resistive divider's feedback factor $1/2$ scales the unity-gain crossover frequency by the same factor $1/2$.
