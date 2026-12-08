# Detailed solution - R134

### Recover the design bias and load size

Use $V_{DD}=3\ \mathrm V$, $V_{TN}=0.7\ \mathrm V$ and $|V_{TP}|=0.8\ \mathrm V$. The source and bulk voltages coincide for each transistor. Table 2.1 gives $C_{ox}\simeq3.9\varepsilon_0/(9\ \mathrm{nm})$ and mobilities of $350$ and $100\ \mathrm{cm^2/(V\cdot s)}$. Thus $\mu_n C_{ox}\simeq134.29\ \mu\mathrm{A/V^2}$, $\mu_p C_{ox}\simeq38.37\ \mu\mathrm{A/V^2}$, and $\beta_1=\mu_nC_{ox}(W/L)_1\simeq5.37154\ \mathrm{mA/V^2}$.

For an on device let $u$ be its positive overdrive, $d$ its positive drain–source voltage magnitude, and $\beta=\mu C_{ox}(W/L)$. Use $I=I_0(1+\lambda d)$, with $I_0=\beta(ud-d^2/2)$ in triode and $I_0=\beta u^2/2$ in saturation. The local derivatives at fixed gate or drain bias are

$$g_{ds}=(1+\lambda d)\frac{\partial I_0}{\partial d}+\lambda I_0,\qquad
g_m=(1+\lambda d)\frac{\partial I_0}{\partial u}.$$

At the design current $I_\star=0.5\ \mathrm{mA}$, let $x=V_{out}$ and $d=3\ \mathrm V-x$ for $M_2$. With $M_1$ saturated and $M_2$ in triode, eliminate $u_1$ and $\beta_2$ using the current equations.

$$u_1=\sqrt{\frac{2I_\star}{\beta_1(1+\lambda_n x)}},\qquad
\beta_2=\frac{I_\star}{(2.2\ \mathrm V\cdot d-d^2/2)(1+\lambda_p d)}.$$

With the load gate fixed, output KCL gives $A_v=-g_{m1}/(g_{ds1}+g_{ds2})$. Set its magnitude to 5 and solve for $x$ using $\lambda_n=0.1\ \mathrm{V^{-1}}$, $\lambda_p=0.2\ \mathrm{V^{-1}}$. The design solution is $x=2.05326\ \mathrm V$, $u_1\approx0.393\ \mathrm V$ and $d=0.94674\ \mathrm V$. These voltages satisfy $x>u_1$ and $d<2.2\ \mathrm V$. They give $\beta_2\approx0.257176\ \mathrm{mA/V^2}$, or $(W/L)_2\approx6.70$.

### Find the input at the saturation edge

$M_2$ has $V_{SG2}=3\ \mathrm V$ and $u_2=2.2\ \mathrm V$. At its edge, $d=V_{SD2}=u_2$, hence $V_{out}=V_b+|V_{TP}|=0.800\ \mathrm V$. The branch current becomes

$$I_D=\frac{(0.257176\ \mathrm{mA/V^2})(2.2\ \mathrm V)^2}{2}
       [1+(0.2\ \mathrm{V^{-1}})(2.2\ \mathrm V)]
       =0.89621\ \mathrm{mA}.$$

For $M_1$, use the saturated current equation at $V_{DS1}=0.800\ \mathrm V$. It gives

$$u_1=\sqrt{\frac{2(0.89621\ \mathrm{mA})}
                   {(5.37154\ \mathrm{mA/V^2})(1.08)}}=0.55585\ \mathrm V,
\qquad V_{in}=1.25585\ \mathrm V.$$

Since $0.800\ \mathrm V>u_1$, the saturation assumption for $M_1$ holds.

### Evaluate the small-signal gain

At the PMOS boundary the triode derivative $\partial I_{02}/\partial d$ goes to zero, and $I_{02}$ matches its saturation value. The conductance therefore approaches the same $\lambda_p I_{02}$ from either side. Using the saturated derivatives gives

$$g_{m1}=\beta_1u_1(1+\lambda_nV_{out})=3.225\ \mathrm{mS},\qquad
(g_{ds1},g_{ds2})=(0.08298,\ 0.12447)\ \mathrm{mS}.$$

The PMOS gate and source are at AC ground. Applying output KCL gives $A_v=-3.225/(0.08298+0.12447)\approx-15.54\ \mathrm{V/V}$.
