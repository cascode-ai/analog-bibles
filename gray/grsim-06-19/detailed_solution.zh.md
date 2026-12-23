# 详细步骤 - grsim-06-19

先确定 [图 2] 中每个偏置电压跟随哪一条电源轨。再利用 [图 1] 所示折叠式共源共栅运放在两输入接交流地且理想匹配时的精确左右对称性，把输出 $v_o$ 直接表为电流镜输入节点 $v_m$，并将小信号扰动 $v_{dd}$ 和 $v_{ss}$ 传递到输出。最后用无负载的晶体管级 ngspice 仿真同时验证一阶结论（$A^+ \approx +1$、$A^- \approx 0$）以及二阶残余项。

### 第 1 步 — 各偏置电压跟随哪条电源轨

由于 $I_{BIAS}$ 是与电源无关的理想电流源，二极管连接的叠层 $M_{101}$–$M_{102}$ 中的电流严格恒定（对 $v_{dd}$ 和 $v_{ss}$ 均无交流电流）。

- **$V_{BIAS1}$：** $V_{BIAS1}$ 是二极管连接管 $M_{102}$ 的栅/漏极，位于 $V_{DD}$ 之下固定的一个 $V_{SG102}$ 处，因此
  $$v_{b1} = v_{dd} \quad (v_{ss} = 0), \qquad v_{b1} = 0 \quad (v_{dd} = 0) .$$
  于是运放尾电流管 $M_5$ 对两路电源均保持 $v_{sg5} = 0$，仅通过有限输出电阻 $r_{o5}$ 与 $v_{dd}$ 耦合。
- **$V_{BIAS2}$ 与 $V_{BIAS3}$：** 共源共栅 p 沟道复制支路 $M_{103}$–$M_{104}$ 与 $M_{109}$–$M_{108}$ 的输出电阻极高，$R_{cas,104} \approx g_{m104}r_{o104}r_{o103}$、$R_{cas,108} \approx g_{m108}r_{o108}r_{o109}$，因此其输出电流在 $O((v_{dd}-v_{ss})/R_{cas})$ 精度内保持恒定。由于 $V_{BIAS2}$（$V_{GS105}$ 加 $M_{106}$ 的线性区压降 $V_{DS106}$）和 $V_{BIAS3}$（$V_{GS107}$）均产生于参考 $-V_{SS}$ 的低阻 NMOS 负载上，二者紧密跟随 $v_{ss}$ 而几乎不受 $v_{dd}$ 影响：
  $$\frac{v_{b3}}{v_{ss}} \approx 1 - \frac{1}{g_{m107}R_{cas,108}}, \qquad \frac{v_{b3}}{v_{dd}} \approx \frac{1}{g_{m107}R_{cas,108}} ,$$
  $V_{BIAS2}$ 也有类似的 $O(1/(g_m r_o)^2)$ 偏差。

### 第 2 步 — 半电路对称性与负电源增益（$A^-$）

在运放两个输入端均接小信号地（$v_{inp} = v_{inm} = 0$）且匹配理想（$M_1 = M_2$、$M_{11} = M_{12}$、$M_{1A} = M_{2A}$、$M_3 = M_4$、$M_{3A} = M_{4A}$）的条件下，$V_{DD}$ 或 $-V_{SS}$ 上的任意小信号扰动对左右半电路完全对称。验证对称解 $v_{f2} = v_{f1}$、$v_{d4} = v_{g3}$ 与 $v_o = v_m$（$m$ 为电流镜输入节点，即 $M_{3A}$ 的漏/栅极）：每一对匹配晶体管承受完全相同的端电压（即使计入衬偏效应，体端连接亦完全相同），因而流过相同的小信号电流，满足全部节点 KCL。

由输出节点 KCL 也可直接得到同一结论。令 $R_{up} \approx g_{m4A}r_{o4A}r_{o4}$ 为向上看入共源共栅电流镜输出端的电阻，$R_{down} \approx g_{m2A}r_{o2A}(r_{o2}\parallel r_{o12})$ 为向下看入 $M_{2A}$ 的电阻。将两支共源共栅管的对称共模漏电流写作 $i_{d1A} = i_{cm} + (v_m - v_{ss})/R_{down}$ 与 $i_{d2A} = i_{cm} + (v_o - v_{ss})/R_{down}$，并注意到当 $v_o = v_m$ 时电流镜精确复制 $i_{d1A}$、输出电阻为 $R_{up}$：

