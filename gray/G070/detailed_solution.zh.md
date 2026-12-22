# 详细解答 - G070

### 1. 求直流偏置

每个 NPN 的集电极经 $R_C$ 接至 $+V_{CC}$。修改后的电路中，每个发射极各经一个 $R_E$ 接至公共尾节点 $V_X$。尾电流源从该节点指向 $-V_{EE}$，并与 $R_{\text{TAIL}}$ 并联。两个基极的直流电压均为 0 V，因此两管的直流电流相等。

采用正向放大区的指数模型和 $I_E=I_C+I_B$，写出基极至发射极及发射极电阻上的压降，并在尾节点应用基尔霍夫电流定律。

$$
\begin{aligned}
V_{BE}&\simeq V_T\ln\!\left(\frac{I_C}{I_S}\right),&
I_C&=\frac{\beta_F}{\beta_F+1}I_E,\\
V_X&=-V_{BE}-I_ER_E,&
2I_E&=I_{\text{TAIL}}+\frac{V_X+V_{EE}}{R_{\text{TAIL}}}.
\end{aligned}
$$

先取 $I_E=I_{\text{TAIL}}/2=10.00\,\mu\mathrm{A}$，得到 $I_C\simeq9.950\,\mu\mathrm{A}$ 和 $V_{BE}\simeq0.5567\,\mathrm{V}$。代入尾节点方程，得到更新值 $I_E\simeq10.220\,\mu\mathrm{A}$。用该电流重新计算：

$$
\begin{aligned}
I_C&\simeq\frac{200}{201}(10.220\,\mu\mathrm{A})=10.169\,\mu\mathrm{A},\\
V_{BE}&\simeq(26\,\mathrm{mV})\ln\!\left(\frac{10.169\,\mu\mathrm{A}}{5\,\mathrm{fA}}\right)=0.5573\,\mathrm{V},\\
V_X&\simeq-0.5573\,\mathrm{V}-(10.220\,\mu\mathrm{A})(4\,\mathrm{k\Omega})
=-0.5981\,\mathrm{V}.
\end{aligned}
$$

流过尾电阻并流向 $-V_{EE}$ 的电流为 $(V_X+V_{EE})/R_{\text{TAIL}}\simeq(4.402\,\mathrm{V})/(10\,\mathrm{M\Omega})=0.440\,\mu\mathrm{A}$，据此核对可得 $2I_E\simeq20.440\,\mu\mathrm{A}$。基极–发射极结正向偏置。集电极电压 $V_C=V_{CC}-I_CR_C\simeq3.98\,\mathrm{V}$ 高于基极电压，故集电极–基极结反向偏置，正向放大区的假设成立。

### 2. 推导小信号半边电路关系

采用混合 $\pi$ 模型，按题意忽略 $r_b$、$r_o$ 和 $r_\mu$。由偏置电流得到

$$
g_m=\frac{I_C}{V_T}\simeq\frac{10.169\,\mu\mathrm{A}}{26\,\mathrm{mV}}=0.3911\,\mathrm{mS},
\qquad
r_\pi=\frac{\beta_0}{g_m}\simeq\frac{200}{0.3911\,\mathrm{mS}}=511.3\,\mathrm{k\Omega}.
$$

在小信号电路中，电源端为交流地，理想尾电流源开路。设在所分析的模式下，单管发射极至交流地的等效电阻为 $R_{E,\mathrm{tot}}$。各支路信号电流为 $i_b=v_{be}/r_\pi$、$i_c=g_mv_{be}$ 和 $i_e=i_c+i_b$。因此 $i_e=(g_m+1/r_\pi)v_{be}=(\beta_0+1)i_b$。基极和集电极的信号电压为

$$
v_i=v_{be}+i_eR_{E,\mathrm{tot}}
=v_{be}\big[1+g_mR_{E,\mathrm{tot}}(1+1/\beta_0)\big],\qquad
v_o=-i_cR_C=-g_mR_Cv_{be}.
$$

用集电极信号电压除以基极信号电压，得到半边电路的增益。在基极方程中代入 $v_{be}=i_br_\pi$，得到从单个基极看进去的输入电阻。

