# 详细步骤 - R131

先用线性区边缘条件和平方律求直流输入电压，再计算该工作点的 $g_m$，并计入源极退化求增益。

### 第 1 步 — 线性区边缘条件

$V_{DS} = V_{GS} - V_{TH}$，两边都以 $V_S$ 为参考：

$$V_{out}-V_S=V_{in}-V_S-V_{TH}\quad\Longrightarrow\quad V_{out}=V_{in}-V_{TH}.$$

即漏极比栅极低一个阈值电压。随着 $V_{in}$ 升高，电流增大，$V_{out}$ 下降，因此这一条件只在某一个输入电平下成立。

### 第 2 步 — 用过驱动电压表示 $V_{in}$ 和 $V_{out}$

由表 2.1，$\mu_n=350\ \mathrm{cm^2/(V\,s)}=0.035\ \mathrm{m^2/(V\,s)}$，氧化层厚度为 9 nm。取 SiO₂ 相对介电常数为 3.9，得

$$C_{ox}=\frac{3.9\epsilon_0}{9\times10^{-9}\ \mathrm m}\approx3.837\times10^{-3}\ \mathrm{F/m^2},\qquad \mu_nC_{ox}=(0.035\ \mathrm{m^2/(V\,s)})C_{ox}\approx134.29\ \mu\mathrm{A/V^2}.$$

于是 $\beta=\mu_nC_{ox}(W/L)\approx13.429\ \mathrm{mA/V^2}$，且 $I_D=\beta V_{ov}^2/2$。

$$V_{out} = V_{DD} - I_DR_D, \qquad V_{in} = V_{GS} + V_S = V_{TH} + V_{ov} + I_DR_S ,$$

由于 $\gamma = 0$，无论 $V_S$ 为多少，$V_{TH} = 0.7$ V。

### 第 3 步 — 求解过驱动电压

代入 $V_{out} = V_{in} - V_{TH}$：

$$V_{DD} - I_DR_D = V_{ov} + I_DR_S\quad\Longrightarrow\quad V_{DD} = V_{ov} + \tfrac12\beta(R_D + R_S)\,V_{ov}^2 .$$

二次项系数为 $\tfrac12\beta(R_D+R_S)\approx14.772\ \mathrm{V^{-1}}$。电压以伏特代入，取正根。

$$14.772\,V_{ov}^2+V_{ov}-3=0,$$

$$V_{ov}=\frac{-1+\sqrt{1+4(14.772)(3)}}{2(14.772)}\ \mathrm V\approx0.41808\ \mathrm V.$$

### 第 4 步 — 电流、节点电压与输入电平

$$
\begin{aligned}
I_D &= \tfrac12(13.429\ \mathrm{mA/V^2})(0.41808\ \mathrm V)^2 \approx 1.17360\ \mathrm{mA},\\
V_S &= (1.17360\ \mathrm{mA})(200\ \Omega)\approx0.23472\ \mathrm V,\\
V_{out} &=3\ \mathrm V-(1.17360\ \mathrm{mA})(2\ \mathrm{k\Omega})\approx0.65280\ \mathrm V,\\
V_{in} &= V_{TH}+V_{ov}+V_S\approx(0.7+0.41808+0.23472)\ \mathrm V=1.35280\ \mathrm V.
\end{aligned}
$$

验证：$V_{in} - V_{TH} = 1.353 - 0.7 = 0.653\ \mathrm{V} = V_{out}$ ✓，即 $V_{DS} = 0.653 - 0.235 = 0.418\ \mathrm{V} \approx V_{ov}$ ✓。

### 第 5 步 — 小信号增益

在边缘处，饱和区和线性区电流式的导数相同。因 $\lambda=0$，该点漏极电导为零。

$$g_m=(13.429\ \mathrm{mA/V^2})(0.41808\ \mathrm V)\approx5.614\ \mathrm{mS}.$$

由于 $\lambda=\gamma=0$，有 $i_d=g_m(v_{in}-i_dR_S)$ 及 $v_{out}=-i_dR_D$。联立求得

$$A_v = \frac{v_{out}}{v_{in}} = -\frac{g_mR_D}{1 + g_mR_S} = -\frac{(5.61\ \mathrm{mS})(2\ \mathrm{k\Omega})}{1 + (5.61\ \mathrm{mS})(200\ \Omega)} = -\frac{11.22}{2.122} \approx -5.29 .$$

与典型的 0.5 mA 偏置（$g_m = 3.66$ mS，$A_v \approx -4.2$）相比，更大的电流带来了更大的 $g_m$ 和增益，尽管 $g_mR_S \approx 1.1$ 已使增益相对于 $-g_mR_D = -11.2$ 减半。这是 $M_1$ 保持饱和时所能得到的最大增益：输入再升高，$M_1$ 就进入线性区，增益随之下降。

### 结果

$$V_{in} \approx 1.353\ \mathrm{V}\quad(I_D \approx 1.17\ \mathrm{mA},\ V_{out} \approx 0.653\ \mathrm{V}),\qquad A_v = -\frac{g_mR_D}{1 + g_mR_S} \approx -5.29,$$

其中 $V_{ov}\approx0.41808$ V、$g_m\approx5.614$ mS。
