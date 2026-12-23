# 详细步骤 - G327

压摆期间，输入差分对完全切换至一侧，运放工作于非线性恒流输出状态，向输出端提供固定的 $I_o = \pm I_{\text{TAIL}}$，与差分输入电压无关（只要输入过驱动仍足以使另一侧输入管截止且导通器件保持在饱和区）。由于压摆期间负反馈失效，反相输入端不再是虚地，而是悬浮在电容网络上。因此，输出压摆率等于尾电流 $I_{\text{TAIL}}$ 除以输出节点所需充放电的总等效电容，其中包括经 $C_I$ 通向悬浮反相输入节点的串联支路。

### 第 1 步 — 压摆时的输出电流

在 [图 1] 的单端输出套筒式共源共栅运放中，$M_1$–$M_2$ 为尾电流源 $I_{\text{TAIL}} = 0.2\ \mathrm{mA}$ 偏置的 NMOS 输入差分对，$M_{1A}$–$M_{2A}$ 为 NMOS 共源共栅管，$M_3$–$M_{3A}$–$M_4$–$M_{4A}$ 构成匹配的 1:1 PMOS 共源共栅电流镜负载。

- **正向压摆（`in+` $\gg$ `in−`）**：$M_2$（及 $M_{2A}$）截止（$I_{d2A} = 0$），全部 $I_{\text{TAIL}}$ 经 $M_1$–$M_{1A}$ 流入 $M_{3A}$–$M_3$。1:1 PMOS 共源共栅电流镜将该电流镜像到 $M_4$–$M_{4A}$，因此输出端经 $M_4$–$M_{4A}$ 向负载网络**输出（注入）**电流 $I_o = +I_{\text{TAIL}} = +0.2\ \mathrm{mA}$。
- **负向压摆（`in−` $\gg$ `in+`）**：$M_1$（及 $M_{1A}$）截止，PMOS 电流镜关断（$I_{d4A} = 0$），全部 $I_{\text{TAIL}}$ 流经 $M_2$–$M_{2A}$。因此输出端直接经 $M_{2A}$–$M_2$ 从负载网络**吸收（抽取）**电流 $I_o = -I_{\text{TAIL}} = -0.2\ \mathrm{mA}$。

只要压摆范围内所有导通器件均处于饱和区，正负向压摆的输出电流大小对称，均为 $|I_o| = I_{\text{TAIL}} = 0.2\ \mathrm{mA}$。

### 第 2 步 — 输出端看到的等效电容

在 [图 2] 中，同相输入端（`+`）与 $C_S$ 的左极板均接地，$C_{ip}$ 显式计入了反相输入端（`−`，节点电压记为 $V_-$）对地的全部输入寄生电容。理想 MOSFET 栅极除 $C_{ip}$ 外不汲取电流，对悬浮的反相输入节点 $V_-$ 列 KCL：

$$
(C_S + C_{ip})\frac{dV_-}{dt} + C_I\frac{d(V_- - V_o)}{dt} = 0
\implies
\frac{dV_-}{dt} = \frac{C_I}{C_I + C_S + C_{ip}}\,\frac{dV_o}{dt}.
$$

可见反相输入端通过电容分压器跟随输出端变化，分压比为

$$
\beta = \frac{C_I}{C_I + C_S + C_{ip}} = \frac{4\ \mathrm{pF}}{4\ \mathrm{pF} + 0.4\ \mathrm{pF} + 0.1\ \mathrm{pF}} = \frac{4}{4.5} = \frac{8}{9} \approx 0.889.
$$

再对输出节点 $V_o$ 列 KCL：

$$
I_o = C_L\frac{dV_o}{dt} + C_I\frac{d(V_o - V_-)}{dt}
= \left[C_L + C_I\left(1 - \frac{C_I}{C_I + C_S + C_{ip}}\right)\right]\frac{dV_o}{dt}
= \left[C_L + \frac{C_I(C_S + C_{ip})}{C_I + C_S + C_{ip}}\right]\frac{dV_o}{dt}.
$$

从物理上看，压摆时没有任何机制钳位 $V_-$，因此 $C_I$ 与对地电容 $(C_S + C_{ip})$ 串联后再与 $C_L$ 并联。代入题给数值：

$$
C_{\text{eff}} = C_L + \frac{C_I\,(C_S + C_{ip})}{C_I + C_S + C_{ip}}
= 1.5\ \mathrm{pF} + \frac{(4\ \mathrm{pF})(0.4\ \mathrm{pF} + 0.1\ \mathrm{pF})}{4\ \mathrm{pF} + 0.4\ \mathrm{pF} + 0.1\ \mathrm{pF}}
= 1.5\ \mathrm{pF} + \frac{2.0}{4.5}\ \mathrm{pF}
= 1.5\ \mathrm{pF} + \frac{4}{9}\ \mathrm{pF}
= \frac{35}{18}\ \mathrm{pF} \approx 1.944\ \mathrm{pF}.
$$

### 第 3 步 — 输出压摆率与合理性检验

采用未舍入的等效负载电容 $C_{\text{eff}} = \frac{35}{18}\ \mathrm{pF} \approx 1.9444\ \mathrm{pF}$，输出压摆率（上升与下降方向相同）为

$$
\mathrm{SR} = \left|\frac{dV_o}{dt}\right| = \frac{I_{\text{TAIL}}}{C_{\text{eff}}}
= \frac{0.2\ \mathrm{mA}}{(35/18)\ \mathrm{pF}}
= \frac{720}{7}\ \mathrm{V/\mu s}
\approx 102.9\ \mathrm{V/\mu s}
\approx 103\ \mathrm{V/\mu s} \quad (1.03\times 10^8\ \mathrm{V/s}).
$$

与两种极限情况对照进行合理性检验：

- 它低于 $I_{\text{TAIL}}/C_L = 0.2\ \mathrm{mA}/1.5\ \mathrm{pF} \approx 133\ \mathrm{V/\mu s}$，因为反馈网络额外并联了 $\frac{4}{9}\ \mathrm{pF} \approx 0.444\ \mathrm{pF}$ 的串联等效电容负载。
- 它又远高于 $I_{\text{TAIL}}/(C_L + C_I) = 0.2\ \mathrm{mA}/5.5\ \mathrm{pF} \approx 36.4\ \mathrm{V/\mu s}$，后者错误地假设压摆期间反相输入端仍保持虚地。
