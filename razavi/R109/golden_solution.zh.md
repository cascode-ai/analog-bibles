# 参考答案 - R109

## 参考答案

采用表 2.1 的器件模型，$V_{DD}=3\,\mathrm V$，$\lambda_n=0.1\,\mathrm{V^{-1}}$、$\lambda_p=0.2\,\mathrm{V^{-1}}$。

$F(u,d;\beta,\lambda)$ 为 Level 1 模型电流幅值，其中 $u$ 是过驱动，$d$ 是漏源电压幅值，$\beta=\mu C_{ox}W/L$。若 $u\le0$，则电流为零。否则，$d<u$ 时用 $\beta(ud-d^2/2)(1+\lambda d)$，$d\ge u$ 时用 $\beta u^2(1+\lambda d)/2$。

令 $x=V_X$、$a=V_b-0.7\,\mathrm V$，测试电流为
$$I_X=F(a,x;\beta_n,\lambda_n)-\tfrac12\beta_p[2.2\,\mathrm V-x]_+^2[1+\lambda_p(3\,\mathrm V-x)],$$
其中 $[z]_+=\max(z,0)$。PMOS 为二极管连接，导通时必然饱和，在 2.2 V 截止。NMOS 的过驱动为正且扫描达到 $x=a$ 时，在此进入饱和。若 $a\le0$，只有 PMOS 可导通，2.2 V 后 $I_X=0$。若 $a>0$，PMOS 截止前曲线过零。若此后 NMOS 饱和，尾段斜率为 $\lambda_n\beta_n a^2/2$。

![测试电流草图](/q/R109/solution-01.zh.svg)

## 评分说明

+2 分。图示电流方向、KCL、曲线及适用转折正确，说明二极管连接的 PMOS 及其截止点、NMOS 的实际工作区与相应尾段。明确说明且自洽地采用零调制近似时，按该模型的曲线与转折给分。

+1 分。曲线基本正确，遗漏一个适用的边界或判据。

0 分。只有趋势，或漏掉一个实际有电流的支路。

−2 分。断言相反的电流方向，或依据错误的器件连线推导。
