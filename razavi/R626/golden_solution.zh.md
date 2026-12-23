PMOS 负载对输入失调的贡献与 $g_{mP}/g_{mN}$ 成正比。在尾电流固定时，要减小这一贡献就需要较小的 $g_{mP}$，即较大的 PMOS 过驱动电压（overdrive voltage）$|V_{GS}-V_{TH}|_P$，而这一过驱动电压要从输出电压摆幅中扣除。

- 输入参考均方失调（input-referred mean-square offset，互不相关的随机失配按功率相加）：$V_{OS,in}^2 = \Delta V_{TH,N}^2 + \left(\dfrac{(V_{GS}-V_{TH})_N}{2}\right)^2\left[\dfrac{\Delta(W/L)}{W/L}\right]_N^2 + \left(\dfrac{g_{mP}}{g_{mN}}\right)^2\left\{\Delta V_{TH,P}^2 + \left(\dfrac{|V_{GS}-V_{TH}|_P}{2}\right)^2\left[\dfrac{\Delta(W/L)}{W/L}\right]_P^2\right\}$。
- 各支路电流均为 $I_D = I_{SS}/2$，$g_m = 2I_D/|V_{GS}-V_{TH}|$，因此 $g_{mP}/g_{mN} = (V_{GS}-V_{TH})_N/|V_{GS}-V_{TH}|_P$：PMOS 阈值失配（threshold mismatch）项变为 $\Delta V_{TH,P}(V_{GS}-V_{TH})_N/|V_{GS}-V_{TH}|_P$，只有当 $|V_{GS}-V_{TH}|_P$ 增大时它才会减小（减小 $(W/L)_P$，应通过加长 $L_P$ 而非减小 $W_P$ 来实现，以免 $\Delta V_{TH,P} \propto 1/\sqrt{W_PL_P}$ 随之增大，并相应降低 $V_b$）。PMOS 尺寸失配项化为 $[(V_{GS}-V_{TH})_N/2][\Delta(W/L)/(W/L)]_P$。
- 输出摆幅：只有当每个单端输出节点满足 $V_D \le V_{DD} - |V_{GS}-V_{TH}|_P$ 时，$M_3$ 与 $M_4$ 才保持饱和（每个输出节点的最低电平由输入对管决定，约为 $V_{in,CM} - V_{TH,N}$）。PMOS 过驱动电压增大会直接降低每个输出节点的最高电平（使差分峰峰值摆幅 $V_{out} = V_{D1} - V_{D2}$ 减少两倍的该压降）。由于尾电流固定，无法转而在电流上做折中（在 $(W/L)_N$ 固定时，减小 $I_{SS}$ 可在 $|V_{GS}-V_{TH}|_P$ 不变下缩小 $(V_{GS}-V_{TH})_N$ 与 $g_{mP}/g_{mN}$，或在 $(W/L)_P$ 固定下缩小 $|V_{GS}-V_{TH}|_P$），因此失调越低，摆幅就越小。
- （用更宽的输入器件降低 $(V_{GS}-V_{TH})_N$ 也能减小失调，而且不损失摆幅，但代价是输入电容和面积增大、线性输入范围变窄。）

## 评分说明

+2：指出负载（PMOS）失配经 $g_{mP}/g_{mN}$ 折合到输入端；在电流固定时，减小该项需要较大的 PMOS 过驱动电压（即较小的 $g_{mP}$）；并且该过驱动电压正是负载保持饱和所需的电压余度（每个输出节点受限于 $V_{D,max} = V_{DD} - |V_{GS}-V_{TH}|_P$，常简记为 $V_{out,max} = V_{DD} - |V_{GS}-V_{TH}|_P$），因此降低失调会牺牲输出摆幅。
+1：正确指出该折中关系，但 $g_{mP}/g_{mN}$ 折合机制仅隐含表达、未明确展开。
0：仅写出正确的失调表达式或正确的输出摆幅/余度条件，但未建立二者之间的联系。
-2（作为事实断言）：声称较大的 PMOS 过驱动电压会增大失调或增大输出摆幅，或者声称 PMOS 负载不影响输入失调。
