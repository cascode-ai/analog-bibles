# 详细步骤 - G167

在两种第一级结构中，均以 $M_1$–$M_2$ 表示差分输入对管，以 $M_3$–$M_4$ 表示电流镜负载（其中 $M_3$ 接成二极管形式并连至 $M_1$ 漏极，$M_4$ 连至 $M_2$ 漏极即第一级输出节点）。所有晶体管均工作在有源区，采用无短沟道效应的平方律模型（忽略沟道长度调制，$\lambda = 0$）：

$$
|I_D| = \frac{1}{2}\mu C_{ox}\frac{W}{L}\bigl(|V_{GS}| - |V_t|\bigr)^2,\qquad
g_m = \frac{\partial |I_D|}{\partial |V_{GS}|} = \sqrt{2\mu C_{ox}\frac{W}{L}|I_D|}.
$$

由于两运放的第二级完全相同且 MOS 栅极输入直流电流为零，唯一的失配是负载管之间的阈值电压差 $|\Delta V_{t,\text{load}}| = |V_{t3} - V_{t4}| = 10\ \mathrm{mV}$，因此求出平衡第一级（$I_{D1} = I_{D3}$ 且 $I_{D2} = I_{D4}$）所需的输入参考失调电压幅值 $|V_{OS}|$，再比较两种器件极性下的大小。

### 第 1 步 — 负载阈值失配引起的输入参考失调

**小信号推导：** $M_3$ 与 $M_4$ 具有相同的栅源电压（$|V_{GS3}| = |V_{GS4}|$）及相同的标称 $W/L$ 与偏置电流，因此阈值电压差 $|\Delta V_{t,\text{load}}|$ 在电流镜两支路之间产生的漏极电流差幅值为

$$
|I_{D3} - I_{D4}| = g_{m,\text{load}}\,|\Delta V_{t,\text{load}}|
$$

（其中 $g_{m,\text{load}} = g_{m3} \approx g_{m4}$）。在恒定尾电流偏置下，向完全匹配的输入对管 $M_1$–$M_2$ 施加差模输入电压 $V_{OS}$，会在两管栅源极之间等分产生 $\pm V_{OS}/2$ 的电压增量，使两管漏极电流分别变化 $+\tfrac{1}{2}g_{m,\text{in}}V_{OS}$ 与 $-\tfrac{1}{2}g_{m,\text{in}}V_{OS}$（其中 $g_{m,\text{in}} = g_{m1} = g_{m2}$）。由此，输入对管产生的两支路电流差为

$$
|I_{D1} - I_{D2}| = \left|\frac{1}{2}g_{m,\text{in}}V_{OS} - \left(-\frac{1}{2}g_{m,\text{in}}V_{OS}\right)\right| = g_{m,\text{in}}|V_{OS}|.
$$

第一级处于平衡工作点时，两个漏极节点的基尔霍夫电流定律（KCL）要求 $I_{D1} = I_{D3}$ 且 $I_{D2} = I_{D4}$，故 $|I_{D1} - I_{D2}| = |I_{D3} - I_{D4}|$：

$$
g_{m,\text{in}}|V_{OS}| = g_{m,\text{load}}\,|\Delta V_{t,\text{load}}| \implies
|V_{OS}| = \frac{g_{m,\text{load}}}{g_{m,\text{in}}}\,|\Delta V_{t,\text{load}}| = \frac{g_{m3}}{g_{m1}}\,|\Delta V_{t,\text{load}}|,\qquad |\Delta V_{t,\text{load}}| = 10\ \mathrm{mV}.
$$

*（大信号平方律精确检验：）* 令 $k_{\text{in}} = \tfrac{1}{2}\mu_{\text{in}}C_{ox}(W/L)_{\text{in}}$、$k_{\text{load}} = \tfrac{1}{2}\mu_{\text{load}}C_{ox}(W/L)_{\text{load}}$。由负载管等 $|V_{GS}|$ 条件 $|V_{t3}| + \sqrt{I_{D1}/k_{\text{load}}} = |V_{t4}| + \sqrt{I_{D2}/k_{\text{load}}}$ 可得 $\bigl|\sqrt{I_{D1}} - \sqrt{I_{D2}}\bigr| = \sqrt{k_{\text{load}}}\,|\Delta V_{t,\text{load}}|$。对匹配的输入对管（$|V_{t1}| = |V_{t2}|$），有

