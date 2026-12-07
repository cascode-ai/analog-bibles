# 详细步骤 - R023

**思路：** 由恒定栅极过驱动判断初始工作区，再分段求解电容方程。

### 模型与初始工作区

源极和衬底均为地电位，因此 $V_{GS}=V_b$、$V_{DS}=V_X$、$V_{TH}=0.7\,\mathrm V$。定义 $U=V_b-V_{TH}$、$V_0=V_X(0)=3\,\mathrm V$ 和 $\beta=\mu_nC_{ox}W/L$，其中 $\beta$ 的单位为 $\mathrm{A/V^2}$。取表 2.1 的 Level-1 模型，$\lambda=0.1\,\mathrm{V^{-1}}$，忽略漏电。

$$I_X=\begin{cases}
0,&U\le0,\\
\dfrac{\beta U^2}{2}(1+\lambda V_X),&U>0,\ V_X\ge U,\\
\beta(UV_X-V_X^2/2)(1+\lambda V_X),&U>0,\ 0\le V_X<U.
\end{cases}$$

电流箭头从电容指向漏极，故 $C_1\,dV_X/dt=-I_X$。当 $U\le0$ 时，电压保持 3 V。当 $0<U<V_0$ 时，初始电压高于饱和边界 $V_X=U$。当 $U\ge V_0$ 时，$t>0$ 均用线性区公式。

### $0<U<V_0$ 时的初始饱和阶段

饱和区内 $I_X=I_0(1+\lambda V_X)$。代入电容方程，将因子 $1+\lambda V_X$ 分离后积分，得到

$$1+\lambda V_X(t)=(1+\lambda V_0)e^{-\lambda I_0t/C_1},\qquad I_X(t)=I_0[1+\lambda V_X(t)],\qquad I_0=\frac{\beta U^2}{2}.$$

令 $V_X(t_1)=U$，求得

$$t_1=\frac{C_1}{\lambda I_0}\ln\!\left(\frac{1+\lambda V_0}{1+\lambda U}\right).$$

初始电流为 $I_0(1+\lambda V_0)$，边界电流为 $I_0(1+\lambda U)$。随着 $V_X$ 降低，电流逐渐减小，电压曲线的负斜率逐渐接近零。在 $\lambda\to0$ 的极限下，此段趋于恒流，电压趋于直线下降。

### 线性区与晚期极限

若从饱和区进入线性区，取入口点 $(t_a,V_a)=(t_1,U)$。若初始处于线性区或从边界出发，取 $(t_a,V_a)=(0,V_0)$。将线性区电流代入电容方程并分离变量，得到

$$\frac{\beta(t-t_a)}{C_1}=\int_{V_X(t)}^{V_a}\frac{dv}{(Uv-v^2/2)(1+\lambda v)}.$$

由该式解出 $V_X(t)$，再代入电流公式。在 $0<v\le V_a$ 内，被积函数为正，所以电压随时间降低。在 $V_X=U$ 处，两种公式均给出 $I_0(1+\lambda U)$，且均满足 $dI_X/dV_X=\lambda I_0$。由 KCL，电压和电流的斜率均连续。当 $V_X$ 很小时，$I_X\approx\beta U V_X$，因此电压和电流都呈现时间常数为 $\tau=C_1/(\beta U)$ 的指数拖尾，并趋于零。

### 曲线与代表性数值

图中取 $\beta=1\,\mathrm{mA/V^2}$、$C_1=1\,\mathrm{pF}$。当 $V_b=1.7\,\mathrm V$ 时，$U=1\,\mathrm V$，$I_0=0.5\,\mathrm{mA}$。切换时间为 $(20\,\mathrm{ns})\ln(1.30/1.10)=3.34108\,\mathrm{ns}$。在 5 ns 时，由线性区的分离变量方程解得 $V_X\approx0.29383\,\mathrm V$，代入电流公式得 $I_X\approx0.25802\,\mathrm{mA}$。

| $t$（ns） | $V_X$（V） | $I_X$（mA） |
| --- | --- | --- |
| 0 | 3.00000 | 0.65000 |
| 2.00000 | 1.76289 | 0.58814 |
| 3.34108 ($t_1$) | 1.00000 | 0.55000 |
| 5.00000 | 0.29383 | 0.25802 |

另外三组 $V_b$ 分别示例截止（0.7 V）、从两区边界出发（3.7 V）和初始即在线性区（4.7 V）。栅极偏置独立于电容的 3 V 初始电压。截止曲线按忽略漏电的模型绘制。

![答案曲线：电压](/q/R023/solution-voltage.zh.svg)

![答案曲线：电流](/q/R023/solution-current.zh.svg)
