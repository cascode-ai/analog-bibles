# 详细步骤 - G193

采用混合 π 模型，基极经 $r_b$ 接交流地，集电极短路（$R_L=0$）。由于输入是理想电流源，仅凭发射极的 KCL 就能确定基极-发射极电压；在标准一阶模型中（忽略经 $C_\mu$ 进入集电极短路端的直通电流），集电极电流直接由受控源给出。$R_L=0$ 时，$C_\mu$ 不能形成通常的输出极点（$1/R_LC_\mu\to\infty$），因此带宽由 $C_\pi$ 决定。$r_b$–$C_\mu$ 直通支路的影响在第 4 步中定量分析。

### 第 1 步 — 小信号参数

取 $\beta_0=\beta=100$：

$$
g_m=\frac{I_C}{V_T}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=19.23\ \mathrm{mA/V},\qquad
r_\pi=\frac{\beta_0}{g_m}=5.2\ \mathrm{k\Omega},\qquad
z_\pi=r_\pi\parallel\frac1{sC_\pi}.
$$

### 第 2 步 — 电流增益

令 $v_1=v_{b'}-v_e$。信号电流 $i_i$ 流入发射极，受控源电流 $g_mv_1$ 也（从集电极）流入发射极；二者之和经 $z_\pi$ 流向内部基极：

$$
i_i+g_mv_1=\frac{v_e-v_{b'}}{z_\pi}=-\frac{v_1}{z_\pi}
\;\Rightarrow\;
i_i=-v_1\Bigl(g_m+\frac1{z_\pi}\Bigr).
$$

该关系与 $r_b$ 无关，因为 $z_\pi$ 中的电流全部要经基极返回。忽略经 $C_\mu$ 流入集电极的直通电流时，集电极向负载输送 $i_o=-g_mv_1$，故

$$
H_0(s)=\frac{i_o}{i_i}=\frac{g_mz_\pi}{1+g_mz_\pi}
=\frac{\beta_0}{\beta_0+1+sr_\pi C_\pi}
=\frac{\beta_0}{\beta_0+1}\cdot\frac1{1+s\dfrac{C_\pi r_\pi}{\beta_0+1}}
\approx\frac{\alpha_0}{1+sC_\pi/g_m}.
$$

### 第 3 步 — 低频值与 −3-dB 频率

低频增益为 $\alpha_0=\beta_0/(\beta_0+1)=100/101=0.990$。唯一的极点位于

$$
\omega_{-3\text{dB}}=\frac{\beta_0+1}{r_\pi C_\pi}=\frac{g_m+1/r_\pi}{C_\pi}=\frac{19.23\ \mathrm{mA/V}+0.192\ \mathrm{mA/V}}{10\ \mathrm{pF}}=1.942\times10^9\ \mathrm{rad/s}\approx1.94\times10^9\ \mathrm{rad/s},
$$
$$
f_{-3\text{dB}}=\frac{\omega_{-3\text{dB}}}{2\pi}=309\ \mathrm{MHz}
$$

（用近似 $g_m/C_\pi$ 则为 306 MHz）。共基级的带宽可达约 $f_T$，远高于 $f_\beta=f_T/\beta_0$，因为发射极输入端只看到与 $C_\pi$ 并联的低电阻 $r_\pi\parallel(1/g_m)\approx1/g_m$。

### 第 4 步 — 计入 $C_\mu$ 通路的修正

若不把内部基极视为理想交流地（$r_b=200\ \Omega$），$C_\mu$ 将内部基极 $b'$ 连接到短路的集电极（$v_c=0$）。经 $z_\pi$ 从发射极流入内部基极的电流为 $-v_1/z_\pi=i_i+g_mv_1$，其在内部基极看到的对地阻抗为 $r_b\parallel(1/sC_\mu)$：

$$
v_{b'}\Bigl(\frac{1}{r_b}+sC_\mu\Bigr)=i_i+g_mv_1
\;\Rightarrow\;
i_{C_\mu}=sC_\mu v_{b'}=(i_i+g_mv_1)\frac{sr_bC_\mu}{1+sr_bC_\mu}.
$$

电流 $sC_\mu v_{b'}$ 流入集电极节点，因此与流出集电极进入负载的电流同向叠加：集电极 KCL 为 $i_o+g_mv_1=sC_\mu v_{b'}$，即 $i_o=-g_mv_1+sC_\mu v_{b'}$。令 $H_0(s)=-g_mv_1/i_i=\beta_0/(\beta_0+1+sr_\pi C_\pi)$，可得精确传递函数：

$$
\frac{i_o}{i_i}=H_0(s)+\bigl(1-H_0(s)\bigr)\frac{sr_bC_\mu}{1+sr_bC_\mu}
=\frac{H_0(s)+sr_bC_\mu}{1+sr_bC_\mu}
=\frac{\beta_0+sr_bC_\mu(\beta_0+1)+s^2r_br_\pi C_\mu C_\pi}{(1+sr_bC_\mu)(\beta_0+1+sr_\pi C_\pi)}.
$$

代入 $r_bC_\mu=60\ \mathrm{ps}$（第二极点位于 $1/(2\pi r_bC_\mu)=2.65\ \mathrm{GHz}$），由于 $+j\omega r_bC_\mu$ 部分抵消了 $H_0(j\omega)$ 的负虚部（等价地，分子中的 $(j\omega)^2r_br_\pi C_\mu C_\pi=-\omega^2r_br_\pi C_\mu C_\pi$ 与 $\beta_0$ 反相，在约 $901\ \mathrm{MHz}$ 处形成一对共轭左半平面零点），幅值更早下降。求解 $|i_o/i_i|=\alpha_0/\sqrt{2}$ 得 −3-dB 频率为 $257.0\ \mathrm{MHz}\approx257\ \mathrm{MHz}$（按精确 −3.00 dB 计为 256.5 MHz）。第 3 步的简单模型给出约 309 MHz，是通常的答案；精确修正表明 $r_b$ 与 $C_\mu$ 使其适度降低。
