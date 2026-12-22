# 详细解答 - G027

对本章分段速度饱和模型的有源区漏极电流关于 $V_{GS}$ 求导（固定 $V_{DS}$，$\lambda=0$），并与平方律跨导 $g_{m0}$ 比较。两者都与 $C_{ox}$ 成正比，而因 $t_{ox}=L/50$，此处 $C_{ox}\propto 1/L$；因此两者之比仅取决于无量纲参数 $x=V_{ov}/(\mathcal E_c L)$，由它决定 10% 误差边界。

### 第 1 步 — 计入速度饱和的有源区电流

记 $V_{ov}=V_{GS}-V_t$、$K=\tfrac{1}{2}\mu_n C_{ox}(W/L)$ 及 $V_c=\mathcal E_c L$。采用本章分段漂移速度模型：

$$
v_d(\mathcal E)=
\begin{cases}
\dfrac{\mu_n\mathcal E}{1+\mathcal E/\mathcal E_c}, & 0\le\mathcal E\le\mathcal E_c,\\[6pt]
v_{scl}=\dfrac{\mu_n\mathcal E_c}{2}, & \mathcal E\ge\mathcal E_c.
\end{cases}
$$

在低场支路上沿沟道对 $I_D=WC_{ox}[V_{ov}-V(y)]v_d(y)$ 积分得线性区电流：

$$
I_D=\frac{K\left(2V_{ov}V_{DS}-V_{DS}^2\right)}{1+V_{DS}/V_c}.
$$

漏端反型电荷最少，因而最先达到临界电场 $\mathcal E=\mathcal E_c$。令漏端局部电流 $I_{D(act)}=WC_{ox}(V_{ov}-V_{DS(act)})v_{scl}=KV_c(V_{ov}-V_{DS(act)})$ 等于 $V_{DS}=V_{DS(act)}$ 处的积分表达式，解得有源区起点电压和电流（$\lambda=0$）：

$$
V_{DS(act)}=\frac{V_c V_{ov}}{V_c+V_{ov}},\qquad
I_D=\frac{K V_{ov}^2}{1+V_{ov}/V_c}.
$$

### 第 2 步 — 计入与不计速度饱和的跨导

令 $x=V_{ov}/V_c=V_{ov}/(\mathcal E_c L)$。固定 $V_t$ 与 $L$，按商的求导法则对 $I_D=K V_{ov}^2/(1+V_{ov}/V_c)$ 求导，得

$$
g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{dI_D}{dV_{ov}}
=K\frac{2V_{ov}(1+x)-V_{ov}^2(1/V_c)}{(1+x)^2}
=2K V_{ov}\frac{1+x/2}{(1+x)^2}
=\mu_n C_{ox}\frac{W}{L}V_{ov}\,\frac{1+x/2}{(1+x)^2}.
$$

不计速度饱和时，$I_{D0}=K V_{ov}^2$，故 $g_{m0}=\mu_n C_{ox}(W/L)V_{ov}$。由此得到跨导之比：

$$
\frac{g_m}{g_{m0}}
=\frac{1+x/2}{(1+x)^2}
\approx 1-\frac{3}{2}x
=1-\frac{3}{2}\frac{V_{ov}}{\mathcal E_c L}\quad(x\ll 1),
$$

与 $C_{ox}$ 无关。由于 $t_{ox}=L/50$，单位面积栅氧电容为 $C_{ox}=\epsilon_{ox}/t_{ox}=50\epsilon_{ox}/L$，故 $g_{m0}\propto C_{ox}/L\propto 1/L^2$。

### 第 3 步 — 数值计算

取标准 $\mathrm{SiO_2}$ 介电常数 $\epsilon_{ox}=3.9\epsilon_0\approx 3.453\times10^{-11}\ \mathrm{F/m}$，并将迁移率换算为国际单位：$\mu_n=450\ \mathrm{cm^2/(V\cdot s)}=0.045\ \mathrm{m^2/(V\cdot s)}$。

