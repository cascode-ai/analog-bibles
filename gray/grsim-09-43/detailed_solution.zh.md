# 详细步骤 - grsim-09-43

在单位增益跟随器中，整个环路都经过从输出端到 $M_1$ 栅极的连线。在此处断开，输出端是返回侧，$M_1$ 的栅极是被驱动侧。对闭合电路做两次交流仿真，分别得到 $\mathscr{R}'_i$（向连接点注入测试电流）和 $\mathscr{R}'_v$（串联测试电压），两者都不改变直流工作点。把它们作为复数组合，就得到回归比 $\mathscr{R}(j\omega)$，由此得到单位增益频率和稳定裕度。运放的手算估计用于核对。

### 第 1 步 — 预期的回归比

由于反馈系数为 1，跟随器的回归比等于运放的开环增益。采用该运放的器件参数（$L_{\text{eff}}=6.4\ \mu$m，$g_{m1}=97\ \mu$A/V，$g_{m6}=194\ \mu$A/V，$R_1=2.13\ \mathrm{M\Omega}$，$R_2=1.07\ \mathrm{M\Omega}$）：

$$
\mathscr{R}_0=g_{m1}R_1\,g_{m6}R_2\approx4.3\times10^{4},\qquad f_{p1}\approx\frac{1}{2\pi g_{m6}R_2R_1C_c}\approx72\ \mathrm{Hz},\qquad f_u\approx\frac{g_{m1}}{2\pi C_c}=3.1\ \mathrm{MHz}.
$$

在 $f_{p1}$ 与 $f_u$ 之间，幅值按 $f_u/f$ 下降：1 kHz 时约 3100，100 kHz 时约 31，相位接近 −90°。$M_9$ 消除了右半平面零点，所以 $f_u$ 以上只有非主极点增加相位滞后。这些极点来自第二级/输出极点（由 $g_{m6}$ 配合 $C_c$、$C_{gs6}$ 及含 $M_1$ 栅极负载的输出节点电容决定）、$M_3$–$M_4$ 的电流镜节点、差分对尾节点，以及 $M_9$ 的沟道电容与其电阻。

### 第 2 步 — 两种注入

采用 [图 1] 运放的自包含 level-1 网表，使用有效沟长（$L_{\text{eff}} = 6.4\ \mu\mathrm{m}$，$\lambda_n = 0.2/6.4 = 0.03125\ \mathrm{V^{-1}}$，$\lambda_p = 0.1/6.4 = 0.015625\ \mathrm{V^{-1}}$；由 $N_A = 10^{15}\ \mathrm{cm^{-3}}$ 得 $\gamma_n = 0.21\ \mathrm{V^{1/2}}$、$2\phi_{fn} = 0.58\ \mathrm{V}$，由 $N_D = 10^{16}\ \mathrm{cm^{-3}}$ 得 $\gamma_p = 0.67\ \mathrm{V^{1/2}}$、$2\phi_{fp} = 0.70\ \mathrm{V}$；栅交叠电容 $0.35\ \mathrm{fF/\mu m}$；题目未给出结面积与结电容参数，因此只有栅极电容和交叠电容）。$M_9$ 按手算 $R_Z = 1/g_{m6,\text{手算}} \approx 5.15\ \mathrm{k\Omega}$ 取有效尺寸 $4/10.3\ \mu\mathrm{m}$，栅极接 +5 V，仿真中导通电阻为 5.13 kΩ。输入端（$M_2$ 的栅极）交流接地。

```spice
* grsim-09-43 injections at X (return side o, driven side inp = gate of M1)
.model nm nmos level=1 kp=60.4u vto=0.7 lambda=0.03125 gamma=0.21 phi=0.58 tox=40n
+ cgso=0.35n cgdo=0.35n
.model pm pmos level=1 kp=30.2u vto=-0.7 lambda=0.015625 gamma=0.67 phi=0.70 tox=40n
+ cgso=0.35n cgdo=0.35n
VDD vdd 0 5
VSS vss 0 -5
IB g8 vss 20u
M8 g8 g8 vdd vdd pm w=100u l=6.4u
M5 s g8 vdd vdd pm w=100u l=6.4u
M7 o g8 vdd vdd pm w=100u l=6.4u
M1 d1 inp s vdd pm w=100u l=6.4u
M2 d2 inn s vdd pm w=100u l=6.4u
M3 d1 d1 vss vss nm w=50u l=6.4u
M4 d2 d1 vss vss nm w=50u l=6.4u
M6 o d2 vss vss nm w=100u l=6.4u
M9 d2 vdd z vss nm w=4u l=10.3u
CC z o 5p
Vin inn 0 dc 0
Vt inp o dc 0 ac 0
It 0 o dc 0 ac 1
.ac dec 100 10 10g
* run 1 (It ac 1, Vt ac 0):  i_d = -i(Vt),  i_m = i_d - 1,  R'_i = -i_m/i_d
* run 2 (It ac 0, Vt ac 1):  R'_v = -v(o)/v(inp)
.end
```

