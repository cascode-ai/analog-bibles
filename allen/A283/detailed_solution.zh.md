# 详细步骤 - A283

先求偏置电流，再求小信号参数，然后由两节点小信号模型（第一级输出 $V_1$ 与运放输出 $V_{out}$）求电源到输出的增益。PSRR 按教材的单位增益跟随器测量方式计算：运放接成单位增益跟随器（$v_- = v_{out}$，$v_+ = 0$），于是 $\mathrm{PSRR}=v_{\mathrm{supply}}/v_{\mathrm{out}}=(1+A_v)/A_{\mathrm{supply}}$。按题意，M5 和 M7 的偏置 $V_{GS}$ 相对 $V_{SS}$ 保持固定，所有器件均工作在饱和区；采用一阶小信号公式 $g_m=\sqrt{2K'(W/L)I_D}$ 与 $g_{ds}=\lambda I_D$。

### 第 1 步 — 偏置电流

二极管连接的 M9（PMOS，$1/1$）和 M8（NMOS，$1/1$）跨接在 $V_{DD}-V_{SS}=3\ \mathrm{V}$ 电源上并流过相同电流 $I_8$。在直流偏置方程中略去 $1+\lambda V_{DS}$ 因子，由 $V_{SG9}+V_{GS8}=3\ \mathrm{V}$ 得：

$$
0.7+\sqrt{\frac{2I_8}{50\ \mu\mathrm{A/V^2}}}+0.7+\sqrt{\frac{2I_8}{110\ \mu\mathrm{A/V^2}}}=3\ \mathrm{V}
\;\Rightarrow\;
\left(0.2000+0.1348\right)\sqrt{I_8/(\mu\mathrm{A})}=1.6\;\Rightarrow\;I_8=22.83\ \mu\mathrm{A}\approx 22.8\ \mu\mathrm{A}.
$$

（若在 M8 和 M9 中保留 $1+\lambda V_{DS}$，则 $I_8 = 24.5\ \mu$A，直流 PSRR 变化 $-6.6\%$，各极零点频率变化 $3\text{--}11\%$。）

M5（$2/1$）和 M7（$10/1$）镜像 M8（$1/1$），对称差分对平分 $I_5$：

$$
I_5 = 2I_8 = 45.7\ \mu\mathrm{A},\qquad
I_1 = I_2 = I_3 = I_4 = \frac{I_5}{2} = I_8 = 22.8\ \mu\mathrm{A},\qquad
I_6 = I_7 = 10I_8 = 228\ \mu\mathrm{A}.
$$

### 第 2 步 — 小信号参数

使用未舍入的偏置电流 $I_8 = 22.83\ \mu$A：

$$
\begin{aligned}
g_{mI} &= g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(10)(22.83\ \mu\mathrm{A})} = 224\ \mu\mathrm{S},\\
g_{mII} &= g_{m6} = \sqrt{2(50\ \mu\mathrm{A/V^2})(100)(228.3\ \mu\mathrm{A})} = 1.51\ \mathrm{mS},\\
G_I &= g_{ds2}+g_{ds4} = (0.04+0.05)(22.83\ \mu\mathrm{A}) = 2.06\ \mu\mathrm{S},\\
g_{ds6} &= (0.05)(228.3\ \mu\mathrm{A}) = 11.4\ \mu\mathrm{S},\qquad
g_{ds7} = (0.04)(228.3\ \mu\mathrm{A}) = 9.13\ \mu\mathrm{S},\qquad
G_{II} = g_{ds6}+g_{ds7} = 20.6\ \mu\mathrm{S},
\end{aligned}
$$

且 $C_{gd7}=C_{GDO}W_7=(220\ \mathrm{pF/m})(10\ \mu\mathrm{m})=2.2\ \mathrm{fF}$，$C_L = 20\ \mathrm{pF}$，开环直流增益为

$$
A_v(0) = \frac{g_{mI}g_{mII}}{G_IG_{II}} = 8.02\times 10^3\quad (78.1\ \mathrm{dB}).
$$

### 第 3 步 — 节点方程、电源增益与跟随器 PSRR

在两节点小信号模型中（忽略第一级节点电容和尾电流管电导 $g_{ds5}$），$V_{DD}$ 纹波经总电导 $G_I = g_{ds2}+g_{ds4}$ 进入节点 $V_1$（二极管连接的 M3 使电流镜节点 $V_{D1}$ 跟随 $V_{DD}$，在 $i_{d1}+i_{d2}=0$ 下电流镜与 M2 通过 $g_{ds4}$ 和 $g_{ds2}$ 将 $V_{DD}$ 耦合到 $V_1$），并经 M6 源极（$g_{mII}+g_{ds6}$）进入 $V_{out}$；在 $V_{GS7}$ 相对 $V_{SS}$ 固定时，M7 栅极跟随 $V_{SS}$，因此 $V_{SS}$ 纹波经 $g_{ds7}$ 和 $C_{gd7}$ 进入 $V_{out}$。对 $V_1$ 和 $V_{out}$ 列 KCL：

