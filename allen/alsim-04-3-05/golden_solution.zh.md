手工分析：$V_{OUT}(\min) = 2V_{ON} \approx 0.43$ V（计入 M2 的体效应后，在其饱和区边缘处约为 0.39 V）；$r_{out} \approx g_{m2}r_{ds1}r_{ds2} \approx 0.59$ GΩ（计入 $g_{mbs2}$ 时约为 0.72 GΩ）。仿真得到的 $i_{OUT}$ 低于 10 µA，因为 M1 的漏源电压远低于二极管连接的 M3（在 LEVEL 3 中引发 DIBL/CLM 电流偏低；在计入体效应的 LEVEL 1 中还会使 M1 略微进入线性区）。

- $V_{ON}$（4/1，10 µA）= $\sqrt{2\times10/(110\times4)}$ = 0.213 V；M4（1/1）的过驱动电压为 0.426 V = $2V_{ON}$。M1 的栅极：0.913 V；M2 的栅极：$V_T + 2V_{ON}$ = 1.126 V。
- 不计体效应时：$V_{DS1} = V_{G2} - V_{GS2} = V_{ON}$，因此 M1 恰好处于饱和区边缘，$V_{OUT}(\min) = 2V_{ON}$ = 0.426 V。
- 计入 M2 的体效应（body effect）时（$V_{SB2} = V_{DS1}$ ≈ 0.17 V 使 $V_{T2}$ 升至约 0.74 V）：$V_{DS1}$ ≈ 0.17–0.18 V < $V_{ON}$ = 0.213 V，因此 M1 被略微推入线性区（triode region）。M2 在 $v_{OUT} = V_{G2} - V_{T2}$ ≈ 0.39 V 处到达饱和区边缘。自洽的 LEVEL-1 求解给出 $i_{OUT}$ ≈ 9.5 µA。
- $g_{m2} = \sqrt{2\times110\ \mu\times4\times10\ \mu} = 93.8\ \mu\mathrm{A/V}$，$r_{ds}$ = 2.5 MΩ：若 M1 处于饱和区，则 $r_{out} \approx 5\ \mathrm{M\Omega} + 586\ \mathrm{M\Omega} \approx 0.59$ GΩ（计入 $g_{mbs2} \approx 20.1\ \mu\mathrm{S}$ 时约为 0.72 GΩ）；若 M1 处于线性区，其 $r_{ds1}$ 以及 $r_{out}$ 都会更低。
- 预期的 LEVEL-3 仿真结果：$i_{OUT}$ 明显低于 10 µA（对该模型卡，$v_{OUT}$ = 2 V 时 ≈ 7.62 µA，仿真 $r_{out}$ ≈ 7.6 MΩ），因为 M3（$V_{DS3} = V_{GS3} = 0.830$ V）与 M1（$V_{DS1} = 0.282$ V，由于 $V_{DSAT1} \approx 0.14$ V，M1 仍处于饱和区）的漏源电压差异很大：静态反馈项（ETA = 0.1）使 M1 的阈值比 M3 高约 20 mV，沟道长度调制（KAPPA）带来较小的额外不足。$i_{OUT}$–$v_{OUT}$ 曲线在约 0.4 V 以上趋于平坦。

## 评分说明

正确答案应给出 $V_{OUT}(\min)$ ≈ 0.39–0.43 V（$2V_{ON}$），手算 $r_{out}$ 在 0.55–0.75 GΩ 范围内，以及低于 10 µA 的仿真 $i_{OUT}$（约 7–9.8 µA；采用题给 LEVEL-3 模型卡在 $v_{OUT}$ = 2 V 时约为 7.6 µA），并由 M3 与 M1 的 $V_{DS}$ 不相等作出解释（LEVEL 3 中引起 DIBL/CLM 失配，或平方律/LEVEL 1 中叠加 λ 失配并使 M1 处于线性区边缘或进入线性区）。若给出 $V_{OUT}(\min) = V_T + 2V_{ON}$（1.13 V，标准共源共栅值）、$r_{out} = r_{ds}$，或未经合理解释而报告远高于 10 µA 的仿真电流，均判定为错误。