$$
\left(i_{cm} + \frac{v_m - v_{ss}}{R_{down}}\right) + \frac{v_m - v_o}{R_{up}} = i_{cm} + \frac{v_o - v_{ss}}{R_{down}}
\;\Longrightarrow\; (v_m - v_o)\!\left(\frac{1}{R_{down}} + \frac{1}{R_{up}}\right) = 0
\;\Longrightarrow\; v_o = v_m .
$$

由于 $v_m$ 经二极管连接叠层 $M_3$–$M_{3A}$ 接至 $V_{DD}$，其小信号输入电阻为 $R_{\mathrm{mirror,in}} = (g_{m3}+g_{ds3})^{-1} + (g_{m3A}+g_{ds3A})^{-1} \approx 1/g_{m3} + 1/g_{m3A}$（$M_3$、$M_{3A}$ 相同时为 $2/g_{m3}$），对任一电源激励均有

$$
v_o = v_m = v_{dd} - i_{d1A}\, R_{\mathrm{mirror,in}} ,
$$

其中 $i_{d1A}$ 为由节点 $m$ 向下流入 $M_{1A}$ 的小信号漏电流。

现施加 $v_{ss}$ 并令 $v_{dd} = 0$：

1. **折叠节点：** $M_{11}$、$M_{12}$ 的源极与栅极以及 $M_{1A}$、$M_{2A}$ 的栅极共同移动 $v_{ss}$，因此折叠节点跟随 $v_{ss}$。但由于 $v_m \approx 0$，$M_{1A}$ 承受 $v_{ds1A} \approx -v_{ss}$，其源极必须比 $v_{ss}$ 略低以维持电流平衡：
   $$v_{f1} - v_{ss} \approx -\frac{v_{ss}}{g_{m1A}r_{o1A}} .$$
2. **输入对与尾电流源 $M_5$：** 输入对公共源极节点（`cs`）**并非**交流地，而是由高阻抗尾电流源 $M_5$（$r_{o5}$）偏置。当两折叠节点共同抬升 $v_{ss}$ 时，$M_1$、$M_2$ 的漏极调制 $v_{ss}/r_{o1}$ 使节点 `cs` 浮升 $v_{cs} \approx v_{ss}/(g_{m1}r_{o1})$，从而用 $g_{m1}v_{cs}$ 抵消 $v_{ss}/r_{o1}$；只有由此引起并流经 $r_{o5}$ 的尾电流变化才会改变 $I_{SD1}$ 和 $I_{SD2}$：
   $$\Delta i_{sd1} = \Delta i_{sd2} = -\frac{v_{cs}}{2r_{o5}} \approx -\frac{v_{ss}}{2g_{m1}r_{o1}r_{o5}} .$$
3. **底部电流沉 $M_{11}$、$M_{12}$：** 有两项 $O(1/(g_m r_o)^2)$ 效应使 $I_{D11}$ 减小：
   - 折叠节点滞后 $v_{f1} - v_{ss}$ 作用在 $r_{o11}$ 上，产生 $\Delta i_{d11,\mathrm{ro}} \approx -v_{ss}/(g_{m1A}r_{o1A}r_{o11})$；
   - $V_{BIAS3}$ 偏置支路 $M_{109}/M_{108}$ 的有限共源共栅输出电阻 $R_{cas,108}$ 使流入 $M_{107}$ 的电流减小 $v_{ss}/R_{cas,108}$，按镜比 $K = (W/L)_{11}/(W/L)_{107}$ 复制到 $M_{11}$，产生 $\Delta i_{d11,\mathrm{bias}} \approx -K\,v_{ss}/(g_{m108}r_{o108}r_{o109})$（$V_{BIAS2}$ 的同类滞后经 $M_{1A}$ 缓冲到 $f_1$ 再作用在 $r_{o11}$ 上，仅属 $O(1/(g_m r_o)^3)$ 高阶项）。

