# 详细步骤 - G281

取运放增益 $a_v$ 为参考受控源（controlled source）。于是每个量只需三个简单电路：令 $a_v=0$ 的电路（给出 $d$ 或无源端口电阻）、断开受控源求得的回归比 $\mathcal{R}$，以及求端口电阻时端口短路和开路下的 $\mathcal{R}$（布莱克曼阻抗公式）。

### 第 1 步 — 小信号模型与发射极节点电阻

运放模型为两输入端之间的 $R_i$（$R_i$ 上的电压为 $v_x=v_+-v_-$），以及输出端的戴维南等效：$a_vv_x$ 串联 $R_o$。$npn$ 管是由理想电流源偏置的射极跟随器，$r_o=\infty$、$r_b=0$ 时其混合 $\pi$ 模型参数为
$$
g_m=\frac{I_C}{V_T}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=\frac{1}{52}\ \mathrm{S}\approx 19.23\ \mathrm{mS},\qquad
r_\pi=\frac{\beta_0}{g_m}=(52\ \Omega)\beta_0=5.2\ \mathrm{k\Omega}\quad (\beta_0=100).
$$
基极经电阻 $R_s$ 驱动时，基极电流是发射极电流的 $1/(\beta_0+1)$，因此从发射极看进去的电阻为 $(R_s+r_\pi)/(\beta_0+1)$。基极由运放输出电阻驱动（$R_s=R_o$，受控源 $a_vv_x$ 置零）时：
$$
Z_e=\frac{R_o+r_\pi}{\beta_0+1}=\frac{10\ \mathrm{k\Omega}+(52\ \Omega)\beta_0}{\beta_0+1}=\frac{10\ \mathrm{k\Omega}+5.2\ \mathrm{k\Omega}}{101}=150.5\ \Omega \quad (\beta_0=100).
$$
（未舍入中间值为 $Z_e = 150.495\ \Omega$。）

### 第 2 步 — 回归比 $\mathcal{R}$（环路传输）

令 $v_i=0$，同相输入端接地，$R_i$ 即从输出节点接到地。用独立测试电压源 $v_t$ 代替 $a_vv_x$。射极跟随器经 $R_o$ 由 $v_t$ 驱动，负载为 $R_i$（理想偏置电流源相当于开路），满足 $v_t=i_b(R_o+r_\pi)+(\beta_0+1)i_bR_i$，因此
$$
v_o=v_t\,\frac{(\beta_0+1)R_i}{(\beta_0+1)R_i+R_o+r_\pi}=v_t\,\frac{R_i}{R_i+Z_e}=0.99985\,v_t \quad (\beta_0=100).
$$
由于 $v_+=0$、$v_-=v_o$，控制电压为 $v_x=v_+-v_-=-v_o$，返回电压为 $v_r=a_vv_x$：
$$
\mathcal{R}=-\frac{v_r}{v_t}=a_v\frac{(\beta_0+1)R_i}{(\beta_0+1)R_i+R_o+r_\pi}=a_v\frac{R_i}{R_i+Z_e}=1000\times 0.9998495=999.85 \quad (\beta_0=100).
$$
这就是该负反馈环路的环路传输（回归比）；它略小于 $a_v=1000$，仅源于射极跟随器驱动 $R_i$ 时的微小负载衰减。

### 第 3 步 — 闭环增益 $v_o/v_i$

$A_\infty$ 是 $a_v\to\infty$ 时的增益：输出电压有限迫使 $v_x\to 0$，故 $v_o=v_i$，$A_\infty=1$。

直接馈通 $d$ 是 $a_v=0$ 时的增益。此时运放输出端仅为 $R_o$ 接地，$v_i$ 经 $R_i$ 串联发射极节点电阻 $Z_e$ 到地，构成分压器：
$$
d=\frac{Z_e}{R_i+Z_e}=\frac{R_o+r_\pi}{(\beta_0+1)R_i+R_o+r_\pi}=\frac{150.495\ \Omega}{1\ \mathrm{M\Omega}+150.495\ \Omega}=1.505\times 10^{-4} \quad (\beta_0=100).
$$
代入回归比增益公式：
$$
\frac{v_o}{v_i}=A_\infty\frac{\mathcal{R}}{1+\mathcal{R}}+\frac{d}{1+\mathcal{R}}
=\frac{\mathcal{R}+d}{1+\mathcal{R}}
=\frac{a_v(\beta_0+1)R_i+R_o+r_\pi}{(1+a_v)(\beta_0+1)R_i+R_o+r_\pi}.
$$
在 $\beta_0=100$ 时：
$$
\frac{v_o}{v_i}=\frac{999.85}{1000.85}+\frac{1.505\times 10^{-4}}{1000.85}=0.99900085+1.503\times 10^{-7}=0.99900 .
$$
与反馈主项相比，馈通项（$1.50\times 10^{-7}$）可以忽略。

