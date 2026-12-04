# Detailed solution - R222

### Find the current transition and its cutoff

Set $k=\mu_n C_{ox}(W/L)$ and let $u_1,u_2$ be the two gate overdrives. While both devices conduct in saturation, $I_{D1}=ku_1^2/2$ and $I_{D2}=ku_2^2/2$. The common source and the fixed tail current give
$$
u_1-u_2=\Delta V_{in},\qquad u_1^2+u_2^2=2I_{SS}/k.
$$
Since the sum of the overdrives is positive, $(u_1+u_2)^2=4I_{SS}/k-\Delta V_{in}^{\,2}$. Taking the difference of the square-law currents gives
$$
I_{D1}-I_{D2}=\tfrac{k}{2}\Delta V_{in}\sqrt{4I_{SS}/k-\Delta V_{in}^{\,2}}.
$$
The weaker input turns off when its overdrive reaches zero, leaving the other to carry all of $I_{SS}$. The edges are therefore $\pm D$, where $D=\Delta V_{in1}=\sqrt{2I_{SS}/k}$. Beyond them $I_{D1}-I_{D2}$ is constant at $-I_{SS}$ or $+I_{SS}$. The branch currents are half the sum and difference of $I_{SS}$ and the current difference.

### Differentiate and check the joins

Write $z=\Delta V_{in}/D$. Inside $|z|\le1$, the current difference is $I_{SS}z\sqrt{2-z^2}$. Differentiating with respect to $\Delta V_{in}$ gives
$$
G_m=\sqrt{kI_{SS}}\frac{\sqrt{2}(1-z^2)}{\sqrt{2-z^2}}.
$$
The normalized factor is even and decreases from $1$ to $0$ as $|z|$ increases from 0 to 1. Thus $G_{m,\mathrm{peak}}=\sqrt{kI_{SS}}$ occurs at balance, when $I_{D1}=I_{D2}=I_{SS}/2$. At either edge the currents join their plateaus with zero slope. $G_m$ is continuous and has a corner where its falling segment meets the zero region.

### Use the area to explain the peak

By the fundamental theorem of calculus,
$$
\int_{-\infty}^{\infty}G_m\,d(\Delta V_{in})
=[I_{D1}-I_{D2}]_{-D}^{D}=2I_{SS}.
$$
The area has units of current and remains fixed. The average over the steering interval is $2I_{SS}/(2D)=I_{SS}/D$. Increasing $W/L$ shortens $D$ and increases the average. As the normalized factor depends only on $z$, peak and average stay in the same ratio. Here $G_{m,\mathrm{peak}}/\overline{G_m}=\sqrt{2}$, and both scale as $\sqrt{W/L}$. The current curves are horizontally compressed, so each branch has a steeper transition through the unchanged crossing point.

### Compare two sizes at the same tail current

The figures use $I_{SS}=1.00\ \mathrm{mA}$ and illustrative values $k=8$ and $32\ \mathrm{mA/V^2}$, corresponding to a fourfold increase in $W/L$ at fixed $\mu_n C_{ox}$. From $D=\sqrt{2I_{SS}/k}$ the edges move from $\pm0.50$ to $\pm0.25\ \mathrm{V}$, and from $G_{m,\mathrm{peak}}=\sqrt{kI_{SS}}$ the peak rises from $2.828$ to $5.657\ \mathrm{mS}$. For the larger device, $\Delta V_{in}=0.125\ \mathrm{V}$ gives $z=0.5$, $I_{D1}\approx0.831\ \mathrm{mA}$, $I_{D2}\approx0.169\ \mathrm{mA}$ and $G_m\approx4.536\ \mathrm{mS}$. Both $G_m$ curves have area $2.00\ \mathrm{mA}$.

![Both branch currents computed from the steering law](/q/R222/solution-currents.svg)

![Overall transconductance computed from the derivative](/q/R222/solution-gm.svg)
