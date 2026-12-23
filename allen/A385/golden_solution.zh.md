$t_p = 0.100\ \mu\mathrm{s}$（$100\ \mathrm{ns}$，受压摆率限制）。
- 分辨率 $V_{in}(\min) = (V_{OH}-V_{OL})/A_v(0) = 1\ \mathrm{V}/10^4 = 0.1\ \mathrm{mV}$，过驱动倍数 $k = V_{in}/V_{in}(\min) = 100\ \mathrm{mV}/0.1\ \mathrm{mV} = 1000$，主极点时间常数 $\tau_c = 1/\omega_p = 10\ \mu\mathrm{s}$。未限幅的单极点线性延迟仅为 $t_{p,\mathrm{lin}} = \tau_c\ln[2k/(2k-1)] = (10\ \mu\mathrm{s})\ln(2000/1999) \approx 5.00\ \mathrm{ns}$。
- 但线性响应要求的起始斜率为 $A_v(0)V_{in}/\tau_c = A_v(0)V_{in}\omega_p = (1000\ \mathrm{V})(10^5\ \mathrm{s^{-1}}) = 100\ \mathrm{V/\mu s} = 20\,SR \gg 5\ \mathrm{V/\mu s}$（在整个 $0.5\ \mathrm{V}$ 半摆幅内均保持 $\ge 99.95\ \mathrm{V/\mu s}$；等价地，$V_{in} = 100\ \mathrm{mV} \gg V_{in,\mathrm{slew}} = SR/[A_v(0)\omega_p] = 5\ \mathrm{mV}$）。
- 因此输出在整个半摆幅内都处于压摆状态：$t_p = \dfrac{(V_{OH}-V_{OL})/2}{SR} = \dfrac{0.5\ \mathrm{V}}{5\ \mathrm{V/\mu s}} = 0.100\ \mu\mathrm{s}$（$100\ \mathrm{ns}$）；超过 $5\ \mathrm{mV}$ 压摆阈值后，再增大过驱动也不能缩短延迟。

## 评分说明

+2：给出 $0.100\ \mu\mathrm{s}$（$0.1\ \mu\mathrm{s}$ 或 $100\ \mathrm{ns}$）并附有合理的压摆论证（说明线性斜率 $A_v(0)V_{in}\omega_p = 100\ \mathrm{V/\mu s}$ 在整个半摆幅内均超过压摆率 $SR = 5\ \mathrm{V/\mu s}$，或等价说明 $V_{in} = 100\ \mathrm{mV} > V_{in,\mathrm{slew}} = 5\ \mathrm{mV}$；按计入一阶 RC 漏电的压摆微分方程求得 $\approx 0.0995\text{–}0.1005\ \mu\mathrm{s}$ 同样给 +2）。+1：结果正确（$0.1\ \mu\mathrm{s}$ / $100\ \mathrm{ns}$），但压摆论证薄弱或缺失。0：同时算出了线性值（$5\ \mathrm{ns}$）与压摆值（$0.1\ \mu\mathrm{s}$）但未作取舍，或已判定受压摆率限制但出现孤立算术失误。−2（作为事实断言）：给出 $5\ \mathrm{ns}$（线性估计）作为最终答案，或给出 $0.2\ \mu\mathrm{s}$（按全摆幅计算，忽略了题干明确给出的半摆幅定义）。