$$
|V_{OS}| = \bigl||V_{GS1}| - |V_{GS2}|\bigr| = \frac{\bigl|\sqrt{I_{D1}} - \sqrt{I_{D2}}\bigr|}{\sqrt{k_{\text{in}}}} = \sqrt{\frac{\mu_{\text{load}}C_{ox}(W/L)_{\text{load}}}{\mu_{\text{in}}C_{ox}(W/L)_{\text{in}}}}\,|\Delta V_{t,\text{load}}|.
$$

因此，在理想平方律模型（$\lambda = 0$）下，上述关系即使在大信号下也严格成立，且只要所有晶体管保持在有源区，就与偏置电流大小无关。

### 第 2 步 — 两种结构的跨导之比与失调数值

由于所有晶体管的 $W/L$ 相等且输入对管与电流镜中每个器件的标称电流相同，有 $g_m = \sqrt{2\mu C_{ox}(W/L)|I_D|} \propto \sqrt{\mu C_{ox}}$，跨导比仅取决于 $\mu C_{ox}$：

$$
\frac{\mu_n C_{ox}}{\mu_p C_{ox}} = \frac{194\ \mu\mathrm{A/V^2}}{64.7\ \mu\mathrm{A/V^2}} \approx 2.9985 \approx 3.00.
$$

保留未舍入的中间值计算：

- **(i) p 沟道输入对管（$M_1$–$M_2$）、n 沟道电流镜负载（$M_3$–$M_4$）：**

$$
\frac{g_{m3}}{g_{m1}} = \sqrt{\frac{\mu_n C_{ox}}{\mu_p C_{ox}}} = \sqrt{\frac{194}{64.7}} \approx 1.7316\quad(\approx \sqrt{3} \approx 1.73),
$$

$$
|V_{OS,\text{(i)}}| = \sqrt{\frac{194}{64.7}} \times 10\ \mathrm{mV} \approx 17.32\ \mathrm{mV} \approx 17.3\ \mathrm{mV}.
$$

- **(ii) n 沟道输入对管（$M_1$–$M_2$）、p 沟道电流镜负载（$M_3$–$M_4$）：**

$$
\frac{g_{m3}}{g_{m1}} = \sqrt{\frac{\mu_p C_{ox}}{\mu_n C_{ox}}} = \sqrt{\frac{64.7}{194}} \approx 0.5775\quad\left(\approx \frac{1}{\sqrt{3}} \approx 0.577\right),
$$

$$
|V_{OS,\text{(ii)}}| = \sqrt{\frac{64.7}{194}} \times 10\ \mathrm{mV} \approx 5.775\ \mathrm{mV} \approx 5.77\ \mathrm{mV}\quad(\approx 5.8\ \mathrm{mV}).
$$

两者幅值之比为

$$
\frac{|V_{OS,\text{(i)}}|}{|V_{OS,\text{(ii)}}|} = \frac{\mu_n C_{ox}}{\mu_p C_{ox}} = \frac{194}{64.7} \approx 3.00.
$$

### 第 3 步 — 结论

**结构 (ii)，即 n 沟道输入对管加 p 沟道电流镜负载，输入失调电压较低**：约 $5.77\ \mathrm{mV}$（$\approx 5.8\ \mathrm{mV}$），而结构 (i) 约为 $17.3\ \mathrm{mV}$，相差约 $3$ 倍。从物理上看，迁移率较高的 n 沟道器件使输入对管具有较大的跨导 $g_{m,\text{in}}$，从而把负载的电流误差除小；而 $g_m$ 较低的 p 沟道器件在相同的 $10\ \mathrm{mV}$ 阈值失配下产生的负载电流误差也更小。更一般地，使负载跨导 $g_{m,\text{load}}$ 相对输入对管跨导 $g_{m,\text{in}}$ 较小（例如加长负载管沟道或减小负载管 $W/L$）即可减小负载对输入失调电压的贡献。
