# 详细步骤 - G285

电阻 $R_2$ 检测输出电压，并向反相输入端节点返回电流，与小信号输入电流 $i_i$（对应信号源 $I_i$）相加。这是电压并联反馈，因此运放（连同输入侧的 $R_1$）与 $R_2$ 是在两个端口均并联连接的两个二端口网络，用 $y$ 参数描述。将反馈网络的负载导纳 $y_{11f}$ 和 $y_{22f}$ 并入跨阻（transresistance）型基本放大器 $a=v_o/i_i$，取 $f=y_{12f}$，即得 $T=af$。

### 第 1 步 — 反馈网络的 $y$ 参数

反馈网络的端口 1 为反相输入端节点对地（$v_1=v_-$），端口 2 为输出端对地（$v_2=v_o$），规定端口电流 $i_1$、$i_2$ 均流入相应端口，反馈网络仅包含 $R_2$。由 $i_1=y_{11}v_1+y_{12}v_2$、$i_2=y_{21}v_1+y_{22}v_2$，以及 $i_{1f}=(v_1-v_2)/R_2$、$i_{2f}=(v_2-v_1)/R_2$，将另一端口短路得
$$
y_{11f}=y_{22f}=\frac{1}{R_2}=10\ \mu\mathrm{S},\qquad
f=y_{12f}=\left.\frac{i_{1f}}{v_2}\right|_{v_1=0}=-\frac{1}{R_2}=-10^{-5}\ \mathrm{S}.
$$
在标准的单向划分中忽略前馈项 $y_{21f}=\left.i_{2f}/v_1\right|_{v_2=0}=-1/R_2=-10\ \mu\mathrm{S}$；第 3 步检验其影响。

### 第 2 步 — 计入负载效应的基本放大器 $a$

计入负载效应的基本放大器由运放（含输入侧的 $R_1$）、跨接在输入端的 $y_{11f}$（$1/y_{11f}=R_2$ 对地，由短路端口 2 求得）以及跨接在输出端的 $y_{22f}$（$1/y_{22f}=R_2$ 对地，由短路端口 1 求得）组成。输入电流 $i_i$ 全部流入反相节点处的并联电阻：
$$
R_1\|R_2\|R_i=200\ \mathrm{k\Omega}\|100\ \mathrm{k\Omega}\|50\ \mathrm{k\Omega}=\frac{200}{7}\ \mathrm{k\Omega}\approx 28.57\ \mathrm{k\Omega},
\qquad v_-=i_i\left(\frac{200}{7}\ \mathrm{k\Omega}\right).
$$
记运放差分输入电压为 $v_x=v_+-v_-$。同相输入端接地（$v_+=0$），故 $v_x=-v_-$。受控电压源 $a_vv_x$ 经 $R_o$ 驱动输出负载电阻 $1/y_{22f}=R_2$：
$$
v_o=a_vv_x\frac{R_2}{R_2+R_o}=a_vv_x\frac{100\ \mathrm{k\Omega}}{1.1\ \mathrm{M\Omega}}=\frac{1}{11}\,a_vv_x\approx 0.09091\,a_vv_x.
$$
采用未舍入的中间表达合并，得基本放大器的跨阻增益：
$$
a=\frac{v_o}{i_i}=-\left(\frac{200}{7}\ \mathrm{k\Omega}\right)(1000)\left(\frac{1}{11}\right)=-\frac{200}{77}\ \mathrm{M\Omega}\approx -2.597\ \mathrm{M\Omega}.
$$

### 第 3 步 — 环路增益、前馈校验与回归比对比

$$
T=af=\left(-\frac{200}{77}\ \mathrm{M\Omega}\right)\left(-10^{-5}\ \mathrm{S}\right)=\frac{2000}{77}\approx 25.97\approx 26.0.
$$
单向二端口模型给出的闭环跨阻为 $a/(1+T)=-\frac{200\,000}{2077}\ \mathrm{k\Omega}\approx -96.29\ \mathrm{k\Omega}\approx -96.3\ \mathrm{k\Omega}$，接近理想值 $1/f=-R_2=-100\ \mathrm{k\Omega}$；对整个电路直接做节点分析得 $-\frac{18\,000}{187}\ \mathrm{k\Omega}\approx -96.26\ \mathrm{k\Omega}$。

为检验被忽略的前馈效应，按端口电流流入的参考方向比较正向短路跨导。令 $v_2=0$，受控源为 $a_vv_x=-a_vv_1$，运放流入端口 2 的电流为 $i_{2a}=[v_2-(-a_vv_1)]/R_o=(v_2+a_vv_1)/R_o$，因此
$$
y_{21a}=\left.\frac{i_{2a}}{v_1}\right|_{v_2=0}=+\frac{a_v}{R_o}=+1\ \mathrm{mS},
\qquad y_{21f}=-\frac{1}{R_2}=-10\ \mu\mathrm{S}.
$$
由于 $y_{21f}$ 与 $y_{21a}$ 反号，同时保留两者得 $y_{21a}+y_{21f}=0.99\ \mathrm{mS}$，使 $a$ 乘以 $0.99$ 变为 $-\frac{18}{7}\ \mathrm{M\Omega}\approx -2.571\ \mathrm{M\Omega}$，从而 $T=\frac{180}{7}\approx 25.71\approx 25.7$（与单向近似值相差 1%，且恰好复现精确闭环跨阻 $-96.26\ \mathrm{k\Omega}$）。

受控源 $a_v$ 的回归比是另一个量。断开 $I_i$ 并保留全部负载效应，用测试电压源 $v_t$ 代替受控源 $a_vv_x$，得 $v_-=v_t(R_1\|R_i)/(R_o+R_2+R_1\|R_i)$，故
$$
\mathcal{R}=a_v\frac{R_1\|R_i}{R_o+R_2+R_1\|R_i}=1000\times\frac{40\ \mathrm{k\Omega}}{1.14\ \mathrm{M\Omega}}=\frac{2000}{57}\approx 35.1.
$$
写成 $y$ 参数形式（其中 $y_{11a}=1/R_1+1/R_i$，$y_{22a}=1/R_o$）为 $\mathcal{R}=-y_{12f}y_{21a}/[(y_{11a}+y_{11f})(y_{22a}+y_{22f})-y_{12f}y_{21f}]$。其无源（$a_v=0$）分母包含 $-y_{12f}y_{21f}$ 项，而单向二端口划分舍弃了这一项（即使在 $a$ 中保留 $y_{21f}$，该项也进入 $af$ 的分子而非分母）。题目所要求的 $y$ 参数环路增益为 $T=af\approx 26.0$，其中 $a\approx -2.60\ \mathrm{M\Omega}$，$f=-10^{-5}\ \mathrm{S}$。
