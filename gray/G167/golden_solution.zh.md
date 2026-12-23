结构 (ii)，即 n 沟道输入对管配 p 沟道电流镜负载，输入失调电压约低 3 倍：$|V_{OS,\text{(ii)}}| \approx 5.77\ \mathrm{mV}$（$\approx 5.8\ \mathrm{mV}$）对 $|V_{OS,\text{(i)}}| \approx 17.3\ \mathrm{mV}$。

- 在两种结构中（均以 $M_1$–$M_2$ 表示输入对管、$M_3$–$M_4$ 表示电流镜负载，采用有源区平方律模型且 $\lambda = 0$），负载阈值失配 $|\Delta V_{t,\text{load}}| = 10\ \mathrm{mV}$ 引起电流镜电流误差 $g_{m,\text{load}}|\Delta V_{t,\text{load}}|$，需由输入对管的差模转单端跨导 $g_{m,\text{in}}$ 抵消，从而折算到输入端为 $|V_{OS}| = (g_{m,\text{load}}/g_{m,\text{in}})\,|\Delta V_{t,\text{load}}|$（在理想平方律模型下该式在大信号时同样严格成立）。
- 在各管 $W/L$ 相等且每管电流相同的条件下，$g_m = \sqrt{2\mu C_{ox}(W/L)|I_D|} \propto \sqrt{\mu C_{ox}}$，且 $\mu_n C_{ox}/(\mu_p C_{ox}) = 194/64.7 \approx 2.9985 \approx 3.00$：
  - **(i) p 沟道输入、n 沟道电流镜：** $g_{m3}/g_{m1} = \sqrt{194/64.7} \approx 1.732$（$\approx \sqrt{3}$），得 $|V_{OS,\text{(i)}}| \approx 17.32\ \mathrm{mV} \approx 17.3\ \mathrm{mV}$。
  - **(ii) n 沟道输入、p 沟道电流镜：** $g_{m3}/g_{m1} = \sqrt{64.7/194} \approx 0.5775$（$\approx 1/\sqrt{3}$），得 $|V_{OS,\text{(ii)}}| \approx 5.775\ \mathrm{mV} \approx 5.77\ \mathrm{mV}$（$\approx 5.8\ \mathrm{mV}$）。
  - 比值：$|V_{OS,\text{(i)}}|/|V_{OS,\text{(ii)}}| = \mu_n C_{ox}/(\mu_p C_{ox}) = 194/64.7 \approx 3.00$。
- 迁移率较高的 n 沟道器件使输入对管具有较大的 $g_m$（将负载电流误差除小），而 $g_m$ 较低的 p 沟道器件在相同阈值失配下产生的电流误差也较小。一般而言，使负载的 $g_{m,\text{load}}$ 相对于输入对管的 $g_{m,\text{in}}$ 较小即可减小负载引起的失调，例如采用较长的负载沟道或较小的负载 $W/L$。

## 评分说明

+2：选定结构 (ii)，通过小信号跨导比 $g_{m,\text{load}}/g_{m,\text{in}}$ 或等价的平方律大信号 $I_D$–$V_{GS}$ 平衡关系给出严密推导，得到 $\sqrt{3}$ 与 $1/\sqrt{3}$ 的缩放因子（$|V_{OS,\text{(i)}}| \approx 17.0\text{–}17.5\ \mathrm{mV}$ 对 $|V_{OS,\text{(ii)}}| \approx 5.6\text{–}6.0\ \mathrm{mV}$，比值约 3 倍）。+1：选择正确且 $g_{m,\text{load}}/g_{m,\text{in}} \propto \sqrt{(\mu C_{ox})_{\text{load}}/(\mu C_{ox})_{\text{in}}}$ 的推导正确，但缺少具体数值（例如只给出约 3 倍比值）或其中一个数值因轻微算术笔误出错。0：选定结构 (ii) 但理由笼统（例如仅称“n 沟道器件更快”而未联系到 $g_m$ 或 $\mu C_{ox}$），或 $g_{m,\text{load}}/g_{m,\text{in}}$ 关系正确但迁移率标度出错（例如漏掉平方根、误用 $g_m \propto \mu C_{ox}$，得到 $30\ \mathrm{mV}$ 对 $3.3\ \mathrm{mV}$ 及 9 倍比值）。−2（作为事实断言）：选定结构 (i)（例如将跨导比颠倒为 $g_{m,\text{in}}/g_{m,\text{load}}$），或断言两种结构因负载阈值失配均为 $10\ \mathrm{mV}$ 而具有相同的输入失调电压。