$$
\begin{aligned}
G_I(v_1 - v_{dd}) + sC_c(v_1 - v_{out}) + g_{mI}v_{in} &= 0,\\
g_{mII}(v_1 - v_{dd}) + g_{ds6}(v_{out} - v_{dd}) + (g_{ds7}+sC_{gd7})(v_{out} - v_{ss}) + sC_c(v_{out} - v_1) + sC_Lv_{out} &= 0.
\end{aligned}
$$

由于 $C_{gd7} = 2.2\ \mathrm{fF} \ll C_L = 20\ \mathrm{pF}$，在公共分母 $D(s) = G_IG_{II} + s[C_c(g_{mII}+G_I+G_{II}) + C_LG_I] + s^2C_cC_L$ 中可取 $C_L + C_{gd7} \approx C_L$。联立求解得到差模与电源传递函数：

$$
A_v=\frac{g_{mI}(g_{mII}-sC_c)}{D},\qquad
A_{dd}=\frac{G_Ig_{ds6}+sC_c(g_{mII}+g_{ds6}+G_I)}{D},\qquad
A_{ss}=\frac{(g_{ds7}+sC_{gd7})(G_I+sC_c)}{D}.
$$

在单位增益跟随器（$v_{in} = -v_{out}$）中，叠加得 $v_{out} = A_{\mathrm{supply}}v_{\mathrm{supply}} - A_vv_{out}$，故

$$
\mathrm{PSRR} = \frac{v_{\mathrm{supply}}}{v_{\mathrm{out}}} = \frac{1+A_v}{A_{\mathrm{supply}}} = \frac{D(s) + g_{mI}(g_{mII}-sC_c)}{A_{\mathrm{supply}}D(s)}.
$$

分子即为跟随器的闭环特征多项式：

$$
N(s) = D(s) + g_{mI}(g_{mII}-sC_c) = (g_{mI}g_{mII}+G_IG_{II}) + s\bigl[C_c(g_{mII}-g_{mI}+G_I+G_{II}) + C_LG_I\bigr] + s^2C_cC_L.
$$

按教材标准 PSRR 近似，先忽略 $A_v$ 的右半平面零点（$-sC_c$）以及 $G_I, G_{II} \ll g_{mII}$，可将 $N(s)$ 简化为 $g_{mI}g_{mII}\bigl(1 + s/GB + s^2/(GB\,|p_2|)\bigr)$，其中 $GB = g_{mI}/C_c$、$|p_2| = g_{mII}/C_L$；再采用教材的远距极点假设 $|p_2| \gg GB$，拆分为对应跟随器近似闭环极点的两个实零点因子：

$$
N(s) \approx g_{mI}g_{mII}\left(1+\frac{sC_c}{g_{mI}}\right)\left(1+\frac{sC_L}{g_{mII}}\right).
$$

（由于本题 $|p_2|/GB \approx 1.69$ 并不很大，$N(s)$ 的精确根实际上是一对共轭复数，见第 6 步。）

### 第 4 步 — $\mathrm{PSRR}^+$

将因式分解后的分子除以 $A_{dd}D = G_Ig_{ds6} + sC_c(g_{mII}+g_{ds6}+G_I)$，并忽略 $g_{ds6}+G_I = 13.5\ \mu\mathrm{S} \ll g_{mII} = 1.51\ \mathrm{mS}$（影响仅 $0.9\%$）：

$$
\mathrm{PSRR}^+ \approx \frac{g_{mI}g_{mII}}{G_Ig_{ds6}}\cdot\frac{(1+sC_c/g_{mI})(1+sC_L/g_{mII})}{1+s\,g_{mII}C_c/(G_Ig_{ds6})}.
$$

| 项目 | 表达式 | 数值 |
|---|---|---|
| $\mathrm{PSRR}^+(0)$ | $g_{mI}g_{mII}/(G_Ig_{ds6})$ | $1.44\times10^4$（$83.2$ dB） |
| 零点 | $-g_{mI}/C_c$ | $-4.48\times10^7$ rad/s（$-7.13$ MHz） |
| 零点 | $-g_{mII}/C_L$ | $-7.56\times10^7$ rad/s（$-12.0$ MHz） |
| 极点 | $-G_Ig_{ds6}/(g_{mII}C_c)$ | $-3.11\times10^3$ rad/s（$-494$ Hz） |

