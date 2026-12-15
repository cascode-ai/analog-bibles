# R317 详细解答

### 1. 化为仅含输出节点的半电路

平衡差分激励下，尾节点为交流虚地。理想源固定受驱动栅端的电压，所以 $C_{GS1}$ 不会产生输入极点。在半电路中，二极管连接的 PMOS 负载给出 $R_{out}=(1/g_{m3})\parallel r_{O1}\parallel r_{O3}$。栅偏置交流固定的 PMOS 电流源给出 $R_{out}=r_{O1}\parallel r_{O3}$。两种负载的小信号电阻和电容都接到漏极，只有一个独立的电压节点。

<!-- diagram: diagram-01.cir -->

半电路输入为 $v_i=v_{in}/2$，按对应极性取差的差分增益等于 $v_o/v_i$。设 $C_{out}$ 为输出到交流地的电容之和，含两只管的漏结电容，以及二极管连接负载的 $C_{GS3}$ 或栅压交流固定负载的 $C_{GD3}$。由输出节点电流方程 $(v_i-v_o)sC_{GD1}=g_{m1}v_i+v_o/R_{out}+sC_{out}v_o$，得

$$
H(s)=\frac{v_o}{v_i}
=-\frac{g_{m1}-sC_{GD1}}{1/R_{out}+sC_T}
=-A_0\frac{1-s/\omega_z}{1+s/\omega_p},
\qquad C_T=C_{out}+C_{GD1},\quad
\omega_z=\frac{g_{m1}}{C_{GD1}}.
$$

其中 $A_0=g_{m1}R_{out}$，$\omega_p=1/(R_{out}C_T)$。以下从直流开始连续追踪频率响应，相位滞后以直流增益的符号为基准。

### 2. 求增益下降到 1 时的相位

在主导单极点近似下，$|H(j\omega)|=A_0/\sqrt{1+(\omega/\omega_p)^2}$。令其为 1，得到 $A_0>1$ 时的正频率交越点 $\omega_u=\omega_p\sqrt{A_0^2-1}$，对应滞后为 $\arctan\sqrt{A_0^2-1}<90^\circ$。若二极管负载使 $A_0\le1$，则无下降交越。

保留前馈时，令 $k=C_{GD1}/C_T<1$。增益平方为 $|H(j\omega)|^2=[A_0^2+k^2(\omega/\omega_p)^2]/[1+(\omega/\omega_p)^2]$。在交越点，

$$
\frac{\omega_u}{\omega_p}=\sqrt{\frac{A_0^2-1}{1-k^2}},\qquad
\phi_{\rm lag}=\arctan(\omega_u/\omega_p)+\arctan(\omega_u/\omega_z)
<90^\circ+\arcsin k.
$$

第二项的上界来自 $\omega_u/\omega_z=(k/A_0)(\omega_u/\omega_p)<k/\sqrt{1-k^2}$。因此达到 135° 要求 $k>1/\sqrt2$。按通常的饱和区模型，输入管的 $C_{GD1}$ 只含交叠电容，输出还接漏结和负载电容，故 $k$ 较小。上述结论适用于该器件电容范围。若把直流反相计为 $-180^\circ$，相位随频率从该值继续向更负的方向展开。折回后的主值角采用另一种约定。
