# Detailed solution - R173

### Step 1 — Set up the DC bias

Assume standard CMOS bulk ties (NMOS bulks at ground, PMOS bulks at $V_{DD}$) and use the saturation and triode square laws with $\lambda=0$ for the DC bias; in Step 3, the Table 2.1 $\lambda$ values enter as incremental output conductances. From Table 2.1 ($t_{ox}=9\times 10^{-9}\ \mathrm{m}$, $\varepsilon_{ox}=3.9\varepsilon_0\approx 3.45\times 10^{-11}\ \mathrm{F/m}$, $U_{On}=350\ \mathrm{cm^2/V/s}$, $U_{Op}=100\ \mathrm{cm^2/V/s}$), $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$, $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$, and $\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$. Denote the per-branch current by $I$, the common source voltage by $p=V_P$, the input NMOS overdrive by $a$, and its drain-source voltage by $q=V_X-p$. The device coefficients are

$$
\beta_n=\mu_nC_{ox}(W/L)_{1,2,SS}=13.4\ \mathrm{mA/V^2},
\qquad
\beta_p=\mu_pC_{ox}(W/L)_{3,4}=0.768\ \mathrm{mA/V^2}.
$$

Model the NMOS tail current source with a fixed gate bias chosen so that its saturation current equals $I_{SS,\mathrm{nom}}=0.5\ \mathrm{mA}$. Let $u$ be this fixed gate overdrive; its gate voltage is $V_{TH0}+u\approx0.973$ V. While the tail and the input NMOS are in triode, their current laws are

$$
\begin{aligned}
u&=\sqrt{2I_{SS,\mathrm{nom}}/\beta_n}=\sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}}\approx0.27318\ \mathrm{V},\\
V_{TH1}(p)&=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+p}-\sqrt{2|\phi_F|}\right),\\
a(p)&=V_{in,CM}-p-V_{TH1}(p),\\
2I&=\beta_n(up-p^2/2),\\
I&=\beta_n(aq-q^2/2).
\end{aligned}
$$

The conducting PMOS diode has $V_{SD}=V_{SG}$ and is saturated. Its drop is $|V_{THP}|+\sqrt{2I/\beta_p}$. Solve the input current law for $q$ and take the root in $0\le q\le a$.

$$
\begin{aligned}
q&=a-\sqrt{a^2-2I/\beta_n},\\
V_{DD}&=p+q+|V_{THP}|+\sqrt{2I/\beta_p}.
\end{aligned}
$$

This gives a parametric bias curve in $p$. As $p$ increases before the boundary, $I$ rises, $a$ falls, and $q$ rises. Thus bisection in $p$ recovers the bias for a specified $V_{DD}$.

### Step 2 — Locate cutoff and the saturation boundary

For $0\le V_{DD}\le0.8$ V, the PMOS diodes are off because $V_{SG}\le |V_{THP}|$. The conducting NMOS paths settle at $V_X=V_Y=p=0$. With $q=0$, the input transconductance is zero and the differential gain is zero.

The input devices reach saturation at $q=a$, where the triode root joins the saturation law $I=\beta_n a^2/2$. The boundary equation follows from equating this current to half the tail current.

$$
a(p)^2=\frac{2I}{\beta_n}=up-\frac{p^2}{2}.
$$

Its conducting root is $p=0.25147$ V, below $u$, so the tail remains in triode. At this point $I=0.24842$ mA, $q=a=0.19256$ V, and $V_X=p+q=0.44403$ V. Adding the diode drop of 1.60432 V gives $V_{DD}=2.04835$ V. Above the boundary the DC equations with $\lambda=0$ contain no further supply dependence in $I$ or $p$. The extra supply voltage raises the drains and keeps the input devices saturated.

### Step 3 — Calculate the differential gain in each region

Under differential excitation the two gate swings are equal and opposite, making $P$ an AC virtual ground by symmetry. The gain magnitude is $g_{m1}$ divided by the total incremental conductance from the drain to AC ground. Differentiate the square laws to get the following input-device conductances. The diode contributes $g_{m3}=\sqrt{2\beta_p I}$.

| Region of $M_1,M_2$ | $g_{m1}$ | $g_{ds1,0}$ |
|---|---|---|
| Triode | $\beta_n q$ | $\beta_n(a-q)$ |
| Saturation | $\sqrt{2\beta_n I}$ | 0 |

$$
|A_{v,0}|=\frac{g_{m1}}{g_{m3}+g_{ds1,0}},
\qquad
|A_{v,\lambda}|\approx\frac{g_{m1}}{g_{m3}+g_{ds1,0}+(\lambda_n+\lambda_p)I}.
$$

The second expression adds $\lambda_n I$ and $\lambda_p I$ as incremental shunt conductances on the same bias. It uses a continuous approximation through the triode-to-saturation transition. A bias model that includes $\lambda$ in the DC currents can shift the transition and introduce supply dependence on the plateau.

At $V_{DD}=1.50$ V, Step 1 gives $p\approx0.08608$ V, $q\approx0.02600$ V, $a\approx0.39397$ V and $I\approx0.13273$ mA. Thus the input is in triode, and $g_{m1}\approx0.3484$ mS, $g_{ds1,0}\approx4.9308$ mS, $g_{m3}\approx0.4515$ mS. The gain without $\lambda$ is $0.3484/(4.9308+0.4515)\approx0.06473$ V/V. For the incremental estimate, add $(0.1+0.2)\ \mathrm{V^{-1}}\times0.13273\ \mathrm{mA}\approx0.03982$ mS to the denominator.

At the boundary $g_{ds1,0}$ reaches zero and $g_{m1}=\beta_n a=\sqrt{2\beta_n I}$, so both gain curves join their respective plateaus continuously. The no-modulation plateau is $\sqrt{\beta_n/\beta_p}=4.177$ V/V. Adding the shunt conductances gives $2.5803/(0.6177+0.0745)\approx3.727$ V/V, with conductances in mS.

| $V_{DD}$ (V) | $\lvert A_{v,0}\rvert$ (V/V) | $\lvert A_{v,\lambda}\rvert$ (V/V) |
|---|---|---|
| 0.80 | 0 | 0 |
| 1.00 | 0.00424 | 0.00424 |
| 1.50 | 0.06473 | 0.06425 |
| 1.80 | 0.2540 | 0.2493 |
| 1.90 | 0.5108 | 0.4965 |
| 2.00 | 1.5943 | 1.5056 |
| 2.04835–3.00 | 4.177 | 3.727 |

![Differential gain magnitude versus supply voltage, with two gain models](/q/R173/solution-gain.svg)

**Common mistake:** Extending the plateau toward low supply voltages. At low supply in triode, the input devices have small $q$ and appreciable drain conductance. Below 0.80 V the diode loads are off.
