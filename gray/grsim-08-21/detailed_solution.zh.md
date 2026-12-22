# 详细步骤 - grsim-08-21

稳压器是一个电压串联反馈环路：分压器 $R_A$–$R_B$ 对 $V_o$ 取样，差分对 $Q_{11}$–$Q_{12}$ 把取样电压与基准 $V_R$ 比较，$Q_{12}$ 集电极处的高阻节点驱动达林顿跟随器 $Q_{14}$–$Q_{15}$，跟随器再驱动负载。先求偏置电流和 $V_R$；再计算开环增益、反馈系数和环路增益 $T$，由此得到闭环输出电阻，进而得到负载调整的变化量。最后用 ngspice 求环路增益、输出电阻以及负载调整率和线性调整率。题目没有给出外部分压电阻的数值，这里取 $R_A=3.2\ \mathrm{k\Omega}$、$R_B=6.8\ \mathrm{k\Omega}$（分压器电流 1 mA），$R_C=R_A\parallel R_B=2.176\ \mathrm{k\Omega}\approx 2.18\ \mathrm{k\Omega}$。

### 第 1 步 — 基准部分

1 mA 电流源 $I_1$ 吸收 $D_1$ 与 $R_2$ 两条支路的电流之和。由于 $Q_2$ 支路提供约 $0.34\ \mathrm{mA}$，$D_1$ 实际流过 $I_{D1}=I_1-I_{R2}\approx 0.66\ \mathrm{mA}$ 并处于反向击穿区，使 $R_2$ 下端保持在比 $V^+$ 低 $6.2\ \mathrm{V}$ 的电位。忽略基极电流时，二极管连接的 $Q_2$ 导通电流为

$$
I_{C2}=\frac{6.2\ \mathrm{V}-|V_{BE2}|}{R_1+R_2}\approx\frac{6.2-0.69}{16\ \mathrm{k\Omega}}=0.344\ \mathrm{mA}.
$$

（计入流经 $R_2$ 的 $Q_2$、$Q_3$、$Q_7$、$Q_8$ 基极电流后，$I_{C2}$ 略降至约 $0.338\ \mathrm{mA}$。）

$Q_2$ 的基极线同时驱动 $Q_3$、$Q_7$ 和 $Q_8$。$Q_3$ 的发射极电阻为 25 kΩ，只导通很小的电流，由 $I_{C3}R_3=I_{C2}R_1+V_T\ln(I_{C2}/I_{C3})$ 决定，得 $I_{C3}\approx 10.5\ \mu\mathrm{A}$（若用 $I_{C2}=0.338\ \mathrm{mA}$ 则为 $10.4\ \mu\mathrm{A}$）。该电流流入 $Q_6$，其基射电压加在 $R_8$ 上（$R_7$ 上的压降 $I_{B6}R_7\approx 3\ \mathrm{mV}$ 可忽略）。$D_2$ 叠在其上，工作电流 $I_{D2}\approx V_{BE6}/R_8 \approx 0.12\ \mathrm{mA}$，$Q_4$–$Q_5$ 对该节点进行缓冲，因此

$$
V_{BE6}=V_T\ln\frac{10.5\ \mu\mathrm{A}}{10^{-15}\ \mathrm{A}}=0.60\ \mathrm{V},\qquad V_R=6.2\ \mathrm{V}+V_{BE6}=6.80\ \mathrm{V}.
$$

于是分压器必须满足 $R_B/(R_A+R_B)=6.80/10=0.68$，所选数值满足这一要求。

### 第 2 步 — 误差放大器与输出偏置

