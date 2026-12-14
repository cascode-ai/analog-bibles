# 详细解答 - G027

对计入速度饱和的缓变沟道模型有源区电流关于 $V_{GS}$ 求导（固定 $V_{DS}$，$\lambda=0$），并与平方律跨导 $g_{m0}$ 比较。两者都与 $C_{ox}$ 成正比，而因 $t_{ox}=L/50$，此处 $C_{ox}\propto 1/L$；因此两者之比仅取决于无量纲参数 $V_{ov}/(\mathcal E_c L)$，由它决定 10% 误差边界。

### 第 1 步 — 计入速度饱和的有源区电流

记 $V_{ov}=V_{GS}-V_t$。采用本章速度饱和漂移速度模型 $v_d(\mathcal E)=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$，沿沟道对 $I_D=WC_{ox}[V_{ov}-V(y)]v_d(y)$ 积分得线性区电流：

$$
I_D=\frac{\tfrac{1}{2}\mu_n C_{ox}\tfrac{W}{L}\left(2V_{ov}V_{DS}-V_{DS}^2\right)}{1+V_{DS}/(\mathcal E_c L)}.
$$

其在 $dI_D/dV_{DS}=0$ 处达到极大值，即为 $\lambda=0$ 时的有源区电流：

$$
V_{DS(act)}=\mathcal E_c L\left(\sqrt{1+u}-1\right),\qquad u=\frac{2V_{ov}}{\mathcal E_c L},\qquad
I_D=\frac{1}{2}\mu_n C_{ox}\frac{W}{L}V_{DS(act)}^2.
$$

### 第 2 步 — 计入与不计速度饱和的跨导

固定 $V_t$ 与 $L$，将 $V_{DS(act)}$ 对 $V_{ov}$ 求导：

$$
\frac{dV_{DS(act)}}{dV_{ov}}
=\mathcal E_c L\cdot\frac{1}{2\sqrt{1+u}}\cdot\frac{2}{\mathcal E_c L}
=\frac{1}{\sqrt{1+u}}.
$$

由复合求导法则对 $I_D=\tfrac{1}{2}\mu_n C_{ox}(W/L)V_{DS(act)}^2$ 求导，得

$$
g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{dI_D}{dV_{ov}}
=\mu_n C_{ox}\frac{W}{L}V_{DS(act)}\frac{dV_{DS(act)}}{dV_{ov}}
=WC_{ox}\mu_n\mathcal E_c\,\frac{\sqrt{1+u}-1}{\sqrt{1+u}}.
$$

不计速度饱和时，$I_{D0}=\tfrac{1}{2}\mu_n C_{ox}(W/L)V_{ov}^2$，故 $g_{m0}=\mu_n C_{ox}(W/L)V_{ov}$。利用 $u=(\sqrt{1+u}-1)(\sqrt{1+u}+1)$，跨导之比可化简为

$$
\frac{g_m}{g_{m0}}
=\frac{2}{u}\cdot\frac{\sqrt{1+u}-1}{\sqrt{1+u}}
=\frac{2}{\sqrt{1+u}\left(\sqrt{1+u}+1\right)}
\approx 1-\frac{3}{2}\frac{V_{ov}}{\mathcal E_c L}\quad(u\ll 1),
$$

与 $C_{ox}$ 无关。由于 $t_{ox}=L/50$，单位面积栅氧电容为 $C_{ox}=\epsilon_{ox}/t_{ox}=50\epsilon_{ox}/L$，故 $g_{m0}\propto C_{ox}/L\propto 1/L^2$。

### 第 3 步 — 数值计算

取标准 $\mathrm{SiO_2}$ 介电常数 $\epsilon_{ox}=3.9\epsilon_0\approx 3.45\times10^{-11}\ \mathrm{F/m}$，并将迁移率换算为国际单位：$\mu_n=450\ \mathrm{cm^2/(V\cdot s)}=0.045\ \mathrm{m^2/(V\cdot s)}$。

以 $L=1\ \mu\mathrm m$ 为代表算例：$t_{ox}=L/50=0.02\ \mu\mathrm m=200\ \text{\AA}$，

