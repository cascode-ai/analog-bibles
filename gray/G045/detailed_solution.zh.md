# 详细解答 - G045

### 模型与节点方程

栅极固定为 $V_G=0$，衬底固定为 $V_B=-1.5\ \mathrm V$，电流源在 $t>0$ 时从源极抽走 $I=10\ \mu\mathrm A$。漏极虽没有外部电流通路，仍可经其电容和沟道流过电流。定义 $I_D$ 从漏极流向源极。对接至固定栅极、衬底电位的恒定节点电容，由 KCL 得

$$C_S\frac{dV_S}{dt}=I_D-I,\qquad C_D\frac{dV_D}{dt}=-I_D.$$

采用题设固定阈值 $V_t=0.6\ \mathrm V$ 与长沟道平方律模型，忽略体效应与沟道长度调制。主数值草图仅计恒定外寄生节点电容、略去本征栅沟道电容；计入本征栅沟道电容对时间轴的影响见文末的电容模型敏感度分析。

采用 Gray 第 2 章标准 NMOS 工艺参数：

| 量 | 含义 | 数值 |
| --- | --- | --- |
| $C_{jA}$ | 单位面积零偏底面结电容 | $0.2\ \mathrm{fF/\mu m^2}$ |
| $C_{jsw}$ | 单位长度零偏场氧侧壁结电容 | $1.2\ \mathrm{fF/\mu m}$ |
| $c_{ov}$ | 每个扩散区单位宽度的栅交叠电容 | $0.35\ \mathrm{fF/\mu m}$ |
| $k'$ | 平方律工艺跨导参数 | $194\ \mu\mathrm{A/V^2}$ |
| $L_D$ | 绘制沟道每一端的横向扩散长度 | $0.09\ \mu\mathrm m$ |
| $t_{ox}$（$C_{ox}$） | 栅氧厚度（单位面积栅氧电容，用于第 5 步 Meyer 模型校核） | $8\ \mathrm{nm}$（约 $4.32\ \mathrm{fF/\mu m^2}$） |

### 第 1 步 — 电容和电流尺度

版图给出 $W=10\ \mu\mathrm m$，绘制沟道长度 $L=1\ \mu\mathrm m$。每个扩散区面积 $A=1\times10=10\ \mu\mathrm m^2$，场氧周长 $P=10+1+1=12\ \mu\mathrm m$。靠栅极的一边用交叠电容计入，不再重复计作场氧侧壁。因此

$$C_S=C_D=C_{jA}A+C_{jsw}P+c_{ov}W=(2+14.4+3.5)\ \mathrm{fF}=19.9\ \mathrm{fF}.$$

栅极和衬底电压固定，相应电容的参考节点不动。令 $C=C_S=C_D$。有效沟道长度和晶体管强度为

$$L_{\mathrm{eff}}=L-2L_D=0.82\ \mu\mathrm m,\qquad \beta=k'\frac{W}{L_{\mathrm{eff}}}=2.366\ \mathrm{mA/V^2}.$$

定义电压斜率尺度与饱和过驱动电压尺度：

$$\alpha=\frac{I}{C}=0.5025\ \mathrm{V/ns},\qquad u_0=\sqrt{\frac{2I}{\beta}}=0.09194\ \mathrm V.$$

两条 KCL 相加可消去沟道电流。由初值 $V_S(0)=V_D(0)=1.5\ \mathrm V$ 得到后面要用的电荷守恒关系：

$$V_S(t)+V_D(t)=3\ \mathrm V-\alpha t.$$

### 第 2 步 — 截止

初始 $V_{GS}=-V_S=-1.5\ \mathrm V<V_t$，故 $I_D=0$，只有源极电容放电：

$$V_S(t)=1.5\ \mathrm V-\alpha t,\qquad V_D(t)=1.5\ \mathrm V.$$

当 $V_{GS}=V_t$，即 $V_S=-0.6\ \mathrm V$ 时开始导通，故

$$t_1=\frac{C(1.5\ \mathrm V+V_t)}{I}=4.179\ \mathrm{ns}.$$

### 第 3 步 — 饱和区及连续导通过渡

令 $u=V_{GS}-V_t=-V_S-V_t$ 为过驱动电压。饱和要求 $V_D-V_S\ge u$，本题等价于 $V_D\ge -V_t=-0.6\ \mathrm V$。平方律与源极 KCL 给出

$$I_D=\frac{\beta u^2}{2},\qquad \frac{du}{dt}=\frac{I-I_D}{C}=\alpha\left(1-\frac{u^2}{u_0^2}\right).$$

按 $u(t_1)=0$ 积分，得到

$$u(t)=u_0\tanh\left(\frac{\alpha(t-t_1)}{u_0}\right),\qquad V_S(t)=-V_t-u(t).$$

源极连续趋近 $-(V_t+u_0)=-0.69194\ \mathrm V$，不会在导通时跳变。稳定过程的时间尺度为 $u_0/\alpha\approx0.183\ \mathrm{ns}$。当 $I_D$ 趋近 $I$，源极停止下降，漏极斜率趋近 $-I/C=-0.5025\ \mathrm{V/ns}$。

用电荷守恒关系 $V_S(t)+V_D(t)=3\ \mathrm V-\alpha t$ 求饱和边界。因 $t_2-t_1\approx4.36\ \mathrm{ns}\gg u_0/\alpha\approx0.183\ \mathrm{ns}$，源极已稳定在 $V_S(t_2)\approx-(V_t+u_0)$。将该式与饱和边缘条件 $V_D(t_2)=-V_t$ 一并代入，得

