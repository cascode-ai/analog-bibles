# 详细步骤 - G210

采用零值时间常数法（ZVTC，$f_{-3\text{dB}} \approx 1/(2\pi T_0)$，其中 $T_0 = \sum_k C_k R_{k0}$，$R_{k0}$ 为令 $v_i = 0$ 且其余电容开路时电容 $C_k$ 两端看到的等效电阻）分析计入泄放电阻 $R_B$ 的达林顿级。加入 $R_B$ 使 $I_{C1}$ 提高到 $50\ \mu$A（$g_{m1}$ 和 $C_{\pi1}$ 增大、$r_{\pi1}$ 减小），同时在中间节点 $e_1$ 处与 $r_{\pi2}$ 并联到交流地。电路的三个小信号节点为 $b_1$（$Q_1$ 基极）、$e_1$（$Q_1$ 发射极 / $Q_2$ 基极）以及 $c$（公共集电极输出）。

### 第 1 步 — 小信号参数、电容与低频增益

已知 $V_T = 26$ mV、$\beta = 100$、$I_{C1} = 50\ \mu$A、$I_{C2} = 1$ mA：

$$
g_{m1}=\frac{I_{C1}}{V_T}=\frac{50\ \mu\mathrm A}{26\ \mathrm{mV}}=1.923\ \mathrm{mA/V},\qquad r_{\pi1}=\frac{\beta}{g_{m1}}=52\ \mathrm{k\Omega},
$$

$$
g_{m2}=\frac{I_{C2}}{V_T}=\frac{1\ \mathrm{mA}}{26\ \mathrm{mV}}=38.46\ \mathrm{mA/V},\qquad r_{\pi2}=\frac{\beta}{g_{m2}}=2.6\ \mathrm{k\Omega},
$$

$$
R_{E1}\equiv r_{\pi2}\parallel R_B=2.6\ \mathrm{k\Omega}\parallel 15\ \mathrm{k\Omega}=2.216\ \mathrm{k\Omega}\approx 2.22\ \mathrm{k\Omega}.
$$

由 $I_C = 1$ mA（即 $Q_2$ 偏置点）处的 $\omega_T = 2\pi f_T = g_m/(C_\pi + C_\mu)$ 得

$$
C_{\pi2}+C_\mu=\frac{g_{m2}}{2\pi f_T}=\frac{38.46\ \mathrm{mA/V}}{2\pi(500\ \mathrm{MHz})}=12.24\ \mathrm{pF}\implies C_{\pi2}=12.24\ \mathrm{pF}-0.4\ \mathrm{pF}=11.84\ \mathrm{pF},
$$

$$
\tau_F=\frac{C_{\pi2}-C_{je}}{g_{m2}}=\frac{(11.84-2)\ \mathrm{pF}}{38.46\ \mathrm{mA/V}}=255.9\ \mathrm{ps}\approx 256\ \mathrm{ps},
$$

$$
C_{\pi1}=\tau_Fg_{m1}+C_{je}=(255.9\ \mathrm{ps})(1.923\ \mathrm{mA/V})+2\ \mathrm{pF}=2.49\ \mathrm{pF}.
$$

从 $Q_1$ 基极看入的输入电阻为

$$
R_i=r_{\pi1}+(\beta+1)R_{E1}=52\ \mathrm{k\Omega}+101(2.216\ \mathrm{k\Omega})=275.8\ \mathrm{k\Omega}.
$$

发射极电流 $i_{e1}=(\beta+1)i_{b1}$ 在 $r_{\pi2}$ 与 $R_B$ 之间分流，故 $i_{b2}=(\beta+1)\dfrac{R_B}{R_B+r_{\pi2}}i_{b1}=101\cdot\dfrac{15}{17.6}\,i_{b1}=86.08\,i_{b1}$。由于两管集电极共同连至节点 $c$ 且 $r_o=\infty$，总短路输出电流为

$$
i_o=i_{c1}+i_{c2}=\beta i_{b1}+\beta i_{b2}=(100+8608)\,i_{b1}=8708\,i_{b1},
$$

代入 $i_{b1}=v_i/(R_S+R_i)=v_i/375.8\ \mathrm{k\Omega}$，得低频电压增益

$$
A_{v0}=\frac{v_o}{v_i}=-\frac{8708\,R_L}{R_S+R_i}=-\frac{8708\times 3\ \mathrm{k\Omega}}{100\ \mathrm{k\Omega}+275.8\ \mathrm{k\Omega}}=-69.5.
$$

### 第 2 步 — 零值电阻

令 $v_i = 0$，依次求各电容两端看到的电阻（中间计算保留未舍入精度）：

