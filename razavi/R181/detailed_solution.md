# Detailed solution - R181

### Input sweep and model

Let $X$ and $Y$ be the left and right outputs, $P$ the common source node, and $V_{out}=V_X-V_Y$. Adopt the complementary differential sweep $V_{in2}=V_{DD}-V_{in1}$ as $V_{in1}$ runs from $0$ to $V_{DD}$, which holds $(V_{in1}+V_{in2})/2=V_{DD}/2$ while $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$ varies from $-V_{DD}$ to $+V_{DD}$. Exchanging the inputs exchanges the two outputs, so the differential curve is odd about the midpoint. Neglect channel-length modulation and body effect ($\lambda=0$, $\gamma=0$) in the square-law analysis, and define $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$ and $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$.

First assume $M_5$ is saturated, so its current is $I_{SS}$. For the input pair, let $u_i=V_{in,i}-V_P-V_{THN}$ be the overdrive of $M_i$. For saturated, conducting input devices, $I_{Di}=\beta_n u_i^2/2$, with $u_i>0$ and $V_{\mathrm{drain},i}\ge V_{in,i}-V_{THN}$. Since $u_1-u_2=\Delta V$ and $u_1^2+u_2^2=2I_{SS}/\beta_n$, the sum of their overdrives is $\sqrt{4I_{SS}/\beta_n-\Delta V^2}$. The current split is therefore

$$
I_{D1}-I_{D2}=\frac{\beta_n}{2}\Delta V\sqrt{\frac{4I_{SS}}{\beta_n}-\Delta V^2},
\qquad I_{D1}+I_{D2}=I_{SS}.
$$

The weaker input device cuts off at $|\Delta V|=\sqrt{2I_{SS}/\beta_n}$, obtained by setting its overdrive to zero. If both boundaries are reached and $M_5$ sustains its current, the outer regions have $(I_{D1},I_{D2})=(0,I_{SS})$ or $(I_{SS},0)$. A conducting input transistor can enter triode on a plateau while still carrying the full tail current.

### Convert the current split into output voltage

Define $I_R=(V_X-V_Y)/R_1$, positive from left to right. KCL gives $I_{D3}=I_{D1}+I_R$ and $I_{D4}=I_{D2}-I_R$. For conducting diode-connected PMOS loads, their current law gives the output voltages

$$
V_X=V_{DD}-|V_{THP}|-\sqrt{2I_{D3}/\beta_p},
\qquad V_Y=V_{DD}-|V_{THP}|-\sqrt{2I_{D4}/\beta_p}.
$$

Subtract the voltages and use Ohm's law to get a scalar equation for every point on the curve:

$$
R_1 I_R=\sqrt{\frac{2}{\beta_p}}\big(\sqrt{I_{D2}-I_R}-\sqrt{I_{D1}+I_R}\big).
$$

For $I_{SS}>0$ and finite $R_1>0$, the left side increases and the right side decreases over $-I_{D1}\le I_R\le I_{D2}$. Their difference changes sign between the endpoints, so bisection finds the unique root. At balance $I_R=0$ and both outputs sit at $V_{DD}-|V_{THP}|-\sqrt{I_{SS}/\beta_p}$. On the left plateau use $I_{D1}=0$ and $I_{D2}=I_{SS}$ to find $V_{sat}=R_1 I_R>0$. On the right plateau the sign reverses. As $R_1$ decreases toward zero, $I_R\to I_{SS}/2$ on the left plateau, giving $V_{sat}\approx I_{SS}R_1/2$. As $R_1$ increases without bound, $I_R\to0$ and $V_{sat}\to \sqrt{2I_{SS}/\beta_p}$.

### Centre slope

Under a differential perturbation $v_d$ about balance, the two output perturbations satisfy $v_Y=-v_X$. The midpoint of $R_1$ is at AC ground, so the left output sees $R_1/2$ in parallel with the diode resistance $1/g_{m3}$.

<!-- diagram: diagram-01.cir -->

KCL at $X$ gives $g_{m1}v_d/2+(g_{m3}+2/R_1)v_X=0$. As $v_{out}=2v_X$ and $d\Delta V/dV_{in1}=2$,

$$
\left.\frac{dV_{out}}{d\Delta V}\right|_0=-g_{m1}\left(\frac{1}{g_{m3}}\parallel\frac{R_1}{2}\right),
\qquad
\left.\frac{dV_{out}}{dV_{in1}}\right|_{V_{DD}/2}=-2g_{m1}\left(\frac{1}{g_{m3}}\parallel\frac{R_1}{2}\right).
$$

The square law gives $g_{m1}=\sqrt{\beta_n I_{SS}}$ and $g_{m3}=\sqrt{\beta_p I_{SS}}$ because each device carries $I_{SS}/2$ at balance.

### Illustrative plot and validity checks

For an illustrative plot, take $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $|V_{THP}|=0.8\ \mathrm{V}$, $\lambda=0$, $\gamma=0$, $\beta_n=13.4\ \mathrm{mA/V^2}$, $\beta_p=3.84\ \mathrm{mA/V^2}$, $I_{SS}=1\ \mathrm{mA}$, $R_1=2\ \mathrm{k\Omega}$, and a tail overdrive of $0.25\ \mathrm{V}$ (for example, $V_b=0.95\ \mathrm{V}$ and a tail device with $\mu_n C_{ox}(W/L)_5=32\ \mathrm{mA/V^2}$).

The current-steering edges are at $1.5\ \mathrm{V}\pm\sqrt{I_{SS}/(2\beta_n)}$, giving $1.3068$ and $1.6932\ \mathrm{V}$. The minimum $V_P$ in that window is at balance, where $V_P=1.5\ \mathrm{V}-V_{THN}-\sqrt{I_{SS}/\beta_n}=0.527\ \mathrm{V}$. The smallest output is $1.545\ \mathrm{V}$, above the largest input drain requirement $1.6932\ \mathrm{V}-V_{THN}=0.9932\ \mathrm{V}$ in this window. On the plateaus $V_P$ rises as the active gate rises. If that input device enters triode, the relation $I_D=\frac{\beta_n}{2}[(V_{in,i}-V_{THN}-V_P)^2-(V_{in,i}-V_{THN}-V_{\mathrm{drain},i})^2]$ at a fixed drain voltage and current gives the same monotonic trend. Thus $V_P$ stays above the example tail overdrive throughout.

At $V_{in1}=1.40\ \mathrm{V}$, the steering equation gives $I_{D1}=0.15935\ \mathrm{mA}$ and $I_{D2}=0.84065\ \mathrm{mA}$. Solving the load equation gives $I_R=0.11717\ \mathrm{mA}$ and $V_{out}=+0.23435\ \mathrm{V}$. On the left plateau it gives $I_R=0.17611\ \mathrm{mA}$, hence $V_{sat}=0.35221\ \mathrm{V}$. These plateaus join the transition continuously with zero slope at the two steering edges. The centre slope on the plotted axis is about $-2.47\ \mathrm{V/V}$.

![Differential output versus left input, sampled from the current and load equations](/q/R181/solution-vout.svg)

For other parameter choices, verify tail saturation and each active input device's region before applying these expressions. If a device leaves its assumed region, solve the same node equations using the appropriate cutoff, triode or saturation current law. The unspecified bias and sizes leave the actual plateau levels and region boundaries undetermined.
