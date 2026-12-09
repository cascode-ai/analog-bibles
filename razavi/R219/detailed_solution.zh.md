# 详细解答 - R219

### 在小信号电流中计入体效应

按教材的衬底接法，采用衬底接地的匹配 NMOS 对管。平衡时每管流过 $I_T/2$。两个源极都接 P，因此共用的 $V_{SB}=V_P$ 使对称偏置下的阈值和小信号参数相同。令 $g_m$、$g_{mb}$ 分别为漏极电流对 $V_{GS}$、$V_{BS}$ 的偏导数。

引理取 $\lambda=0$，所以 $\Delta I_i=g_m\Delta V_{GS,i}+g_{mb}\Delta V_{BS,i}$。两个控制电压分别为 $\Delta V_{GS,i}=\Delta V_{in,i}-\Delta V_P$、$\Delta V_{BS,i}=-\Delta V_P$，故
$$\Delta I_i=g_m\Delta V_{in,i}-(g_m+g_{mb})\Delta V_P,\qquad i=1,2.$$

<!-- diagram: diagram-01.cir -->

### 对 P 点列电流方程

理想尾源保持总电流恒定。将支路电流增量相加，得到
$$2(g_m+g_{mb})\Delta V_P=g_m(\Delta V_{in1}+\Delta V_{in2}).$$
两个输入增量互为相反数，导通时 $g_m+g_{mb}$ 为正，故 $\Delta V_P=0$。两管 $\Delta V_{BS,i}$ 均为零，支路电流增量为 $\pm g_m\Delta V_{in}$。用戴维南等效也可看出，两源极端口的电阻均为 $1/(g_m+g_{mb})$，驱动电压 $g_m\Delta V_{in,i}/(g_m+g_{mb})$ 彼此抵消。在此模型下，共模增量对应 $\Delta V_P=g_m\Delta V_{CM}/(g_m+g_{mb})$。

在有限输出电阻和对称漏极负载下，对称性也给出 P 点电压增量为零的结论。交换两支路保留 P 节点，但差分激励反号。由线性，激励反号也使响应反号，所以 P 点电压增量等于其相反数。

### 结论的适用范围

两管导通并满足饱和区平方律时，令 $k=\mu_n C_{ox}(W/L)$、$u=V_0-V_P-V_{TH}(V_P)$。两管共用阈值 $V_{TH}(V_P)$，总电流为
$$I_T=\tfrac{k}{2}(u+\Delta V_{in})^2+\tfrac{k}{2}(u-\Delta V_{in})^2=k(u^2+\Delta V_{in}^{\,2}).$$
$\Delta V_{in}$ 的一次项抵消。差分输入幅度有限时，二次项仍可能改变 $V_P$。
