# 详细步骤 - G005

单边突变结的耗尽区几乎全在轻掺杂侧。令 $N$ 为该侧的掺杂浓度，$W$ 为耗尽区宽度，$\epsilon=\epsilon_{Si}$ 为硅的介电常数。题给的结弯曲因子 1.5 乘在平面结的峰值电场上。

### 第 1 步 — 单边结的平面结峰值电场

忽略重掺杂侧的耗尽宽度。由泊松方程，平面峰值电场幅值为 $|\mathcal E_{max}|=qNW/\epsilon$。三角形电场分布的面积给出 $\psi_0+V_R=\tfrac12|\mathcal E_{max}|W$，其中 $\psi_0$ 为内建电势，$V_R$ 为外加反向电压的幅值。消去 $W$ 得

$$
|\mathcal E_{max}|=\sqrt{\frac{2qN(\psi_0+V_R)}{\epsilon}} .
$$

### 第 2 步 — 计入结弯曲的击穿条件

实际结的峰值电场为 $1.5|\mathcal E_{max}|$。击穿时该值等于 $\mathcal E_{crit}$，外加反向电压幅值为 $V_R=BV$。

$$
1.5\sqrt{\frac{2qN(\psi_0+BV)}{\epsilon}}=\mathcal E_{crit}
\quad\Rightarrow\quad
N=\frac{\epsilon\left(\mathcal E_{crit}/1.5\right)^2}{2q(\psi_0+BV)}.
$$

在高反偏下取 $BV\gg\psi_0$，即可用 $BV$ 近似分母中的 $\psi_0+BV$。

### 第 3 步 — 所需掺杂浓度

取 $\mathcal E_{crit}/1.5=2\times10^5$ V/cm、$BV=150$ V：

$$
N\approx\frac{(1.04\times10^{-12}\ \mathrm{F/cm})(2\times10^5\ \mathrm{V/cm})^2}{2(1.6\times10^{-19}\ \mathrm C)(150\ \mathrm V)}=\frac{4.16\times10^{-2}\ \mathrm{C\cdot V/cm^3}}{4.8\times10^{-17}\ \mathrm{C\cdot V}}=8.67\times10^{14}\ \mathrm{cm^{-3}}.
$$

代回平面峰值电场式得约 $2\times10^5$ V/cm，乘以 1.5 后等于临界电场 $3\times10^5$ V/cm。若去掉弯曲修正，同样掺杂下的平面结击穿电压在高反偏近似下约为 $1.5^2(150\ \mathrm V)=337.5\ \mathrm V$。

轻掺杂侧取 $N\approx8.67\times10^{14}\ \mathrm{cm^{-3}}$ 时，结在约 150 V 处击穿。若要求击穿电压至少为 150 V，该浓度为此模型下的上限。