- **$Q_7$、$Q_8$** 的发射极电阻为 1 kΩ，是 $R_1$ 的两倍，所以 $|V_{BE}|$ 相等时各流过 $I_{C2}/2=0.172\ \mathrm{mA}$。（计入 $V_T\ln(I_{C2}/I_{C7})$ 修正后约为 $0.185$–$0.187\ \mathrm{mA}$。）
- **$Q_{10}$** 接收 $Q_7$ 的电流，$Q_9$ 为基极供电。**$Q_{13}$** 的发射区面积为两倍（双发射极符号）、发射极电阻为一半（$150\ \Omega$ 对 $300\ \Omega$），所以流过 $2I_{C10}=0.344\ \mathrm{mA}$，由 $Q_{11}$ 和 $Q_{12}$ 平分：各 $0.172\ \mathrm{mA}$，与 $Q_8$ 提供的负载电流相匹配。
- **输出级。** $Q_{15}$ 提供 10 mA 负载电流和 1 mA 分压器电流：$I_{C15}\approx 11\ \mathrm{mA}$，对应 $V_{BE15}=V_T\ln(11\ \mathrm{mA}/10^{-15}\ \mathrm{A})\approx 0.78\ \mathrm{V}$。$Q_{14}$ 提供 $Q_{15}$ 的基极电流（$0.11\ \mathrm{mA}$）以及 $R_{12}$ 中约 $0.78\ \mathrm{V}/15\ \mathrm{k\Omega}=0.052\ \mathrm{mA}$ 的电流，所以 $I_{E14}\approx 0.162\ \mathrm{mA}$、$I_{C14}\approx 0.16\ \mathrm{mA}$。

小信号参数（$g_m=I_C/V_T$，$r_\pi=\beta/g_m$，$r_o=V_A/I_C$）：

| 器件 | $I_C$ | $g_m$ | $r_\pi$ | $r_o$ |
|---|---|---|---|---|
| $Q_8$、$Q_{11}$、$Q_{12}$ | 0.172 mA | 6.62 mS | 15.1 kΩ | 581 kΩ |
| $Q_{14}$ | 0.16 mA | 6.15 mS | 16.3 kΩ | — |
| $Q_{15}$ | 11 mA | 0.423 S | 236 Ω | — |

### 第 3 步 — 开环增益

把 $V_R$ 视为交流地，用 $v_{b12}$ 驱动 $Q_{12}$ 的基极（输出端接等效负载 $R_{L,\text{eff}}=R_L\parallel(R_A+R_B)=1\ \mathrm{k\Omega}\parallel 10\ \mathrm{k\Omega}=909\ \Omega$）。

- **差分对。** $Q_{11}$ 的基极看到 $R_C=2.176\ \mathrm{k\Omega}$，因此其发射极向 $Q_{12}$ 的发射极呈现 $R_{e11}=(R_C+r_{\pi 11})/(\beta+1)=171\ \Omega$（将尾电流源 $Q_{13}$ 视为理想电流源）。于是
$$
i_{c12}=\frac{\beta\,v_{b12}}{r_{\pi 12}+(\beta+1)R_{e11}}=(3.09\ \mathrm{mS})\,v_{b12},\qquad R_{\text{in}12}=r_{\pi 12}+(\beta+1)R_{e11}=32.4\ \mathrm{k\Omega}.
$$
- **高阻节点。** $Q_{12}$ 的集电极上有三个电阻负载：
  1. $Q_{12}$ 带发射极负反馈 $R_{e11}$ 时的输出电阻为 $R_{o12}=r_{o12}[1+g_{m12}R_{e11}/(1+R_{e11}/r_{\pi 12})]=1.23\ \mathrm{M\Omega}$。
  2. $Q_8$ 带 $R_5=1\ \mathrm{k\Omega}$ 及基极线电阻 $R_{b2}\approx (1/g_{m2}+R_1)\parallel R_2 = 0.56\ \mathrm{k\Omega}$ 时的输出电阻为 $R_{o8}=r_{o8}[1+g_{m8}R_5/(1+(R_5+R_{b2})/r_{\pi 8})]=4.07\ \mathrm{M\Omega}$。
  3. 等效负载为 $R_{L,\text{eff}}=909\ \Omega$ 时，达林顿输入电阻为 $R_{\text{in}14}=r_{\pi 14}+(\beta+1)[r_{\pi 15}+(\beta+1)R_{L,\text{eff}}]=9.31\ \mathrm{M\Omega}$（忽略 $R_{12}=15\ \mathrm{k\Omega}\gg r_{\pi 15}=236\ \Omega$，其影响仅约 $1.5\%$）。

  三者并联得 $R_S=1.23\ \mathrm{M\Omega}\parallel 4.07\ \mathrm{M\Omega}\parallel 9.31\ \mathrm{M\Omega}=0.859\ \mathrm{M\Omega}$。
