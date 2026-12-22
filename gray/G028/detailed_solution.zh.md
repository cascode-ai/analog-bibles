# 详细解答 - G028

对于有源区中的理想平方律 MOSFET，阈值以上 $\sqrt{I_D}$ 与 $V_{GS}$ 呈直线关系，这正是图 1.44(a)（$W=L=20\ \mu\mathrm m$ 长沟道器件，$V_{DS}=5\ \mathrm V$）采用该坐标系的原因。下面采用本章分段速度饱和模型计算 $W=L=1\ \mu\mathrm m$ 器件在 $V_{GS}\in[0,5\ \mathrm V]$ 内的有源区电流及其平方根，并与具有相同 $W/L=1$、$k'$ 和 $V_t$ 的平方律直线比较。

### 第 1 步 — 计入速度饱和的有源区电流

由 $V_{SB}=0$ 得 $V_t=V_{t0}=0.7\ \mathrm V$。记 $V_{ov}=V_{GS}-V_t$、$K=\tfrac{k'}{2}(W/L)$ 及 $V_c=\mathcal E_c L$。因题目忽略亚阈值导电，$V_{GS}\le 0.7\ \mathrm V$ 时 $I_D=0$。在阈值以上，采用本章分段漂移速度模型：$0\le\mathcal E\le\mathcal E_c$ 时 $v_d(\mathcal E)=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$，$\mathcal E\ge\mathcal E_c$ 时封顶于 $v_{scl}=\mu_n\mathcal E_c/2$（$k'=\mu_n C_{ox}$）。在低场支路上沿沟道对 $I_D=WC_{ox}[V_{ov}-V(y)]v_d(y)$ 积分，得线性区电流：

$$
I_D=\frac{K\left(2V_{ov}V_{DS}-V_{DS}^2\right)}{1+V_{DS}/V_c}.
$$

漏端反型电荷最少，因而最先达到临界电场 $\mathcal E=\mathcal E_c$。令漏端局部电流 $I_{D(act)}=WC_{ox}(V_{ov}-V_{DS(act)})v_{scl}=KV_c(V_{ov}-V_{DS(act)})$ 等于 $V_{DS}=V_{DS(act)}$ 处的积分表达式，解得饱和起点电压与有源区电流（$\lambda=0$）：

$$
V_{DS(act)}=\frac{V_c V_{ov}}{V_c+V_{ov}},\qquad
I_D=\frac{K V_{ov}^2}{1+V_{ov}/V_c}.
$$

由 $L=1\ \mu\mathrm m$、$\mathcal E_c=1.5\times10^6\ \mathrm{V/m}$ 得 $V_c=\mathcal E_c L=1.50\ \mathrm V$。在扫描上限 $V_{GS}=5\ \mathrm V$（$V_{ov}=4.3\ \mathrm V$）处：

$$
V_{DS(act)}=\frac{(1.50\ \mathrm V)(4.3\ \mathrm V)}{1.50\ \mathrm V+4.3\ \mathrm V}=1.11\ \mathrm V<V_{DS}=5\ \mathrm V.
$$

由于 $V_{DS(act)}$ 随 $V_{ov}$ 单调递增，晶体管在 $0.7\ \mathrm V<V_{GS}\le 5\ \mathrm V$ 全程均工作在有源区。

### 第 2 步 — 短沟道模型与平方律模型的 $\sqrt{I_D}$

由 $k'=54\ \mu\mathrm{A/V^2}$、$W/L=1$ 得 $K=\tfrac{1}{2}(54\ \mu\mathrm{A/V^2})(1)=27\ \mu\mathrm{A/V^2}$，故 $\sqrt{K}=\sqrt{27}\approx 5.20\ \sqrt{\mu\mathrm A}/\mathrm V$。当 $V_{GS}>0.7\ \mathrm V$ 时：

$$
\sqrt{I_D}=\frac{\left(5.20\ \frac{\sqrt{\mu\mathrm A}}{\mathrm V}\right)V_{ov}}{\sqrt{1+V_{ov}/V_c}}\quad\text{（速度饱和）},\qquad
\sqrt{I_D}=\left(5.20\ \frac{\sqrt{\mu\mathrm A}}{\mathrm V}\right)V_{ov}\quad\text{（平方律）}.
$$

平方律直线对应图 1.44(a) 中的长沟道器件（$W=20\ \mu\mathrm m$、$L=20\ \mu\mathrm m$，同样 $W/L=1$、$V_{DS}=5\ \mathrm V$、$V_t=0.7\ \mathrm V$），该器件 $\mathcal E_c L=30\ \mathrm V\gg V_{ov}$，速度饱和可忽略。

以 $V_{GS}=3\ \mathrm V$（$V_{ov}=2.3\ \mathrm V$）为代表算例：

$$
I_D=\frac{(27\ \mu\mathrm{A/V^2})(2.3\ \mathrm V)^2}{1+(2.3\ \mathrm V)/(1.50\ \mathrm V)}=56.4\ \mu\mathrm A,\qquad
\sqrt{I_D}=\sqrt{56.4\ \mu\mathrm A}=7.51\ \sqrt{\mu\mathrm A},
$$

而平方律直线上为 $(5.196)(2.3)=11.95\ \sqrt{\mu\mathrm A}$。汇总 $V_{GS}\in[1,5\ \mathrm V]$ 的计算结果：

| $V_{GS}$（V） | 1.0 | 1.5 | 2.0 | 3.0 | 4.0 | 5.0 |
|---|---|---|---|---|---|---|
| $\sqrt{I_D}$，$1\ \mu\mathrm m$ 器件（$\sqrt{\mu\mathrm A}$） | 1.42 | 3.36 | 4.94 | 7.51 | 9.59 | 11.4 |
| $\sqrt{I_D}$，平方律直线（$\sqrt{\mu\mathrm A}$） | 1.56 | 4.16 | 6.76 | 11.95 | 17.1 | 22.3 |
| $I_D$，$1\ \mu\mathrm m$ 器件（$\mu\mathrm A$） | 2.03 | 11.3 | 24.4 | 56.4 | 91.9 | 129 |

### 第 3 步 — 短沟道曲线的斜率与凹凸性

对 $\sqrt{I_D}=\sqrt{K}\,V_{ov}/\sqrt{1+V_{ov}/V_c}$ 关于 $V_{GS}$ 求导得：

$$
\frac{d\sqrt{I_D}}{dV_{GS}}=\left(5.20\ \frac{\sqrt{\mu\mathrm A}}{\mathrm V}\right)\frac{1+V_{ov}/(2V_c)}{\left(1+V_{ov}/V_c\right)^{3/2}}.
$$

在阈值处（$V_{ov}=0^+$），斜率等于平方律斜率 $5.20\ \sqrt{\mu\mathrm A}/\mathrm V$（与截止区水平零线形成真实折角）。随 $V_{ov}$ 增大，斜率单调下降，在 $V_{ov}=1\ \mathrm V$ 处降至 $3.22\ \sqrt{\mu\mathrm A}/\mathrm V$，在 $V_{ov}=4.3\ \mathrm V$（$V_{GS}=5\ \mathrm V$）处降至 $1.66\ \sqrt{\mu\mathrm A}/\mathrm V$，因此曲线严格向下弯曲（下凹，$d^2\sqrt{I_D}/dV_{GS}^2<0$）。

### 第 4 步 — 曲线与图 1.44(a) 的比较

![W = L = 1 μm 含速度饱和（实线）与图 1.44(a) 平方律直线（虚线）的 √ID–VGS 曲线比较](/q/G028/solution-curves.zh.svg)

两条曲线在 $V_t=0.7\ \mathrm V$ 以下均为零，并从 $V_{GS}=0.7\ \mathrm V$ 以相同初斜率出发，但在大 $V_{GS}$ 时，$1\ \mu\mathrm m$ 短沟道曲线远低于图 1.44(a) 的长沟道直线（$5\ \mathrm V$ 处为 $11.4$ 对 $22.3\ \sqrt{\mu\mathrm A}$，即 $129\ \mu\mathrm A$ 对 $499\ \mu\mathrm A$）。主要差别来自速度饱和：由于 $\mathcal E_c L=1.50\ \mathrm V$ 与 $V_{ov}$ 可比，漏端附近载流子达到饱和速度，$I_D$ 随 $V_{ov}$ 的增长慢于二次方律而趋近线性（$\sqrt{I_D}\propto\sqrt{V_{ov}}$）。因此，若对短沟道曲线做直线拟合，会低估 $k'$ 并使外推阈值电压产生偏差。
