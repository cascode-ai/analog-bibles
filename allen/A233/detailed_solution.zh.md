# 详细步骤 - A233

把输出电阻写成共源共栅 n 沟道支路与简单 p 沟道负载的并联，判断哪一个起主导作用，然后代入固定 $W/L$ 下强反型饱和区的电流标度：$g_m = \sqrt{2K'(W/L)I_D} \propto \sqrt{I_D}$，$g_{ds} = \lambda I_D \propto I_D$（$r_{ds} = 1/(\lambda I_D) \propto I_D^{-1}$）。下文先在忽略体效应的条件下写出小信号表达式，并在各步核实计入 M2 的体效应（$g_{mbs2}$）不会改变最终化简结果。

### 第 1 步 — 输出电阻

令 $v_{\mathrm{IN}} = 0$，向共源共栅管 M2（栅极交流接地，故 $v_{gs2} = -v_1$）的漏极注入测试电流 $i_t$。由于 $v_{\mathrm{IN}} = 0$，M1 退化为接地的 $r_{ds1}$，全部测试电流 $i_t$ 流过 $r_{ds1}$，建立节点电压 $v_1 = i_t r_{ds1}$。向下流过 $r_{ds2}$ 的电流为 $i_t - g_{m2}v_{gs2} = i_t + g_{m2}v_1$，于是 M2 漏极电压 $v_t = v_1 + r_{ds2}(i_t + g_{m2}v_1)$，得到该支路的输出电阻：

$$
R_N = \frac{v_t}{i_t} = r_{ds1} + r_{ds2} + g_{m2}r_{ds1}r_{ds2} \approx g_{m2}r_{ds1}r_{ds2}.
$$

（若计入衬底交流接地时 M2 的体效应，只需将 $g_{m2}$ 替换为 $g_{m2}+g_{mbs2} = (1+\eta_2)g_{m2}$，会使 $R_N$ 进一步增大。）

向上看进电流源负载 M3（栅极接固定电压 $V_{GG3}$，即交流接地）的漏极，电阻为 $r_{ds3}$。输出电阻为

$$
R_{out} = r_{ds3} \parallel R_N .
$$

两条支路电阻之比为

$$
\frac{R_N}{r_{ds3}} \approx g_{m2}r_{ds2}\,\frac{r_{ds1}}{r_{ds3}} = g_{m2}r_{ds2}\,\frac{\lambda_P}{\lambda_N} \gg 1,
$$

因为强反型下本征增益 $g_{m2}r_{ds2}$ 很大（通常约为 $10^2$ 量级），且 $\lambda_P$ 与 $\lambda_N$ 相当（书中标准参数为 $\lambda_P = 0.05\ \mathrm{V^{-1}} > \lambda_N = 0.04\ \mathrm{V^{-1}}$；计入体效应后该比值更大）。因此输出电阻由简单负载决定：

$$
R_{out} \approx r_{ds3} = \frac{1}{\lambda_PI_D}.
$$

### 第 2 步 — 电压增益

为求短路跨导 $G_m = i_{out,\mathrm{sc}}/v_{\mathrm{IN}}$，将输出节点交流短路到地（$v_{\mathrm{OUT}} = 0$）。此时 $v_{ds2} = v_{gs2} = -v_1$，M2 从短路输出端向下流向节点 1 的电流为 $i_{d2} = -(g_{m2}+g_{ds2})v_1$。对节点 1 列 KCL 得 $g_{m1}v_{\mathrm{IN}} + g_{ds1}v_1 = -(g_{m2}+g_{ds2})v_1$，从而

$$
G_m = \frac{i_{d2}}{v_{\mathrm{IN}}} = g_{m1}\,\frac{g_{m2}+g_{ds2}}{g_{m2}+g_{ds1}+g_{ds2}} \approx g_{m1},
$$

因为 $g_{m2} \gg g_{ds1}, g_{ds2}$（计入 $g_{mbs2}$ 时将 $g_{m2}$ 换为 $g_{m2}+g_{mbs2}$，使 $G_m$ 更接近 $g_{m1}$）。结合 $G_m$ 与 $R_{out}$ 得

$$
A_v = -G_m R_{out} \approx -g_{m1}\big(r_{ds3} \parallel g_{m2}r_{ds1}r_{ds2}\big) \approx -\frac{g_{m1}}{g_{ds3}}
= -\frac{\sqrt{2K'_N(W_1/L_1)I_D}}{\lambda_PI_D} = -\sqrt{\frac{2K'_NW_1}{L_1I_D\lambda_P^2}} .
$$

（等价地，利用 [图 1] 中的 $R_{s2} = (r_{ds2}+r_{ds3})/(1+g_{m2}r_{ds2})$ 经由节点 $v_1$ 分两级求增益，得 $A_v = (v_1/v_{\mathrm{IN}})(v_{\mathrm{OUT}}/v_1) = [-g_{m1}(r_{ds1}\parallel R_{s2})](r_{ds3}/R_{s2}) = -g_{m1}r_{ds3}\,[r_{ds1}/(r_{ds1}+R_{s2})]$，与 $-G_m R_{out}$ 完全恒等，且因 $r_{ds1} \gg R_{s2}$ 而同样化简为 $-g_{m1}r_{ds3}$。）

### 第 3 步 — 主极点

输出节点兼有最大的电阻 $R_{out} \approx r_{ds3}$ 和固定的负载电容 $C_{out}$（即由题给负载电容主导的输出端总电容），因此决定主极点：

$$
|p_1| \approx \frac{1}{R_{out}C_{out}} \approx \frac{g_{ds3}}{C_{out}} = \frac{\lambda_PI_D}{C_{out}} .
$$

直流下向 M2 源极看进去的电阻为 $R_{s2} = (r_{ds2}+r_{ds3})/(1+g_{m2}r_{ds2}) \approx (1+r_{ds3}/r_{ds2})/g_{m2}$；但在远高于 $|p_1|$ 的频率下，$C_{out}$ 将输出节点交流短路到地，使共源共栅节点 $v_1$ 看到的电阻降至 $r_{ds1}\parallel [1/(g_{m2}+g_{ds2})] \approx 1/g_{m2}$（计入体效应时为 $1/(g_{m2}+g_{mbs2})$）。节点 1 的小寄生电容为 $C_1$（包含 [图 1] 中标出的 $C_{gd1}$，因为求极点时理想电压源 $v_{\mathrm{IN}}$ 为交流地；$C_{gd1}$ 只引入位于 $g_{m1}/C_{gd1}$ 的高频右半平面零点），故非主极点为 $|p_2| \approx g_{m2}/C_1$，比 $|p_1|$ 高约 $g_{m2}R_{out}C_{out}/C_1 \gg 1$ 倍，并随 $\sqrt{I_D}$ 上升。

### 第 4 步 — 随 $I_D$ 的标度

$$
|A_v| \propto \frac{I_D^{1/2}}{I_D} = I_D^{-1/2}, \qquad R_{out} \propto I_D^{-1}, \qquad |p_1| \propto I_D .
$$

（由此增益带宽积按 $|A_v|\cdot|p_1| \approx g_{m1}/C_{out} \propto I_D^{1/2}$ 变化。）由于简单负载限制了输出电阻，该共源共栅级的标度与电流源负载反相器完全相同；共源共栅只是把 $r_{ds1}$ 从输出端移除。只有当 $R_N \ll r_{ds3}$，即 $\lambda_P \ll \lambda_N/(g_{m2}r_{ds2})$ 时，才适用共源共栅支路主导的标度（$R_{out} \propto I_D^{-3/2}$，$|A_v| \propto I_D^{-1}$，$|p_1| \propto I_D^{3/2}$）；这要求负载管比输入管长得多，此处并不成立。
