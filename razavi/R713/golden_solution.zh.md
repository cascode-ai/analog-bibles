# 参考答案 - R713

## 参考答案

采用均匀分布式 RC 线模型，不另加终端负载，导线自身的 Elmore 延迟为 0.74 ps。源阻抗产生的集总时间常数为 18.5 ps，是前者的 25 倍，驱动源占主导。

令 $L$、$W$ 为导线长、宽，$R_\square$ 为方块电阻，$C_A$ 为单位面积底面电容，$c_{fr}$ 为单位长度两侧合计边缘电容，$R_S=500\ \Omega$ 为源电阻，则

$$R_{wire}=R_\square L/W=40\ \Omega,\qquad C_{wire}=C_AWL+c_{fr}L=7\ \mathrm{fF}+30\ \mathrm{fF}=37\ \mathrm{fF}.$$

$$T_D=\tfrac12R_{wire}C_{wire}=0.74\ \mathrm{ps},\qquad \tau_{lumped}=R_SC_{wire}=18.5\ \mathrm{ps},\qquad \frac{\tau_{lumped}}{T_D}=25.$$

计入源电阻后，总 Elmore 延迟为

$$T_{total}=R_SC_{wire}+\tfrac12R_{wire}C_{wire}=19.24\ \mathrm{ps}\approx19.2\ \mathrm{ps}.$$

导线分布项仅使集总估计增加 4%。另一种度量是理想零电阻源驱动导线自身时的 50% 阶跃延迟，$T_{50}\approx0.38R_{wire}C_{wire}\approx0.56\ \mathrm{ps}$；它不是包含 500 Ω 源电阻的总延迟。

## 评分说明

+2：导线延迟约 0.74 ps（½RC）或约 0.56 ps（0.38RC），容差 ±5%，集总值为 18.5 ps，并指出导线自身延迟可忽略。约 25 倍的比较适用于 ½RC；采用允许的 0.38RC 度量时，比值约为 33 倍。

+1：有一处数值计算失误，但结论正确。

0：方法其余部分正确但忽略边缘电容（C = 7 fF，得到 0.14 ps 和 3.5 ps），或数值正确但未进行比较。

-2（将以下错误断言为事实）：颠倒方块数（使用 W/L 而非 L/W）、在 $T_D$ 中把源电阻用作导线电阻，或声称导线自身延迟与 $R_SC$ 相当或更大。
