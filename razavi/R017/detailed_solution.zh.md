# 详细步骤 - R017

**思路：** 以电位较低的输出端作为电学源极，低输入时联立线性区沟道方程与负载 KCL，再用含 λ 的饱和区负载方程求输出，区分负载决定的输出和阈值决定的上界。

### 1. 端电压方向与模型

输入经沟道向电阻供电，故 $0\le V_{out}\le V_{in}$。在对称长沟道模型中，电学源极为输出端，尽管原图源极箭头画在输入端。衬底接地、两端电压均非负，因此两扩散区与衬底之间的结均无正向偏置。

$$V_{GS}=2\ \mathrm{V}-V_{out},\qquad V_{DS}=V_{in}-V_{out},\qquad V_{SB}=V_{out}.$$

先写体效应通式：

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{out}}-\sqrt{2|\phi_F|}\right),$$

再代入 $V_{TH0}=0.7\ \mathrm{V}$、$\gamma=0.45\ \mathrm{V^{1/2}}$、$2|\phi_F|=0.9\ \mathrm{V}$。计入题给 λ，忽略栅极电流。负载 KCL 为 $I_D=V_{out}/R_1$。

### 2. 线性区与初始斜率

$$x=V_{in},\quad y=V_{out},\quad d=x-y,\quad u=2\,\mathrm V-y-V_{TH}(y),\quad F=1+\lambda d,$$
$$\lambda=0.1\,\mathrm{V}^{-1},\quad k=\beta R_1,\quad\beta=\mu_nC_{ox}W/L,\quad
y=\begin{cases}k(ud-d^2/2)F,&0\le d<u,\\ku^2F/2,&d\ge u>0.\end{cases}$$

由输出 KCL $I_D=y/R_1$ 代入沟道方程。逐点求根并核实 $d<u$。

曲线从 $V_{in}=0$、$V_{out}=0$ 出发。当漏源电压远小于过驱动电压时，沟道可近似为电阻 $R_{on}=1/[\beta(2\ \mathrm{V}-V_{out}-V_{TH})]$，给出 $V_{out}\approx V_{in}R_1/(R_1+R_{on})$。在原点，完整方程中乘以 $V_{DS}$ 的微分项均为零，因此

$$\frac{dV_{out}}{R_1}=\beta(2\,\mathrm V-V_{TH0})(dV_{in}-dV_{out}).$$

整理得到初始斜率。

$$\left.\frac{dV_{out}}{dV_{in}}\right|_0=\frac{\beta R_1(2\ \mathrm{V}-V_{TH0})}{1+\beta R_1(2\ \mathrm{V}-V_{TH0})}.$$

斜率小于一，且可能很小。输出上升时，栅极过驱动减小、阈值增大，曲线逐渐弯向饱和支路。接近线性区/饱和区边界时，线性沟道电阻近似已不充分，应使用完整负载方程。



### 3. 饱和支路、转折及上界

饱和时 $d\ge u>0$，方程 $y=ku^2[1+\lambda(x-y)]/2$ 含输入，输出不恒定。在边界同时要求 $d=u$：

$$y_k=\frac{k}{2}u_k^2(1+\lambda u_k),\quad
u_k=2\,\mathrm V-y_k-V_{TH}(y_k),\quad x_k=2\,\mathrm V-V_{TH}(y_k).$$

对 KCL 微分，使用 $dV_{GS}=-dy$、$dV_{DS}=dx-dy$，得到：

$$\frac{dy}{dx}=\frac{g_{ds}}{1/R_1+(1+\eta)g_m+g_{ds}},\quad
\eta=\frac{dV_{TH}}{dy}>0,\quad g_{ds,\mathrm{sat}}=\frac{\beta\lambda u^2}{2}>0.$$

线性区 $g_m=\beta dF$、$g_{ds}=\beta[(u-d)F+\lambda(ud-d^2/2)]$；在 $d=u$ 时与饱和值 $g_m=\beta uF$、$g_{ds}=\beta\lambda u^2/2$ 相同，所以两侧斜率连续且非零。只有 λ=0 才有水平平台。

上界解 $2\,\mathrm V-y=V_{TH}(y)$。令 $t=\sqrt{0.9\,\mathrm V+y}$，得到 $t^2+\gamma t=2\,\mathrm V+0.9\,\mathrm V-V_{TH0}+\gamma\sqrt{0.9\,\mathrm V}$。取正根得 1.091815 V；有限 $k$ 需要正过驱动供给负载，故输出低于此界。$k\to\infty$ 时极限为 $\min(x,1.091815\,\mathrm V)$，$k\to0$ 时转折输入趋向 1.3 V。忽略体效应的上界为 1.3 V。

### 4. 计算示例

| $k$ (V⁻¹) | $x_k$ (V) | $y_k$ (V) | $y(3\,\mathrm V)$ (V) |
|---:|---:|---:|---:|
| 1 | 1.21776 | 0.38016 | 0.40766 |
| 10 | 1.14657 | 0.76317 | 0.78448 |
| 100 | 1.11111 | 0.97260 | 0.98178 |

取 $k=10\,\mathrm{V}^{-1}$，$u_k=x_k-y_k=0.38340\,\mathrm V$，$y_k=(10/2)(0.38340)^2(1+0.1\times0.38340)\approx0.76317\,\mathrm V$。转折两侧斜率约 0.01278 V/V，到 3 V 输出为 0.78448 V。$k$ 未给，图中取值仅作示例。

![答案曲线](/q/R017/solution-transfer.zh.svg)
