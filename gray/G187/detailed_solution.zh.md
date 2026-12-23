# 详细步骤 - G187

先对一般的源电阻推导一次输出阻抗：用测试电压 $v_x$ 驱动集电极（$v_i=0$），再分别代入 $R_S=0$ 和 $R_S=\infty$。$v_i=0$ 时，$R_S+r_b$ 与 $r_\pi$ 并联在内部基极 $b'$ 与地之间；$C_\mu$ 连接 $b'$ 与集电极，受控源 $g_m$ 也作用在集电极。由于 $r_o=\infty$、$C_{cs}=0$，只有这些通路。

### 第 1 步 — 小信号参数

$$
g_m=\frac{I_C}{V_T}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=19.2\ \mathrm{mA/V},\qquad
r_\pi=\frac{\beta}{g_m}=10.4\ \mathrm{k\Omega},
$$

由 $\omega_T=g_m/(C_\pi+C_\mu)=2\pi(500\ \mathrm{MHz})$ 得 $C_\pi+C_\mu=6.12$ pF，故 $C_\pi=5.82$ pF。

### 第 2 步 — 一般输出阻抗与等效电路

令 $R=(R_S+r_b)\parallel r_\pi$，$Z_1=R\parallel(1/sC_\pi)$。在集电极施加测试电压 $v_x$，经 $C_\mu$ 与 $Z_1$ 分压在 $b'$ 处得到 $v_1=v_x\,sC_\mu Z_1/(1+sC_\mu Z_1)$；集电极测试电流为 $i_x=i_\mu+g_mv_1=v_1/Z_1+g_mv_1$。因此

$$
Y_o=\frac{sC_\mu(1+g_mZ_1)}{1+sC_\mu Z_1},\qquad
Z_o(s)=\frac{1+sR(C_\pi+C_\mu)}{sC_\mu\,(1+g_mR+sRC_\pi)}=\frac{1+s/\omega_z}{sC_{\mathrm{lf}}\,(1+s/\omega_p)} ,
$$

其中低频电容 $C_{\mathrm{lf}}=C_\mu(1+g_mR)$（经密勒倍增的 $C_\mu$），零点为 $\omega_z=1/[R(C_\pi+C_\mu)]$，极点为 $\omega_p=(1+g_mR)/(RC_\pi)$。

将其拆分为 $Y_o=sC_\mu\bigl[\tfrac{C_\pi}{C_\pi+C_\mu}+\tfrac{1+g_mR-C_\pi/(C_\pi+C_\mu)}{1+sR(C_\pi+C_\mu)}\bigr]$，可见 $Z_o$ 恰好是电容 $C_\infty$ 与串联 $R_x$–$C_x$ 支路的并联（Foster II 型）：

$$
C_\infty=\frac{C_\mu C_\pi}{C_\pi+C_\mu}=0.285\ \mathrm{pF},\qquad
C_x=C_\mu\Bigl[1+g_mR-\frac{C_\pi}{C_\pi+C_\mu}\Bigr]=C_{\mathrm{lf}}-C_\infty,\qquad
R_x=\frac{R(C_\pi+C_\mu)}{C_x}.
$$

<!-- diagram: diagram-01.cir -->

集电极节点经 $C_\infty$ 接地，同时并联一条由 $R_x$ 与 $C_x$ 串联的支路接地。频率高于 $\omega_z=1/(R_x C_x)$ 时，$R_x$–$C_x$ 支路呈电阻性（$R_x$），但 $C_\infty$ 仍并联在端口上；因此 $|Z_o|$ 在 $\omega_z$ 与 $\omega_p$ 之间的波特中频渐近值为

$$
R_{\mathrm{mid}}=\frac{1}{\omega_z C_{\mathrm{lf}}}=\frac{R(C_\pi+C_\mu)}{C_\mu(1+g_mR)}=R_x\frac{C_x}{C_x+C_\infty}=\frac{g_mR}{1+g_mR}\frac{C_\pi+C_\mu}{g_mC_\mu}.
$$

可见当 $g_mR\gg1$（$C_\infty\ll C_x$）时，$R_{\mathrm{mid}}\approx R_x\approx(C_\pi+C_\mu)/(g_mC_\mu)=1.06\ \mathrm{k\Omega}$；但当 $g_mR$ 为中等值时，$C_\infty$ 的分流作用会使 $R_{\mathrm{mid}}$ 明显低于 $R_x$。（等价地，对 $Z_o(s)$ 作 Foster I 型部分分式展开，可得 $C_{\mathrm{lf}}$ 与 $R_p\parallel C_p$ 串联，其中 $R_p=R_{\mathrm{mid}}\,C_x/(C_x+C_\infty)$、$C_p=C_\infty(C_x+C_\infty)/C_x$。）极点 $\omega_p$ 在两种情况下都高于 500 MHz，两种情况之间只有 $R$ 不同。

