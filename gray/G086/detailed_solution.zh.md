# 详细步骤 - G086

这是有源负载差分对的 MOS 版本，因此空载小信号电压增益为 $v_o/v_i=G_mR_o$。采用电流镜负载时，短路输出电流合并利用了输入对的两半，得到 $G_m\approx g_{m1}$，输出电阻为 $R_o\approx r_{o2}\|r_{o4}$。余下只需按有效沟道长度（effective channel length）$L_{\text{eff}}=L_{\text{drwn}}-2L_d-X_d$ 计算 $g_m$ 和 $r_o$，因为 $W/L$ 和 $\lambda$ 均取决于 $L_{\text{eff}}$。

### 第 1 步 — 偏置与小信号参数

在电源电压裕度充足、四个晶体管均工作在饱和区的前提下，理想的 100-µA 尾电流在对称的两支路中平均分配，$M_1$–$M_4$ 的静态漏极电流均为 $I_D=50\ \mu\mathrm A$。由 $X_d=0$ 得有效沟道长度为 $L_{\text{eff},n}=1-2(0.12)=0.76\ \mu\mathrm m$ 和 $L_{\text{eff},p}=1-2(0.18)=0.64\ \mu\mathrm m$。

由 $t_{ox}=150$ Å 与 $\varepsilon_{ox}=3.9\varepsilon_0$，未舍入的单位面积栅氧电容为 $C_{ox}=\varepsilon_{ox}/t_{ox}=2.302\ \mathrm{fF/\mu m^2}$，对应 $k'_n=\mu_nC_{ox}=126.6\ \mu\mathrm{A/V^2}$、$k'_p=\mu_pC_{ox}=57.55\ \mu\mathrm{A/V^2}$（题干中舍入为 $127$ 和 $57.6\ \mu\mathrm{A/V^2}$）。由饱和区平方律得 $g_m=\sqrt{2k'(W/L_{\text{eff}})I_D}$。对 NMOS 输入对，$W_n/L_{\text{eff},n}=50/0.76=65.79$：

$$
g_{m1}=g_{m2}=\sqrt{2(126.6\ \mu\mathrm{A/V^2})\!\left(\frac{50}{0.76}\right)\!(50\ \mu\mathrm A)}=0.9127\ \mathrm{mA/V}\approx 0.913\ \mathrm{mA/V},\qquad V_{ov,n}=\frac{2I_D}{g_{m1}}=0.110\ \mathrm V.
$$

对 PMOS 电流镜负载，$W_p/L_{\text{eff},p}=100/0.64=156.25$，故

$$
g_{m3}=g_{m4}=\sqrt{2(57.55\ \mu\mathrm{A/V^2})(156.25)(50\ \mu\mathrm A)}=0.9483\ \mathrm{mA/V}\approx 0.948\ \mathrm{mA/V},\qquad |V_{ov,p}|=\frac{2I_D}{g_{m3}}=0.105\ \mathrm V.
$$

（若直接使用题给舍入值 $k'_n=127\ \mu\mathrm{A/V^2}$ 与 $k'_p=57.6\ \mu\mathrm{A/V^2}$，得 $g_{m1}=0.914\ \mathrm{mA/V}$、$g_{m3}=0.949\ \mathrm{mA/V}$。）使用未舍入的 $\lambda_n=(dX_d/dV_{DS})_n/L_{\text{eff},n}=0.08/0.76=0.1053\ \mathrm{V^{-1}}$ 和 $\lambda_p=0.04/0.64=0.0625\ \mathrm{V^{-1}}$，一阶输出电阻 $r_o=1/(\lambda I_D)$ 为

$$
r_{o1}=r_{o2}=\frac{1}{\lambda_nI_D}=\frac{1}{(0.1053\ \mathrm{V^{-1}})(50\ \mu\mathrm A)}=190.0\ \mathrm{k\Omega},\qquad
r_{o3}=r_{o4}=\frac{1}{\lambda_pI_D}=\frac{1}{(0.0625\ \mathrm{V^{-1}})(50\ \mu\mathrm A)}=320\ \mathrm{k\Omega}.
$$

（若直接使用舍入值 $\lambda_n=0.105\ \mathrm{V^{-1}}$，得 $r_{o2}=190.5\ \mathrm{k\Omega}$。）

### 第 2 步 — 短路跨导

将输出端短接到交流地（$v_o=0$）。将单端输入（$v_{g1}=v_i$，$v_{g2}=0$）分解为共模分量 $v_{ic}=v_i/2$ 和差模分量 $v_{id}=v_i$（$M_1$ 栅极 $+v_i/2$，$M_2$ 栅极 $-v_i/2$）。由于尾电流源理想，共模分量使共源尾节点平移 $v_s\approx +v_i/2$ 而几乎不产生漏极电流变化（除微小的 $r_o$ 不对称外）；对差模分量而言，因二极管负载 $1/g_{m3}\ll r_{o1}$，尾节点等效为虚地（virtual ground）。由此得 $v_{gs1}\approx +v_i/2$、$v_{gs2}\approx -v_i/2$，以及 $i_{d1}=-i_{d2}\approx g_{m1}v_i/2$。

$M_3$ 与 $M_4$ 构成单位增益 MOS 电流镜（没有栅极电流误差，除微小 $r_o$ 效应外镜像比为 1），将 $i_{d1}$ 向下注入输出端；与此同时，$M_2$ 从输出端少吸收 $g_{m1}v_i/2$ 的电流，因此注入输出端的总短路电流为

$$
i_{o,\text{sc}}=i_{d1}-i_{d2}\approx\frac{g_{m1}v_i}{2}+\frac{g_{m1}v_i}{2}=g_{m1}v_i,\qquad G_m=\frac{i_{o,\text{sc}}}{v_i}\approx g_{m1}=0.913\ \mathrm{mA/V}.
$$

抬高 $M_1$ 栅压会使注入输出端的净电流增大，因此电压增益 $v_o/v_i$ 为正（同相）。

### 第 3 步 — 输出电阻

令 $v_i=0$（两输入栅极接交流地），在输出端施加测试电压 $v_t$，求流入输出端的测试电流 $i_t$。

- 因 $M_4$ 源极接交流地，$M_4$ 自身的输出电阻直接从输出端向上吸取 $v_t/r_{o4}$ 的电流。
- 向 $M_2$ 漏极看入时，$M_2$ 受到 $M_1$ 源极输入电阻 $R_{s1}=(r_{o1}+R_{D1})/(1+g_{m1}r_{o1})\approx 1/g_{m1}$ 的源极负反馈，其中 $R_{D1}=(1/g_{m3})\|r_{o3}\approx 1/g_{m3}\ll r_{o1}$ 是二极管连接的 $M_3$ 的等效阻抗。由于 $M_1$ 与 $M_2$ 匹配（$g_{m1}=g_{m2}$，$r_{o1}=r_{o2}$），向 $M_2$ 漏极看入的电阻为
  $$
  R_{d2}=r_{o2}+(1+g_{m2}r_{o2})R_{s1}=2r_{o2}+R_{D1}\approx 2r_{o2},
  $$
  故有电流 $i_{d2}=v_t/(2r_{o2}+R_{D1})\approx v_t/(2r_{o2})$ 向下流入 $M_2$ 漏极。
- 由于理想尾电流源对交流开路，$i_{d1}=-i_{d2}$：这部分电流 $i_{d2}$ 经 $M_1$ 向上流入 $M_3$ 漏极，减小了 $M_3$ 向下的电流，并使电流镜栅极节点电压升高 $v_x=i_{d2}R_{D1}\approx i_{d2}/g_{m3}$。
- $M_4$ 栅压升高 $v_x$ 会使其向下的输出电流减小 $g_{m4}v_x=\frac{g_{m3}}{g_{m3}+g_{o3}}i_{d2}\approx i_{d2}$，等效于通过 $M_4$ 从输出端向上**吸出**一份约等于 $i_{d2}$ 的交流电流（在测试电流中与 $i_{d2}$ 同向相加而非抵消）。

对离开输出端的三路电流应用 KCL：

$$
i_t=\frac{v_t}{r_{o4}}+i_{d2}+g_{m4}v_x\approx\frac{v_t}{r_{o4}}+2i_{d2}\approx\frac{v_t}{r_{o4}}+\frac{v_t}{r_{o2}},
$$

因此 $M_2$ 与电流镜路径等效贡献 $r_{o2}$，与 $r_{o4}$ 并联：

$$
R_o\approx r_{o2}\,\|\,r_{o4}=190\ \mathrm{k\Omega}\,\|\,320\ \mathrm{k\Omega}=119.2\ \mathrm{k\Omega}\approx 119\ \mathrm{k\Omega}.
$$

### 第 4 步 — 电压增益与精确节点验证

代入未舍入的 $G_m\approx g_{m1}=0.9127\ \mathrm{mA/V}$ 和 $R_o\approx 119.2\ \mathrm{k\Omega}$：

$$
\frac{v_o}{v_i}=G_mR_o\approx(0.9127\ \mathrm{mA/V})(119.2\ \mathrm{k\Omega})=+108.8\approx +109.
$$

（若使用题给舍入值 $k'_n=127\ \mu\mathrm{A/V^2}$ 与 $\lambda_n=0.105\ \mathrm{V^{-1}}$，得 $R_o=119.4\ \mathrm{k\Omega}$ 和 $v_o/v_i=+109.1\approx +109$。）

对三节点小信号电路（$v_s$、$v_x$、$v_o$，记 $g_{o2}=1/r_{o2}$、$g_{o4}=1/r_{o4}$）做精确节点 KCL 求解，得

$$
R_o=(r_{o2}\,\|\,r_{o4})\!\left(1+\frac{1}{2(g_{m3}+g_{o4})r_{o2}}\right)=119.5\ \mathrm{k\Omega},\qquad
\frac{v_o}{v_i}=g_{m1}(r_{o2}\,\|\,r_{o4})\,\frac{1+\frac{1}{2g_{m3}r_{o4}}}{1+\frac{1}{g_{m3}r_{o4}}}=+108.6,
$$

验证了手算近似误差在 0.3% 以内。
