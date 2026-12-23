# 详细步骤 - grsim-11-05

把每个噪声源看作独立的谱密度，各自经过自身的传递函数折算到输出端，再按功率相加。输入参考（input-referred）值等于同一频率下的输出总噪声除以从 $v_i$ 起的电压增益的平方。在 1 GHz 处 $R_S$–$C_{gs}$ 低通网络起作用：它会衰减输入信号 $v_i$ 及 $R_S$ 在栅极处的噪声，而 MOSFET 沟道噪声（漏极热噪声与闪烁噪声）和 $R_L$ 噪声直接出现在输出端。最后用 ngspice 的 `.noise` 分析核对手算结果。

### 第 1 步 — 偏置点、增益与栅极电容

在饱和区（$X_d = 0 \Rightarrow \lambda = 0$，$r_o = \infty$），平方律 $I_D=\tfrac12k'(W/L)V_{ov}^2$ 给出

$$
V_{ov}=\sqrt{\frac{2I_D}{k'(W/L)}}=\sqrt{\frac{2(100\ \mu\mathrm A)}{(194\ \mu\mathrm{A/V^2})(100)}}=0.1015\ \mathrm V,
\qquad g_m=\sqrt{2k'(W/L)I_D}=1.970\ \mathrm{mS}.
$$

栅极无电流，低频电压增益为 $|A_v|=g_mR_L=19.70$，故 $A_v^2=388.0$。由于 $L_d = 0$，无交叠电容（$C_{gd}=0$），唯一保留的电容为

$$
C_{gs}=\tfrac23WLC_{ox}=\tfrac23(100\ \mu\mathrm m^2)(4.31\ \mathrm{fF/\mu m^2})=0.2873\ \mathrm{pF}.
$$

SPICE 网表需在与 $v_i$ 串联处加入 $V_t+V_{ov}=0.701535$ V 的栅极直流偏置，并给 $R_L$ 接入 $V_{DD}=5$ V 电源；二者都是交流地，且 $V_{DS}=5\ \mathrm V-(100\ \mu\mathrm A)(10\ \mathrm{k\Omega})=4.0\ \mathrm V\gg V_{ov}$，保证晶体管深处于饱和区。

### 第 2 步 — 各噪声源的谱密度

取 $4kT=1.66\times10^{-20}$ V·C，四个噪声源分别为：

$$
\begin{aligned}
\frac{\overline{v_{RS}^2}}{\Delta f}&=4kTR_S=1.66\times10^{-15}\ \mathrm{V^2/Hz},\\
\frac{\overline{i_d^2}}{\Delta f}&=4kT\tfrac23g_m=2.180\times10^{-23}\ \mathrm{A^2/Hz}
\;\Rightarrow\;\frac{\overline{i_d^2}}{g_m^2\Delta f}=\frac{4kT\cdot\tfrac23}{g_m}=5.62\times10^{-18}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_f^2}}{\Delta f}&=\frac{K_f}{WLC_{ox}f}=\frac{3\times10^{-24}\ \mathrm{F\,V^2}}{(100\ \mu\mathrm m^2)(4.31\ \mathrm{fF/\mu m^2})f}=\frac{6.96\times10^{-12}\ \mathrm{V^2}}{f}
\;\Rightarrow\;\frac{\overline{i_{d,f}^2}}{\Delta f}=g_m^2\frac{\overline{v_f^2}}{\Delta f},\\
\frac{\overline{v_{RL}^2}}{\Delta f}&=4kTR_L=1.66\times10^{-16}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

其中 $\overline{v_{RL}^2}/\Delta f$ 直接位于输出端；低频下折算到输入端为 $1.66\times10^{-16}/388.0=4.28\times10^{-19}$ V²/Hz。

### 第 3 步 — 到输出端的传递函数

$v_i$ 和 $v_{RS}$ 经由 $R_S$ 与 $C_{gs}$ 构成的分压网络到达栅极：

$$
H(j\omega)=\frac{1}{1+j\omega R_SC_{gs}},\qquad
f_p=\frac{1}{2\pi R_SC_{gs}}=\frac{1}{2\pi(100\ \mathrm{k\Omega})(0.2873\ \mathrm{pF})}=5.539\ \mathrm{MHz}.
$$

从物理机理（以及 SPICE 模型）来看，MOSFET 的两种沟道噪声——漏极热噪声 $\overline{i_d^2}$ 和源于界面载流子俘获的闪烁噪声 $\overline{i_{d,f}^2}=g_m^2\overline{v_f^2}$——都表现为直接流入 $R_L$ 的漏源噪声电流源，而 $R_L$ 自身的噪声本来就在输出端。这三项均不受 $R_S$–$C_{gs}$ 滤波，且因 $C_{gd}=0$ 输出节点没有极点。因此

$$
\frac{\overline{v_o^2}}{\Delta f}=|H|^2g_m^2R_L^2(4kTR_S)+g_m^2R_L^2\frac{K_f}{WLC_{ox}f}+4kT\tfrac23g_mR_L^2+4kTR_L,
$$

$$
\frac{\overline{v_{i,eq}^2}}{\Delta f}=\frac{\overline{v_o^2}/\Delta f}{|H|^2g_m^2R_L^2}
=4kTR_S+\frac{1}{|H|^2}\left(\frac{K_f}{WLC_{ox}f}+\frac{4kT\cdot\tfrac23}{g_m}+\frac{4kT}{g_m^2R_L}\right).
$$

（若把 $\overline{v_f^2}$ 视为串联在栅极外部引线上的独立电压源且忽略其相关输入噪声电流 $j\omega C_{gs}v_f$，则闪烁噪声项也会乘以 $|H|^2$；如下所验，两种处理在三个频点上取三位有效数字时结果完全相同，因为 10 Hz 与 100 kHz 处 $|H|^2\approx1$，而在 1 GHz 处即使不滤波，闪烁噪声也比漏极热噪声低三个数量级。）

在 10 Hz 处 $|H|^2=1.000$；在 100 kHz 处 $|H|^2=0.9997\approx1$；在 1 GHz 处 $|H|^2=1/[1+(10^9/5.539\times10^6)^2]=3.068\times10^{-5}$。

### 第 4 步 — 10 Hz 与 100 kHz 的点频值

10 Hz 时闪烁噪声项为 $6.96\times10^{-13}$ V²/Hz，约为 $R_S$ 项的 420 倍，闪烁噪声占主导：

$$
\frac{\overline{v_{i,eq}^2}}{\Delta f}=6.96\times10^{-13}+1.66\times10^{-15}+5.62\times10^{-18}+4.28\times10^{-19}=6.98\times10^{-13}\ \mathrm{V^2/Hz}\quad(0.84\ \mu\mathrm{V/\sqrt{Hz}}),
$$

此时 $|H|^2=1$，输出为 $388.0\times(6.977\times10^{-13})=2.71\times10^{-10}$ V²/Hz（$16.5\ \mu\mathrm{V/\sqrt{Hz}}$）。

100 kHz 时闪烁噪声项降到 $6.96\times10^{-17}$ V²/Hz，$R_S$ 占主导：

$$
\frac{\overline{v_{i,eq}^2}}{\Delta f}=1.66\times10^{-15}+6.96\times10^{-17}+5.62\times10^{-18}+4.28\times10^{-19}=1.74\times10^{-15}\ \mathrm{V^2/Hz}\quad(42\ \mathrm{nV/\sqrt{Hz}}),
$$

输出为 $|H|^2A_v^2(\overline{v_{i,eq}^2}/\Delta f)=0.9997\times388.0\times(1.736\times10^{-15})=6.73\times10^{-13}$ V²/Hz（$0.82\ \mu\mathrm{V/\sqrt{Hz}}$）。

### 第 5 步 — 1 GHz 的点频值

远高于 $f_p$ 时，$C_{gs}$ 将 $v_i$ 和 $v_{RS}$ 在栅极处短路，而沟道噪声与 $R_L$ 噪声直接出现在输出端。各输出噪声谱密度分量为（依次为漏极热噪声、$R_L$、$R_S$ 与闪烁噪声）：

$$
\begin{aligned}
\frac{\overline{v_{o,d}^2}}{\Delta f}&=4kT\tfrac23g_mR_L^2=2.18\times10^{-15}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_{o,RL}^2}}{\Delta f}&=4kTR_L=1.66\times10^{-16}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_{o,RS}^2}}{\Delta f}&=|H|^2A_v^2(4kTR_S)=(3.068\times10^{-5})(388.0)(1.66\times10^{-15})=1.98\times10^{-17}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_{o,f}^2}}{\Delta f}&=A_v^2\frac{K_f}{WLC_{ox}f}=(388.0)(6.96\times10^{-21})=2.70\times10^{-18}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