### 第 3 步 — 情况 (1)：$R_S=0$

$R=r_b\parallel r_\pi=300\ \Omega\parallel10.4\ \mathrm{k\Omega}=292\ \Omega$，$g_mR=5.61$：

$$
C_{\mathrm{lf}}=C_\mu(1+g_mR)=(0.3\ \mathrm{pF})(6.61)=1.98\ \mathrm{pF},\qquad C_x=1.70\ \mathrm{pF},\qquad R_x=1.05\ \mathrm{k\Omega},
$$

零点位于 $\omega_z=1/[(292\ \Omega)(6.12\ \mathrm{pF})]=5.60\times10^8$ rad/s（$f_z=89.2$ MHz），极点位于 $\omega_p=3.89\times10^9$ rad/s（$f_p=620$ MHz）。由于 $g_mR=5.61$ 为中等值（$C_\infty$ 占 $C_{\mathrm{lf}}$ 的 14.4%，且 $f_p/f_z=6.95$），零极点之间的波特中频渐近值为 $R_{\mathrm{mid}}=1/(\omega_z C_{\mathrm{lf}})=900\ \Omega$（比 $R_x=1.05\ \mathrm{k\Omega}$ 低 15%）。等价的 Foster I 型电路为 $C_{\mathrm{lf}}=1.98$ pF 与 $R_p=771\ \Omega\parallel C_p=0.333$ pF 串联。

### 第 4 步 — 情况 (2)：$R_S=\infty$

$R=r_\pi=10.4$ kΩ，$g_mR=\beta=200$：

$$
C_{\mathrm{lf}}=C_\mu(1+\beta)=(0.3\ \mathrm{pF})(201)=60.3\ \mathrm{pF},\qquad C_x=60.0\ \mathrm{pF},\qquad R_x=1.06\ \mathrm{k\Omega},
$$

零点位于 $\omega_z=1/[r_\pi(C_\pi+C_\mu)]=1.57\times10^7$ rad/s（$f_z=2.50$ MHz），极点位于 $\omega_p=(1+\beta)/(r_\pi C_\pi)=3.32\times10^9$ rad/s（$f_p=528$ MHz）。此时 $g_mR=200\gg1$（$C_\infty/C_{\mathrm{lf}}=0.47\%$，$f_p/f_z=211$），波特中频平台 $R_{\mathrm{mid}}=1.056\ \mathrm{k\Omega}\approx1.06\ \mathrm{k\Omega}$ 与 $R_x$ 几乎重合（Foster I 型为 $R_p=1.05\ \mathrm{k\Omega}\parallel C_p=0.287$ pF）。

### 第 5 步 — 幅值曲线

| $f$ | 1 kHz | 100 kHz | 1 MHz | 10 MHz | 100 MHz |
|---|---|---|---|---|---|
| $\lvert Z_o\rvert$，$R_S=0$ | 80.3 MΩ | 803 kΩ | 80.3 kΩ | 8.08 kΩ | 1.19 kΩ |
| $\lvert Z_o\rvert$，$R_S=\infty$ | 2.64 MΩ | 26.4 kΩ | 2.84 kΩ | 1.09 kΩ | 1.04 kΩ |

例如 $R_S=0$、1 kHz 时，$|Z_o|\approx1/[2\pi(1\ \mathrm{kHz})(1.98\ \mathrm{pF})]=80.3$ MΩ（以未舍入中间值计算）。

![RS = 0 与 RS = ∞ 时的输出阻抗幅值：分别对应 1.98 pF 和 60.3 pF 的电容性直线，在 89 MHz 和 2.5 MHz 附近转折；RS = ∞ 曲线趋于 1.06 kΩ 平台，RS = 0 曲线在 100 MHz 处为 1.19 kΩ](/q/G187/solution-curves.zh.svg)

两条曲线在低频都以 −20 dB/十倍频下降。$R_S=\infty$ 时 $C_\mu$ 被完整的 $\beta$ 倍增（60.3 pF），曲线在约 2.50 MHz 处转折，进入宽阔的 $R_{\mathrm{mid}}\approx1.06$ kΩ 平台（10 MHz 处 1.09 kΩ，100 MHz 处 1.04 kΩ）。$R_S=0$ 时密勒电容小 30 倍（1.98 pF），曲线高出 30 倍，直到 $f_z=89.2$ MHz 附近才开始弯折（100 MHz 处为 1.19 kΩ）；虽然其 Foster II 型支路电阻 $R_x=1.05$ kΩ 几乎相同，但 $C_\infty$ 使 89 MHz 以上的波特中频渐近值降至 $900\ \Omega$，因此它并不会在 1.06 kΩ 处变平。由于 $r_o=\infty$，两种情况在低频都没有电阻性的上限。
