$V_{onn} \approx 1.43\ \mathrm{V}$；$V_{onp} \approx V_{DD} - 1.78\ \mathrm{V}$（例如 $V_{DD} = 2.5\ \mathrm{V}$ 时为 $0.72\ \mathrm{V}$）。

- $V_{onn} = V_{DSN5}(\mathrm{sat}) + V_{GSN1} = \sqrt{2\cdot100/(110\cdot10)} + 0.7 + \sqrt{2\cdot50/(110\cdot10)} \approx 0.4264 + 0.7 + 0.3015 = 1.4279\ \mathrm{V} \approx 1.43\ \mathrm{V}$。
- $V_{onp} = V_{DD} - V_{SDP5}(\mathrm{sat}) - V_{SGP1} = V_{DD} - \sqrt{2\cdot100/(50\cdot10)} - 0.7 - \sqrt{2\cdot50/(50\cdot10)} \approx V_{DD} - 0.6325 - 0.7 - 0.4472 = V_{DD} - 1.7797\ \mathrm{V} \approx V_{DD} - 1.78\ \mathrm{V}$。
- $V_{onn} + (V_{DD} - V_{onp}) \approx 1.4279 + 1.7797 = 3.2076\ \mathrm{V} \approx 3.21\ \mathrm{V}$ 是出现死区（dead zone）的临界电源电压：当 $V_{DD} < 3.21\ \mathrm{V}$ 时，$V_{onp} < V_{onn}$，在 $V_{onp} < V_{icm} < V_{onn}$ 范围内两级都不能完全导通（例如 $V_{DD} = 2.5\ \mathrm{V}$ 时为 $0.72\text{–}1.43\ \mathrm{V}$）；当 $V_{DD} > 3.21\ \mathrm{V}$ 时，在 $V_{onn}$ 与 $V_{onp}$ 之间两级都导通。

## 评分说明

+2：$V_{onn} \approx 1.43\ \mathrm{V}$（$1.40\text{–}1.46\ \mathrm{V}$；仅当明确说明计入体效应并给出所假设的工艺参数如 $\gamma_N = 0.4\ \mathrm{V}^{1/2}$、$2|\phi_F| = 0.7\ \mathrm{V}$ 且 p 沟道输入对的 n 阱接其公共源极时，也接受 $\approx 1.52\ \mathrm{V}$），且 $V_{onp} \approx V_{DD} - 1.78\ \mathrm{V}$（偏置差在 $1.75\text{–}1.81\ \mathrm{V}$ 内，或在明确说明所取 $V_{DD}$ 时给出对应数值），两个输入对（MN1/MN2 与 MP1/MP2）均按每管 $50\ \mu\mathrm{A}$、两个尾电流管（MN5、MP5）均按 $100\ \mu\mathrm{A}$ 计算。+1：两个开启电压的表达式均正确，其中一个结果正确而另一个有轻微算术笔误；或推导方法正确但 MN1/MP1 误按完整尾电流 $100\ \mu\mathrm{A}$ 计算（得到 $V_{onn} \approx 1.55\ \mathrm{V}$ 与 $V_{onp} \approx V_{DD} - 1.96\ \mathrm{V}$）。0：仅给出正确的 $V_{onn}$ 与 $V_{onp}$ 符号表达式而未计算数值，或只正确求出两个开启电压中的一个而另一个缺失或存在较大错误。−2（作为事实断言）：将 $V_{onn}$ 与 $V_{onp}$ 的物理含义互换（例如声称 n 沟道级可在接近地的低 $V_{icm}$ 下工作或 p 沟道级可在接近 $V_{DD}$ 时工作）、未说明任何 $V_{DD}$ 而将 $V_{onp}$ 断言为与电源电压无关的固定数值，或将 n 沟道与 p 沟道器件的 $K'_N$ 与 $K'_P$ 互换。
