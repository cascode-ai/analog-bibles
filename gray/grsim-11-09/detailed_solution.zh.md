# 详细步骤 - grsim-11-09

先求直流工作点并验证两只晶体管的工作区，再将每个噪声源折算到 $M_1$ 的栅极。位于 $M_1$ 源极节点的噪声源可直接经 $1/g_{m,M1}$ 折算。$Q_1$ 级视为由源极跟随器戴维南等效电路（Thevenin equivalent）驱动、带发射极负反馈（emitter degeneration）的共射级：其噪声先折算到 $Q_1$ 基极，再除以跟随器的开路增益。最后用 SPICE `.noise` 仿真核对低频手算结果，并在加入电容后求噪声加倍的频率及该频率下的等效输入噪声电流。

### 第 1 步 — 直流工作点

当 $I_{C1}=1\ \mathrm{mA}$、$\beta=100$ 时，$Q_1$ 的基极和发射极电流分别为 $I_{B1}=10\ \mu\mathrm{A}$ 和 $I_{E1}=1.01\ \mathrm{mA}$。集电极电压为 $V_{C1}=5\ \mathrm{V}-I_{C1}R_3=3.0\ \mathrm{V}$。由集电极电流指数律得

$$
V_{BE1}=\frac{kT}{q}\ln\frac{I_{C1}}{I_S}=(26\ \mathrm{mV})\ln\frac{10^{-3}}{10^{-16}}=0.778\ \mathrm{V},\qquad
V_{B1}=V_{BE1}+I_{E1}R_2=0.778+0.101=0.879\ \mathrm{V}
$$

（忽略基极电阻上 $I_{B1}r_b=1\ \mathrm{mV}$ 的压降）。由于 $V_{C1}=3.0\ \mathrm{V}>V_{B1}=0.879\ \mathrm{V}$（$V_{CE1}=2.90\ \mathrm{V}$），$Q_1$ 处于正向放大区。

$M_1$ 同时提供 $R_1$ 的电流和 $Q_1$ 的基极电流：$I_{D1}=V_{B1}/R_1+I_{B1}=2.931+0.010=2.94\ \mathrm{mA}$。假设其处于饱和区，有

$$
g_{m,M1}=\sqrt{2\mu_nC_{ox}(W/L)I_{D1}}=\sqrt{2(60\ \mu\mathrm{A/V^2})(100)(2.94\ \mathrm{mA})}=5.94\ \mathrm{mS},
\qquad V_{ov1}=\frac{2I_{D1}}{g_{m,M1}}=0.99\ \mathrm{V},
$$

输入直流电压 $V_i=V_{B1}+V_t+V_{ov1}\approx0.879+0.7+0.99=2.57\ \mathrm{V}$。因为 $V_{DS1}=5-0.879=4.12\ \mathrm{V}>V_{ov1}=0.99\ \mathrm{V}$，$M_1$ 确处于饱和区。对 $Q_1$：$g_{m,Q1}=I_{C1}/(kT/q)=38.5\ \mathrm{mS}$（$1/g_{m,Q1}=26.0\ \Omega$），$r_\pi=\beta/g_{m,Q1}=2.60\ \mathrm{k\Omega}$。

### 第 2 步 — $M_1$ 与 $R_1$ 的噪声

二者都是注入 $M_1$ 源极节点的电流源。在 $\lambda=\gamma=0$ 且低频无栅极电容时，栅压 $v_g$ 仅通过注入源极节点的电流 $g_{m,M1}v_g$ 作用于整个电路，与该节点的负载无关。因此，源极处的任意噪声电流 $i_n$ 都等效于栅极电压 $v_g=i_n/g_{m,M1}$：

$$
\begin{aligned}
M_1:&\quad \frac{4kT\cdot\tfrac23g_{m,M1}}{g_{m,M1}^2}=4kT\frac{2}{3g_{m,M1}}=4kT(112\ \Omega),\\
R_1:&\quad \frac{4kT/R_1}{g_{m,M1}^2}=4kT\frac{1}{(300\ \Omega)(5.94\ \mathrm{mS})^2}=4kT(94\ \Omega).
\end{aligned}
$$

### 第 3 步 — $Q_1$ 级在其基极处的噪声

从 $Q_1$ 基极看，源极跟随器等效为电压源 $A_fv_g$ 串联输出电阻 $R_o$：

$$
A_f=\frac{g_{m,M1}R_1}{1+g_{m,M1}R_1}=\frac{1.782}{2.782}=0.641,\qquad
R_o=R_1\parallel\frac{1}{g_{m,M1}}=108\ \Omega.
$$

令与内部基极串联的总电阻为 $R_b=R_o+r_b=208\ \Omega$。写出基极–发射极回路方程 $v=i_bR_b+v_\pi+i_eR_2$（其中 $i_b=v_\pi/r_\pi$），即可求出与 $Q_1$ 级各噪声源等效的基极串联电压：