将 $i_{d1A} = \Delta i_{d11} - \Delta i_{sd1}$ 代入 $v_o = v_m = -i_{d1A}R_{\mathrm{mirror,in}}$（取 $R_{\mathrm{mirror,in}} \approx 2/g_{m3}$），得：

$$
A^- = \frac{v_o}{v_{ss}} \approx \frac{2}{g_{m3}}\left(\frac{K}{g_{m108}r_{o108}r_{o109}} + \frac{1}{g_{m1A}r_{o1A}r_{o11}} - \frac{1}{2g_{m1}r_{o1}r_{o5}}\right) \sim O\!\left(\frac{1}{(g_m r_o)^2}\right) \approx 0 .
$$

（若把偏置电路替换为跟随对应电源轨的理想电压源，则第一项消失，$A^-$ 仍为 $O(1/(g_m r_o)^2)$，且当尾电流项大于 $M_{11}$ 项时改变符号。）

### 第 3 步 — 正电源增益（$A^+$）与 PSRR

现施加 $v_{dd}$ 并令 $v_{ss} = 0$：

- **尾电流耦合：** $v_{b1} = v_{dd}$（$v_{sg5} = 0$），且节点 `cs` 被 $M_1$、$M_2$ 的 $1/(2g_{m1})$ 低阻钳制在近似交流地，因此尾电流增加 $\Delta i_{sd5} \approx v_{dd}/r_{o5}$ 并在 $M_1$ 与 $M_2$ 之间平分：$\Delta i_{sd1} = \Delta i_{sd2} \approx +v_{dd}/(2r_{o5})$。
- **折叠节点与电流镜跟随：** 由于 $v_{b2}, v_{b3} \sim O(1/(g_m r_o)^2)\,v_{dd} \approx 0$，$M_{11}$ 与 $M_{12}$ 电流近乎不变。在两折叠节点处 $I_{D1A} = I_{D11} - I_{SD1}$，因此两支共源共栅管电流均减小：
  $$i_{d1A} = i_{d2A} \approx -\frac{v_{dd}}{2r_{o5}} .$$
  （漏压调制项 $+v_m/R_{down}$ 因 $2r_{o5}/R_{down} \sim 1/(g_m r_o)$ 而小两个数量级。）
- **输出电压：** 如第 2 步所证，共模电流 $i_{d1A} = i_{d2A}$ 在输出端差分 KCL 中抵消（不会被 $R_o$ 放大），同时强制 $v_o = v_m$。由于 $i_{d1A} < 0$ 略微减小了 $M_3$ 与 $M_{3A}$ 的 $V_{SG}$ 压降，$v_m$（从而 $v_o$）会略微**高于** $v_{dd}$：

$$
A^+ = \frac{v_o}{v_{dd}} = \frac{v_m}{v_{dd}} \approx 1 + \frac{1}{2r_{o5}}\left(\frac{1}{g_{m3}} + \frac{1}{g_{m3A}}\right) = 1 + \frac{1}{g_{m3}r_{o5}} \approx +1 .
$$

运放开环差模增益为 $A_{dm} \approx g_{m1}R_o$（$R_o = R_{up} \parallel R_{down}$），因此

$$
PSRR^+ = \frac{A_{dm}}{A^+} \approx A_{dm} , \qquad PSRR^- = \frac{A_{dm}}{|A^-|} \gg A_{dm} .
$$

### 第 4 步 — SPICE 模型与工作点验证

选取 $\pm 2.5\text{ V}$ 电源及 Level-1 MOSFET 模型：$k_n' = 194\ \mu\mathrm{A/V^2}$，$k_p' = 64.7\ \mu\mathrm{A/V^2}$，$V_{tn} = 0.6\text{ V}$，$V_{tp} = -0.8\text{ V}$，$L = 0.82\ \mu\mathrm{m}$，$\lambda_n = 0.024\ \mathrm{V^{-1}}$，$\lambda_p = 0.049\ \mathrm{V^{-1}}$，$I_{BIAS} = 100\ \mu\mathrm{A}$。宽度选取使所有饱和器件在 $|I_{D5}| = I_{D11} = I_{D12} = 200\ \mu\mathrm{A}$（$K = 2$）、其余支路 $100\ \mu\mathrm{A}$ 下满足 $|V_{ov}| \approx 0.2\text{ V}$。令线性区器件 $M_{106}$ 的压降为 $V_{DS106} = 0.30\text{ V}$，此时 $V_{GS106} - V_{tn} = V_{DS106} + V_{ov105} = 0.50\text{ V}$，故

