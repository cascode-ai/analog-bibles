# Detailed solution - R018

**Approach:** Identify the output as the source, apply the complete triode load equation at low input, then find the saturation branch and its body-effect upper limit. Because $R_1$ and transistor size are unspecified, keep the dependence on $\beta R_1$.

### 1. Source voltage, body effect, and load

Current flows from $V_{in}$ through $M_1$ into $R_1$, so $0\le V_{out}\le V_{in}$. The lower-potential output is the source. Both diffusion-to-bulk junctions are non-forward-biased because the bulk is grounded.

$$V_{GS}=3\ \mathrm{V}-V_{out},\qquad V_{DS}=V_{in}-V_{out},\qquad V_{SB}=V_{out}.$$

The threshold law is

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{out}}-\sqrt{2|\phi_F|}\right),$$

with $V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V^{1/2}}$, and $2|\phi_F|=0.9\ \mathrm{V}$. Define $\beta=\mu_n C_{ox}(W/L)$ and $k=\beta R_1$. Neglect gate current and use the given $\lambda=0.1\,\mathrm{V^{-1}}$. At the output, $I_D=V_{out}/R_1$.

### 2. Triode segment and initial slope

The triode square law and output-node KCL give

$$\frac{V_{out}}{R_1}=I_D=\beta\left[(V_{GS}-V_{TH})V_{DS}-\frac{V_{DS}^2}{2}\right](1+\lambda V_{DS}).$$

The condition $V_{DS}<V_{GS}-V_{TH}$ reduces to $V_{in}<3\ \mathrm{V}-V_{TH}(V_{out})$. Using the complete triode current,

$$\frac{V_{out}}{R_1}=\beta\left[(3\ \mathrm{V}-V_{out}-V_{TH})(V_{in}-V_{out})-\frac{(V_{in}-V_{out})^2}{2}\right][1+\lambda(V_{in}-V_{out})].$$

At the origin $V_{out}=0$. For $V_{DS}\ll V_{GS}-V_{TH}$, $R_{on}\approx[\beta(3\ \mathrm{V}-V_{out}-V_{TH})]^{-1}$ and $V_{out}\approx V_{in}R_1/(R_1+R_{on})$. Differentiating at the origin gives

$$\left.\frac{dV_{out}}{dV_{in}}\right|_0=\frac{\beta R_1(3\ \mathrm{V}-V_{TH0})}{1+\beta R_1(3\ \mathrm{V}-V_{TH0})}.$$

It is close to one only for large $\beta R_1(2.3\ \mathrm{V})$. As output rises, its overdrive falls and its threshold rises; the output remains below input and bends toward a gently rising saturation branch. Use the full equation near the boundary, where the small-$V_{DS}$ resistor approximation fails.


### 3. Saturation, smooth boundary, and upper limit

Write $x=V_{in}$, $y=V_{out}$, $u=3\,\mathrm V-y-V_{TH}(y)$ and $d=x-y$. For $d\ge u>0$, the load equation is

$$y=\frac{k}{2}u^2(1+\lambda d),\qquad
u=\sqrt{\frac{2y}{k[1+\lambda(x-y)]}}>0.$$

The boundary obeys $d_k=u_k$, hence $x_k=3\,\mathrm V-V_{TH}(y_k)$ and $y_k=ku_k^2(1+\lambda u_k)/2$. The triode and saturation current laws have matching first partial derivatives there, so the finite-$k$ transfer has continuous slope. In saturation, with $\eta=dV_{TH}/dy$,

$$\frac{dy}{dx}=
\frac{k\lambda u^2/2}{1+ku(1+\eta)(1+\lambda d)+k\lambda u^2/2}>0.$$

Thus the slope at the boundary is nonzero. A flat plateau would require $\lambda=0$, contrary to the specified model.

Only as $k\to\infty$ does the overdrive tend to zero. The limiting output $y_*$ satisfies

$$3\,\mathrm V-y_*=0.7\,\mathrm V+
(0.45\,\mathrm{V^{1/2}})\left[\sqrt{0.9\,\mathrm V+y_*}-\sqrt{0.9\,\mathrm V}\right].$$

Setting $z=\sqrt{0.9\,\mathrm V+y_*}$ turns this into a quadratic; its positive root gives $y_*=1.965197\,\mathrm V$. Finite-load outputs stay below this bound. The transition input lies between $1.965197$ and $2.3\,\mathrm V$. Without body effect the limiting bound would be $2.3\,\mathrm V$.

### 4. Numerical check and sketch

The following are examples, since neither $R_1$ nor $W/L$ is given.

| k (V⁻¹) | V_in,k (V) | V_out,k (V) | V_out(3 V) (V) |
|---|---|---|---|
| 1 | 2.12692 | 0.87772 | 0.90184 |
| 10 | 2.03020 | 1.49705 | 1.51422 |
| 100 | 1.98754 | 1.79958 | 1.80686 |

For $k=10\,\mathrm{V^{-1}}$, the full triode equation at $x=1\,\mathrm V$ gives $y=0.92115\,\mathrm V$. At the boundary $u_k=0.53315\,\mathrm V$, so $ku_k^2(1+0.1u_k)/2=1.49705\,\mathrm V$. The boundary slope is $0.01876\,\mathrm{V/V}$, and $y(3\,\mathrm V)=1.51422\,\mathrm V$.

![Output versus input voltage](/q/R018/solution-transfer.svg)

The dashed strong-device limit $\min(x,y_*)$ retains an ideal corner. The finite curves start with the derived load-dependent slope, turn smoothly, and continue rising slightly in saturation.