$$
C_{ox}=\frac{50(3.45\times10^{-11}\ \mathrm{F/m})}{1\times10^{-6}\ \mathrm m}=1.725\times10^{-3}\ \mathrm{F/m^2},\qquad
\mu_n C_{ox}=(0.045)(1.725\times10^{-3})=77.6\ \mu\mathrm{A/V^2},
$$

$$
\mathcal E_c L=(1.5\times10^6\ \mathrm{V/m})(1\times10^{-6}\ \mathrm m)=1.50\ \mathrm V,\qquad
u=\frac{2(0.1\ \mathrm V)}{1.50\ \mathrm V}=0.1333.
$$

代入第 2 步公式得

$$
\begin{aligned}
g_{m0}&=(77.63\ \mu\mathrm{A/V^2})\left(\frac{10\ \mu\mathrm m}{1\ \mu\mathrm m}\right)(0.1\ \mathrm V)=77.6\ \mu\mathrm S,\\
g_m&=(10\times10^{-6}\ \mathrm m)(1.725\times10^{-3}\ \mathrm{F/m^2})(0.045\ \mathrm{m^2/(V\cdot s)})(1.5\times10^6\ \mathrm{V/m})\frac{\sqrt{1.1333}-1}{\sqrt{1.1333}}=70.6\ \mu\mathrm S.
\end{aligned}
$$

在 $L$ 从 $10\ \mu\mathrm m$ 至 $0.4\ \mu\mathrm m$ 范围内重复计算：

| $L$（$\mu\mathrm m$） | $t_{ox}$（$\text{\AA}$） | $\mu_n C_{ox}$（$\mu\mathrm{A/V^2}$） | $g_m$（$\mu\mathrm S$） | $g_{m0}$（$\mu\mathrm S$） | $g_{m0}/g_m - 1$ |
|---|---|---|---|---|---|
| 10 | 2000 | 7.76 | 0.769 | 0.776 | 1.0% |
| 5 | 1000 | 15.5 | 3.04 | 3.11 | 2.0% |
| 2 | 400 | 38.8 | 18.5 | 19.4 | 5.0% |
| 1 | 200 | 77.6 | 70.6 | 77.6 | 9.9% |
| 0.8 | 160 | 97.0 | 108 | 121 | 12% |
| 0.5 | 100 | 155 | 260 | 311 | 20% |
| 0.4 | 80 | 194 | 390 | 485 | 24% |

### 第 4 步 — 平方律 $g_m$ 误差在 10% 以内的沟道长度范围

平方律模型高估了 $g_m$，且随 $L$ 减小 $u=2V_{ov}/(\mathcal E_c L)$ 增大，误差随之上升。令 $s=\sqrt{1+u}>1$，利用化简后的比值 $g_m/g_{m0}=2/[s(s+1)]$ 可直接解析求出 10% 边界：

- 要求 $g_{m0}/g_m\le 1.10$，则 $s(s+1)=2.20$，解得 $s=\tfrac{-1+\sqrt{9.80}}{2}=1.0652$，$u=s^2-1=0.1348$，故
  $$
  L=\frac{2V_{ov}}{\mathcal E_c u}=\frac{0.2\ \mathrm V}{(1.5\times10^6\ \mathrm{V/m})(0.1348)}=0.989\ \mu\mathrm m\approx 0.99\ \mu\mathrm m.
  $$
- 若按 $g_m/g_{m0}\ge 0.90$ 计，则 $s(s+1)=2/0.90=2.222$，解得 $s=1.0723$，$u=0.1499$，$L\approx 0.89\ \mu\mathrm m$。

因此，不计速度饱和的模型在 $L\gtrsim 1\ \mu\mathrm m$ 时误差在 10% 以内（以 $g_m$ 为基准下限为 $0.99\ \mu\mathrm m$，以 $g_{m0}$ 为基准为 $0.89\ \mu\mathrm m$）；在 $L=0.4\ \mu\mathrm m$ 时对 $g_m$ 高估约 24%。
