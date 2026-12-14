$$
H(s)=\frac{V_Y(s)}{V_{in}(s)}=\frac{sR_{out}C_F-A}{1+s\tau},\qquad \tau=R_{out}C_F.
$$

$$
V_Y(t)=\Delta V\left[-A+\left(A+1\right)e^{-t/\tau}\right],\qquad t\ge 0 .
$$

输出节点方程为 $\frac{V_Y+AV_{in}}{R_{out}}+sC_F(V_Y-V_{in})=0$。对于正阶跃，$V_Y(s)=H(s)\Delta V/s$。输出初值为 $\Delta V$，终值为 $-A\Delta V$。极点为 $s_p=-1/\tau$，右半平面零点为 $s_z=+A/(R_{out}C_F)$。

## 评分说明

+2：给出正确的 $H(s)=(R_{out}C_Fs-A)/(1+R_{out}C_Fs)$ 或等价式、右半平面零点 $A/(R_{out}C_F)$、极点 $-1/(R_{out}C_F)$ 与阶跃响应 $\Delta V[-A+(1+A)e^{-t/(R_{out}C_F)}]$。+1：传递函数正确，但阶跃响应的系数有小瑕疵，例如初值正确但将指数项幅度写成 $A\Delta V$。0：传递函数正确但未给阶跃响应，或仅作定性描述。−2（将错误结论断言为正确）：给出没有零点的传递函数，例如 $-A/(1+R_{out}C_Fs)$，或使用 $(1+A)C_F$ 的密勒型极点、把零点置于左半平面，或把时间常数写成 $(1+A)R_{out}C_F$。
