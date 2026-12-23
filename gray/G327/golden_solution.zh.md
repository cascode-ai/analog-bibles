输出压摆率 $\mathrm{SR} \approx 103\ \mathrm{V/\mu s}$（未舍入值为 $\dfrac{720}{7} \approx 102.9\ \mathrm{V/\mu s}$，上升与下降方向对称）。

- 对于 [图 1] 中采用匹配 1:1 PMOS 共源共栅电流镜负载（$M_3$、$M_{3A}$、$M_4$、$M_{4A}$）的单端输出套筒式共源共栅运放，大差分输入将全部尾电流 $I_{\text{TAIL}}$ 导向输入差分对的一侧，因此输出端向负载注入或从负载抽取的最大电流为 $I_o = \pm I_{\text{TAIL}} = \pm 0.2\ \mathrm{mA}$（假设导通器件均保持在饱和区）。
- 压摆期间运放工作于非线性恒流输出状态，反馈失效，反相输入端的虚地不再成立。将运放反相输入端视为开路（$C_{ip}$ 保留在外部节点上），则 $C_I$ 与对地电容 $(C_S + C_{ip})$ 串联，从输出端看到的等效对地总电容为 $C_{\text{eff}} = C_L + \dfrac{C_I(C_S + C_{ip})}{C_I + C_S + C_{ip}} = 1.5 + \dfrac{4 \times (0.4 + 0.1)}{4 + 0.4 + 0.1} = 1.5 + \dfrac{2.0}{4.5} = \dfrac{35}{18}\ \mathrm{pF} \approx 1.944\ \mathrm{pF}$（等价于 $C_L + (1 - \beta)C_I$，其中电容反馈系数 $\beta = C_I/(C_I + C_S + C_{ip}) = 8/9 \approx 0.889$）。
- $\mathrm{SR} = \dfrac{I_{\text{TAIL}}}{C_{\text{eff}}} = \dfrac{0.2\ \mathrm{mA}}{(35/18)\ \mathrm{pF}} = \dfrac{720}{7}\ \mathrm{V/\mu s} \approx 102.9\ \mathrm{V/\mu s} \approx 103\ \mathrm{V/\mu s}$。

## 评分说明

+2：等效负载电容 $C_{\text{eff}} = C_L + \dfrac{C_I(C_S + C_{ip})}{C_I + C_S + C_{ip}} \approx 1.94\ \mathrm{pF}$（等价形式 $C_L + (1 - \beta)C_I$ 亦可）且 $\mathrm{SR} \approx 103\ \mathrm{V/\mu s}$（允许 ±5%，即 98–108 V/μs；若以 $C_I \| (C_S + C_{ip})$ 作为串联电容积除和的简写并正确算得 $4 \times 0.5 / 4.5 \approx 0.444\ \mathrm{pF}$，同样认可）。+1：推导思路正确但存在轻微算术疏漏，或在串联支路中漏计 $C_{ip}$（得 $C_{\text{eff}} \approx 1.86\ \mathrm{pF}$、$\mathrm{SR} \approx 107\ \mathrm{V/\mu s}$）而其余推导无误。0：其余推理正确，但仅取 $C_L$ 计算（约 $133\ \mathrm{V/\mu s}$），或误假设压摆期间虚地仍成立而取 $C_L + C_I$（约 $36.4\ \mathrm{V/\mu s}$）；或等效电容 $C_{\text{eff}}$ 正确但仅用一半尾电流 $I_{\text{TAIL}}/2$ 计算（约 $51.4\ \mathrm{V/\mu s}$）。−2（作为事实断言）：既误用一半尾电流又取错负载电容，或错误声称压摆率直接按反馈系数 $\beta$ 缩放（例如按小信号闭环方式误写为 $\mathrm{SR} = \beta I_{\text{TAIL}}/C_{\text{eff}} \approx 91.4\ \mathrm{V/\mu s}$ 或 $\beta I_{\text{TAIL}}/C_L$）。
