# Detailed solution - R019

**Approach:** Use the load current balance to compute the transfer curve. Evaluate the threshold at the body bias set by the input.

### Terminal voltages and body effect

Let $I_{SD}$ be the positive channel current from source to drain. With gate and junction leakage neglected, the output-node KCL is

$$I_{SD}=\frac{V_{out}}{R_1}.$$

For $0\le V_{in}\le V_{DD}$, a negative output would make both the channel and the resistor feed the output node. Above $V_{in}$, neither could feed it. Thus $0\le V_{out}\le V_{in}$. The higher-potential input terminal is the PMOS source. The figure fixes the gate at $1\,\mathrm{V}$ and the problem ties the well to $V_{DD}=3\,\mathrm{V}$.

$$V_{SG}=V_{in}-1\,\mathrm{V},\qquad V_{SD}=V_{in}-V_{out},\qquad V_{BS}=V_{DD}-V_{in}.$$

The source and drain junctions to the well have zero or reverse bias. Use the long-channel square-law model with $\lambda=0.2\,\mathrm{V^{-1}}$ and the threshold magnitude

$$|V_{TH}|=|V_{TH0}|+\gamma\left(\sqrt{2|\phi_F|+V_{BS}}-\sqrt{2|\phi_F|}\right).$$

Here $|V_{TH0}|=0.8\,\mathrm{V}$, $\gamma=0.4\,\mathrm{V}^{1/2}$ and $2|\phi_F|=0.8\,\mathrm{V}$. As $V_{in}$ rises, $V_{BS}$ falls and $|V_{TH}|$ decreases.

Define $\beta_p=\mu_pC_{ox}(W/L)$ and $k=\beta_pR_1$, in $\mathrm{A/V^2}$ and $\mathrm{V^{-1}}$, respectively.


### Cutoff and saturation

Write $x=V_{in}$, $y=V_{out}$, $t(x)=|V_{TH}(x)|$, $u=x-1\,\mathrm V-t(x)$ and $d=x-y$. Since $u$ increases with input, the unique turn-on point solves $u=0$: $x_{on}=1.9816186\,\mathrm V$. Below it, $y=0$. Channel-length modulation does not change this zero-current point.

Just above turn-on the device is saturated, $d\ge u>0$. Output KCL gives

$$y=\frac{k}{2}u^2[1+\lambda(x-y)]
=\frac{A(1+\lambda x)}{1+\lambda A},\qquad A=\frac{k u^2}{2}.$$

This branch is valid while $y\le1\,\mathrm V+t(x)$. Differentiating before selecting the region gives

$$\frac{dy}{dx}=\frac{ku u'(1+\lambda d)+\lambda A}{1+\lambda A}.$$

It is zero at turn-on and positive above it. The square-law factor is in overdrive; the extra factor depends on drain–source voltage.

### Boundary and triode

At $d=u$, $y=1\,\mathrm V+t$ and

$$k=\frac{2(1\,\mathrm V+t)}{u^2(1+\lambda u)}.$$

This boundary value of $k$ falls with input. At $x=3\,\mathrm V$, $t=0.8\,\mathrm V$, $u=1.2\,\mathrm V$, so

$$k_{crit}=\frac{1.8\,\mathrm V}{(0.72\,\mathrm{V^2})(1+0.2\times1.2)}
=2.016129\,\mathrm{V^{-1}}.$$

For $k<k_{crit}$ the conducting part stays saturated; equality places the boundary at 3 V. Its endpoint is

$$y(3\,\mathrm V)=\frac{(0.72\,\mathrm{V^2})k(1+0.2\times3)}
{1+(0.2\,\mathrm{V^{-1}})(0.72\,\mathrm{V^2})k}.$$

For $k>k_{crit}$, solve the triode load equation after crossing the boundary:

$$y=k(ud-d^2/2)(1+\lambda d),\qquad 0<d<u.$$

At $d=u$, both current laws give $ku^2(1+\lambda u)/2$, and both have the same $d$ derivative $k\lambda u^2/2$, which is nonzero. Their $u$ derivatives also agree; hence the transfer slope is continuous. For large $k$, the small-$d$ resistance $1/(\beta_pu)$ makes $y$ approach $x$ from below.

### Numerical check and sketch

With $k=1\,\mathrm{V^{-1}}$, $y(3\,\mathrm V)=1.00699\,\mathrm V$ and the device remains saturated. With $k=10\,\mathrm{V^{-1}}$, $y(2.25\,\mathrm V)=0.63480\,\mathrm V$ in saturation; the boundary is $(x_k,y_k)=(2.48451,1.90101)\,\mathrm V$. The triode solution gives $y(2.75\,\mathrm V)=2.44075\,\mathrm V$ and $y(3\,\mathrm V)=2.75623\,\mathrm V$. Each point satisfies its region inequality.

![Computed PMOS transfer curves](/q/R019/solution-r019.svg)