- **跟随器。** 达林顿电压增益为 $A_{v,\text{darl}}=(\beta+1)^2 R_{L,\text{eff}}/R_{\text{in}14}=0.996$。

保留未舍入中间值计算得

$$
a=\frac{v_o}{v_{b12}}=(3.086\ \mathrm{mS})(0.859\ \mathrm{M\Omega})(0.996)=2640 .
$$

### 第 4 步 — 环路增益

分压器的戴维南等效为 $0.68\,v_o$ 串联 $R_A\parallel R_B=2.176\ \mathrm{k\Omega}$，并被 $R_{\text{in}12}=32.4\ \mathrm{k\Omega}$ 负载：

$$
f=0.68\cdot\frac{32.4\ \mathrm{k\Omega}}{32.4\ \mathrm{k\Omega}+2.18\ \mathrm{k\Omega}}=0.637,\qquad T=af=(2638)(0.6372)=1681\approx 1680 .
$$

若不计 $R_C$、分压器负载和 $R_{b2}$（$f=0.68$，差分对跨导为 $g_{m12}/2$），同一电路在计入达林顿负载时给出 $T\approx 1840$（不计达林顿负载时约 $2020$–$2070$）。因此环路增益依赖于外部电阻：若分压器阻值大十倍（$R_A=32\ \mathrm{k\Omega}$、$R_B=68\ \mathrm{k\Omega}$、$R_C=21.8\ \mathrm{k\Omega}$），发射极负反馈和输入负载效应会使 $T$ 降至约 $790$。

### 第 5 步 — 输出电阻与 500 Ω 负载

无反馈时，由 $R_{So}=R_{o12}\parallel R_{o8}=1.23\ \mathrm{M\Omega}\parallel 4.07\ \mathrm{M\Omega}=0.946\ \mathrm{M\Omega}$ 驱动的达林顿跟随器固有开环输出电阻为（$R_{12}=15\ \mathrm{k\Omega}\gg r_{\pi 15}=236\ \Omega$ 的影响仅约 $1.5\%$，可忽略）：

$$
r_{oa}=\frac{1}{\beta+1}\left[\frac{R_{So}+r_{\pi 14}}{\beta+1}+r_{\pi 15}\right]=\frac{1}{101}\left[\frac{946\ \mathrm{k\Omega}+16.3\ \mathrm{k\Omega}}{101}+236\ \Omega\right]=96.7\ \Omega.
$$

由于前述环路增益 $T=1681$ 是在输出端接有 $R_{L,\text{eff}}=R_L\parallel(R_A+R_B)=909\ \Omega$ 的条件下求得的，按 Blackman 定理必须将其与带负载的开环输出电阻 $r_{oa}\parallel R_{L,\text{eff}}=96.7\ \Omega\parallel 909\ \Omega=87.4\ \Omega$ 一致配对：

$$
R_o=\frac{r_{oa}\parallel R_{L,\text{eff}}}{1+T}=\frac{87.4\ \Omega}{1682}=0.052\ \Omega .
$$

*（一致性校验：若在交流上移去 $R_L$，则 $R_{L,\text{eff}}=R_A+R_B=10\ \mathrm{k\Omega}$，使 $R_{\text{in}14}$ 升至约 $102\ \mathrm{M\Omega}$，无外接负载环路增益升至 $T_{\text{no }R_L}\approx 1842$；由此得 $R_o=[r_{oa}\parallel(R_A+R_B)]/(1+T_{\text{no }R_L})=95.7\ \Omega/1843=0.052\ \Omega$，与 $0.052\ \Omega\parallel 1\ \mathrm{k\Omega}$ 完全一致。）*

用 500 Ω 负载代替 1 kΩ 负载时，负载电流从 10 mA 增至 20 mA，因此

$$
\Delta V_o=-R_o\,\Delta I_L=-(0.052\ \Omega)(10\ \mathrm{mA})=-0.52\ \mathrm{mV},\qquad V_o\approx 9.9995\ \mathrm{V},
$$

