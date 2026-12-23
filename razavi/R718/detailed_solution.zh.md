# 详细步骤 - R718

**思路。** 每根键合线都通过地平面返回电流；根据镜像法，地平面可以用位于地平面下方相同距离处、电流方向相反的镜像导线来代替。单位长度互感等于导线 1（连同其镜像）在导线 2 的回路中产生的每安培磁通链；再乘以 $4\ \mathrm{mm}$ 的长度即可得到总互感。

### 第 1 步 — 几何关系与镜像法

取地平面为 $y = 0$，导线 1 中心位于 $(0, h)$，导线 2 中心位于 $(d, h)$，其中 $h = 5\ \mathrm{mm}$，$d = 1\ \mathrm{mm}$。导线 1 中的电流 $I$ 在地平面上方产生的磁场，与导线 1 加上位于 $(0, -h)$、电流为 $-I$ 的**镜像**所产生的磁场相同。导线 2 到导线 1 的距离 $r_1$ 与到镜像的距离 $r_1'$ 分别为：

$$r_1 = d = 1\ \mathrm{mm}, \qquad r_1' = \sqrt{d^2 + (2h)^2} = \sqrt{1^2 + 10^2}\ \mathrm{mm} = \sqrt{101}\ \mathrm{mm} \approx 10.05\ \mathrm{mm}.$$

### 第 2 步 — 单位长度的互感

穿过导线 2 回路（导线 2 及其在地平面中的返回路径）的单位长度磁通 $\Phi'$，等于导线 2 处与地平面上的磁矢量位 $A_z$ 之差。对沿 $+z$ 方向流过电流 $I$ 的无限长直导线，有 $A_z = -[\mu_0 I/(2\pi)]\ln r + C$（$C$ 为常数；对于电流轴对称分布且半径 $a \ll d, h$ 的圆导线，$\ln r$ 在导线 2 横截面上的平均值等于其中心处的值，因此导线半径不进入 $M'$）。在距导线 1 为 $\rho_1$、距镜像为 $\rho_1'$ 的任意点 $P$，导线 1 与其镜像叠加给出

$$A_z(P) = \frac{\mu_0 I}{2\pi}\left(-\ln \rho_1 + \ln \rho_1'\right) = \frac{\mu_0 I}{2\pi}\ln\frac{\rho_1'}{\rho_1},$$

它在地平面 $y = 0$ 上处处为零（该平面上处处有 $\rho_1 = \rho_1'$）。在导线 2 处（$\rho_1 = r_1 = d$，$\rho_1' = r_1' = \sqrt{d^2 + (2h)^2}$）取值，得

$$M' = \frac{\Phi'}{I} = \frac{A_z(d, h) - A_z(d, 0)}{I} = \frac{\mu_0}{2\pi}\ln\frac{\sqrt{d^2 + (2h)^2}}{d} = \frac{\mu_0}{4\pi}\ln\!\left[1 + \left(\frac{2h}{d}\right)^2\right].$$

利用 $\mu_0/(4\pi) = 10^{-7}\ \mathrm{H/m} = 0.1\ \mathrm{nH/mm}$：

$$
\begin{aligned}
\frac{2h}{d} &= \frac{10\ \mathrm{mm}}{1\ \mathrm{mm}} = 10,\\
1 + \left(\frac{2h}{d}\right)^2 &= 1 + 100 = 101,\\
\ln 101 &\approx 4.6151,\\
M' &= (0.1\ \mathrm{nH/mm})\ln 101 \approx 0.4615\ \mathrm{nH/mm}.
\end{aligned}
$$

两根导线彼此之间的距离（$d = 1\ \mathrm{mm}$）比导线到其镜像的距离（$2h = 10\ \mathrm{mm}$）小得多，因此镜像在导线 2 处只能微弱地抵消导线 1 的磁场，耦合很强。由于 $2h \gg d$，$M' \approx [\mu_0/(2\pi)]\ln(2h/d) = 0.2\ln 10\ \mathrm{nH/mm} \approx 0.4605\ \mathrm{nH/mm}$，几乎相同。

### 第 3 步 — 总互感

忽略端部效应，对于 $\ell = 4\ \mathrm{mm}$（保留未舍入的中间值计算）：

$$M = M'\ell = (0.1\ \mathrm{nH/mm})\ln(101)\times 4\ \mathrm{mm} \approx 1.846\ \mathrm{nH} \approx 1.85\ \mathrm{nH}.$$

（采用 $2h \gg d$ 近似式 $0.2\ln(2h/d)$：$0.2\ln(10)\times 4\ \mathrm{nH} \approx 1.842\ \mathrm{nH} \approx 1.84\ \mathrm{nH}$。）

键合线的自感（self-inductance）约为 $1\ \mathrm{nH/mm}$，因此 $0.46\ \mathrm{nH/mm}$ 的互感意味着很强的耦合：一根导线中快速变化的电流会在另一根中感应出很大的电压。

**适用性。** 题目规定使用无限长导线模型。实际上，对于高度为 $5\ \mathrm{mm}$、长 $4\ \mathrm{mm}$ 的导线，端部的影响很大：仅针对两根平行水平导线及其镜像的有限长（Neumann 积分）估算给出的值约为此值的一半（约 $0.89\ \mathrm{nH} \approx 0.9\ \mathrm{nH}$）；长导线结果是水平段耦合的偏高估计。

### 结果

对理想地平面上方的长导线应用镜像法，

$$M = \frac{\mu_0}{4\pi}\ln\!\left[1 + \left(\frac{2h}{d}\right)^2\right]\ell = (0.1\ \mathrm{nH/mm})\ln(101)\times 4\ \mathrm{mm} \approx 1.85\ \mathrm{nH}.$$

**常见错误。** 忽略地平面，使用自由空间中两根平行导线的公式。对于自由空间中的无限长导线，$M'$ 以对数方式发散；正是返回路径的镜像电流使 $M'$ 成为有限值。

**常见错误。** 把 $h$ 和 $d$ 互换（得到 $M' = 0.1\ln[1 + (2d/h)^2] \approx 0.0148\ \mathrm{nH/mm}$，$M = M'\ell \approx 0.059\ \mathrm{nH}$），或者把比值 $2h/d$ 取倒数（得到 $M' = 0.1\ln[1 + (d/(2h))^2] \approx 0.0010\ \mathrm{nH/mm}$，$M = M'\ell \approx 0.0040\ \mathrm{nH}$）。在 $M' = [\mu_0/(2\pi)]\ln(r_1'/r_1)$ 中，对数的自变量是到镜像的距离（$\sqrt{d^2 + 4h^2}$）与到另一根导线的距离（$d$）之比，恒大于 $1$，在这里很大。

**常见错误。** 使用自感公式，或者忘记把单位长度的值（$0.4615\ \mathrm{nH/mm}$）乘以 $4\ \mathrm{mm}$ 的长度。
