# 详细步骤 - A056

由版图读出漏、源扩散区的尺寸；由于晶体管截止且漏极、源极和衬底均接地，在零偏下计算底面加侧壁的 pn 结电容。

### 第 1 步 — 每个扩散区的面积和周长

由 [图 1]（$1\ \mu\mathrm{m} \times 1\ \mu\mathrm{m}$ 网格）可知，n⁺ 有源区宽 $20\ \mu\mathrm{m}$、高 $22\ \mu\mathrm{m}$，居中横跨其上的多晶硅栅沿漏到源方向长 $2\ \mu\mathrm{m}$。因此左右两侧的漏区和源区 n⁺ 扩散区为完全对称的矩形，尺寸各为

$$
\frac{20\ \mu\mathrm{m} - 2\ \mu\mathrm{m}}{2} \times 22\ \mu\mathrm{m} = 9\ \mu\mathrm{m} \times 22\ \mu\mathrm{m},
$$

面积与四边周长分别为

$$
A = (9\ \mu\mathrm{m})(22\ \mu\mathrm{m}) = 198\ \mu\mathrm{m}^2 = 198\times10^{-12}\ \mathrm{m}^2,
$$

$$
P = 2(9\ \mu\mathrm{m} + 22\ \mu\mathrm{m}) = 62\ \mu\mathrm{m} = 62\times10^{-6}\ \mathrm{m},
$$

其中按题目要求，侧壁周长计入包括 $22\ \mu\mathrm{m}$ 栅侧边在内的全部四条边。由于版图对称，$A_D = A_S = A$、$P_D = P_S = P$，在相同结偏压下有 $C_{BD} = C_{BS}$。

### 第 2 步 — 零偏结电容

在标准 SPICE pn 结耗尽层模型中，每个 n⁺/p 型衬底扩散结（$X \in \{D, S\}$）在零偏或反偏（$V_{BX} = V_B - V_X \le 0$）下包含底面（面积）项和侧壁（周长）项：

$$
C_{BX} = \frac{\mathrm{CJ}\cdot A}{(1 - V_{BX}/\mathrm{PB})^{\mathrm{MJ}}} + \frac{\mathrm{CJSW}\cdot P}{(1 - V_{BX}/\mathrm{PB})^{\mathrm{MJSW}}} ,
$$

其中 $\mathrm{CJ}$ 与 $\mathrm{CJSW}$ 分别为零偏下的单位面积底面结电容和单位长度侧壁结电容，$\mathrm{PB}$ 为结内建电势，$\mathrm{MJ}$ 与 $\mathrm{MJSW}$ 分别为底面与侧壁的结梯度系数。

由于晶体管截止，栅下不存在反型沟道（不会有沟道对衬底的耗尽电容耦合到漏极或源极），且流过体电阻 $R_D$ 和 $R_S$ 的直流电流为零；因此位于 $R_D$、$R_S$ 晶体管一侧的内部漏、源节点与外部端子及 p 型衬底处于同一地电位，满足 $V_{BD} = V_{BS} = 0$。两项分母均为 $1$，无需知道 $\mathrm{PB}$、$\mathrm{MJ}$ 和 $\mathrm{MJSW}$：

$$
\begin{aligned}
C_{BD} = C_{BS} &= \mathrm{CJ}\cdot A + \mathrm{CJSW}\cdot P \\
&= (770\times10^{-6}\ \mathrm{F/m^2})(198\times10^{-12}\ \mathrm{m^2}) + (380\times10^{-12}\ \mathrm{F/m})(62\times10^{-6}\ \mathrm{m}) \\
&= 152.46\ \mathrm{fF} + 23.56\ \mathrm{fF} = 176.02\ \mathrm{fF} \approx 176\ \mathrm{fF}.
\end{aligned}
$$

对这样大的扩散区，底面（面积）项占总结电容的 $152.46/176.02 \approx 86.6\%$（约 $87\%$），起主导作用。
