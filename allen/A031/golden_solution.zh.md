# 标准答案 - A031

## 参考答案

$N \approx 252$ 个方块（$252.3$，长度 $L \approx 1262\ \mu\mathrm{m}$），$R \approx 12.6\ \mathrm{k\Omega}$，$C \approx 12.6\ \mathrm{pF}$，$A_R = A_C \approx 6.31\times10^3\ \mu\mathrm{m}^2$（$6308\ \mu\mathrm{m}^2$，总面积 $\approx 1.26\times10^4\ \mu\mathrm{m}^2$）。

取标称值（$R_\square = 50\ \Omega/\square$，$W = 5\ \mu\mathrm{m}$，$C_A = 2\ \mathrm{fF/\mu m^2}$，$f_{-3\mathrm{dB}} = 1$ MHz）：

- 电阻：$R = N R_\square = 50N\ \Omega$，面积 $A_R = N W^2 = 25N\ \mu\mathrm{m}^2$。
- 电容：$f_{-3\mathrm{dB}} = 1/(2\pi RC) \Rightarrow C = 1/(2\pi N R_\square f_{-3\mathrm{dB}}) = 3.183\times10^{-9}/N$ F，面积 $A_C = C/C_A = 1.592\times10^6/N\ \mu\mathrm{m}^2$。
- 总面积最小化：$A(N) = A_R + A_C = 25N + 1.592\times10^6/N\ \mu\mathrm{m}^2$。令 $dA/dN = 0$（且 $d^2A/dN^2 > 0$），得 $A_R = A_C$ 及 $N = \sqrt{1.592\times10^6/25} = 252.3$ 个方块。
- 元件值与面积：$R = 50(252.3) = 12.62\ \mathrm{k\Omega}$，$C = 3.183\times10^{-9}/252.3 = 12.62$ pF，$A_R = A_C = 25(252.3) = 6308\ \mu\mathrm{m}^2$（若取整数 $N = 252$，则 $R = 12.60\ \mathrm{k\Omega}$，$C = 12.63$ pF，$A_R = 6300\ \mu\mathrm{m}^2$，$A_C = 6316\ \mu\mathrm{m}^2$）。

## 评分说明

+2：由正确的最小化方法（求导或等面积法）得出 $N \approx 250$（$\pm 3\%$）、$R \approx 12.6\ \mathrm{k\Omega}$、$C \approx 12.6$ pF、两部分面积各约 $6300\ \mu\mathrm{m}^2$（$\pm 3\%$）。+1：最优点正确但有一个数值算错（例如把电阻面积算成 $N \times 5\ \mu\mathrm{m}^2$），或数值均正确但未说明取最小值的依据。0：列出正确的面积表达式但未求出最优点，或任取某个 $N$ 并算出自洽的 $R$、$C$ 与面积。−2（作为事实断言）：认为电阻面积与 $N$ 无关、混淆 $\omega$ 与 $f$（结果相差 $2\pi$ 倍），或把极大值当作“最优点”。
