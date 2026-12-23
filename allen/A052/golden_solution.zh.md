截止区：$C_{GB} = 13.05\ \mathrm{fF}$，$C_{GS} = C_{GD} = 1.10\ \mathrm{fF}$。饱和区：$C_{GB} = 0.70\ \mathrm{fF}$，$C_{GS} \approx 9.33\ \mathrm{fF}$，$C_{GD} = 1.10\ \mathrm{fF}$。非饱和区：$C_{GB} = 0.70\ \mathrm{fF}$，$C_{GS} = C_{GD} = 7.275\ \mathrm{fF} \approx 7.28\ \mathrm{fF}$。

- 基本组成部分（$W_{eff} = W = 5\ \mu\mathrm{m}$，$L_{eff} = L = 1\ \mu\mathrm{m}$）：栅到沟道（栅氧）电容 $C_2 = C_{ox}WL = 24.7\times10^{-4}\times5\times10^{-12}\ \mathrm{F} = 12.35\ \mathrm{fF}$；栅-源与栅-漏交叠电容 $C_1 = C_3 = \mathrm{CGSO}\cdot W = \mathrm{CGDO}\cdot W = 1.10\ \mathrm{fF}$；栅-衬底交叠电容 $2C_5 = \mathrm{CGBO}\cdot L = 0.70\ \mathrm{fF}$。
- 截止区（无沟道）：栅极通过栅氧直接面对衬底（本模型忽略串联耗尽层电容）：$C_{GB} = C_2 + 2C_5 = 13.05\ \mathrm{fF}$；$C_{GS} = C_{GD} = 1.10\ \mathrm{fF}$（仅交叠电容）。
- 饱和区：反型沟道屏蔽了衬底，并在漏端夹断；$C_2$ 中有 $\tfrac23$ 属于源极：$C_{GS} = 1.10 + \tfrac23(12.35) \approx 9.33\ \mathrm{fF}$（取 $0.67$ 时为 $9.37\ \mathrm{fF}$），$C_{GD} = 1.10\ \mathrm{fF}$，$C_{GB} = 0.70\ \mathrm{fF}$。
- 非饱和区：沟道从源极延伸到漏极，（在小 $v_{DS}$ 下）$C_2$ 平均分配：$C_{GS} = C_{GD} = 1.10 + 6.175 = 7.275\ \mathrm{fF} \approx 7.28\ \mathrm{fF}$，$C_{GB} = 0.70\ \mathrm{fF}$。

## 评分说明

+2：按题给 $W_{eff} = W$、$L_{eff} = L$ 计算，全部九个数值均在 ±3% 以内（饱和区系数取 $\tfrac23$ 或 $0.67$ 均可），且各工作区的电容分配正确。+1：分配正确，仅存在单一孤立的算术失误；或截止区 $C_{GB}$ 写为 $C_{ox}WL = 12.35\ \mathrm{fF}$（仅在截止区漏掉 $\mathrm{CGBO}\cdot L$）；或方法正确但无视题给 $L_{eff} = L$ 条件、显式引入外部横向扩散参数（例如 $L_D = 16\ \mathrm{nm}$、$L_{eff} = 0.968\ \mu\mathrm{m}$）。0：一个工作区的沟道电容分配错误（例如饱和区将 $C_2$ 按 $1/2$–$1/2$ 平分给 $C_{GS}$ 和 $C_{GD}$）而其余两个工作区正确；或正确分配了 $C_2$ 但遗漏交叠电容（在全部三个工作区遗漏 $\mathrm{CGBO}\cdot L$，或遗漏 $\mathrm{CGSO}\cdot W$ / $\mathrm{CGDO}\cdot W$）；或仅指出截止区 $C_{GB}$ 会因串联耗尽层电容而减小但未给出标准的 $13.05\ \mathrm{fF}$ 数值。−2（作为事实断言）：在饱和区将沟道电容（$\tfrac23 C_2$ 或全部 $C_2$）单独分配给 $C_{GD}$ 而非 $C_{GS}$（源/漏互换），或在饱和区/非饱和区将 $C_2$ 分配给 $C_{GB}$；$C_{GS}$ 大于 $C_1 + C_2$；或因单位换算错误导致数值偏差多个数量级。