以 $L=1\ \mu\mathrm m$ 为代表算例：$t_{ox}=L/50=0.02\ \mu\mathrm m=200\ \text{\AA}$，

$$
C_{ox}=\frac{50(3.453\times10^{-11}\ \mathrm{F/m})}{1\times10^{-6}\ \mathrm m}=1.727\times10^{-3}\ \mathrm{F/m^2},\qquad
\mu_n C_{ox}=(0.045)(1.727\times10^{-3})=77.7\ \mu\mathrm{A/V^2},
$$

$$
V_c=\mathcal E_c L=(1.5\times10^6\ \mathrm{V/m})(1\times10^{-6}\ \mathrm m)=1.50\ \mathrm V,\qquad
x=\frac{0.1\ \mathrm V}{1.50\ \mathrm V}=0.06667.
$$

代入第 2 步公式得

$$
\begin{aligned}
g_{m0}&=(77.70\ \mu\mathrm{A/V^2})\left(\frac{10\ \mu\mathrm m}{1\ \mu\mathrm m}\right)(0.1\ \mathrm V)=77.7\ \mu\mathrm S,\\
g_m&=g_{m0}\frac{1+0.06667/2}{(1+0.06667)^2}=(77.70\ \mu\mathrm S)(0.9082)=70.6\ \mu\mathrm S.
\end{aligned}
$$

在 $L$ 从 $10\ \mu\mathrm m$ 至 $0.4\ \mu\mathrm m$ 范围内重复计算：

| $L$（$\mu\mathrm m$） | $t_{ox}$（$\text{\AA}$） | $\mu_n C_{ox}$（$\mu\mathrm{A/V^2}$） | $g_m$（$\mu\mathrm S$） | $g_{m0}$（$\mu\mathrm S$） | $g_{m0}/g_m - 1$ |
|---|---|---|---|---|---|
| 10 | 2000 | 7.77 | 0.769 | 0.777 | 1.0% |
| 5 | 1000 | 15.5 | 3.05 | 3.11 | 2.0% |
| 2 | 400 | 38.8 | 18.5 | 19.4 | 5.0% |
| 1 | 200 | 77.7 | 70.6 | 77.7 | 10.1% |
| 0.8 | 160 | 97.1 | 108 | 121 | 12.7% |
| 0.5 | 100 | 155 | 258 | 311 | 20.4% |
| 0.4 | 80 | 194 | 386 | 486 | 25.6% |

### 第 4 步 — 平方律 $g_m$ 误差在 10% 以内的沟道长度范围

平方律模型高估了 $g_m$，且随 $L$ 减小 $x=V_{ov}/(\mathcal E_c L)$ 增大，误差随之上升。由 $g_m/g_{m0}=(1+x/2)/(1+x)^2$ 解二次方程即可直接求出 10% 边界：

- 要求 $g_{m0}/g_m\le 1.10$，则 $(1+x)^2=1.10(1+x/2)$，即 $x^2+1.45x-0.10=0$，正根为 $x=0.06596$，故
  $$
  L=\frac{V_{ov}}{\mathcal E_c x}=\frac{0.1\ \mathrm V}{(1.5\times10^6\ \mathrm{V/m})(0.06596)}=1.011\ \mu\mathrm m\approx 1.01\ \mu\mathrm m.
  $$
- 若按 $g_m/g_{m0}\ge 0.90$ 计，则 $0.90x^2+1.30x-0.10=0$，正根为 $x=0.07321$，得 $L\approx 0.91\ \mu\mathrm m$。

因此，不计速度饱和的模型在 $L\gtrsim 1\ \mu\mathrm m$ 时误差在 10% 以内（以 $g_m$ 为基准下限为 $1.01\ \mu\mathrm m$，以 $g_{m0}$ 为基准为 $0.91\ \mu\mathrm m$）；在 $L=0.4\ \mu\mathrm m$ 时对 $g_m$ 高估 25.6%（约 26%）。