（若在分母中保留 $g_{ds6}+G_I$，该极点微调至 $-3.08\times10^3$ rad/s，即 $-490$ Hz。）

### 第 5 步 — $\mathrm{PSRR}^-$

将因式分解后的分子除以 $A_{ss}D = (g_{ds7}+sC_{gd7})(G_I+sC_c)$：

$$
\mathrm{PSRR}^- \approx \frac{g_{mI}g_{mII}}{G_Ig_{ds7}}\cdot\frac{(1+sC_c/g_{mI})(1+sC_L/g_{mII})}{(1+sC_c/G_I)(1+sC_{gd7}/g_{ds7})}.
$$

| 项目 | 表达式 | 数值 |
|---|---|---|
| $\mathrm{PSRR}^-(0)$ | $g_{mI}g_{mII}/(G_Ig_{ds7})$ | $1.80\times10^4$（$85.1$ dB） |
| 零点 | $-g_{mI}/C_c$，$-g_{mII}/C_L$ | $-4.48\times10^7$，$-7.56\times10^7$ rad/s（$-7.13$ MHz，$-12.0$ MHz） |
| 极点 | $-G_I/C_c$ | $-4.11\times10^5$ rad/s（$-65.4$ kHz） |
| 极点 | $-g_{ds7}/C_{gd7}$ | $-4.15\times10^9$ rad/s（$-661$ MHz，可忽略） |

### 第 6 步 — 关于定义与模型的说明

1. **跟随器模型的精确复数零点**：精确求解两节点分子 $D(s) + g_{mI}(g_{mII}-sC_c) = 0$，得到共轭复数零点 $(-3.29 \pm j4.80)\times10^7$ rad/s（$-5.24 \pm j7.64$ MHz），模 $\omega_n = |z| = 5.82\times10^7$ rad/s（$9.26$ MHz），阻尼比 $\zeta = 0.57$（若略去 $G_I, G_{II}$，则退化为 $s^2C_cC_L + sC_c(g_{mII}-g_{mI}) + g_{mI}g_{mII} = 0$，根为 $(-3.22 \pm j4.85)\times10^7$ rad/s，$\zeta = 0.55$）。
2. **开环 PSRR 定义**：若把 PSRR 定义为开环比值 $A_v/A_{\mathrm{supply}}$，公共分母 $D(s)$ 相消，上述两个跟随器零点被 $A_v$ 位于 $+g_{mII}/C_c = +3.02\times10^8$ rad/s（$+48.1$ MHz）的右半平面零点代替；低频值与所有极点均保持不变。
3. **尾电流管 $g_{ds5}$ 路径**：两节点模型忽略了 M5 的输出电导 $g_{ds5}$。在完整晶体管电路中，经 $g_{ds5}$ 注入的 $V_{SS}$ 纹波抬高 M1/M2 共源节点，使 $I_{D1}=I_{D2}$ 各减小 $\frac{1}{2}g_{ds5}v_{ss}$，从而将 $V_{D1}$ 和 $V_1$ 抬高 $\frac{g_{ds5}}{2g_{m3}}v_{ss}$，使 $I_{D6}$ 减小 $g_{m6}\frac{g_{ds5}}{2g_{m3}}v_{ss}$——与 M7 注入的 $+g_{ds7}v_{ss}$ 方向相反。由于本设计按比例匹配（$g_{m6}/g_{m3} = 10$ 且 $g_{ds5}/g_{ds7} = 1/5$），有 $g_{m6}g_{ds5}/(2g_{m3}) = g_{ds7}$，两者在一阶上精确抵消，因此完整分析给出的 $\mathrm{PSRR}^-(0)$ 提升至约 $110\text{--}125$ dB（按上述教材小信号参数约 $124$ dB），其低频极点下移至约 $-0.75$ 至 $-3$ kHz（按教材参数为 $-751$ Hz），而几百千赫以上的曲线不变。
4. **固定偏置假设**：在实际电路中，M9 与 M8 在 $V_{DD}-V_{SS}$ 之间构成分压，$\Delta V_{GS8}/\Delta(V_{DD}-V_{SS}) = (g_{m9}+g_{ds9})/(g_{m8}+g_{ds8}+g_{m9}+g_{ds9}) \approx 0.405$。由于电路按比例匹配（$S_6/S_4 = 2S_7/S_5$），由此引起的 M5 与 M7 镜像电流变化在输出端大部分相互抵消，这也解释了题目为何采用固定偏置电压的近似模型。
