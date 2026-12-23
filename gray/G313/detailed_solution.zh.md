# 详细步骤 - G313

在 $C_c$ 上串联电阻 $R_Z$ 后，密勒补偿两级放大器的零点位于 $z = 1/[C_c(1/g_{m6}-R_Z)]$，当 $R_Z=1/g_{m6}$ 时零点移到无穷远。$M_9$ 作为线性区器件提供 $R_Z$。[图 2] 的偏置电路是一个复制网络，它使 $M_9$ 的栅极过驱动电压等于 $M_6$ 的过驱动电压，因此将 $M_9$ 的线性区电导与 $g_{m6}$ 匹配即可求出所需的 $W/L$。

### 第 1 步 — 零点位于无穷远的条件

设 $v_1$ 为 $M_6$ 栅极（第一级输出）的小信号电压，$v_o$ 为运放输出电压。忽略寄生电容（如 $C_{gd6}$ 及 $M_9$ 的寄生电容），传输零点对应 $v_1 \neq 0$ 而输出 $v_o = 0$ 的复频率。当 $v_o = 0$ 时，输出电导与负载电容中均无电流，在输出节点列 KCL 即可使 $M_6$ 的漏极电流 $g_{m6}v_1$ 与串联 $R_Z$–$C_c$ 支路的前馈电流相抵消：
$$
g_{m6}v_1=\frac{v_1}{R_Z+1/(sC_c)}\quad\Rightarrow\quad z=\frac{1}{C_c\,(1/g_{m6}-R_Z)} .
$$
因此 $R_Z=1/g_{m6}$ 使右半平面零点移到无穷远。

### 第 2 步 — 直流偏置与 $g_{m6}$

[图 1] 中所有晶体管的画图沟道长度均为 $L_{\text{drwn}}=1\ \mu\mathrm{m}$。对于工作在有源区（饱和区）的晶体管，
$$
L_{\text{eff},\text{sat}} = L_{\text{drwn}} - 2L_d - X_d = 1 - 2(0.09) - 0.1 = 0.72\ \mu\mathrm{m},
$$
因此 $M_6$（$100/1$）的有效宽长比为 $(W/L_{\text{eff}})_6 = 100/0.72 = 138.89 \approx 138.9$。

在平方律模型下忽略沟道长度调制，$M_7$（$150/1$）与 $M_5$（$150/1$）镜像二极管接法 $M_8$（$150/1$）的 $200\ \mu\mathrm{A}$ 基准电流，故 $I_{D7} = I_{D5} = 200\ \mu\mathrm{A}$。由于 $C_c$ 中无直流电流（且空载时无输出直流负载电流），有 $I_{D6} = I_{D7} = 200\ \mu\mathrm{A}$。与之自洽的是，平衡输入时 $I_{D3} = I_{D4} = I_{D5}/2 = 100\ \mu\mathrm{A}$，且 $(W/L)_6/(W/L)_4 = (100/1)/(50/1) = 2 = I_{D6}/I_{D4}$，从而 $V_{GS6} = V_{GS4} = V_{GS3}$（零系统失调），$M_4$ 与 $M_6$ 均工作在饱和区。

