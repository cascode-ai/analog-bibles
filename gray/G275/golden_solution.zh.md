$\mathcal{R} \approx 63.6$，$v_o/i_i \approx -98.2$ kΩ，$R_{in} \approx 1.78$ kΩ，$R_{out} \approx 232$ Ω（回归比法的精确结果，保留 3 位有效数字）。

- $g_m = \sqrt{2k'(W/L)I_D} = 4.243$ mS（饱和区）。
- $\mathcal{R}$（$i_i$ 开路）：用从漏极节点抽出到地的测试电流 $i_t$ 代替 $g_mv_{gs}$。因栅极开路，$R_F$ 中无电流（$v_g = v_d$），$i_t$ 仅流过 $R_L$，故 $v_{gs} = v_d = -i_tR_L$，返回电流 $i_r = g_mv_{gs} = -g_mR_Li_t$，回归比 $\mathcal{R} = -i_r/i_t = g_mR_L = 63.64$。
- $A_\infty = -R_F = -100$ kΩ（$g_m \to \infty$ 时栅极为虚地，$v_{gs} \to 0$）；$d$（$g_m = 0$）：$i_i$ 经 $R_F$ 流入 $R_L$，故 $d = +R_L = 15$ kΩ。
- $A = A_\infty\frac{\mathcal{R}}{1+\mathcal{R}} + \frac{d}{1+\mathcal{R}} = (-100\ \mathrm{k\Omega})\frac{63.64}{64.64} + \frac{15\ \mathrm{k\Omega}}{64.64} = -98{,}453\ \Omega + 232\ \Omega = -98{,}221\ \Omega \approx -98.2\ \mathrm{k\Omega}$（精确闭式：$R_L(1-g_mR_F)/(1+g_mR_L)$）。
- 布莱克曼公式（$R_{\text{port}} = R_{\text{port}}(0)\frac{1+\mathcal{R}(\text{short})}{1+\mathcal{R}(\text{open})}$）：两个端口均有 $\mathcal{R}(\text{short}) = 0$、$\mathcal{R}(\text{open}) = \mathcal{R} = 63.64$，且 $R_{in}(0) = R_F + R_L = 115\ \mathrm{k\Omega}$、$R_{out}(0) = R_L = 15\ \mathrm{k\Omega}$，因此 $R_{in} = \frac{115\ \mathrm{k\Omega}}{64.64} = 1.779\ \mathrm{k\Omega}$，$R_{out} = \frac{15\ \mathrm{k\Omega}}{64.64} = 232.1\ \Omega$。

## 评分说明

共求四个量。+2：$\mathcal R$ 在 62–65、增益在 −97.5 至 −99 kΩ、$R_{in}$ 在 1.74–1.82 kΩ、$R_{out}$ 在 227–237 Ω，且给出了 $A_\infty$、$d$ 和布莱克曼公式。+1：其中一个量因轻微笔误出错，或忽略 $d$（增益 ≈ −98.45 kΩ）但作出明确说明。0：四个量中答对两个。−2（作为事实断言）：声称输入开路却按 $R_F$ 对漏极接地负载计算 $\mathcal R$（得到 $g_m(R_L\|R_F)$）、增益符号错误，或布莱克曼公式中的比值倒置。
