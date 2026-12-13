# 详细解答 - G008

### 模型与击穿条件

正向放大时，基极–发射极结正偏，集电极–基极结反偏，因此 $V_{CB}=V_{CE}-V_{BE}\ge 0$。从题给集电极电流关系 $I_C=\left(1+V_{CE}/V_A\right)\frac{M\alpha_F}{1-M\alpha_F}I_B$ 出发，代入 $\alpha_F=\beta_F/(1+\beta_F)$ 与 $M^{-1}=1-(V_{CB}/BV_{CBO})^4$，将倍增分式分子分母同除以 $M$ 并通分化简：

$$
\frac{M\alpha_F}{1-M\alpha_F}
=\frac{\alpha_F}{M^{-1}-\alpha_F}
=\frac{\beta_F/(1+\beta_F)}{1/(1+\beta_F)-(V_{CB}/BV_{CBO})^4}
=\frac{\beta_F}{1-(1+\beta_F)(V_{CB}/BV_{CBO})^4}.
$$

作草图时采用高电压近似 $V_{CB}\approx V_{CE}$，得到

$$
I_C(V_{CE})=I_B\frac{\beta_F(1+V_{CE}/V_A)}{1-(1+\beta_F)(V_{CE}/BV_{CBO})^4}.
$$

在 $V_{CE}=0$ 的模型外推点，$I_C=\beta_F I_B$。分母 $D(V_{CE})=1-(1+\beta_F)(V_{CE}/BV_{CBO})^4$ 在 $0<V_{CE}<BV_{CEO}$ 内为正。当 $M\alpha_F=1$ 时 $D(V_{CE})=0$，所以

$$
BV_{CEO}=\frac{BV_{CBO}}{(1+\beta_F)^{1/4}}
=\frac{120\,\mathrm V}{101^{1/4}}=37.85\,\mathrm V .
$$

四条曲线均趋向同一竖直渐近线。超过该点，题给关系无法给出正的放大区电流。若在 $V_{CB}=V_{CE}-V_{BE}$ 中保留 $V_{BE}\approx0.7\,\mathrm V$，渐近线约在 38.55 V。

### 斜率、凹凸性与图框

记 $A(V_{CE})=1+V_{CE}/V_A$。由上式求导可得

$$
\frac{dI_C}{dV_{CE}}=\beta_F I_B
\left[\frac{1}{V_A D(V_{CE})}-\frac{A(V_{CE})D'(V_{CE})}{D(V_{CE})^2}\right].
$$

$D'(0)=0$、$D(0)=1$，所以低压外推斜率为 $\beta_F I_B/V_A$。在 $V_{CE}>0$ 的击穿前区间内，$D'<0$ 且 $D''<0$，因此 $1/D$ 的一、二阶导数均为正。它与递增的正因子 $A$ 相乘后，电流单调上升且向上弯曲，随雪崩增强而变陡。曲线之间的电流和斜率始终按 $I_B$ 成比例。

以 $I_B=30\,\mu\mathrm A$、$V_{CE}=30\,\mathrm V$ 为例，$D=1-101(30/120)^4=0.60547$，代入 $I_C=\beta_F I_B A/D$ 得 $(3.00\,\mathrm{mA})(1.60)/0.60547=7.93\,\mathrm{mA}$。逐条对该公式求解 $I_C=10\,\mathrm{mA}$ 得到出框点。

| 基极电流 $I_B$ (µA) | 零电压外推值 $I_C(0)$ (mA) | 低电压斜率 (µA/V) | $V_{CE}$ 在 $I_C=10$ mA (V) |
|---:|---:|---:|---:|
| 1 | 0.100 | 2 | 37.69 |
| 10 | 1.00 | 20 | 36.11 |
| 30 | 3.00 | 60 | 31.96 |
| 60 | 6.00 | 120 | 22.65 |

![四个基极电流下的集电极输出特性](/q/G008/solution-curves.zh.svg)

实线只画到 10 mA，虚线渐近线表示计算模型的击穿电压。图中的低压虚线为放大区模型向零电压的外推。浅色区按 $V_{BE}\approx0.7\,\mathrm V$ 标示，实际饱和特性取决于基极偏置和器件参数。
