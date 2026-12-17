# 标准答案 - A028

## 参考答案

$\Delta V_{T0} \approx 25$ mV（$24.6$ mV）：$t_{ox} = 200$ Å 时 $V_{T0} \approx 0.306$ V，$t_{ox} = 210$ Å 时 $V_{T0} \approx 0.330$ V（栅氧化层较厚的器件阈值电压较高）。

在 $T = 300$ K（$kT/q = 0.0259$ V，$n_i = 1.45\times10^{10}\ \mathrm{cm^{-3}}$，$\varepsilon_{Si} = 11.7\varepsilon_0$，$\varepsilon_{ox} = 3.9\varepsilon_0$）下，由 $V_{T0} = \phi_{MS} - 2\phi_F - Q_{b0}/C_{ox} - Q_{ss}/C_{ox}$ 及 $C_{ox} = \varepsilon_{ox}/t_{ox}$：

- 与 $t_{ox}$ 无关的项：$\phi_F(\text{衬底}) = -0.377$ V，$\phi_F(\text{栅}) = 0.563$ V，$\phi_{MS} = \phi_F(\text{衬底}) - \phi_F(\text{栅}) = -0.940$ V，$-2\phi_F = 0.753$ V，$Q_{b0} = -\sqrt{2q\varepsilon_{Si}N_A(-2\phi_F)} = -8.66\times10^{-8}\ \mathrm{C/cm^2}$，$Q_{ss} = qN_{ss} = 1.6\times10^{-9}\ \mathrm{C/cm^2}$。
- $t_{ox} = 200$ Å：$C_{ox} = 1.727\times10^{-7}\ \mathrm{F/cm^2}$，$-Q_{b0}/C_{ox} = 0.501$ V，$Q_{ss}/C_{ox} = 0.0093$ V $\Rightarrow V_{T0} = 0.306$ V。
- $t_{ox} = 210$ Å：$C_{ox} = 1.644\times10^{-7}\ \mathrm{F/cm^2}$，$-Q_{b0}/C_{ox} = 0.526$ V，$Q_{ss}/C_{ox} = 0.0097$ V $\Rightarrow V_{T0} = 0.330$ V。
- 差值：$\Delta V_{T0} = (-Q_{b0} - Q_{ss})\,\Delta t_{ox}/\varepsilon_{ox} = (8.66 - 0.16)\times10^{-8}\times(10\times10^{-8})/(3.453\times10^{-13}) = 0.0246\ \mathrm{V} \approx 25\ \mathrm{mV}$。

## 评分说明

+2：$\Delta V_{T0}$ = 23–27 mV，且指出较厚氧化层器件的阈值更高（分别算出 $\approx 0.306$ V 和 $\approx 0.330$ V，或直接计算电荷项的变化量均可）。+1：差值正确但其中一个绝对值有单处笔误，或差值大小正确但未说明变化方向。0：方法正确但因算术错误导致差值错误。−2（作为事实断言）：声称阈值不变（忽略 $1/C_{ox}$ 相关项）、声称较厚氧化层器件的阈值更低，或直接把整个 $V_{T0}$ 按 5% 缩放得出差值（$\approx 15$ mV）。