- $r_b$ 与 $R_2$ 位于同一回路中（当输出置零 $v_o=0$ 且 $V_A=\infty$ 时，$v_\pi=0$、$i_b=i_e=0$，因此 $v_{n,R2}$ 按 1:1 直接折合至基极）：各为 $4kT(100\ \Omega)$。
- 集电极散粒噪声（shot noise）$2qI_{C1}$：要使输出电流为零需 $g_{m,Q1}v_\pi+i_c=0$，即 $v_\pi=-i_c/g_{m,Q1}$，故流入 $R_2$ 的发射极电流恰为 $i_b=-i_c/\beta$。由此得 $v_{eq}=i_c\left[\frac{1}{g_{m,Q1}}+\frac{R_b+R_2}{\beta}\right]=i_c(29.1\ \Omega)$，$\overline{v^2}/\Delta f=2qI_{C1}(29.1\ \Omega)^2=4kT(16.3\ \Omega)$（注意计入 $(R_b+R_2)/\beta$ 项后高于单纯的 $4kT/(2g_{m,Q1})=4kT(13.0\ \Omega)$）。
- 基极散粒噪声 $2qI_{B1}$：$v_o=0$ 时 $v_\pi=0$，$i_b$ 全部流过 $R_o$、$r_b$ 和 $R_2$（$R_b+R_2=308\ \Omega$），得 $\overline{v^2}/\Delta f=2qI_{B1}(308\ \Omega)^2=4kT(18.3\ \Omega)$。
- $R_3$：从基极戴维南源到集电极的反相电压增益为 $A_2=-\dfrac{\beta R_3}{R_b+r_\pi+(\beta+1)R_2}=-\dfrac{100(2\ \mathrm{k\Omega})}{12.91\ \mathrm{k\Omega}}=-15.5$，故 $4kTR_3/A_2^2=4kT(8.3\ \Omega)$。

该级在 $Q_1$ 基极处的总噪声为 $4kT(243\ \Omega)$。

### 第 4 步 — 低频等效输入噪声源

将 $Q_1$ 级噪声除以 $A_f^2=0.410$ 即折算到 $M_1$ 栅极：

| 噪声源 | $Q_1$ 基极处 | $M_1$ 栅极处 |
|---|---|---|
| $r_b$ | $4kT(100\ \Omega)$ | $4kT(244\ \Omega)$ |
| $R_2$ | $4kT(100\ \Omega)$ | $4kT(244\ \Omega)$ |
| $2qI_{C1}$ | $4kT(16.3\ \Omega)$ | $4kT(40\ \Omega)$ |
| $2qI_{B1}$ | $4kT(18.3\ \Omega)$ | $4kT(45\ \Omega)$ |
| $R_3$ | $4kT(8.3\ \Omega)$ | $4kT(20\ \Omega)$ |
| $M_1$ 沟道 | — | $4kT(112\ \Omega)$ |
| $R_1$ | — | $4kT(94\ \Omega)$ |

$$
\frac{\overline{v_i^2}}{\Delta f}=4kT(799\ \Omega)=1.33\times10^{-17}\ \mathrm{V^2/Hz}\quad(3.64\ \mathrm{nV/\sqrt{Hz}}).
$$

低频总电压增益为反相增益：$v_o/v_i=A_fA_2=-A_f|A_2|=-9.93\approx-9.9$。栅极无直流漏电流，低频下也没有电容，没有任何电流能流入栅极，故 $\overline{i_i^2}/\Delta f=0$。

### 第 5 步 — 低频 SPICE 验证

网表采用 level-1 NMOS（$K_P=60\ \mu\mathrm{A/V^2}$、$V_{TO}=0.7\ \mathrm{V}$、$\gamma=\lambda=0$；其沟道热噪声为 $4kT\tfrac23g_{m,M1}$）、按题给 `IS`、`BF`、`RB` 设置的 Gummel–Poon NPN，并设定 `.temp 27.4` 使 $4kT=1.66\times10^{-20}\ \mathrm{V\cdot C}$。将 $V_i$ 调至 $2.56435\ \mathrm{V}$ 使 $I_{C1}=1.000\ \mathrm{mA}$（$27.4^\circ\mathrm{C}$ 时 SPICE 的 $kT/q=25.90\ \mathrm{mV}$ 且计入 $I_{B1}r_b=1\ \mathrm{mV}$，故 $V_i$ 比手算值低数 mV）。求 $\overline{v_i^2}$ 时输入为理想电压源，SPICE 输出的 `inoise_spectrum` 平方即为 $\overline{v_i^2}/\Delta f$。求 $\overline{i_i^2}$ 时用交流电流源驱动栅极，直流偏置经 $1\ \mathrm{T\Omega}$ 电阻（高频时亦可用大电感）送入，SPICE 将输出噪声除以跨阻即得等效输入噪声电流。

```spice
* grsim-11-09 BiCMOS Darlington noise
VDD vdd 0 5
VI in 0 dc 2.56435 ac 1
M1 vdd in s 0 nm W=100u L=1u
R1 s 0 300
Q1 c s e qn
R2 e 0 100
R3 vdd c 2k
* for part 2: add CGS in s 150f, CSB s 0 50f, and cjc=50f mjc=0 tf=14.62p in qn
.model nm nmos level=1 vto=0.7 kp=60u lambda=0 gamma=0
.model qn npn is=1e-16 bf=100 rb=100
.temp 27.4
.noise v(c) VI dec 10 1k 100k
.end
```

