# 参考答案 - G045

## 参考答案

源极恒定抽流 $I=10\ \mu\mathrm A$（$V_G=0$，$V_B=-1.5\ \mathrm V$，$V_t=0.6\ \mathrm V$，初值 $V_S=V_D=+1.5\ \mathrm V$），放电经历三个连续阶段。

模型与工艺参数（长沟道平方律，$\gamma=0$、$\lambda=0$，主图取恒定外寄生电容，采用 Gray 第 2 章标准 NMOS 工艺参数）：
- $C_{jA}=0.2\ \mathrm{fF/\mu m^2}$、$C_{jsw}=1.2\ \mathrm{fF/\mu m}$、$c_{ov}=0.35\ \mathrm{fF/\mu m}$、$k'=194\ \mu\mathrm{A/V^2}$、$L_D=0.09\ \mu\mathrm m$，以及用于下述 Meyer 校核的 $t_{ox}=8\ \mathrm{nm}$（$C_{ox}\approx4.32\ \mathrm{fF/\mu m^2}$）。
- 由图 2.74（$W=10\ \mu\mathrm m$、$L=1\ \mu\mathrm m$、$A=10\ \mu\mathrm m^2$、$P=12\ \mu\mathrm m$）：

$$C_S=C_D=C_{jA}A+C_{jsw}P+c_{ov}W=19.9\ \mathrm{fF},\qquad \beta=k'\frac{W}{L-2L_D}=2.366\ \mathrm{mA/V^2},\qquad \alpha=\frac{I}{C_S}=0.5025\ \mathrm{V/ns}.$$

| 阶段 | 时间区间 | $V_S(t)$ | $V_D(t)$ |
| --- | --- | --- | --- |
| 截止区 | $0\le t\le 4.179\ \mathrm{ns}$ | $1.5\ \mathrm V-\alpha t$，降至 $-0.6\ \mathrm V$ | 保持 $+1.5\ \mathrm V$ |
| 饱和区 | $4.179\text{–}8.541\ \mathrm{ns}$ | 平滑趋近 $-(V_t+\sqrt{2I/\beta})=-0.692\ \mathrm V$ | 以 $-0.5025\ \mathrm{V/ns}$ 降至 $V_D=-0.6\ \mathrm V$ |
| 线性区 | $8.541\text{–}11.945\ \mathrm{ns}$ | 紧贴 $V_D$ 下方降至 $-1.50235\ \mathrm V$ | 两者以 $-I/(C_S+C_D)=-0.251\ \mathrm{V/ns}$ 同降至 $-1.5\ \mathrm V$ |

终点 $t_f\approx11.945\ \mathrm{ns}$ 附近沟道电流 $I_D\approx I/2$，故 $V_{DS}\approx I/[2\beta(-V_S-V_t)]\approx2.35\ \mathrm{mV}$。

电容模型条件校核（题面未要求忽略本征栅沟道电容）：
- 计入 Meyer 本征电容（$W L_{\mathrm{eff}} C_{ox}\approx35.4\ \mathrm{fF}$，饱和区 $C_{gsi}=\frac{2}{3}W L_{\mathrm{eff}} C_{ox}$，线性区 $C_{gsi}+C_{gdi}=W L_{\mathrm{eff}} C_{ox}$）：波形形状与 $t_1=4.179\ \mathrm{ns}$ 不变，$t_2\approx8.76\ \mathrm{ns}$，线性区斜率 $-I/75.2\ \mathrm{fF}\approx-0.133\ \mathrm{V/ns}$，终点 $t_f\approx15.1\ \mathrm{ns}$。
- 仅计结电容（每节点 $16.4\ \mathrm{fF}$）：斜率 $-0.61$ 与 $-0.305\ \mathrm{V/ns}$，终点约 $9.8\ \mathrm{ns}$。

![恒定电容模型下的源极和漏极电压波形](/q/G045/solution-waveforms.zh.svg)

## 评分说明

先评波形形状和电平，再评时间。+2：①源极线性下降，漏极保持 +1.5 V，直到 $V_S\approx-0.6\ \mathrm V$；②随后源极保持约 −0.6 至 −0.7 V，漏极在相等节点电容下以近似相同速率下降至约 −0.6 V；③最后两者一起以较慢速率（约为原速率的一半或更小）下降至 −1.5 V；斜率、时间与所声明电容一致（结束时间 9–16 ns）。

+1：三阶段形状正确，但时间误差 >40%，或采用不同周长约定得到电容，或把阶段 3 画成与阶段 1–2 相同斜率。

0：阶段 1–2 正确，但阶段 3 错误或缺失。

−2（将以下错误断言为事实）：阶段 1 漏极已变化、源极独自继续降至 −1.5 V 而漏极保持不变、将晶体管视为在 $t=0$ 已导通，或画出源极电压上升。
