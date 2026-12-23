$A_v \approx -1.97$ V/V（忽略 $g_{ds}$ 时为 −2.10），$R_{out} \approx 13.3$ kΩ（14.1 kΩ $= 1/g_{m2}$），$f_{-3\,\mathrm{dB}} \approx 11.6$ MHz（只计 $g_{m2}$ 时为 10.9 MHz）。

- $g_{m1} = \sqrt{2 \cdot 110\ \mu \cdot 2 \cdot 50\ \mu} = 148.3\ \mu$S，$g_{m2} = 70.7\ \mu$S，$g_{ds1} = 2\ \mu$S，$g_{ds2} = 2.5\ \mu$S。
- $A_v = -g_{m1}/(g_{m2} + g_{ds1} + g_{ds2}) = -148.3/75.2 = -1.97$，$R_{out} = 1/(75.2\ \mu\mathrm{S}) = 13.3$ kΩ。
- 电容：M2 的栅极和漏极都接在输出端，因此 $C_{gd2}$ 被短路，$C_{gs2}$ 接在输出端与 $V_{DD}$（交流地）之间。$C_{out} = C_{bd1} + C_{bd2} + C_{gs2} + C_L = 1025$ fF，$C_M = C_{gd1} = 4$ fF。
- $f_{-3\,\mathrm{dB}} = (g_{m2} + g_{ds1} + g_{ds2})/[2\pi(C_{out} + C_M)] = 75.2\ \mu\mathrm{S}/(2\pi \cdot 1.029\ \mathrm{pF}) = 11.6$ MHz。右半平面零点（right-half-plane zero）位于 $f_z = g_{m1}/(2\pi C_{gd1}) \approx 5.9$ GHz（$\omega_z = g_{m1}/C_{gd1} \approx 3.71 \times 10^{10}$ rad/s）。

## 评分说明

+2：$A_v$ 在 −1.95 至 −2.10 之间，$R_{out}$ 为 13–14.2 kΩ，$f_{-3\,\mathrm{dB}}$ 为 10.8–11.8 MHz（计入或不计 $g_{ds}$ 均可），且电容归类正确（排除被短路的 $C_{gd2}$，且不在输出端对 $C_{gd1}$ 做密勒倍增）。+1：某一项因计算笔误偏差，或误将 $C_{gd2}$ 计入输出电容（仅使 $f_{-3\,\mathrm{dB}}$ 变化不到 0.5%，属轻微概念疏漏）。0：增益与 $R_{out}$ 正确，但因电容组合错误导致频率错误。−2（作为确定结论给出）：将二极管负载误作电流源负载（增益 ≈ −33，$f_{-3\,\mathrm{dB}} \approx 0.7$ MHz），在输出端按增益对 $C_{gd1}$ 做密勒倍增（即便大负载电容 $C_L$ 掩盖了数值偏差），或把以 rad/s 为单位的结果误标为 Hz。
