# 详细解答 - R101

### 器件模型

使用表 2.1 的 $V_{TH0}=0.7\,\mathrm V$、$\lambda_n=0.1\,\mathrm{V^{-1}}$，取 $V_{DD}=3\,\mathrm V$。定义跨导参数 $\beta=\mu_nC_{ox}(W/L)_1$。对过驱动电压 $a=V_b-0.7\,\mathrm V$ 和漏源电压 $V_X\ge0$，$M_1$ 的 Level 1 漏极电流为
$$
I_{D1}(a,V_X)=
\begin{cases}
0, & a\le0,\\
\beta(aV_X-V_X^2/2)(1+\lambda_n V_X), & 0\le V_X<a,\\
\tfrac12\beta a^2(1+\lambda_n V_X), & V_X\ge a>0.
\end{cases}
$$

### 漏极节点的电流平衡

$I_X$ 和 $(3\,\mathrm V-V_X)/R_D$ 都流入漏极节点，NMOS 吸收两者之和。其源极、衬底接地，故 $V_{DS1}=V_X$，过驱动为 $a=V_b-0.7\,\mathrm V$。因此
$$I_X=I_{D1}(a,V_X)-\frac{3\,\mathrm V-V_X}{R_D}.$$
在 $V_X=0$ 时，无论偏置如何，NMOS 电流均为零，因此 $I_X=-3\,\mathrm V/R_D$。若 $a\le0$，扫描内始终无晶体管电流，只剩电阻直线。若 $a\ge3$ V，扫描内没有非零宽度的饱和区间。

### 上升曲线与过零点

当 $a>0$ 时，线性区电流为 $\beta(aV_X-V_X^2/2)(1+\lambda_n V_X)$，此段 $I_X$ 的斜率为
$$\frac1{R_D}+\beta(a-V_X)(1+\lambda_n V_X)+\lambda_n\beta(aV_X-V_X^2/2)>0.$$
在 $V_X=a$，电流和斜率均与饱和段相同。饱和时 $I_{D1}=I_0(1+\lambda_n V_X)$，其中 $I_0=\beta a^2/2$。饱和段斜率为 $1/R_D+\lambda_n I_0$。若在 3 V 时处于饱和区，此时电阻压降为零，终值为 $I_0(1+\lambda_n\,3\,\mathrm V)$。当 $a>0$ 时，终值为正且曲线严格上升，故过零点唯一。利用根所在线性区或饱和区的电流公式求解。

### 数值草图

取 $V_b=1.2$ V、$\beta=4\,\mathrm{mA/V^2}$、$R_D=10\,\mathrm{k}\Omega$。此时 $a=0.5$ V、$I_0=0.500$ mA。在 $V_X=a$ 时，$I_X=0.500(1+0.1\times0.5)-0.250=0.275$ mA。起始电流为负，可知过零点在 $a$ 以下。以 mA 为单位，将线性区电流与 $(3-V_X)/10$ 相等，得
$$4\left(0.5\,V_X-\frac{V_X^2}{2}\right)(1+0.1\,V_X)=\frac{3-V_X}{10},$$
在 $(0,0.5\,\mathrm V)$ 内求得数值解 $V_X\approx0.167$ V。饱和段斜率为 $0.100+0.050=0.150$ mS。

| $V_X$ (V) | 0 | 0.167 | 0.500 | 1.000 | 3.000 |
|---|---:|---:|---:|---:|---:|
| $I_X$ (mA) | −0.300 | 0 | 0.275 | 0.350 | 0.650 |

若明确取 $\lambda=0$，同一示例的饱和段斜率为 0.100 mS，终值为 0.500 mA。

![数值示例曲线](/q/R101/solution-01.zh.svg)