对应这一 10 mA 阶跃的负载调整率为 $-0.0052\%$（即 $-0.052\ \mathrm{mV/mA}$）。

### 第 6 步 — 线性调整率估计

改变 $V^+$ 会改变多只晶体管的集射电压，厄利效应将这些变化转化为输入等效失调：

1. **$Q_{11}$（主导项）。** $Q_{11}$ 的集电极直接接 $V^+$（$V_{CE11}\approx 8.9\ \mathrm{V}$）。环路使 $I_{C11}$ 基本不变，因此 $V_{BE11}$ 必须每伏下降 $V_T/(V_A+V_{CE11})\approx 0.24\ \mathrm{mV/V}$（忽略 $V_{CE11}$ 时用 $V_T/V_A=0.26\ \mathrm{mV/V}$）。这使尾节点升高，$Q_{12}$ 基极及输出 $V_o$ 随之升高：
$$
\left.\frac{\Delta V_o}{\Delta V^+}\right|_{Q_{11},V_{BE}}\approx\frac{0.24\text{--}0.26\ \mathrm{mV/V}}{0.68}=0.35\text{--}0.38\ \mathrm{mV/V}.
$$
此外，$V^+$ 升高时 $I_{B11}=I_{C11}/[\beta(1+V_{CE11}/V_A)]$ 略微减小，使 $R_C=2.18\ \mathrm{k\Omega}$ 上压降减小约 $0.035\ \mathrm{mV/V}$，折合到输出端再增加约 $0.05\ \mathrm{mV/V}$（$Q_{11}$ 总贡献约 $0.40\ \mathrm{mV/V}$）。
2. **基准部分（$Q_3$）。** $Q_3$ 带负反馈的输出电阻为 $R_{o3}\approx 97\ \mathrm{M\Omega}$，使其 $10.4\ \mu\mathrm{A}$ 电流每伏增加约 $0.1\%$，从而 $V_{BE6}$ 与 $V_R$ 每伏升高约 $0.026\ \mathrm{mV/V}$，在输出端贡献约 $0.04\ \mathrm{mV/V}$。
3. **有源负载与尾电流源（$Q_8$、$Q_7$）。** $V^+$ 升高通过厄利效应同时增大 $I_{C8}$ 与 $I_{C7}$（即 $I_{C13}/2$）；因电流镜对称，两项几乎抵消，仅因 $V_{EC8}\approx 3.4\ \mathrm{V} < V_{EC7}\approx 13.4\ \mathrm{V}$ 留下约 $+0.02\ \mathrm{mV/V}$ 的微小净残余。

汇总主要项可得手算估计约为 $0.42\ \mathrm{mV/V}$（仅计 $Q_{11}$ 的 $V_{BE}$ 与 $Q_3$）至 $0.47\ \mathrm{mV/V}$（计入 $I_{B11}R_C$ 及 $Q_8$–$Q_7$ 残余），即每伏约占 $V_o$ 的 $0.004$–$0.005\%$。

### 第 7 步 — SPICE 仿真

网表采用题给晶体管参数（$I_S=10^{-15}\ \mathrm{A}$、$\beta=100$、$V_A=100\ \mathrm{V}$、$r_b=0$，通过 `temp=28.57` 实现 $V_T=26\ \mathrm{mV}$），$Q_{13}$ 取 `area=2`，齐纳二极管按各自工作电流（$I_{D1}\approx 0.66\ \mathrm{mA}$、$I_{D2}\approx 0.12\ \mathrm{mA}$）以 $BV=6.2\ \mathrm{V}$ 建模，并收紧收敛容差以准确分辨微伏级直流变化。

