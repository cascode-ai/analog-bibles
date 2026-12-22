# 详细解答 - G060

图 1 中，输入接 NMOS 的源极，栅极接地，输出取自漏极。漏极经 $R_D$ 接到 $V_{DD}$。晶体管有限的小信号输出电阻 $r_o$ 接在漏极与源极之间，因此漏极电压会影响输入端吸收的电流。

### 第 1 步：求小信号参数

题设给出晶体管工作在有源区，因此采用 MOSFET 饱和区模型。估算 $g_m$ 时，使用省略沟道长度调制因子的平方律偏置关系，并在 $V_{DS}$ 固定时对 $V_{GS}$ 求导：

$$
I_D\approx\tfrac12\mu_n C_{ox}(W/L)V_{ov}^2,\qquad
g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS}}
\approx\mu_n C_{ox}(W/L)V_{ov}
\approx\sqrt{2\mu_n C_{ox}(W/L)I_D}.
$$

其中 $V_{ov}=V_{GS}-V_{TH}$ 为栅极过驱动电压，$V_{TH}$ 为阈值电压。小信号电路用 $r_o\approx1/(\lambda I_D)$ 保留沟道长度调制的影响。代入题给参数，得到

$$
\begin{aligned}
g_m &\approx \sqrt{2(200\ \mu\mathrm{A/V^2})(100)(100\ \mu\mathrm A)}
     =2\ \mathrm{mA/V},\\
r_o &\approx \frac{1}{(0.01\ \mathrm{V^{-1}})(100\ \mu\mathrm A)}
     =1\ \mathrm{M\Omega}.
\end{aligned}
$$

由此得到 $g_mr_o=2000$。题设忽略体效应，所以小信号模型中没有体效应电流项。

### 第 2 步：求接有漏极负载时的输入电阻

在源极与地之间施加测试电压 $v_i$，令测试电流 $i_i$ 流入源极。栅极和 $V_{DD}$ 都是交流地，因此 $v_{gs}=-v_i$，且 $R_D$ 接在漏极与交流地之间。记 $v_o$ 为漏极相对地的小信号电压。

受控电流 $g_mv_{gs}$ 的参考方向为漏极指向源极。由于 $v_{gs}=-v_i$，它对源极流向漏极的电流贡献为 $g_mv_i$。流经 $r_o$、同样以源极流向漏极为正方向的电流为 $(v_i-v_o)/r_o$。在源极和漏极分别应用基尔霍夫电流定律，得到

$$
i_i=g_mv_i+\frac{v_i-v_o}{r_o},\qquad i_i=\frac{v_o}{R_D}.
$$

将 $v_o=i_iR_D$ 代入源极方程，合并含 $i_i$ 的项，得到

$$
i_i\left(1+\frac{R_D}{r_o}\right)=v_i\left(g_m+\frac{1}{r_o}\right).
$$

取电压与电流之比，得到

$$
R_i=\frac{v_i}{i_i}=\frac{r_o+R_D}{1+g_mr_o}.
$$

当 $R_D\ll r_o$ 且 $g_mr_o\gg1$ 时，该式可近似为 $1/g_m$。$R_D$ 较大时，同样的测试电流会产生更大的 $v_o$。在给定 $v_i$ 时，较高的 $v_o$ 会减小 $r_o$ 支路中以源极流向漏极为正的电流值，从而增大 $R_i$。

### 第 3 步：计算 $R_D=10\ \mathrm{k\Omega}$ 时的输入电阻

使用第 2 步的结果，得到

$$
R_i=\frac{1\ \mathrm{M\Omega}+10\ \mathrm{k\Omega}}{1+2000}
\approx504.7\ \Omega.
$$

由于 $R_D/r_o=0.01$，结果接近 $1/g_m=500\ \Omega$。

### 第 4 步：计算 $R_D=1\ \mathrm{M\Omega}$ 且并联电流源时的输入电阻

理想 $100\ \mu\mathrm A$ 电流源提供直流漏极电流。其电流没有小信号变化，因此该支路在小信号电路中开路。第 2 步公式中的漏极负载仍为 $R_D$：

$$
R_i=\frac{1\ \mathrm{M\Omega}+1\ \mathrm{M\Omega}}{1+2000}
\approx999.5\ \Omega\approx1.0\ \mathrm{k\Omega}.
$$

此时 $R_D=r_o$ 且 $g_mr_o\gg1$，因此结果约为 $2/g_m$。在同一小信号模型中，若继续把 $R_D$ 增大到远大于 $r_o$，则 $R_i$ 近似按 $R_D/(g_mr_o)$ 增长。
