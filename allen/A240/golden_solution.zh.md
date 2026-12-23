设小信号电流镜增益 $B = \dfrac{g_{m3}}{g_{m2}} = \dfrac{(W/L)_3}{(W/L)_2} = 100$：

$$\frac{v_{out}}{v_{in}} = \frac{g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)R_L}{1 + g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)R_L} = \frac{(1+B)g_{m1}R_L}{1 + (1+B)g_{m1}R_L} = \frac{101\,g_{m1}R_L}{1 + 101\,g_{m1}R_L},$$

$$R_{out} = \frac{1}{g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)} = \frac{1}{(1+B)g_{m1}} = \frac{1}{101\,g_{m1}}\quad\text{（不包括 }R_L\text{）}.$$

数值计算：$A_v \approx 0.70\ \mathrm{V/V}$（$0.702\ \mathrm{V/V}$），$R_{out} \approx 21\ \Omega$（$21.2\ \Omega$；若并联计入 $R_L$，则 $R_{out}\parallel R_L \approx 15\ \Omega$，$14.9\ \Omega$）。

- 小信号模型（忽略 $r_{ds}$ 和体效应）：M1 从漏极到源极的小信号电流为 $i_{d1} = g_{m1}(v_{in}-v_{out})$。二极管连接的 M2 给出 $v_{sg2} = i_{d1}/g_{m2}$，故 M3 向输出节点注入 $i_{d3} = g_{m3}v_{sg2} = (g_{m3}/g_{m2})i_{d1} = B i_{d1}$。理想 1-mA 电流沉无交流电流，在输出节点列 KCL 得 $(1+B)g_{m1}(v_{in}-v_{out}) = v_{out}/R_L$。
- 局部负反馈（local negative feedback）使跟随器的等效跨导乘以 $1+g_{m3}/g_{m2} = 1+B = 101$，从而将从输出端向电路内看进去（不含 $R_L$）的输出电阻降低为 $R_{out} = 1/[(1+B)g_{m1}]$。
- 直流偏置（$V_{out,\mathrm{dc}} = 0\ \mathrm{V}$，故 $R_L$ 中无直流电流）：1-mA 电流沉承载 $I_{D1} + I_{D3} = (1+B)I_{D1}$，因此 $I_{D1} = I_{D2} = 1\ \mathrm{mA}/101 = 9.901\ \mu\mathrm{A}$，$I_{D3} = 0.9901\ \mathrm{mA}$。三只器件均处于饱和区（$V_{OV1} = 0.0424\ \mathrm{V} < V_{DS1} = 1.671\ \mathrm{V}$；M2 为二极管连接；$V_{OV3} = 0.629\ \mathrm{V} < V_{SD3} = 3.0\ \mathrm{V}$）。
- 数值计算（保留未舍入中间值）：$g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(100)(9.901\ \mu\mathrm{A})} = 466.7\ \mu\mathrm{S}$ $\rightarrow$ $(1+B)g_{m1} = 47.14\ \mathrm{mS}$ $\rightarrow$ $R_{out} = 21.2\ \Omega$；$(1+B)g_{m1}R_L = 2.357$ $\rightarrow$ $A_v = 2.357/3.357 = 0.702\ \mathrm{V/V}$。

## 评分说明

+2：给出含 $(1+g_{m3}/g_{m2}) = (1+B) = 101$ 因子的正确代数表达式（写成 $g_{m1}, g_{m2}, g_{m3}, R_L$ 形式，或代入 $B = 100$ 化简为 $101\,g_{m1}$ 与 $R_L$ 均可），$I_{D1} = 1\ \mathrm{mA}/101 \approx 9.90\ \mu\mathrm{A}$，且数值结果 $A_v \approx 0.70\ \mathrm{V/V}$（$0.68\text{–}0.72$）、$R_{out} \approx 21.2\ \Omega$（$20.5\text{–}22\ \Omega$；若明确声明并联计入 $R_L$，则 $R_{out}\parallel R_L \approx 14.9\ \Omega$，容差 $14.5\text{–}15.5\ \Omega$）。+1：小信号方法正确，但在偏置 KCL 中忽略 M1 支路而取 $I_{D1} = 1\ \mathrm{mA}/100 = 10\ \mu\mathrm{A}$、将 $1+B = 101$ 误作 $B = 100$，或有其他轻微计算/舍入笔误；或者数值正确但代数表达式缺失/不完整。0：代数表达式和推导思路正确，但误将 M1 的直流偏置电流取为全部 1 mA（算得 $R_{out} \approx 2.1\ \Omega$、$A_v \approx 0.96\ \mathrm{V/V}$）；或者代数表达式与数值计算两项中仅对一项。−2（作为确定结论给出）：忽略电流镜反馈（$R_{out} = 1/g_{m1}$，在 $9.9\ \mu\mathrm{A}$ 下约 $2.1\ \mathrm{k\Omega}$，在 1 mA 下约 $213\ \Omega$）、将镜像比写反（$1/100$）、反馈极性错误导致负输出电阻，或给出大于 $1\ \mathrm{V/V}$ 的电压增益。