### 第 4 步 — 输入电阻 $R_{in}$

布莱克曼阻抗公式为
$$
R_{\mathrm{port}}=R_{\mathrm{port}}(a_v{=}0)\,\frac{1+\mathcal{R}_{sc}}{1+\mathcal{R}_{oc}},
$$
其中 $\mathcal{R}_{sc}$ 和 $\mathcal{R}_{oc}$ 分别是端口短路和开路时的回归比。

- $a_v=0$ 时，输入端看到 $R_i$ 与发射极节点串联：$R_{in}(a_v{=}0)=R_i+Z_e$。
- 输入端口短路（$v_+$ 接地）：即第 2 步的电路，故 $\mathcal{R}_{sc}=\mathcal{R}$。
- 输入端口开路（$v_+$ 悬空）：$R_i$ 中不能有电流，因此对任意 $v_t$ 都有 $v_x=0$，故 $\mathcal{R}_{oc}=0$。

利用 $\mathcal{R}=a_vR_i/(R_i+Z_e)$，可得
$$
R_{in}=(R_i+Z_e)(1+\mathcal{R})=(1+a_v)R_i+Z_e=(1+a_v)R_i+\frac{R_o+r_\pi}{\beta_0+1}.
$$
在 $\beta_0=100$ 时：
$$
R_{in}=(1.0001505\ \mathrm{M\Omega})(1000.8495)=1001.00\ \mathrm{M\Omega}\approx 1.00\ \mathrm{G\Omega}\ (\approx 1.0\ \mathrm{G\Omega}).
$$

### 第 5 步 — 输出电阻 $R_{out}$

令 $v_i=0$（$v_+$ 接地），考察 $v_o$ 处的输出端口：

- $a_v=0$ 时，输出节点对地看到 $Z_e$ 与 $R_i$ 并联：$R_{out}(a_v{=}0)=Z_e\|R_i=150.47\ \Omega\approx 150.5\ \Omega$（$\beta_0=100$）。
- 输出端口短路（$v_o=0$）：$v_-=0$ 迫使 $v_x=0$，故 $\mathcal{R}_{sc}=0$。
- 输出端口开路（无外接负载）：即第 2 步的正常电路，故 $\mathcal{R}_{oc}=\mathcal{R}$。

因此，
$$
R_{out}=\frac{Z_e\|R_i}{1+\mathcal{R}}=\frac{Z_e R_i}{(1+a_v)R_i+Z_e}=\frac{R_i(R_o+r_\pi)}{(1+a_v)(\beta_0+1)R_i+R_o+r_\pi}.
$$
在 $\beta_0=100$ 时：
$$
R_{out}=\frac{150.47\ \Omega}{1000.85}=0.1503\ \Omega\approx 0.150\ \Omega .
$$

### 结果汇总与合理性检验

用 $\beta_0$ 表示时（其中 $r_\pi=(52\ \Omega)\beta_0$，$Z_e=[10\ \mathrm{k\Omega}+(52\ \Omega)\beta_0]/(\beta_0+1)$）：
- $\mathcal{R} = a_v\dfrac{(\beta_0+1)R_i}{(\beta_0+1)R_i+R_o+r_\pi} \approx 999.85$（$\beta_0=100$），
- $\dfrac{v_o}{v_i} = \dfrac{a_v(\beta_0+1)R_i+R_o+r_\pi}{(1+a_v)(\beta_0+1)R_i+R_o+r_\pi} \approx 0.99900$（$\beta_0=100$），
- $R_{in} = (1+a_v)R_i + \dfrac{R_o+r_\pi}{\beta_0+1} \approx 1001\ \mathrm{M\Omega} \approx 1.00\ \mathrm{G\Omega}$（$\beta_0=100$），
- $R_{out} = \dfrac{R_i(R_o+r_\pi)}{(1+a_v)(\beta_0+1)R_i+R_o+r_\pi} \approx 0.150\ \Omega$（$\beta_0=100$）。

由于 $R_i = 1\ \mathrm{M\Omega} \gg Z_e$，$\mathcal{R}$、$v_o/v_i$ 和 $R_{in}$ 几乎不随 $\beta_0$ 变化（分别趋近于 $a_v$、$a_v/(1+a_v)$ 和 $(1+a_v)R_i$），而 $R_{out} \approx Z_e/(1+a_v)$ 通过 $Z_e$ 显著依赖于 $\beta_0$。
