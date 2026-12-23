# 详细步骤 - A400

交叉耦合 NMOS 对构成正反馈锁存器，在 $g_mR\gg1$ 时以 $\Delta V_{out}(t)=\Delta V_i\,e^{t/\tau_L}$（其中 $\tau_L\approx C/g_m$）指数再生初始输出电压差。下面先确认静态饱和工作点并由节点 KCL 导出差模再生方程，再计算 $I_D=50\ \mu\mathrm{A}$ 下的 $g_m$、$R$、$C$ 与 $\tau_L$，最后由目标输出差与初始电压差之比的对数求得四个所需时间。

### 第 1 步 — 工作点与再生模型

在平衡亚稳态工作点（$v_{o1}=v_{o2}=V_{OQ}$）处，每只晶体管均满足 $V_{DS}=V_{GS}=V_{OQ}>V_{GS}-V_{TN}$（对 $V_{TN}>0$），因此 M1 与 M2 均工作在饱和区，且各自流过直流锁存电流 $I_D=50\ \mu\mathrm{A}$。

在该工作点附近的小信号模型中，M1 的栅极接 $v_{o2}$、M2 的栅极接 $v_{o1}$，且两管源极均接地。因而节点 $v_{o1}$ 对地看到 $C_{gs2}$，节点 $v_{o2}$ 对地看到 $C_{gs1}$，两节点电容均为 $C\approx\tfrac{2}{3}WLC_{ox}$。对于理想直流偏置电流源 $I_1$ 与 $I_2$，各输出节点到交流地的小信号电阻为 $R=r_{ds}=1/(\lambda_N I_D)$。

对节点 $v_{o1}$ 与 $v_{o2}$ 分别列写 KCL 方程：

$$
C\frac{dv_{o1}}{dt}+\frac{v_{o1}}{R}+g_m v_{o2}=0,\qquad
C\frac{dv_{o2}}{dt}+\frac{v_{o2}}{R}+g_m v_{o1}=0.
$$

两式相减，记 $\Delta V_{out}(t)=v_{o1}(t)-v_{o2}(t)$，得

$$
C\frac{d\Delta V_{out}}{dt}=\Bigl(g_m-\frac{1}{R}\Bigr)\Delta V_{out}
\quad\Rightarrow\quad
\Delta V_{out}(t)=\Delta V_i\,e^{t/\tau_L},
$$

其中锁存器再生时间常数为

$$
\tau_L=\frac{C}{g_m-1/R}=\frac{RC}{g_mR-1}\approx\frac{C}{g_m}\qquad (g_mR\gg1).
$$

由此解得从 $\Delta V_i$ 增长到目标输出差 $\Delta V_{out}$ 所需的时间：

$$
t=\tau_L\ln\frac{\Delta V_{out}}{\Delta V_i}.
$$

### 第 2 步 — 50 µA 下的小信号参数与时间常数

在强反型饱和区模型中，代入 $W/L=10\ \mu\mathrm{m}/1\ \mu\mathrm{m}=10$ 与 $I_D=50\ \mu\mathrm{A}$：

$$
g_m=\sqrt{2K'_N\frac{W}{L}I_D}=\sqrt{2(110\ \mu\mathrm{A/V^2})(10)(50\ \mu\mathrm{A})}=331.7\ \mu\mathrm{S}\approx332\ \mu\mathrm{S},
$$

$$
R=r_{ds}=\frac{1}{\lambda_N I_D}=\frac{1}{(0.04\ \mathrm{V^{-1}})(50\ \mu\mathrm{A})}=500\ \mathrm{k\Omega},\qquad
g_mR=(331.7\ \mu\mathrm{S})(500\ \mathrm{k\Omega})=165.8\approx166\gg1.
$$

可见 $g_mR\gg1$ 的假设充分成立。每个锁存节点的主导栅源电容为

$$
C\approx\tfrac{2}{3}WLC_{ox}=\tfrac{2}{3}(10\ \mu\mathrm{m})(1\ \mu\mathrm{m})(24.7\times10^{-4}\ \mathrm{F/m^2})=16.47\ \mathrm{fF}\approx16.5\ \mathrm{fF}.
$$

采用未舍入中间值计算 $\tau_L$：

$$
\tau_L\approx\frac{C}{g_m}=\frac{16.47\ \mathrm{fF}}{331.7\ \mu\mathrm{S}}=0.04965\ \mathrm{ns}\approx0.0496\ \mathrm{ns}\quad(\approx0.050\ \mathrm{ns}).
$$

若保留有限输出电导 $1/R=2.00\ \mu\mathrm{S}$，则 $\tau_L=C/(g_m-1/R)=0.04995\ \mathrm{ns}\approx0.0500\ \mathrm{ns}$，仅增大 $0.6\%$。从物理上看，强反型下 $C$ 由器件尺寸决定而 $g_m\propto\sqrt{I_D}$，因此锁存时间常数按 $\tau_L\propto 1/\sqrt{I_D}$ 随偏置电流缩放。

### 第 3 步 — 满摆幅时间与传播延迟

定义归一化初始差值 $x=\Delta V_i/(V_{OH}-V_{OL})$。达到满摆幅 $\Delta V_{out}=V_{OH}-V_{OL}$ 的时间为 $t=\tau_L\ln(1/x)$，达到半摆幅 $\Delta V_{out}=0.5(V_{OH}-V_{OL})$ 的传播延迟为 $t_p=\tau_L\ln(0.5/x)$。采用未舍入的 $\tau_L=0.04965\ \mathrm{ns}$ 计算如下：

| $\Delta V_i$ | 满摆幅时间 $t$（到 $V_{OH}-V_{OL}$） | 传播延迟 $t_p$（到 $0.5(V_{OH}-V_{OL})$） |
|---|---|---|
| $0.01(V_{OH}-V_{OL})$ | $\tau_L\ln 100=4.605\,\tau_L=0.229\ \mathrm{ns}$ | $\tau_L\ln 50=3.912\,\tau_L=0.194\ \mathrm{ns}$ |
| $0.1(V_{OH}-V_{OL})$ | $\tau_L\ln 10=2.303\,\tau_L=0.114\ \mathrm{ns}$ | $\tau_L\ln 5=1.609\,\tau_L=0.0799\ \mathrm{ns}$ |

（若保留有限 $-1/R$ 项并取 $\tau_L=0.04995\ \mathrm{ns}$，四个时间依次为 $0.230\ \mathrm{ns}$、$0.195\ \mathrm{ns}$、$0.115\ \mathrm{ns}$ 与 $0.0804\ \mathrm{ns}$。）

满摆幅时间是由小信号指数关系得到的估计：当 $\Delta V_{out}$ 接近 $V_{OH}-V_{OL}$ 时，一只晶体管进入线性区或截止，再生增长变慢，因此到达最终电平的实际时间会稍长；半摆幅传播延迟仍处在小信号指数模型适用良好的范围内。
