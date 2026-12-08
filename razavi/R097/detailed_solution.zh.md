# 详细解答 - R097

### 器件模型

使用表 2.1 的 $\lambda_n=0.1\,\mathrm{V^{-1}}$，$V_{DD}=3\,\mathrm V$。

令 $u$ 为过驱动电压，$d\ge0$ 为漏源电压幅值，$\beta=\mu C_{ox}W/L$。Level 1 模型的电流幅值为
$$
I(u,d)=
\begin{cases}
0 & u\le0,\\
\beta(ud-d^2/2)(1+\lambda d) & 0\le d<u,\\
\tfrac12\beta u^2(1+\lambda d) & d\ge u>0.
\end{cases}
$$

对源极电位升高且 $s=V_{SB}$ 的 NMOS，采用
$$V_{TH}(s)=0.7\,\mathrm V+0.45\,\mathrm{V^{1/2}}\big(\sqrt{0.9\,\mathrm V+s}-\sqrt{0.9\,\mathrm V}\big).$$

### 在源跟随器输出端列 KCL

令 $v=V_{out}$、$a=V_b-0.7\,\mathrm V$。两只 NMOS 的衬底均接地，过驱动分别为 $u_1=V_{in}-v-V_{TH}(v)$ 和 $a$，漏源电压分别为 $3-v$ 和 $v$。扫描范围内 $V_{in}\le V_{DD}$，且 $V_{TH}(v)>0$。当 $u_1>0$ 时，

$$V_{DS1}=V_{DD}-v\ge V_{in}-v>V_{in}-v-V_{TH}(v)=u_1.$$

因此 $M_1$ 导通时处于饱和区。对于 $a>0$，输出节点的电流平衡为
$$\tfrac12\beta_1[u_1]_+^2(1+\lambda_n(3-v))=I_{D2}(a,v),\qquad [z]_+=\max(z,0).$$
当 $V_{in}\le0.7$ V 时，$v=0$ 对应输入管截止，负载将输出保持在零。$V_{in}>0.7$ V 后，$M_1$ 的电流抬高 $v$。在 $0<v<a$ 时对负载使用线性区公式，在 $v\ge a$ 时其电流为 $I_2(1+\lambda_n v)$，其中 $I_2=\beta_2a^2/2$。若 $a\le0$，负载电流为零。$M_1$ 可给输出充电直至过驱动为零，此时理想直流模型允许一段零电流输出电压。

### 边界和跟随斜率

在 $v=a$ 处，负载电流为 $I_2(1+\lambda_n a)$，因此边界输入为
$$V_{in,b}=a+V_{TH}(a)+\sqrt{\frac{2I_2(1+\lambda_n a)}{\beta_1[1+\lambda_n(3-a)]}}.$$
此式适用于 $0<a<3$ V，只有边界输入在扫描内时才标出该点。否则终点直接按负载实际工作区列 KCL。$v$ 上升使 $M_1$ 电流经栅端、衬底和漏端响应而减小，也使 $M_2$ 电流经漏端响应而增大。在输出节点令两管的漏极电流变化量相等。

$$g_{m1}(\delta V_{in}-\delta v)-g_{mb1}\delta v-g_{ds1}\delta v=g_{ds2}\delta v.$$

整理可得
$$\frac{dv}{dV_{in}}=\frac{g_{m1}}{g_{m1}+g_{mb1}+g_{ds1}+g_{ds2}}.$$
其中 $g_{mb1}=g_{m1}dV_{TH}/dv$。在 $\lambda=0$ 近似下，当两管都饱和时，两个漏端电导为零，斜率化为 $1/(1+dV_{TH}/dv)$。

### 数值草图

取 $V_b=1.0$ V、$\beta_1=\beta_2=2\,\mathrm{mA/V^2}$。在 $v=a=0.300$ V 时，$V_{TH}(a)\approx0.766$ V，$I_{D2}=0.090(1+0.1\times0.3)=0.0927$ mA。以 mA 和 V 计，由 KCL 得到所需的 $M_1$ 过驱动为 $\sqrt{0.0927/1.27}=0.270$ V，因此输入为 1.336 V。负载两段公式在该处的函数值和一阶导数相同。

| $V_{in}$ (V) | 0–0.700 | 1.000 | 1.336 | 2.000 | 3.000 |
|---|---:|---:|---:|---:|---:|
| $V_{out}$ (V) | 0 | 0.090 | 0.300 | 0.848 | 1.697 |

同一组示例参数下，$\lambda=0$ 时负载边界的输入为 1.366 V，且 $V_{out}(3\,\mathrm V)=1.701$ V。

![数值示例曲线](/q/R097/solution-plot.zh.svg)
