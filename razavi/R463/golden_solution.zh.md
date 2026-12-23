$|A_v| = g_{mb1}(r_{O1}\parallel r_{O3}) = \eta\,g_{m1}(r_{O1}\parallel r_{O3})$，其中 $\eta = \dfrac{\gamma}{2\sqrt{2|\phi_F| + V_{BS}}} = \dfrac{0.2\ \mathrm{V^{1/2}}}{\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}}$，$V_{BS} = V_{in,CM} - V_{DD}$（阱与源极之间的电压；假设 $M_1$–$M_4$ 对称匹配且均工作在饱和区，源-阱二极管导通电流可忽略）。当 $V_{in,CM} = V_{DD}$（$V_{BS} = 0$）时：$\eta = 0.4/(2\sqrt{0.8}) \approx 0.224$（约 $0.22$），因此增益只有用相同器件构成的栅极输入差分对（differential pair）的五分之一左右。

- 栅极电压固定时，衬底只能通过阈值电压（threshold voltage）来控制电流：$|V_{TH}| = |V_{TH0}| + \gamma\left(\sqrt{2|\phi_F| + V_{BS}} - \sqrt{2|\phi_F|}\right)$，因此体跨导（body transconductance）为 $g_{mb} = \eta g_m$，其中 $\eta = \partial|V_{TH}|/\partial V_{BS}$。
- 提高阱电压会使 $|V_{TH}|$ 增大、源漏电流减小，因此每一半电路都相当于一个跨导为 $g_{mb1}$、负载为 $r_{O1}\parallel r_{O3}$ 的衬底驱动共源级（common-source stage），从每个阱到其自身的漏极是反相的（$v_{d1}/v_{w1} = -g_{mb1}(r_{O1}\parallel r_{O3})$）。取 $v_{in} = v_{w1} - v_{w2}$、$v_{out} = v_{d1} - v_{d2}$ 时，差模增益为 $A_v = -g_{mb1}(r_{O1}\parallel r_{O3})$（幅值 $|A_v| = g_{mb1}(r_{O1}\parallel r_{O3})$）。
- 电路中没有尾电流源（tail current source）：$M_1$ 和 $M_2$ 的源极直接接在交流地（$V_{DD}$）上，因此半边电路的结果直接适用于每一侧。

## 评分说明

+2：给出 $|A_v| = g_{mb1}(r_{O1}\parallel r_{O3})$（或在明确输入/输出极性后给出带符号的 $A_v = -g_{mb1}(r_{O1}\parallel r_{O3})$），且正确写出 $g_{mb} = \eta g_m$ 与 $\eta = \gamma/(2\sqrt{2|\phi_F| + V_{in,CM} - V_{DD}})$（代入题给 PMOS 参数得 $\eta = 0.2\ \mathrm{V^{1/2}}/\sqrt{0.8\ \mathrm{V} + V_{in,CM} - V_{DD}}$；在 $V_{in,CM} = V_{DD}$ 时 $\eta \approx 0.22$，在 $V_{DD}$ 附近约 $0.2\text{–}0.3$）。+1：得到 $g_{mb1}(r_{O1}\parallel r_{O3})$ 但未用 $V_{in,CM}$ 表示 $\eta$，或 $\eta$ 存在轻微代数、符号或数值失误。0：衬底驱动结构正确（使用 $g_{mb1}$ 或 $\eta g_{m1}$），但将输出负载仅写作 $r_{O1}$ 或仅写作 $r_{O3}$。−2（作为事实断言）：将增益写成 $g_{m1}(r_{O1}\parallel r_{O3})$（当作栅极驱动）、声称 $\eta > 1$，或假设存在尾电流源并把衬底当作交流地。