- $C_{\pi1}$（$b_1$ 到 $e_1$）：$r_{\pi1}$ 直接跨接在 $b_1$–$e_1$ 两端，并与经 $R_S$ 和 $R_{E1}$ 的外部通路并联。向外部通路注入从 $b_1$ 流入、$e_1$ 流出的测试电流 $i_{\text{ext}}$，则 $v_{b1}=i_{\text{ext}}R_S$；对节点 $e_1$ 列 KCL（$r_{o1}=\infty$ 时 $g_{m1}v_{\pi1}$ 亦流入 $e_1$）得 $v_{e1}=(g_{m1}v_{\pi1}-i_{\text{ext}})R_{E1}$，于是 $v_{\pi1}=v_{b1}-v_{e1}=i_{\text{ext}}(R_S+R_{E1})-g_{m1}R_{E1}v_{\pi1}$，即 $v_{\pi1}/i_{\text{ext}}=(R_S+R_{E1})/(1+g_{m1}R_{E1})$，故
$$
R_{\pi1}=r_{\pi1}\parallel\frac{R_S+R_{E1}}{1+g_{m1}R_{E1}}=52\ \mathrm{k\Omega}\parallel\frac{102.2\ \mathrm{k\Omega}}{5.261}=52\ \mathrm{k\Omega}\parallel 19.43\ \mathrm{k\Omega}=14.1\ \mathrm{k\Omega}.
$$
- $C_{\mu1}$（$b_1$ 到 $c$）：因 $r_{o1}=r_{o2}=\infty$，电路从 $b_1$ 到 $c$ 为单向网络，$b_1$ 处电阻 $R_A=R_S\parallel R_i=100\ \mathrm{k\Omega}\parallel 275.8\ \mathrm{k\Omega}=73.4\ \mathrm{k\Omega}$，$c$ 处输出电阻 $R_L=3\ \mathrm{k\Omega}$，复合跨导 $G_m=i_o/v_{b1}=8708/R_i=31.6$ mA/V（且 $G_mR_LR_A=|A_{v0}|R_S=6.95$ MΩ），故
$$
R_{\mu1}=R_A+R_L+G_mR_LR_A=73.4\ \mathrm{k\Omega}+3\ \mathrm{k\Omega}+6.95\ \mathrm{M\Omega}=7.03\ \mathrm{M\Omega}.
$$
- $C_{\pi2}$（$e_1$ 到地）：令 $v_i=0$ 时从 $Q_1$ 发射极向上看入的电阻为 $(R_S+r_{\pi1})/(\beta+1)=152\ \mathrm{k\Omega}/101=1.505\ \mathrm{k\Omega}\approx 1.50\ \mathrm{k\Omega}$，与 $R_{E1}=r_{\pi2}\parallel R_B=2.216\ \mathrm{k\Omega}$ 并联得
$$
R_{\pi2}=r_{\pi2}\parallel R_B\parallel\frac{R_S+r_{\pi1}}{\beta+1}=2.216\ \mathrm{k\Omega}\parallel 1.505\ \mathrm{k\Omega}=896\ \Omega.
$$
- $C_{\mu2}$（$e_1$ 到 $c$）：从 $e_1$ 到 $c$ 同样为单向通路（$r_{o1}=r_{o2}=\infty$），$e_1$ 处电阻为 $R_{\pi2}=896\ \Omega$，$c$ 处电阻为 $R_L=3\ \mathrm{k\Omega}$。在 $e_1$ 施加电压 $v_{e1}$ 时，$Q_2$ 从输出节点 $c$ 抽取电流 $g_{m2}v_{e1}$，同时 $v_{e1}$ 反向驱动 $Q_1$ 发射极使 $i_{b1}=-v_{e1}/(R_S+r_{\pi1})$，从而 $Q_1$ 集电极电流 $\beta i_{b1}=-\beta v_{e1}/(R_S+r_{\pi1})$ 在公共集电极节点与 $i_{c2}$ 方向相反。因此 $e_1$ 到 $c$ 的净短路跨导为 $G_m'=g_{m2}-\beta/(R_S+r_{\pi1})=38.46-0.66=37.80$ mA/V，故
$$
R_{\mu2}=R_{\pi2}+R_L+G_m'R_LR_{\pi2}=(0.90+3.00+101.64)\ \mathrm{k\Omega}=105.5\ \mathrm{k\Omega}\ (\approx 106\ \mathrm{k\Omega}).
$$
- $C_{cs1}$、$C_{cs2}$（$c$ 到交流地）：由于 $r_{o1}=r_{o2}=\infty$，两个集电极-衬底电容看到的电阻各自为 $R_L=3$ kΩ。

### 第 3 步 — 时间常数之和

| 电容 | 数值 | 电阻 | 时间常数 |
|---|---|---|---|
| $C_{\pi1}$ | 2.49 pF | 14.1 kΩ | 35.2 ns |
| $C_{\mu1}$ | 0.4 pF | 7.03 MΩ | 2811 ns |
| $C_{\pi2}$ | 11.84 pF | 896 Ω | 10.6 ns |
| $C_{\mu2}$ | 0.4 pF | 105.5 kΩ | 42.2 ns |
| $C_{cs1}$, $C_{cs2}$ | 各 1 pF | 3 kΩ | 各 3 ns |

$$
T_0=(35.2+2811+10.6+42.2+3+3)\ \mathrm{ns}=2905\ \mathrm{ns},\qquad
f_{-3\text{dB}}\approx\frac{1}{2\pi T_0}=54.8\ \mathrm{kHz}.
$$

精确节点分析同样给出 $54.85\ \mathrm{kHz}\approx 54.8\ \mathrm{kHz}$（存在一个位于 $-54.85$ kHz 的明显主实极点以及一对位于 $-89.2\pm j12.8$ MHz 附近的高频复共轭极点），印证了 $C_{\mu1}$ 形成明显的主极点。不接 $R_B$ 时（$I_{C1}\approx 10\ \mu$A），较大的 $r_{\pi1}=260\ \mathrm{k\Omega}$ 使低频增益降为 $-49.1$，对应 $R_{\mu1}\approx 5.0\ \mathrm{M\Omega}$、$f_{-3\text{dB}}\approx 73$ kHz；加入泄放电阻后增益提高到 $-69.5$，随之增大了 $C_{\mu1}$ 的密勒倍增，因此带宽从约 73 kHz 降到 55 kHz。
