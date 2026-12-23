$\mathrm{CMRR} = \left|\dfrac{A_{DM}}{A_{CM}}\right| \approx (1 + 2g_{m1,2}R_{SS})\,g_{m3,4}(r_{O1,2}\|r_{O3,4}) \approx 2g_{m1}g_{m3}R_{SS}(r_{O2}\|r_{O4})$；对于理想的尾电流源（$R_{SS} \to \infty$），它为无穷大。

- 差模增益（differential gain）：单端输出、以有源电流镜（active current mirror）为负载且 $g_m r_O \gg 1$ 时，$A_{DM} \approx g_{m1,2}(r_{O2}\|r_{O4})$。
- 共模增益：在 $g_{m1}r_{O1} \gg 1$ 且 $1/g_{m3} \ll r_{O1}$ 时，共模输入使每个漏极电流变化 $\Delta I \approx g_{m1}v_{CM}/(1 + 2g_{m1}R_{SS})$。二极管连接（diode-connected）的 $M_3$ 在 $g_{m3}r_{O3} \gg 1$ 时把它分得的电流转换为 $-\Delta I/g_{m3}$，由对称性，输出跟随二极管节点：$A_{CM} \approx -\dfrac{1}{1 + 2g_{m1,2}R_{SS}}\cdot\dfrac{g_{m1,2}}{g_{m3,4}}$，当 $2g_{m1,2}R_{SS} \gg 1$ 时 $\approx -\dfrac{1}{2g_{m3,4}R_{SS}}$。
- 两者幅值相除即得上面的 CMRR；例如，当 $R_{SS} \sim r_O$ 时，其量级为 $(g_m r_O)^2$。
- 在这个闭环电路中，运放的输入共模电平（common-mode level）跟随 $V_{in}$，因此有限的 CMRR 表现为约 $V_{in,CM}/\mathrm{CMRR}$ 的输入参考误差。

## 评分说明

+2：给出 $\mathrm{CMRR} \approx (1+2g_{m1,2}R_{SS})g_{m3,4}(r_{O1,2}\|r_{O3,4})$、大 $R_{SS}$ 近似 $2g_{m1}g_{m3}R_{SS}(r_{O2}\|r_{O4})$，或保留 $r_{O1,2}$ 与 $r_{O3,4}$ 的等价精确表达式，并对 $A_{CM}$ 给出合理推导（说明输出跟随二极管连接节点）；补充说明理想尾电流源（$R_{SS} \to \infty$）下 $\mathrm{CMRR} \to \infty$ 更佳。+1：量级与参数依赖关系正确（$\propto g_{m1}g_{m3}R_{SS}(r_{O2}\|r_{O4})$），但存在轻微疏漏，例如遗漏因子 2（如写成 $(1+g_{m1}R_{SS})g_{m3}(r_{O2}\|r_{O4})$ 或 $g_{m1}g_{m3}R_{SS}(r_{O2}\|r_{O4})$）、在 $A_{DM}$ 中漏掉 $r_{O2}$ 或 $r_{O4}$ 之一，或 $A_{CM}$ / $\mathrm{CMRR}$ 出现符号错误。0：按电阻负载差分对推导 $A_{CM}$（$|A_{CM}| \approx r_O/(2R_{SS})$ 或 $(r_{O2}\|r_{O4})/(2R_{SS})$，从而得到 $\mathrm{CMRR} \approx 2g_{m1}R_{SS}$）但其余逻辑正确，或仅给出理想尾电流源结果（$\infty$）并正确说明原因（未处理有限 $R_{SS}$）。-2（作为确定结论给出）：断言 CMRR 主要由反馈电容 $C_1$、$C_2$ 决定，在 $R_{SS}$ 有限时断言 $A_{CM} = 0$（错误的对称性论证），或仅将 $A_{DM}$ 当作 CMRR。
