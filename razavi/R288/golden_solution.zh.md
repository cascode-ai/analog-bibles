$$
H(s)=\frac{V_Y(s)}{V_{in}(s)}=\frac{sR_{out}C_F-A}{1+s\tau},\qquad \tau=R_{out}(C_F+C_L).
$$

$$
V_Y(t)=\Delta V\left[-A+\left(A+\frac{C_F}{C_F+C_L}\right)e^{-t/\tau}\right],\qquad t\ge 0 .
$$

输出节点方程为 $\frac{V_Y+AV_{in}}{R_{out}}+sC_F(V_Y-V_{in})+sC_LV_Y=0$。对于正阶跃，$V_Y(s)=H(s)\Delta V/s$。输出初值为 $\Delta V\frac{C_F}{C_F+C_L}$，终值为 $-A\Delta V$。极点为 $s_p=-1/\tau$，右半平面零点为 $s_z=+A/(R_{out}C_F)$。

## 评分说明

+2：$H(s)$ 正确，极点为 $-1/[R_{out}(C_F+C_L)]$，右半平面零点为 $A/(R_{out}C_F)$，并给出阶跃响应，其初值为 $\Delta V C_F/(C_F+C_L)$、终值为 $-A\Delta V$、时间常数为 $R_{out}(C_F+C_L)$。+1：$H(s)$ 正确，但阶跃响应幅度有一处笔误。0：$H(s)$ 正确但未给阶跃响应，或阶跃响应正确而 $H(s)$ 有一处笔误。−2（将错误结论断言为正确）：遗漏零点、把零点放在左半平面、在极点中漏掉 $C_L$，或将 $C_L$ 计入零点。
