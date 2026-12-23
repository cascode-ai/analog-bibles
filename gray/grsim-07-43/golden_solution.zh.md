两个晶体管均有 $g_m = \sqrt{2(180\ \mu\mathrm{A/V^2})(40)(100\ \mu\mathrm{A})} = 1.2$ mA/V，$r_o = 1/[(0.04\ \mathrm{V^{-1}})(100\ \mu\mathrm{A})] = 250\ \mathrm{k\Omega}$。

(a) 零值时间常数：$C_L$ 看到共源共栅输出电阻 $R_{L0} = r_{o2} + r_{o1} + g_{m2}r_{o2}r_{o1} = 75.5\ \mathrm{M\Omega}$ → $R_{L0}C_L = 151\ \mu\mathrm{s}$；$C_p$ 看到 $r_{o1} = 250\ \mathrm{k\Omega}$（输出开路时 $M_2$ 的源极相当于开路）→ $r_{o1}C_p = 50$ ns。因此 $T_0 = 151.05\ \mu\mathrm{s}$ → $|p_1| \approx 1/T_0 = 6.620\times10^3$ rad/s（1.054 kHz）。（精确直流增益为 $-g_{m1}r_{o1}(1 + g_{m2}r_{o2}) = -9.03\times10^4$，即 99.11 dB；作为对比，$-g_{m1}R_{L0} = -9.06\times10^4$。）

(b) 短路时间常数：$C_L$ 短路时，$C_p$ 看到 $R_{ps} = r_{o1}\parallel[r_{o2}/(1 + g_{m2}r_{o2})] = 250\ \mathrm{k\Omega}\parallel 830.6\ \Omega = 827.8\ \Omega$ → $R_{ps}C_p = 0.16556$ ns（约 0.1656 ns）；$C_p$ 短路时，$C_L$ 看到 $r_{o2} = 250\ \mathrm{k\Omega}$ → $r_{o2}C_L = 0.5\ \mu\mathrm{s}$。因此 $|p_2| \approx 1/(0.16556\ \mathrm{ns}) + 1/(0.5\ \mu\mathrm{s}) = 6.042\times10^9$ rad/s（962 MHz）。

(c) 对这一双极点线性小信号电路的精确（仿真）极零点求解给出 $p_1 = -6.620\times10^3$ rad/s（1.054 kHz）和 $p_2 = -6.042\times10^9$ rad/s（962 MHz），与估算值基本完全一致（误差 $< 0.001\%$），因为两个极点相距 $|p_2/p_1| \approx 9.1\times10^5 \approx 10^6$ 倍。

## 评分说明

手算部分：+2 需要 (a) 使用完整的共源共栅输出电阻得到 $|p_1| \approx 6.62\times10^3$ rad/s（约 1.05 kHz，$\pm 5\%$），以及 (b) 得到 $|p_2| \approx 6.04\times10^9$ rad/s（约 0.96 GHz，$\pm 5\%$）。正确的线性小信号仿真应在数个百分点内复现两个极点（精确线性模型误差 $< 0.01\%$；若使用有限 $V_{DS}$ 的 Level-1 晶体管仿真，$1+\lambda V_{DS}$ 会使 $g_m$ 与 $r_o$ 略有偏移）。−2（作为事实断言）：将 $C_L$ 看到的电阻取为 $r_o$ 或 $1/g_m$（主极点偏离数个数量级）、在 (b) 中认为 $C_p$ 看到 $r_{o1}$（约 $2.0\times10^7$–$2.2\times10^7$ rad/s，即约 $3.2$–$3.5$ MHz），或将极点报告为复数极点。