利用饱和区平方律方程 $I_D=\frac{k'_n}{2}\left(\frac{W}{L_{\text{eff}}}\right)V_{ov}^2$ 并代入未舍入的 $(W/L_{\text{eff}})_6 = 100/0.72$：
$$
V_{ov6}=\sqrt{\frac{2I_{D6}}{k'_n(W/L_{\text{eff}})_6}}=\sqrt{\frac{2(200\ \mu\mathrm{A})}{(194\ \mu\mathrm{A/V^2})(100/0.72)}}=0.1218\ \mathrm{V}\approx 0.122\ \mathrm{V},
$$
$$
g_{m6}=k'_n\left(\frac{W}{L_{\text{eff}}}\right)_6V_{ov6}=\frac{2I_{D6}}{V_{ov6}}=3.283\ \mathrm{mA/V}\approx 3.28\ \mathrm{mA/V},\qquad \frac{1}{g_{m6}}=304.6\ \Omega\approx 305\ \Omega .
$$
由于 $M_6$ 的源极和衬底均接 $-1.5\ \mathrm{V}$，$V_{SB6}=0$，$V_{t6}=V_{tn}=0.6\ \mathrm{V}$，故 $V_{GS6}=0.6+0.1218=0.722\ \mathrm{V}$。

### 第 3 步 — 复制偏置给出的 $M_9$ 栅极驱动

在采用新参数的 [图 2] 中（电源 $\pm 1.5\ \mathrm{V}$，$I_s = 200\ \mu\mathrm{A}$，$L = 1\ \mu\mathrm{m}$，$W_8 = W_{10} = 150\ \mu\mathrm{m}$，$W_{11} = W_{12} = 100\ \mu\mathrm{m}$）：

- $M_{10}$（$150/1$）与 $M_8$（$150/1$）匹配，只要 $M_{10}$ 保持饱和，便将 $I_s=200\ \mu\mathrm{A}$ 镜像到二极管接法的 $M_{11}$ 和 $M_{12}$。校核裕量：$(W/L_{\text{eff}})_{10}=150/0.72=208.3$，故 $|V_{ov10}|=\sqrt{2(200\ \mu\mathrm{A})/[(64.7\ \mu\mathrm{A/V^2})(208.3)]}=0.172\ \mathrm{V}$；在 $3.0\ \mathrm{V}$ 总电源电压下，$V_{SD10} = 3.0\ \mathrm{V} - V_{GS12} - V_{GS11} = 3.0 - 0.722 - (V_{t11} + 0.122) = 2.16\ \mathrm{V} - V_{t11} \gg |V_{ov10}|$，确认 $M_{10}$ 稳健处于饱和区（二极管接法的 $M_{11}, M_{12}$ 满足 $V_{DS}=V_{GS}>V_{GS}-V_t$，亦处于饱和区）。
- $M_{12}$（$100/1$，$V_{SB12}=0$）流过 $200\ \mu\mathrm{A}$，其尺寸、电流及 $V_{SB}$ 均与 $M_6$ 相同，故 $V_{GS12}=V_{GS6}=0.722\ \mathrm{V}$。因此 $M_{11}$ 的源极电位 $V_{S11} = -1.5\ \mathrm{V} + V_{GS6}$ 等于 $M_6$ 的栅极电位 $V_{G6}$。
- 在 [图 1] 中，$M_9$ 的源极接在 $M_6$ 的栅极节点（第一级输出）上，其栅极由 $M_{11}$ 的栅极驱动。

于是 $M_9$ 与 $M_{11}$ 的栅极电位相同、直流源极电位相同，即 $V_{GS9}=V_{GS11}$。由于所有 NMOS 的衬底都接 $-1.5\ \mathrm{V}$，二者的源–衬底电压相同（$V_{SB9}=V_{SB11}=V_{GS6}$），阈值电压也相同（$V_{t9}=V_{t11}$），体效应完全抵消。此外，对于饱和区器件 $M_{11}$（$100/1$，$200\ \mu\mathrm{A}$），其过驱动电压 $V_{ov11}=\sqrt{2I_{D11}/[k'_n(W/L_{\text{eff}})_{11}]}$ 不依赖于 $V_{t11}$ 且等于 $V_{ov6}$：
$$
V_{GS9}-V_{t9}=V_{GS11}-V_{t11}=V_{ov11}=V_{ov6}=0.1218\ \mathrm{V}\approx 0.122\ \mathrm{V} .
$$

### 第 4 步 — $M_9$ 的线性区电阻

由于 $C_c$ 中无直流电流，$I_{D9}=0$ 且 $V_{DS9}=0$，$M_9$ 深处线性区。由线性区平方律方程
$$
I_{D9}=k'_n\left(\frac{W}{L_{\text{eff}}}\right)_9\left[(V_{GS9}-V_{t9})V_{DS9}-\frac{1}{2}V_{DS9}^2\right],
$$
在 $V_{DS9}=0$ 处求偏导得 $g_{m9}=\partial I_{D9}/\partial V_{GS9}\big|_{V_{DS9}=0}=0$、$g_{mb9}=\partial I_{D9}/\partial V_{BS9}\big|_{V_{DS9}=0}=0$。因此，尽管 $M_9$ 的源极随小信号 $v_1$ 摆动而栅极与衬底均处于交流地，$M_9$ 仍等效为纯二端小信号电阻，其阻值为漏–源电导的倒数：
$$
g_{ds9}=\frac{\partial I_{D9}}{\partial V_{DS9}}\Big|_{V_{DS9}=0}=k'_n\left(\frac{W}{L_{\text{eff}}}\right)_9(V_{GS9}-V_{t9}),
\qquad
R_Z=\frac{1}{g_{ds9}}=\frac{1}{k'_n(W/L_{\text{eff}})_9\,V_{ov6}} .
$$
令 $R_Z=1/g_{m6}=1/[k'_n(W/L_{\text{eff}})_6V_{ov6}]$，公共因子 $k'_n$ 和 $V_{ov6}$ 相消：
$$
\left(\frac{W}{L_{\text{eff}}}\right)_9=\left(\frac{W}{L_{\text{eff}}}\right)_6=\frac{100}{0.72}=138.89\approx 138.9\ (\approx 139) .
$$
由于 $V_{ov6}$ 和 $k'_n$ 以相同方式出现在 $R_Z$ 与 $1/g_{m6}$ 中，这一匹配在偏置电流和工艺波动下依然保持跟踪。

### 第 5 步 — 版图尺寸

线性区中 $V_{DS9}\approx 0$，没有漏端夹断耗尽区，因此按题给规则有效沟道长度为
$$
L_{\text{eff},9}=L_{\text{drwn}}-2L_d=1-2(0.09)=0.82\ \mu\mathrm{m} .
$$
保留未舍入的有效宽长比并取 $L_{9,\text{drwn}}=1\ \mu\mathrm{m}$，得
$$
W_9=\left(\frac{W}{L_{\text{eff}}}\right)_9 L_{\text{eff},9}=W_6\frac{L_{\text{eff},9}}{L_{\text{eff},6}}=100\ \mu\mathrm{m}\times\frac{0.82}{0.72}=113.9\ \mu\mathrm{m}\approx 114\ \mu\mathrm{m},
\qquad
\left(\frac{W}{L}\right)_{9,\text{drawn}}=\frac{113.9}{1}\approx\frac{114}{1},
$$
对应 $R_Z = 304.6\ \Omega \approx 305\ \Omega$（若将 $W_9$ 取整为 $114\ \mu\mathrm{m}$，则 $R_Z = 304.3\ \Omega$）。若误对 $M_9$ 也减去 $X_d$，其 $L_{\text{eff}}$ 将取为 $0.72\ \mu\mathrm{m}$、$W_9 = 100\ \mu\mathrm{m}$（与 $M_6$ 完全相同），但在线性区实际 $L_{\text{eff},9}=0.82\ \mu\mathrm{m}$ 下会给出 $R_Z \approx 347\ \Omega$。
