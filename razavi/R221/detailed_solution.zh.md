# 详细解答 - R221

### 对称偏置与尾电阻的节点方程

两输入直流值均为 $V_0$ 时，两器件的控制电压同为 $V_0-V_P$，偏置电流同为 $I_0=V_P/(2R_T)$，小信号跨导同为 $g_m$。按图 4.20 定义两器件的控制电压增量为 $\Delta V_1=\Delta V_{in1}-\Delta V_P$、$\Delta V_2=\Delta V_{in2}-\Delta V_P$；若各器件的电流只由控制电压决定，例如忽略沟道长度调制和体效应的饱和 MOSFET，则
$$
\Delta I_1=g_m\Delta V_1=g_m(\Delta V_{in1}-\Delta V_P),\qquad
\Delta I_2=g_m\Delta V_2=g_m(\Delta V_{in2}-\Delta V_P).
$$

<!-- diagram: diagram-01.cir -->

尾电阻的电流变化为 $\Delta V_P/R_T$。由电流守恒，尾电流增量等于两支路电流增量之和，得到
$$
(2g_m+1/R_T)\Delta V_P=g_m(\Delta V_{in1}+\Delta V_{in2}).
$$
两个输入增量等幅反向时，右边为零。由于 $R_T>0$、$g_m\ge0$，因此 $\Delta V_P=0$。由此进一步得到 $\Delta I_1=-\Delta I_2=g_m\Delta V_{in}$，尾电流增量也为零。若两输入同向变化 $\Delta V_{CM}$，同一方程给出 $\Delta V_P=2g_mR_T\Delta V_{CM}/(1+2g_mR_T)$。

### 推广到匹配的线性器件

令 $H_1$、$H_2$ 为分别驱动一个输入、另一个输入保持不变时，到 P 点的增益。对换两支路会互换两激励而保留 P 点及尾电阻，故 $H_1=H_2$。由叠加有 $\Delta V_P=H_1\Delta V_{in1}+H_2\Delta V_{in2}=0$。这一论证利用整个线性电路的对称性，包括器件上端的负载。若两器件还具有其他匹配的小信号项，证明仍成立。

有限差分输入下，平方律可用来说明线性结果的适用范围。令 $k=\mu_n C_{ox}(W/L)$、$u=V_0-V_P-V_{TH}$。两管均导通且饱和时，$V_P/R_T=k(u^2+\Delta V_{in}^{\,2})$。虽然一阶变化为零，二次项仍可能使偏置移动。