四项相加得 $\overline{v_o^2}/\Delta f=2.37\times10^{-15}$ V²/Hz（$49\ \mathrm{nV/\sqrt{Hz}}$），以漏极热噪声为主（闪烁噪声仅占约 $0.1\%$）。电压增益幅值降为 $|H|g_mR_L=\sqrt{3.068\times10^{-5}\cdot388.0}=0.1091$，因此输入参考噪声升高到

$$
\frac{\overline{v_{i,eq}^2}}{\Delta f}=\frac{2.368\times10^{-15}}{0.1091^2}=1.99\times10^{-13}\ \mathrm{V^2/Hz}\quad(0.45\ \mu\mathrm{V/\sqrt{Hz}}).
$$

若忽略 $C_{gs}$，1 GHz 的结果将与去掉闪烁噪声项的 100 kHz 相同：输入 $1.67\times10^{-15}$ V²/Hz，输出 $6.46\times10^{-13}$ V²/Hz。

### 第 6 步 — SPICE 验证

网表采用 level-1 NMOS：$V_{TO}=0.6$ V，$K_P=194\ \mu$A/V²，$t_{ox}=80$ Å，$\lambda=0$，无交叠电容和结电容（因此饱和区 $C_{gs}=\tfrac23WLC_{ox}$ 且 $C_{gd}=0$）。同时设置 `.options tnom=27.4333` 与 `.temp 27.4333`，使 $4kT=1.66\times10^{-20}$ V·C 且避免 $V_{TO}$ 和 $K_P$ 发生温漂。

