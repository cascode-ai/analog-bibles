$A_v = \dfrac{g_{m1}}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}} \approx 0.903$ V/V；$R_{out} = \dfrac{1}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}} \approx 1.36$ kΩ。

- $g_{m1} = \sqrt{2K'_N(W/L)I_D} = \sqrt{2(110\ \mu\mathrm{A/V^2})(10)(200\ \mu\mathrm A)} \approx 663.3$ µS。
- $V_{SB1} = 0 - (-5) = 5$ V：$g_{mbs1} = \dfrac{\gamma\,g_{m1}}{2\sqrt{2|\phi_F|+V_{SB1}}} = \dfrac{(0.4\ \mathrm{V^{1/2}})(663.3\ \mu\mathrm S)}{2\sqrt{5.7\ \mathrm V}} \approx 55.6$ µS。
- $g_{ds1} = g_{ds2} = \lambda I_D = (0.04\ \mathrm{V^{-1}})(200\ \mu\mathrm A) = 8.0$ µS。
- 总电导 $g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2} \approx 734.9$ µS：$A_v \approx 0.9026 \approx 0.903$ V/V，$R_{out} \approx 1361\ \Omega \approx 1.36$ kΩ。
- 若在偏置计算中保留沟道长度调制因子 $(1+\lambda V_{DS})$（$V_{DS1} = V_{DS2} = 5$ V，$1+\lambda V_{DS} = 1.20$，$V_{OV1} \approx 0.550$ V），则 $g_{m1} = 2I_D/V_{OV1} \approx 726.6$ µS，$g_{mbs1} \approx 60.9$ µS；若仍取 $g_{ds} = \lambda I_D = 8.0$ µS，得 $A_v \approx 0.904$ V/V、$R_{out} \approx 1.24$ kΩ；若取精确的一级模型导数 $g_{ds} = \lambda I_D/(1+\lambda V_{DS}) \approx 6.67$ µS，则得 $A_v \approx 0.907$ V/V、$R_{out} \approx 1.25$ kΩ。两种处理均同样正确。

## 评分说明

+2：在 $V_{SB1} = 5$ V 下计入体效应，给出 $A_v$ 在 0.895–0.91 V/V、$R_{out}$ 在 1.22–1.39 kΩ 范围内的结果（采用 $g_m = \sqrt{2K'_N(W/L)I_D}$ 与 $g_{ds} = \lambda I_D$ 时为 0.903 V/V、1.36 kΩ；若偏置中保留 $(1+\lambda V_{DS})$ 因子使 $g_{m1} \approx 726.6$ µS，则约为 0.904–0.907 V/V、1.24–1.25 kΩ；两种均正确）。+1：存在轻微计算或舍入疏漏导致其中一个量略微超出上述范围，或略去 $g_{ds}$ 项（0.923 V/V、1.39 kΩ）。0：忽略体效应（0.976 V/V、1.47 kΩ）；方法正确但因计算失误导致其中一个量错误；或仅限于两个量之一的严重错误（例如增益正确但误取 $R_{out} \approx r_{ds}$）。−2（作为事实断言）：误判源极跟随器结构导致两个结果均错误（例如按共源级求增益，或同时给出大于 1 的增益与 $R_{out} \approx r_{ds}$）。
