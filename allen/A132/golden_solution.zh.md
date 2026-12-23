$A_v \approx -43.6$ V/V，$f_{-3\,\mathrm{dB}} \approx 283$ kHz。

- 推导：两管都饱和（衬底分别接各自电源轨，无体效应）时，输出端的小信号模型为 $g_{m1}v_{in}$ 和 $g_{m2}v_{in}$（两栅极都接 $v_{in}$，两源极都处于交流地）与 $r_{ds1}$、$r_{ds2}$ 并联。由 KCL：$(g_{m1} + g_{m2})v_{in} + (g_{ds1} + g_{ds2})v_{out} = 0$，故 $v_{out}/v_{in} = -(g_{m1} + g_{m2})/(g_{ds1} + g_{ds2})$。在常规 $\lambda_i V_{DSi} \ll 1$ 小信号近似下，代入 $g_{mi} = \sqrt{2K'_i(W_i/L_i)I_D}$ 和 $g_{dsi} = \lambda_i I_D$ 即得所给形式；增益按 $1/\sqrt{I_D}$ 下降。
- 数值计算：$g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(5)(200\ \mu\mathrm{A})} = 469.04\ \mu\mathrm{S}$，$g_{m2} = \sqrt{2(50\ \mu\mathrm{A/V^2})(5)(200\ \mu\mathrm{A})} = 316.23\ \mu\mathrm{S}$（$g_{m1} + g_{m2} = 785.27\ \mu\mathrm{S} \approx 785.3\ \mu\mathrm{S}$），$g_{ds1} + g_{ds2} = (0.04 + 0.05)\ \mathrm{V^{-1}} \cdot 200\ \mu\mathrm{A} = 18\ \mu\mathrm{S}$。故 $A_v = -785.27\ \mu\mathrm{S}/(18\ \mu\mathrm{S}) \approx -43.6$ V/V。
- 输出电容：$C_{out} = C_{gd1} + C_{gd2} + C_{bd1} + C_{bd2} + C_L = 10.11$ pF。故 $f_{-3\,\mathrm{dB}} = (g_{ds1}+g_{ds2})/(2\pi C_{out}) = 18\ \mu\mathrm{S}/[2\pi(10.11\ \mathrm{pF})] \approx 283$ kHz（$R_{out} = 55.6$ kΩ）。右半平面零点（right-half-plane zero）$f_z = (g_{m1}+g_{m2})/[2\pi(C_{gd1}+C_{gd2})] \approx 12.5$ GHz 可以忽略。

## 评分说明

分值在公式推导（约占三分之一）与两个数值结果之间分配。+2：正确写出 KCL 推导并完成参数代入，且 $A_v$ 在 −42.5 至 −44.5 V/V 之间、$f_{-3\,\mathrm{dB}}$ 在 280–287 kHz 之间（仅用 $C_L$ 算得 286 kHz 亦可）。+1：两个数值正确但推导仅略写，或其中一个数值有算术笔误。0：推导正确但两个数值均错，或数值正确但完全没有推导。−2（作为事实断言）：只计入单个跨导、写成 $g_{m1} - g_{m2}$、在不同电流下计算 $g_{ds}$，或按 $1/[(g_{m1}+g_{m2})^{-1}C_L]$ 计算带宽。
