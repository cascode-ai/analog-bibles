# 详细步骤 - R027

**思路：** 开关断开后，电路形成浮置的双节点孤岛。先列理想 KCL，再用一个明确的寄生电容模型画出所求曲线。

### 理想孤岛与电流定义

令 $i_C=C_1\,d(V_X-V_S)/dt$ 从 X 流向 S。只含沟道、没有对地通路时，
$$I_X+i_C=0\quad\text{（X 节点）},\qquad I_X+i_C=I_1\quad\text{（S 节点）}.$$
当 $I_1\ne0$ 时两式矛盾，因此题给数据不能唯一确定 $V_X(t)$ 和 $I_X(t)$。

这里 $I_X$ 定义为进入 MOS 漏端的传导电流，不包含额外漏体电容的位移电流。若探头把 $C_{DB}$ 也计入，则
$$I_{X,\mathrm{pin}}=I_X+C_{DB}\frac{dV_X}{dt}.$$
开关瞬间两种定义可能给出不同的电流跳变。


### 含寄生电容的初始瞬态模型

电容初始条件是 $V_X(0)-V_S(0)=3\,\mathrm V$，不是 $V_X(0)=3\,\mathrm V$。体端接地不等于源极接地。

为展示初始瞬态且不擅定正偏结定律，取 $V_b=1.5\,\mathrm V$、$I_1=0.10\,\mathrm{mA}$、$\beta=\mu_nC_{ox}(W/L)=1\,\mathrm{mA/V^2}$、$C_1=1\,\mathrm{pF}$，并加 $C_{px}=C_{ps}=20\,\mathrm{fF}$ 对地电容。$C_{px}$ 直接接在 X 上，位于 MOS 传导电流探头之外。忽略反偏漏电、开关注入及栅电容，假设电流源在 $V_S\ge0$ 时保持顺从。

采用题给 $\lambda=0.1\,\mathrm{V^{-1}}$ 及

$$V_{TH}(V_S)=0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})[\sqrt{0.9\,\mathrm V+V_S}-\sqrt{0.9\,\mathrm V}].$$

令 $d=V_X-V_S\ge0$、$u=V_b-V_S-V_{TH}(V_S)>0$，有

$$I_{ch}=\begin{cases}\beta u^2(1+\lambda d)/2,&d\ge u,\\
\beta(ud-d^2/2)(1+\lambda d),&0\le d<u.\end{cases}$$

$u\le0$ 时令 $I_{ch}=0$。低栅压判据应为 $V_b-V_S\le V_{TH}(V_S)$，不能只比较 $V_b$。

### 初始点与耦合 KCL

仅对本示例，假设开关断开前为稳态，电池电压选择为使电容压差等于 3 V、MOS 提供 $I_1$。于是

$$I_1=\frac{\beta}{2}[1.5\,\mathrm V-V_S(0)-V_{TH}(V_S(0))]^2(1+0.1\times3),$$

得 $V_S(0)=0.334657\,\mathrm V$、$V_X(0)=3.334657\,\mathrm V$。断开前电池需将 X 保持在此电位；原题本身没有另行确定绝对初值。

断开后，若两节点均为非负电位且电流源仍满足顺从条件，沿用从 X 流向 S 的 $i_C$。在 X 节点，沟道电流和两个电容电流均按流出计。在 S 节点，流入的沟道电流与 $C_1$ 电流供给电流源和 $C_{ps}$。

$$
\begin{aligned}
I_{ch}+C_1(\dot V_X-\dot V_S)+C_{px}\dot V_X&=0 &&\text{（X 节点）},\\
I_{ch}+C_1(\dot V_X-\dot V_S)&=I_1+C_{ps}\dot V_S &&\text{（S 节点）}.
\end{aligned}
$$

把 $\dot V_X$ 和 $\dot V_S$ 的系数合并，得到

$$
\begin{pmatrix}C_1+C_{px}&-C_1\\-C_1&C_1+C_{ps}\end{pmatrix}
\begin{pmatrix}\dot V_X\\\dot V_S\end{pmatrix}
=\begin{pmatrix}-I_{ch}\\I_{ch}-I_1\end{pmatrix}.
$$

此区段不含结注入，因此 $I_X=I_{ch}$。两式相加得 $C_{px}\dot V_X+C_{ps}\dot V_S=-I_1$，等寄生电容下平均斜率为 $-2.5\,\mathrm{V/ns}$。初始矩阵解为 $\dot V_X=-2.52475$、$\dot V_S=-2.47525\,\mathrm{V/ns}$。

X 节点的精确方程是 $C_1\,d(V_X-V_S)/dt+C_{px}\dot V_X=-I_X$。只有 $V_S$ 近似固定、寄生项可忽略时，才能用 $\dot V_X\approx-I_{ch}/C_1$；共模快速移动阶段不能这样近似。

### 数值波形与边界

用四阶龙格–库塔法（RK4）积分，并随节点电压更新 $I_{ch}$。例如 $t=0.05\,\mathrm{ns}$ 时，$(V_X,V_S)\approx(3.2074,0.2119)\,\mathrm V$，代入饱和区公式得 $I_X\approx0.1898\,\mathrm{mA}$。解得 $t=0.139117\,\mathrm{ns}$ 时首次到达 $V_S=0$，此时 $V_X=2.973728\,\mathrm V$、$I_X=0.415159\,\mathrm{mA}$。器件仍饱和：终点 $u=0.8\,\mathrm V$，$d=2.973728\,\mathrm V>u$。两节点电压下降，过驱动增大，使电流上升。

![示例电压瞬态](/q/R027/solution-voltage.zh.svg)

![示例漏端电流](/q/R027/solution-current.zh.svg)

### 初始模型边界后的放电

灰色区域从 $V_S=0$ 的计算终点开始。若 S 降得足够低，接地体端可经源体结向 S 注入电流，限制 $V_S$ 继续下降。电流源也可能超出顺从范围，此时实际吸收的电流 $I_{\mathrm{sink}}$ 取决于 $V_S$。两种情况可能发生在不同的电压。

若体端分别向 X、S 注入电流 $j_X$、$j_S$，矩阵右侧改为 $(j_X-I_{ch},j_S+I_{ch}-I_{\mathrm{sink}})^T$。按本例的探头位置，$I_X=I_{ch}-j_X$。

若源体结使 $V_S$ 近似固定、漏体结电流可忽略且 $M_1$ 保持导通，X 节点方程化为 $(C_1+C_{px})\dot V_X\approx-I_{ch}$。正向沟道电流从 X 经 $M_1$ 流向 S，使 $C_1$ 放电。随着 $d=V_X-V_S$ 降至过驱动电压 $u$，沟道进入线性区，电流随 $d$ 继续下降而减小。若电流源失去顺从且 $V_S$ 仍在变化，需联立两个节点方程。以示例中的相等寄生电容为例，若结电流可忽略，两式相减得

$$
(2C_1+C_{px})\frac{d(V_X-V_S)}{dt}=I_{\mathrm{sink}}-2I_{ch}.
$$

所以当电流源吸收的电流减小且 $2I_{ch}>I_{\mathrm{sink}}$ 时，电容压差继续下降。定量延伸曲线需要体结和电流源的特性及相关电容。任何钳位的时间和电压、漏端电流峰值及最终节点电压都取决于这些数据。
