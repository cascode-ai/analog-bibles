约 0.42 ns（$0.418\ \mathrm{ns}$）：其中 $M_2$ 截止、电路压摆（slewing）的时间 $\approx 0.363\ \mathrm{ns}$，加上 $M_2$ 导通且其电流增长到 $0.1\ \mathrm{mA}$ 的时间 $\approx 0.054\ \mathrm{ns}$。

- 1 V 的（正向）差分输入阶跃远大于 $\sqrt{2}V_{OD} = \sqrt{2I_{SS}/(\mu_nC_{ox}W/L)} = \sqrt{2(1\ \mathrm{mA})/(134\ \mu\mathrm{A/V^2}\cdot 200)} = 0.2732\ \mathrm{V}$（$\approx 0.273\ \mathrm{V}$，其中 $V_{OD}$ 为平衡态 $I_{SS}/2$ 时的过驱动电压），因此 $M_1$ 获得全部 $I_{SS}$，$M_2$ 截止。$M_4$ 把 $1\ \mathrm{mA}$ 镜像到输出端，给串联的 $C_1$–$C_2$（$0.25\ \mathrm{pF}$）充电：$dV_{out}/dt = 4\ \mathrm{V/ns}$，节点 X 以 $dV_X/dt = I_{SS}/C_2 = 2\ \mathrm{V/ns}$ 的速率上升。
- 当 $V_{in} - V_X$ 降到 $0.2732\ \mathrm{V}$ 时，$M_2$ 开始导通：$t_1 = (1 - 0.2732)\ \mathrm{V}/(2\ \mathrm{V/ns}) = 0.3634\ \mathrm{ns} \approx 0.363\ \mathrm{ns}$（压摆期间 $V_{out} - V_X$ 增加了 $0.727\ \mathrm{V}$，因此 $M_2$ 导通即进入饱和区）。
- $I_{D2} = 0.1I_{SS}$ 意味着 $I_{D1} - I_{D2} = 0.8I_{SS}$；由 $I_{D1} - I_{D2} = \tfrac{1}{2}\mu_nC_{ox}\frac{W}{L}\Delta V\sqrt{4I_{SS}/(\mu_nC_{ox}W/L) - \Delta V^2}$（或 $\Delta V = V_{ov1} - V_{ov2}$）可知，这发生在 $\Delta V = V_{in} - V_X = 0.1728\ \mathrm{V} \approx 0.173\ \mathrm{V}$ 时。
- 从 $0.2732\ \mathrm{V}$ 到 $0.1728\ \mathrm{V}$，流入 $C_1$–$C_2$ 的净充电电流为 $I_{D1} - I_{D2}$（由 $1\ \mathrm{mA}$ 降至 $0.8\ \mathrm{mA}$）：$t_2 = C_2\int_{0.1728}^{0.2732} d\Delta V/(I_{D1} - I_{D2}) = 0.0543\ \mathrm{ns} \approx 0.054\ \mathrm{ns}$（若近似认为全过程保持完整的 $I_{SS}$，则得 $t_2 \approx 0.050\ \mathrm{ns}$，总时间 $\approx 0.414\ \mathrm{ns}$）。
- 总时间：$t = t_1 + t_2 = 0.3634 + 0.0543 = 0.4177\ \mathrm{ns} \approx 0.42\ \mathrm{ns}$。

## 评分说明

+2：识别出压摆过程（$M_2$ 截止、恒流 $I_{SS}$ 给串联电容充电、节点 X 以 $I_{SS}/C_2 = 2\ \mathrm{V/ns}$ 上升），利用差分对大信号特性求出 $I_{D2} = 0.1I_{SS}$ 对应的 $\Delta V$（$\approx 0.173\ \mathrm{V}$），并给出 $0.40\text{–}0.44\ \mathrm{ns}$（精确积分得 $0.418\ \mathrm{ns} \approx 0.42\ \mathrm{ns}$，以及在短导通区间采用恒定 $I_{SS}$ 或平均电流近似得 $0.414\text{–}0.42\ \mathrm{ns}$ 均得 +2）。+1：压摆分析正确，但停在 $M_2$ 刚导通时刻（$\approx 0.36\ \mathrm{ns}$）并将其作为最终答案；或方法正确但存在轻微计算疏漏。0：识别出压摆，但节点 X 的斜率差了 2 倍（例如误用 $I_{SS}/(C_1 + C_2)$ 或把输出斜率当作 X 的斜率），从而得到 $\approx 0.2\ \mathrm{ns}$ 或 $\approx 0.8\ \mathrm{ns}$。-2（作为事实断言）：不考虑压摆，直接用小信号时间常数按线性指数建立过程计算 1 V 阶跃，或断言 $M_2$ 会立即导通。