仿真得 $g_{m,M1}=5.92\ \mathrm{mS}$、$g_{m,Q1}=38.61\ \mathrm{mS}$，$\overline{v_i^2}/\Delta f=1.33\times10^{-17}\ \mathrm{V^2/Hz}$（$3.65\ \mathrm{nV/\sqrt{Hz}}$）且不随频率变化，与手算一致；电流驱动仿真得到 $\overline{i_i^2}/\Delta f=1.66\times10^{-32}\ \mathrm{A^2/Hz}$，恰为 $1\ \mathrm{T\Omega}$ 偏置电阻自身的 $4kT/R$，验证了电路本身的低频输入噪声电流为零。

### 第 6 步 — 加入电容

$C_{gs}=150\ \mathrm{fF}$ 和 $C_{sb}=50\ \mathrm{fF}$ 作为外接电容加入。对 $Q_1$，在 `.model qn` 中设置 `cjc=50f mjc=0` 使 $C_\mu=50\ \mathrm{fF}$ 为恒定的集电结电容（SPICE 默认 `xcjc=1`，该电容接在内部基极与集电极之间），而 $C_\pi$ 由 SPICE 工作点 $g_{m,Q1}=38.61\ \mathrm{mS}$ 及 $f_T=10\ \mathrm{GHz}$ 求出：

$$
C_\pi=\frac{g_{m,Q1}}{2\pi f_T}-C_\mu=\frac{38.61\ \mathrm{mS}}{2\pi(10\ \mathrm{GHz})}-50\ \mathrm{fF}=0.564\ \mathrm{pF},\qquad
\mathrm{TF}=\frac{C_\pi}{g_{m,Q1}}=\frac{1}{2\pi f_T}-\frac{C_\mu}{g_{m,Q1}}=14.62\ \mathrm{ps}
$$

（若采用手算值 $g_{m,Q1}=38.5\ \mathrm{mS}$，则 $C_\pi=0.562\ \mathrm{pF}$，对应相同的 $\mathrm{TF}=14.62\ \mathrm{ps}$）。

随着频率逼近 $f_T$，$Q_1$ 的电流增益滚降，整级电压增益下降，因此后级产生的噪声——主要为集电极散粒噪声 $2qI_{C1}$（在加倍频率处约占 $\overline{v_i^2}$ 的 $70\%$）以及 $R_3$——以快速增大的系数折算到输入端。SPICE 仿真得到的输入参考电压噪声谱密度如下：

| $f$ | 0.1 GHz | 1 GHz | 3.16 GHz | 6.31 GHz | 8.34 GHz | 10 GHz |
|---|---|---|---|---|---|---|
| $\overline{v_i^2}/\Delta f$（$\mathrm{V^2/Hz}$） | $1.33\times10^{-17}$ | $1.39\times10^{-17}$ | $1.80\times10^{-17}$ | $2.43\times10^{-17}$ | $2.66\times10^{-17}$ | $2.75\times10^{-17}$ |

$\overline{v_i^2}$ 在约 $1\ \mathrm{GHz}$ 以下保持平坦，在 **$8.34\ \mathrm{GHz}$**（约 $8.3\ \mathrm{GHz}$）处达到低频值的两倍（$2\times1.329\times10^{-17}=2.66\times10^{-17}\ \mathrm{V^2/Hz}$），接近 $f_T$。（注：若遗漏 `mjc=0` 而保留 SPICE 默认的 `mjc=0.33`、`vjc=0.75 V`，则 $V_{CB}\approx2.12\ \mathrm{V}$ 会使 $C_\mu$ 降至 $32.1\ \mathrm{fF}$，加倍频率将下移至 $6.8\ \mathrm{GHz}$。）

### 第 7 步 — 该频率下的等效输入噪声电流

高频下栅极不再开路：$C_{gs}$，以及经跟随器作用的 $C_{sb}$ 和 $Q_1$ 输入电容，使输入阻抗降低，从而使各级噪声（主要仍是集电极散粒噪声，约占总量的 $68\%$）在输入端等效为流入栅极的噪声电流。电流驱动的 SPICE 仿真在 $8.34\ \mathrm{GHz}$ 处给出

$$
\frac{\overline{i_i^2}}{\Delta f}\approx4.2\times10^{-22}\ \mathrm{A^2/Hz}\quad(\approx20.5\ \mathrm{pA/\sqrt{Hz}}),
$$

它从 $8\ \mathrm{GHz}$ 处的 $3.9\times10^{-22}\ \mathrm{A^2/Hz}$ 上升到 $9\ \mathrm{GHz}$ 处的 $4.8\times10^{-22}\ \mathrm{A^2/Hz}$（若保留默认 `mjc=0.33`，则在 $6.8\ \mathrm{GHz}$ 处约为 $3.0\times10^{-22}\ \mathrm{A^2/Hz}$）。这两个高频数值都取决于仿真器对 $C_\pi$（通过 `TF`）和 $C_\mu$（恒定或压控）的建模方式，因此应在相应模型敏感度范围内理解为数量级估计。