关于闪烁噪声，level-1 MOSFET 支持多种 `NLEV` 约定：
- HSPICE/ngspice-46 默认形式（`nlev=2`）的漏极闪烁噪声电流谱密度为 $\overline{i_{d,1/f}^2}/\Delta f=\mathrm{KF}\,g_m^2/(WLC_{ox}f^{\mathrm{AF}})$，直接对应题给栅极参考公式，取 `af=1`（此处为频率指数）和 `kf=3e-24` 即可。
- 经典 SPICE2 形式（`nlev=0`）为 $\overline{i_{d,1/f}^2}/\Delta f=\mathrm{KF}\,I_D^{\mathrm{AF}}/(C_{ox}L^2f)$；令其等于 $g_m^2K_f/(WLC_{ox}f)=2k'K_fI_D/(C_{ox}L^2f)$，得 `af=1`、`kf=2k'K_f=1.164e-27`。

在 ngspice-46 中已验证，`nlev=2 kf=3e-24 af=1`（如下网表）与 `nlev=0 kf=1.164e-27 af=1` 给出的噪声谱密度在六位有效数字内完全一致。

```spice
* grsim-11-05 CS amplifier noise
VDD vdd 0 5
RL vdd out 10k
VI in 0 dc 0 ac 1
VB g1 in dc 0.701535
RS g1 g 100k
M1 out g 0 0 nm W=100u L=1u
.model nm nmos level=1 vto=0.6 kp=194u tox=80e-10 lambda=0 nlev=2 kf=3e-24 af=1
.options tnom=27.4333
.temp 27.4333
.noise v(out) VI dec 1 10 1e9
.end
```

工作点为 $I_D=100.0\ \mu$A，$g_m=1.970$ mS，$C_{gs}=0.2878$ pF，$C_{gd}=0$。仿真噪声谱密度（将 `inoise_spectrum` 和 `onoise_spectrum` 平方，或启用 `sqrnoise`）与手算一致：

| $f$ | 输入，手算（V²/Hz） | 输入，SPICE | 输出，手算（V²/Hz） | 输出，SPICE | 主导噪声源 |
|---|---|---|---|---|---|
| 10 Hz | $6.98\times10^{-13}$（0.84 µV/√Hz） | $6.97\times10^{-13}$ | $2.71\times10^{-10}$（16.5 µV/√Hz） | $2.70\times10^{-10}$ | 闪烁噪声 |
| 100 kHz | $1.74\times10^{-15}$（42 nV/√Hz） | $1.74\times10^{-15}$ | $6.73\times10^{-13}$（0.82 µV/√Hz） | $6.73\times10^{-13}$ | $R_S$ |
| 1 GHz | $1.99\times10^{-13}$（0.45 µV/√Hz） | $2.00\times10^{-13}$ | $2.37\times10^{-15}$（49 nV/√Hz） | $2.37\times10^{-15}$ | 漏极热噪声 |

10 Hz 处 0.15% 与 1 GHz 输入参考值 0.3% 的微小差别仅源于 ngspice 按 $C_{ox}=\varepsilon_{ox}/t_{ox}=4.316\ \mathrm{fF/\mu m^2}$ 计算，比题中取整后的 $4.31\ \mathrm{fF/\mu m^2}$ 高 0.15%（因而 10 Hz 闪烁噪声低 0.15%，1 GHz 处与 $C_{gs}^2$ 成正比的 $|H|^{-2}$ 高 0.3%）。
