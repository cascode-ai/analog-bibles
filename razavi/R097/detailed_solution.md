# Detailed solution - R097

### Device model

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

For overdrive $u$, drain-source voltage magnitude $d\ge0$, and $\beta=\mu C_{ox}W/L$, use the Level 1 current magnitude
$$
I(u,d)=
\begin{cases}
0 & u\le0,\\
\beta(ud-d^2/2)(1+\lambda d) & 0\le d<u,\\
\tfrac12\beta u^2(1+\lambda d) & d\ge u>0.
\end{cases}
$$

For the NMOS with a raised source $s=V_{SB}$, use
$$V_{TH}(s)=0.7\,\mathrm V+0.45\,\mathrm{V^{1/2}}\big(\sqrt{0.9\,\mathrm V+s}-\sqrt{0.9\,\mathrm V}\big).$$

### Apply KCL at the source follower

Let $v=V_{out}$ and $a=V_b-0.7\,\mathrm V$. With both NMOS bulks grounded, the overdrives are $u_1=V_{in}-v-V_{TH}(v)$ and $a$. The drain-source voltages are $3-v$ and $v$. Throughout the sweep, $V_{in}\le V_{DD}$ and $V_{TH}(v)>0$. When $u_1>0$,

$$V_{DS1}=V_{DD}-v\ge V_{in}-v>V_{in}-v-V_{TH}(v)=u_1.$$

Thus $M_1$ is saturated whenever it conducts. For $a>0$ the output balance is
$$\tfrac12\beta_1[u_1]_+^2(1+\lambda_n(3-v))=I_{D2}(a,v),\qquad [z]_+=\max(z,0).$$
Below $V_{in}=0.7$ V the input device is off at $v=0$ and the load holds the output there. Once $V_{in}>0.7$ V, current from $M_1$ lifts $v$. For $0<v<a$ the load uses the triode law, and for $v\ge a$ its current is $I_2(1+\lambda_n v)$, with $I_2=\beta_2a^2/2$. If $a\le0$, there is no load current. $M_1$ can charge the output until its overdrive vanishes, and the ideal DC model then permits a range of zero-current output voltages.

### Boundary and follower slope

At $v=a$ the load current is $I_2(1+\lambda_n a)$, so the boundary input is
$$V_{in,b}=a+V_{TH}(a)+\sqrt{\frac{2I_2(1+\lambda_n a)}{\beta_1[1+\lambda_n(3-a)]}}.$$
Use this only for $0<a<3$ V and mark the boundary only if it lies in the sweep. Otherwise use the actual load region in KCL at the endpoint. An increase in $v$ reduces $M_1$'s current through its gate, bulk and drain responses and increases $M_2$'s current through its drain response. At the output node, equate the changes in the two drain currents.

$$g_{m1}(\delta V_{in}-\delta v)-g_{mb1}\delta v-g_{ds1}\delta v=g_{ds2}\delta v.$$

Solving for the follower slope gives
$$\frac{dv}{dV_{in}}=\frac{g_{m1}}{g_{m1}+g_{mb1}+g_{ds1}+g_{ds2}}.$$
Here $g_{mb1}=g_{m1}dV_{TH}/dv$. In the $\lambda=0$ approximation the two drain conductances vanish when both devices are saturated. The slope then reduces to $1/(1+dV_{TH}/dv)$.

### Numerical sketch

Take $V_b=1.0$ V and $\beta_1=\beta_2=2\,\mathrm{mA/V^2}$. At $v=a=0.300$ V, $V_{TH}(a)\approx0.766$ V and $I_{D2}=0.090(1+0.1\times0.3)=0.0927$ mA. The required $M_1$ overdrive from KCL is $\sqrt{0.0927/1.27}=0.270$ V when using mA and V, so the input is 1.336 V. The two load laws agree in value and first derivative there.

| $V_{in}$ (V) | 0–0.700 | 1.000 | 1.336 | 2.000 | 3.000 |
|---|---:|---:|---:|---:|---:|
| $V_{out}$ (V) | 0 | 0.090 | 0.300 | 0.848 | 1.697 |

For these illustrative parameters, $\lambda=0$ moves the load boundary input to 1.366 V and gives $V_{out}(3\,\mathrm V)=1.701$ V.

![Illustrative characteristic](/q/R097/solution-plot.svg)