$$
\frac{v_o}{v_i}=-\frac{g_mR_C}{1+g_mR_{E,\mathrm{tot}}(1+1/\beta_0)},\qquad
\frac{v_i}{i_b}=r_\pi+(\beta_0+1)R_{E,\mathrm{tot}}.
$$

### 3. 差模增益和差模输入电阻

纯差模输入时，$v_{i1}=-v_{i2}=v_{id}/2$。由对称性，两管发射极的信号电流等幅反向，流过 $R_{\text{TAIL}}$ 的信号电流为零。因此尾节点为交流地，$R_{E,\mathrm{tot}}=R_E$。两个输出也满足 $v_{o2}=-v_{o1}$，所以差模增益等于从 $v_{i1}$ 到 $v_{o1}$ 的半边电路增益。

$$
\begin{aligned}
A_{dm}&=\frac{2v_{o1}}{2v_{i1}}
=-\frac{g_mR_C}{1+g_mR_E(1+1/\beta_0)}\\
&\simeq-\frac{(0.3911\,\mathrm{mS})(100\,\mathrm{k\Omega})}
{1+(0.3911\,\mathrm{mS})(4\,\mathrm{k\Omega})(1.005)}
=-\frac{39.11}{2.572}\simeq-15.2\,\mathrm{V/V}.
\end{aligned}
$$

$R_{id}$ 定义中的 $i_b$ 取第一个基极的信号电流 $i_{b1}$。两输入端之差是第一个基极信号电压的两倍，所以 $R_{id}$ 是单个基极输入电阻的两倍。

$$
R_{id}=\frac{2v_{i1}}{i_{b1}}
=2[r_\pi+(\beta_0+1)R_E]
\simeq2[511.3\,\mathrm{k\Omega}+201(4\,\mathrm{k\Omega})]
\simeq2.63\,\mathrm{M\Omega}.
$$

### 4. 共模增益和共模输入电阻

纯共模输入时，$v_{i1}=v_{i2}=v_{ic}$。每个发射极向尾节点注入相同的信号电流 $i_e$。尾电阻流过 $2i_e$，因此尾节点的信号电压为 $v_x=2i_eR_{\text{TAIL}}$。任一发射极的信号电压均为 $i_eR_E+v_x$，所以每半边的等效发射极电阻为 $R_{E,\mathrm{tot}}=R_E+2R_{\text{TAIL}}=20.004\,\mathrm{M\Omega}$。两个集电极的信号电压相同，因此 $v_{oc}=v_{o1}=v_{o2}$。共模输入电阻按单个基极定义。

$$
\begin{aligned}
A_{cm}&=\frac{v_{o1}}{v_{ic}}=-\frac{g_mR_C}{1+g_m(R_E+2R_{\text{TAIL}})(1+1/\beta_0)}\\
&\simeq-\frac{39.11}{7.864\times10^3}=-4.97\times10^{-3}\,\mathrm{V/V},\\[4pt]
R_{ic}&=\frac{v_{ic}}{i_b}=r_\pi+(\beta_0+1)(R_E+2R_{\text{TAIL}})\\
&\simeq0.5113\,\mathrm{M\Omega}+201(20.004\,\mathrm{M\Omega})
\simeq4.02\,\mathrm{G\Omega}.
\end{aligned}
$$

### 5. 共模抑制比

取两种增益之比的绝对值时，公共分子 $g_mR_C$ 相消。CMRR 是电压增益之比，换算成分贝时取以 10 为底的对数并乘以 20。

$$
\begin{aligned}
\mathrm{CMRR}
&=\left|\frac{A_{dm}}{A_{cm}}\right|
=\frac{1+g_m(R_E+2R_{\text{TAIL}})(1+1/\beta_0)}
{1+g_mR_E(1+1/\beta_0)}
\simeq\frac{7.864\times10^3}{2.572}\simeq3.06\times10^3,\\
20\log_{10}(\mathrm{CMRR})&\simeq69.7\,\mathrm{dB}.
\end{aligned}
$$