在电流注入仿真中，测试电流 $i_t=1$ 流入 $X$（节点 `o`）。流入被驱动侧的电流经过 0 V 源 `Vt`：$i_d=-i(V_t)$。从返回侧流来的电流为 $i_m=i_d-i_t$。在电压注入仿真中，`Vt` 串联接入，其 + 端在被驱动侧，所以 $v_d=v(\text{inp})$，$v_m=v(\text{o})$。

### 第 3 步 — (a) 四个频率处的数值

在每个频率处，把两个复数比值按下式组合：

$$
\mathscr{R}=\left[\frac{1}{1+\mathscr{R}'_i}+\frac{1}{1+\mathscr{R}'_v}\right]^{-1}-1 .
$$

| $f$ | $\mathscr{R}'_i$ | $\mathscr{R}'_v$ | $\mathscr{R}$ | $\lvert\mathscr{R}\rvert$ | $\angle\mathscr{R}$ |
|---|---|---|---|---|---|
| 1 kHz | $-3.2\times10^{6}-j3.4\times10^{7}$ | $192-j3222$ | $192-j3222$ | 3228（70.2 dB） | −86.6° |
| 100 kHz | $-3.5\times10^{4}-j4712$ | $-0.046-j32.34$ | $-0.075-j32.33$ | 32.3（30.2 dB） | −90.1° |
| 10 MHz | $-2.82-j10.55$ | $-0.053-j0.216$ | $-0.085-j0.298$ | 0.309（−10.2 dB） | −105.9° |
| 1 GHz | $0.353-j0.120$ | $2.53+j0.877$ | $-0.00035+j0.00134$ | 0.0014（−57.2 dB） | −255.5° |

在 1 kHz 和 100 kHz 处，$|\mathscr{R}'_i|\gg|\mathscr{R}'_v|$，所以 $\mathscr{R}\approx\mathscr{R}'_v$。被驱动侧（MOS 栅极）的阻抗远高于返回侧（运放输出端），这正是电压注入准确的条件。在 1 GHz 处两个比值单独都不接近 $\mathscr{R}$：$M_1$ 的栅极电容使被驱动侧的阻抗与输出阻抗相当，只有复数组合才能给出正确结果。只组合幅值是错误的。

### 第 4 步 — (b) 幅值、相位与裕度

![回归比幅值（dB）随对数频率（10 Hz 至 10 GHz）的变化：低频 94.6 dB，主极点约 62 Hz，以 −20 dB/十倍频下降，在 3.22 MHz 处穿过 0 dB，相位达到 −180° 处为 −36.5 dB](/q/grsim-09-43/solution-magnitude.zh.svg)

![回归比相位随对数频率的变化：约 1 kHz 至 1 MHz 接近 −90°，3.22 MHz 单位增益频率处为 −95.4°，120 MHz 处达到 −180°，高频趋于 −270°](/q/grsim-09-43/solution-phase.zh.svg)

| 量 | 手算 | ngspice |
|---|---|---|
| 低频 $\mathscr{R}_0$ | $4.3\times10^{4}$（92.7 dB） | $5.36\times10^{4}$（94.6 dB） |
| 主极点 | 72 Hz | 62 Hz |
| 单位增益频率 | 3.1 MHz | 3.22 MHz |
| $f_u$ 处相位 | — | −95.4° |
| 相位裕度 | 75–85° | 84.6° |
| −180° 对应的频率 | 几十 MHz | 120 MHz |
| 增益裕度 | 几十 dB | 36.5 dB |

回归比在其单位增益频率之前及之后相当一段范围内都表现为单极点系统。从 1 kHz 到 3 MHz，相位与 −90° 的偏差不超过 6°，因此相位裕度很大。仿真增益和 $f_u$ 略高，来自 level-1 模型的电流比标称值高几个百分点。（注：表中 $5.36\times10^{4}$ / 94.6 dB 取自 10 Hz 扫描起点；直流极限 $f\to0$ 下 $\mathscr{R}_0 = 5.43\times10^{4}$ / 94.7 dB、真实 −3 dB 主极点为 59.5 Hz；在每十倍频 100 点网格间插值得到的 −180° 穿越频率为 119.3 MHz、增益裕度 36.4 dB，网格点上为 120 MHz / 36.5 dB。）10 MHz 处的相位滞后不大（−106°），原因有二：没有结面积时非主极点远高于 10 MHz（相位直到 120 MHz 才达到 −180°）；$M_9$ 的电阻（5.13 kΩ）略大于 $1/g_{m6}$（仿真中为 4.65 kΩ），使补偿零点移到左半平面（约 −45 MHz 处），带来相位超前。若将 $M_9$ 调至匹配仿真 $1/g_{m6} = 4.65\ \mathrm{k\Omega}$（$W/L_{\text{eff}} = 4/9.35\ \mu\mathrm{m}$），则 10 MHz 处变为 $0.305\angle{-114.2^\circ}$、$\mathrm{PM} = 81.9^\circ$、−180° 移至 65 MHz（$\mathrm{GM} = 31.8\ \mathrm{dB}$）；若进一步计入典型漏/源结电容（如扩散区长度 2–9 µm），非主极点进一步降低，10 MHz 相位变为 −113° 至 −126°，−180° 降至 30–56 MHz，增益裕度降至 24–31 dB。