$$
\left(\frac{W}{L}\right)_{106} = \frac{I_{BIAS}}{k_n'\left[(V_{GS106}-V_{tn})V_{DS106} - \tfrac{1}{2}V_{DS106}^2\right]} \approx \frac{100}{194\times 0.105} \approx 4.91 \;\Rightarrow\; W_{106} = 4.03\ \mu\mathrm{m} .
$$

折叠节点由此位于 $-V_{SS}$ 之上约 $0.31\text{ V}$，使 $M_{11}$、$M_{12}$ 相对 $V_{DSAT} \approx 0.20\text{ V}$ 留有 $0.11\text{ V}$ 饱和裕度。

```spice
* grsim-06-19 folded cascode op amp and bias circuit
.model nm nmos level=1 kp=194u  vto=0.6  lambda=0.024
.model pm pmos level=1 kp=64.7u vto=-0.8 lambda=0.049
VDD vdd 0 dc 2.5  ac 1
VSS vss 0 dc -2.5 ac 0
IB   n101 vss 100u
M102 b1   b1   vdd  vdd pm w=63.4u  l=0.82u
M101 n101 n101 b1   vdd pm w=63.4u  l=0.82u
M103 n103 b1   vdd  vdd pm w=63.4u  l=0.82u
M104 b2   n101 n103 vdd pm w=63.4u  l=0.82u
M105 b2   b2   n106 vss nm w=21.2u  l=0.82u
M106 n106 b2   vss  vss nm w=4.03u  l=0.82u
M109 n109 b1   vdd  vdd pm w=63.4u  l=0.82u
M108 b3   n101 n109 vdd pm w=63.4u  l=0.82u
M107 b3   b3   vss  vss nm w=21.2u  l=0.82u
M5  cs  b1  vdd vdd pm w=126.8u l=0.82u
M1  f1  inp cs  vdd pm w=63.4u  l=0.82u
M2  f2  inm cs  vdd pm w=63.4u  l=0.82u
M11 f1  b3  vss vss nm w=42.3u  l=0.82u
M12 f2  b3  vss vss nm w=42.3u  l=0.82u
M1A m   b2  f1  vss nm w=21.2u  l=0.82u
M2A out b2  f2  vss nm w=21.2u  l=0.82u
M3  g3  g3  vdd vdd pm w=63.4u  l=0.82u
M3A m   m   g3  vdd pm w=63.4u  l=0.82u
M4  d4  g3  vdd vdd pm w=63.4u  l=0.82u
M4A out m   d4  vdd pm w=63.4u  l=0.82u
Vp  inp 0 dc 0.51483
Lf  out inm 100G
Cf  inm cm 1
Vcm cm 0 0.51483
.ac lin 1 1 1
.end
```

$100\text{ GH}$ / $1\text{ F}$ 反馈网络在直流下闭合环路（$L_f$ 直流压降为零），在 $1\text{ Hz}$ 下感抗 $|j\omega L_f| \approx 628\ \mathrm{G\Omega} \gg R_o \approx 25\ \mathrm{M\Omega}$，既保证 $M_2$ 栅极为交流地，又完全不会给高阻输出节点带来负载效应（若改用 $1\ \mathrm{G\Omega}$ 反馈电阻，会与 $R_o \approx 25\ \mathrm{M\Omega}$ 并联而引入约 $2.5\%$ 的分压误差）。`.op` 检查确认仅 $M_{106}$ 处于线性区（$V_{DS106} = 0.300\text{ V} < V_{DSAT106} = 0.497\text{ V}$），其余 19 只晶体管均可靠饱和（$|V_{DS}| - |V_{DSAT}| \ge 0.109\text{ V}$）。

### 第 5 步 — 手算与 SPICE 仿真对比

将输入直流电平设为 $0.51483\text{ V}$，使输出与电流镜输入节点精确对齐（$V_o = V_m = 0.51483\text{ V}$），两半电路直流工作点完全一致（在理想匹配下，去掉 $L_f$/$C_f$ 并将两输入端开环接同一直流电压也会自动满足 $V_o = V_m$ 且给出相同的交流增益）。另以 `Vp = Vcm = 0` 进行第二次仿真，将输出偏置在 $0\text{ V}$，以考察系统性漏压不对称的影响。

采用标称教材参数（$100\ \mu\mathrm{A}$ 支路 $g_m = 2I_D/|V_{ov}| = 1.0\text{ mS}$，$r_{on} = 417\ \mathrm{k\Omega}$ / $208\ \mathrm{k\Omega}$，$r_{op} = 204\ \mathrm{k\Omega}$ / $102\ \mathrm{k\Omega}$）时，手算公式给出 $R_{down} = 43.0\ \mathrm{M\Omega}$、$R_{up} = 41.6\ \mathrm{M\Omega}$、$R_o = 21.1\ \mathrm{M\Omega}$、$A_{dm} \approx g_{m1}R_o = 2.11\times 10^4$、$A^+ \approx 1 + 1/(g_{m3}r_{o5}) = +1.010$ 以及 $A^- \approx +7.1\times 10^{-5}$。若代入仿真 `.op` 提取的实际 Level-1 小信号参数（因 $g_{ds} = \lambda I_D/(1+\lambda |V_{DS}|)$ 且 $g_m \propto \sqrt{1+\lambda |V_{DS}|}$，使 $R_o$ 升至 $25.3\ \mathrm{M\Omega}$、$g_{m1}$ 升至 $1.09\text{ mS}$），各项解析公式与 ngspice 的偏差均小于 $1\%$：

| 量 | 手算（标称 $|V_{ov}|=0.2\text{ V}$） | 手算（代入 `.op` $g_m, r_o$） | ngspice，$v_o = v_m$ | ngspice，$v_o = 0$ |
|---|---|---|---|---|
| $A_{dm}$ | $2.11\times 10^4$ | $2.75\times 10^4$ | $2.76\times 10^4$ | $2.82\times 10^4$ |
| $A^+ = v_o/v_{dd}$ | $+1.010$ | $+1.009$ | $+1.009$ | $+0.969$ |
| $A^- = v_o/v_{ss}$ | $+7.1\times 10^{-5}$ | $+5.7\times 10^{-5}$ | $+5.6\times 10^{-5}$ | $+0.025$ |

直流工作点匹配（$v_o = v_m$）时，ngspice 同时证实了一阶结论与二阶解析式：输出以略高于 $1$ 的增益跟随 $V_{DD}$（$A^+ = +1.009$，$PSRR^+ = 2.73\times 10^4 \approx 89\text{ dB}$，几乎等于 $A_{dm}$），而对 $-V_{SS}$ 高度抑制（$A^- = +5.6\times 10^{-5}$，$PSRR^- = 4.9\times 10^8 \approx 174\text{ dB}$）。将偏置电路替换为跟随对应电源轨的理想电压源后，$A^+$ 基本不变（$+1.009$），$A^-$ 则变为 $-1.5\times 10^{-5}$，与第 2 步解析式去掉偏置支路项 $K/(g_{m108}r_{o108}r_{o109})$ 后的预测值（$-1.5\times 10^{-5}$）直接吻合。

当输出被置于 $0\text{ V}$（与 $V_m = 0.520\text{ V}$ 相差 $0.52\text{ V}$）时，$M_{2A}$、$M_{4A}$ 的漏源电压不再等于其配对管 $M_{1A}$、$M_{3A}$，导致 Level-1 模型下的 $g_m$ 与 $r_o$ 出现约 $1\%$ 的失配。经高输出电阻 $R_o \approx 26\ \mathrm{M\Omega}$ 放大后，这种系统性不对称使 $A^-$ 升至 $+0.025$（$PSRR^- \approx 121\text{ dB}$）、$A^+$ 降至 $+0.969$，但依然保持 $A^+ \approx +1$ 且 $|A^-| \ll 1$。
