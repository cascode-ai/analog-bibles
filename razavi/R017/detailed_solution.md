# Detailed solution - R017

**Approach:** Use the lower-potential output terminal as the electrical source. Apply the triode channel equation and load KCL at low input, then solve the λ-dependent saturation load equation. Distinguish load-dependent output from its threshold-limited upper bound.

### 1. Terminal polarity and model

The input supplies the resistor through the channel, so $0\le V_{out}\le V_{in}$. In the symmetric long-channel model, the electrical source is the output even though the source-arrow symbol is drawn at the input. Both diffusion-to-bulk junctions are non-forward-biased because the bulk is grounded and both terminal voltages are nonnegative.

$$V_{GS}=2\ \mathrm{V}-V_{out},\qquad V_{DS}=V_{in}-V_{out},\qquad V_{SB}=V_{out}.$$

Use the body-effect law before substituting the data:

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{out}}-\sqrt{2|\phi_F|}\right),$$

with $V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V^{1/2}}$, and $2|\phi_F|=0.9\ \mathrm{V}$. Include the stated λ and neglect gate current. Load KCL is $I_D=V_{out}/R_1$.

### 2. Triode and initial slope

$$x=V_{in},\quad y=V_{out},\quad d=x-y,\quad u=2\,\mathrm V-y-V_{TH}(y),\quad F=1+\lambda d,$$
$$\lambda=0.1\,\mathrm{V}^{-1},\quad k=\beta R_1,\quad\beta=\mu_nC_{ox}W/L,\quad
y=\begin{cases}k(ud-d^2/2)F,&0\le d<u,\\ku^2F/2,&d\ge u>0.\end{cases}$$

Insert output KCL $I_D=y/R_1$ into the channel equation. Solve pointwise and verify $d<u$.

It starts at $V_{out}=0$ for $V_{in}=0$. When the drain-to-source voltage is small compared with overdrive, the channel is approximately $R_{on}=1/[\beta(2\ \mathrm{V}-V_{out}-V_{TH})]$, giving $V_{out}\approx V_{in}R_1/(R_1+R_{on})$. At the origin $V_{DS}=0$, so the differential terms multiplied by $V_{DS}$ vanish and

$$\frac{dV_{out}}{R_1}=\beta(2\,\mathrm V-V_{TH0})(dV_{in}-dV_{out}).$$

Rearrange to obtain the initial slope.

$$\left.\frac{dV_{out}}{dV_{in}}\right|_0=\frac{\beta R_1(2\ \mathrm{V}-V_{TH0})}{1+\beta R_1(2\ \mathrm{V}-V_{TH0})}.$$

This slope is below one and may be small. As output rises, the gate overdrive decreases and the threshold increases; the curve bends toward the saturation branch. Near the triode/saturation boundary the approximation by a linear channel resistor is insufficient, so use the full load equation.



### 3. Saturation, transition and upper bound

In saturation $d\ge u>0$. The equation $y=ku^2[1+\lambda(x-y)]/2$ contains input, so output is not constant. At transition also require $d=u$:

$$y_k=\frac{k}{2}u_k^2(1+\lambda u_k),\quad
u_k=2\,\mathrm V-y_k-V_{TH}(y_k),\quad x_k=2\,\mathrm V-V_{TH}(y_k).$$

Differentiate KCL using $dV_{GS}=-dy$ and $dV_{DS}=dx-dy$:

$$\frac{dy}{dx}=\frac{g_{ds}}{1/R_1+(1+\eta)g_m+g_{ds}},\quad
\eta=\frac{dV_{TH}}{dy}>0,\quad g_{ds,\mathrm{sat}}=\frac{\beta\lambda u^2}{2}>0.$$

Triode has $g_m=\beta dF$, $g_{ds}=\beta[(u-d)F+\lambda(ud-d^2/2)]$. At $d=u$ these match saturation $g_m=\beta uF$, $g_{ds}=\beta\lambda u^2/2$, so both slopes are continuous and nonzero. Only λ=0 gives a horizontal plateau.

The bound solves $2\,\mathrm V-y=V_{TH}(y)$. Substitute $t=\sqrt{0.9\,\mathrm V+y}$ to get $t^2+\gamma t=2\,\mathrm V+0.9\,\mathrm V-V_{TH0}+\gamma\sqrt{0.9\,\mathrm V}$. Its positive root gives 1.091815 V. Finite $k$ needs positive overdrive to supply the load, so output is lower. As $k\to\infty$ the limit is $\min(x,1.091815\,\mathrm V)$; as $k\to0$ transition input tends to 1.3 V. Omitting body effect gives a 1.3 V upper bound.

### 4. Computed examples

| $k$ (V⁻¹) | $x_k$ (V) | $y_k$ (V) | $y(3\,\mathrm V)$ (V) |
|---:|---:|---:|---:|
| 1 | 1.21776 | 0.38016 | 0.40766 |
| 10 | 1.14657 | 0.76317 | 0.78448 |
| 100 | 1.11111 | 0.97260 | 0.98178 |

For $k=10\,\mathrm{V}^{-1}$, $u_k=x_k-y_k=0.38340\,\mathrm V$, giving $y_k=(10/2)(0.38340)^2(1+0.1\times0.38340)\approx0.76317\,\mathrm V$. Both slopes at transition are about 0.01278 V/V; output at 3 V is 0.78448 V. Since $k$ is unspecified, plotted values are illustrative.

![Solution curves](/q/R017/solution-transfer.svg)