$$-(V_t+u_0)+(-V_t)\approx 3\ \mathrm V-\alpha t_2 \implies \alpha t_2\approx 3\ \mathrm V+2V_t+u_0,$$

$$t_2\approx\frac{3\ \mathrm V+2V_t+u_0}{\alpha}=\frac{3+1.2+0.09194}{0.5025}\ \mathrm{ns}=8.541\ \mathrm{ns}.$$

此时 $V_S\approx-0.69194\ \mathrm V$，故 $V_{DS}\approx u_0$，符合饱和转线性区的判据。短暂导通过渡解释了该值与两段粗略斜坡估算 8.4 ns 的小差异。

### 第 4 步 — 线性区与终点

当 $V_D<-0.6\ \mathrm V$，令 $v=V_D-V_S$，采用线性区电流式：

$$I_D=\beta\left(uv-\frac{v^2}{2}\right),\qquad 0\le v<u.$$

沟道越来越强地连接两个节点。离开过渡段后，两者斜率近似相等；代回 KCL 要求 $I_D\approx I/2$，因为沟道提供漏极节点所需电流，而电流源从两个节点电容抽走电荷。因此

$$\frac{dV_S}{dt}\approx\frac{dV_D}{dt}\approx-\frac{I}{C_S+C_D}=-0.2513\ \mathrm{V/ns}.$$

在 $v\ll u$ 时，线性区电流式简化为 $I_D\approx\beta uv$，所以

$$V_{DS}=v\approx\frac{I}{2\beta u}.$$

接近 $V_D=-1.5\ \mathrm V$ 时，$u\approx0.90\ \mathrm V$，故 $v\approx2.35\ \mathrm{mV}$，$V_S\approx-1.50235\ \mathrm V$。源极仅比衬底低几毫伏，本近似中未计入强正向体二极管导通。再由电荷守恒求终点时间，无需另作斜坡估算：

$$t_f=\frac{3\ \mathrm V-\left[V_D(t_f)+V_S(t_f)\right]}{\alpha}\approx11.945\ \mathrm{ns}.$$

### 第 5 步 — 数值核对与波形

对上述 KCL 与分段平方律方程作直接数值积分（RK4，步长 0.001 ns 与 0.0005 ns 在所列精度下完全一致），得到下表结果：

| 事件 | 时间（ns） | $V_S$（V） | $V_D$（V） |
| --- | --- | --- | --- |
| 开始导通 | 4.179 | −0.600 | +1.500 |
| 饱和区内 | 5.000 | −0.69192 | +1.17936 |
| 饱和区结束 | 8.541 | −0.69194 | −0.600 |
| 线性区内 | 10.000 | −1.01514 | −1.00999 |
| 题目所求终点 | 11.945 | −1.50235 | −1.500 |

图按同一组方程绘制，恰好截止于漏极到达 −1.5 V。两个节点电压连续，源极在开始导通附近的斜率平滑变化，后段斜率趋近初始源极斜率的一半。

![所列恒定电容平方律模型的源极与漏极电压](/q/G045/solution-waveforms.zh.svg)

### 电容模型敏感度（条件结果）

题面仅规定将源-衬底和漏-衬底电容固定在零偏值，并未强制忽略本征栅沟道电容。下面两种常见处理方式保持相同的三阶段波形形状，并给出评分时间范围的上下界：

- 计入 Meyer 本征栅沟道电容：取 $t_{ox}=8\ \mathrm{nm}$（$C_{ox}=\varepsilon_{ox}/t_{ox}\approx4.316\ \mathrm{fF/\mu m^2}$），本征栅沟道总电容为 $C_{gc}=WL_{\mathrm{eff}}C_{ox}\approx35.4\ \mathrm{fF}$。截止区不变（$t_1=4.179\ \mathrm{ns}$）。饱和区中 $C_{gsi}=\frac{2}{3}C_{gc}\approx23.6\ \mathrm{fF}$ 在导通过渡期并入源极节点，使饱和结束时刻推迟 $\Delta t_2\approx C_{gsi}u_0/I\approx0.217\ \mathrm{ns}$ 至 $t_2\approx8.76\ \mathrm{ns}$。线性区中 $C_{gsi}+C_{gdi}=C_{gc}$，共同放电总电容由 $39.8\ \mathrm{fF}$ 增至 $C_S+C_D+C_{gc}\approx75.2\ \mathrm{fF}$，斜率放缓为 $-I/75.2\ \mathrm{fF}\approx-0.133\ \mathrm{V/ns}$，终点推迟至 $t_f\approx15.1\ \mathrm{ns}$（连续 Meyer 线性区分配下 RK4 得 $15.13\ \mathrm{ns}$，分段各取 $\frac{1}{2}C_{gc}$ 得 $15.19\ \mathrm{ns}$）。
- 仅计结电容：若同时忽略栅交叠电容，则 $C_S=C_D=16.4\ \mathrm{fF}$，截止/饱和斜率为 $-0.610\ \mathrm{V/ns}$，线性区斜率为 $-0.305\ \mathrm{V/ns}$，$t_1=3.44\ \mathrm{ns}$，$t_2\approx7.04\ \mathrm{ns}$，终点 $t_f\approx9.84\ \mathrm{ns}$。