```spice
* grsim-08-21 723 regulator
.options temp=28.57 tnom=28.57 reltol=1e-7 vntol=1e-9 abstol=1e-15
.param RA=3.2k RB=6.8k RC=2.176k
.model qn npn is=1e-15 bf=100 vaf=100
.model qp pnp is=1e-15 bf=100 vaf=100
.model dz1 d is=1e-14 bv=6.2 ibv=0.66m
.model dz2 d is=1e-14 bv=6.2 ibv=0.12m
VP vp 0 15
D1 n1 vp dz1
I1 n1 0 1m
R1 vp e2 500
Q2 b2 b2 e2 qp
R2 b2 n1 15.5k
R3 vp e3 25k
Q3 a b2 e3 qp
Q4 vp a e4 qn
Q5 vp e4 e5 qn
R6 e5 vr 100
D2 an vr dz2
R8 an 0 5k
R7 an b6 30k
Q6 a b6 0 qn
C1 a b6 5p
R4 vp e7 1k
Q7 p b2 e7 qp
Q9 vp p q qn
R10 q 0 20k
Q10 p q e10 qn
R9 e10 0 300
Q13 tail q e13 qn area=2
R11 e13 0 150
RC vr b11 {RC}
Q11 vp b11 tail qn
Q12 z fb tail qn
R5 vp e8 1k
Q8 z b2 e8 qp
C2 z fb 100p
Q14 vp z e14 qn
R12 e14 vo 15k
Q15 vp e14 vo qn
RA vo fb {RA}
RB fb 0 {RB}
RL vo 0 1k
.op
.dc VP 14 16 0.5
.print dc v(vo) v(vr)
.end
```

输出电阻通过在 1 mHz（远低于 $C_2$ 决定的主极点）向 $V_o$ 注入 1 A 交流电流求得。环路增益在分压器抽头与 $Q_{12}$ 基极之间断开，用 Middlebrook 双注入法求出：$T_v=-v_{fb,\text{ret}}/v_{b12}$，$T_i=i_{\text{ret}}/i_{\text{fwd}}$，$T=(T_vT_i-1)/(T_v+T_i+2)$。

工作点为 $V_R=6.8008\ \mathrm{V}$、$V_o=10.00053\ \mathrm{V}$、$I_{C2}=0.338\ \mathrm{mA}$、$I_{C6}=10.4\ \mu\mathrm{A}$、$I_{C7}=0.187\ \mathrm{mA}$、$I_{C8}=0.185\ \mathrm{mA}$、$I_{C11}=0.192\ \mathrm{mA}$、$I_{C12}=0.183\ \mathrm{mA}$、$I_{C14}=0.155\ \mathrm{mA}$、$I_{C15}=10.85\ \mathrm{mA}$。

| 量 | 手算 | ngspice |
|---|---|---|
| 环路增益 $T$（$R_L=1\ \mathrm{k\Omega}$） | 1680 | 1677（$T_v=1885$，$T_i=15197$） |
| 输出电阻 $R_o$（$R_L=1\ \mathrm{k\Omega}$） | 0.052 Ω | 0.045 Ω（$0.0453\ \Omega$） |
| $V_o$，1 kΩ 负载 | 10 V | 10.00053 V |
| $V_o$，500 Ω 负载 | 9.9995 V（−0.52 mV） | 10.00009 V（−0.45 mV） |
| 负载调整率（1 kΩ → 500 Ω，$\Delta I_L=10\ \mathrm{mA}$） | −0.0052%（−0.052 mV/mA） | −0.0045%（−0.045 mV/mA） |
| 线性调整率（$V^+=14\ \mathrm{V}\to 16\ \mathrm{V}$） | 0.42–0.47 mV/V（0.0042–0.0047%/V） | 0.47 mV/V（0.0047%/V），$V_o$：10.00006 V → 10.00100 V |

环路增益误差小于 1%。仿真的输出电阻（$0.0453\ \Omega$）比手算（$0.052\ \Omega$）低约 13%，原因在于手算模型略去了三项小效应：差分对与有源负载的实际偏置电流略高（$0.183$–$0.192\ \mathrm{mA}$ 对 $0.172\ \mathrm{mA}$）、$Q_{12}$ 基极所见 $R_A\parallel R_B$ 略微降低 $R_{o12}$，以及厄利效应使 $Q_{14}$ 与 $Q_{15}$ 的有效 $\beta$ 升至约 $104$。负载调整率（10 mA 阶跃下 $-0.0045\%$）与线性调整率（$0.0047\%/\mathrm{V}$）均与解析估计高度吻合。
