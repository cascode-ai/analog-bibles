# 详细解答 - R260

### 追踪镜像对的漏极电压

假设输出节点（$M_3$ 漏极）电压足够高以使 $M_3$ 保持饱和，且 $M_4$ 也处于饱和区。两个二极管连接的基准器件均流过 $I_{REF}$，故 $V_{b1}=V_{GS0}+V_{GS1}$。跟随器使输出上管的栅极电压为 $V_{G3}=V_{b1}-V_{GS4}$。$M_3$ 的源极为 $M_2$ 的漏极，两管均流过 $I_{out}$。下方两管源极接地，因此
$$V_{DS2}=V_{GS0}+V_{GS1}-V_{GS4}-V_{GS3},\qquad V_{DS1}=V_{GS1},\qquad V_{GS2}=V_{GS1}.$$

$\gamma=0$ 时，两只相同的上管 $M_0,M_3$ 具有相同阈值。在忽略 $\lambda$ 的零阶近似下，且当 $M_2$ 接近饱和边缘时，两管电流近似相等，故 $V_{GS3}\approx V_{GS0}$。跟随器较宽且偏置电流较小，所需过驱动很小，故 $V_{GS4}\approx V_{TH}$。由此 $V_{DS2}\approx V_{GS1}-V_{TH}$，即设计所需的饱和边缘。输出偏置已知时，可保留 $V_{GS0}-V_{GS3}$ 的差值。

### 用平方律求电流比

令相同器件 $M_0$–$M_3$ 的系数为 $\beta=\mu_n C_{ox}(W/L)$。对饱和的下方两管用 $I_D=\beta(V_{GS}-V_{TH})^2(1+\lambda V_{DS})/2$。以 $I_{out}=I_{D2}$ 除以基准电流 $I_{D1}=I_{REF}$，共同过驱动因子抵消。代入漏压关系得到
$$
\frac{I_{out}-I_{REF}}{I_{REF}}
=\frac{\lambda(V_{GS0}-V_{GS3}-V_{GS4})}{1+\lambda V_{GS1}}
\approx-\frac{\lambda V_{GS4}}{1+\lambda V_{GS1}}
\approx-\frac{\lambda V_{TH}}{1+\lambda V_{GS1}}.
$$
当 $M_2$ 饱和且保留 $V_{GS0}-V_{GS3}$ 项时，上式第一个等号成立。在边界处，线性区和饱和区表达式相同。若 $M_2$ 刚进入线性区，未调制的平方律电流比饱和值少 $\beta(V_{ov2}-V_{DS2})^2/2$，因此很小的余度亏损只造成二阶影响。亏损较大时应使用线性区公式。

取典型值 $V_{GS1}=0.9\ \mathrm V$，一阶估计为 $-(0.1\ \mathrm{V^{-1}})(0.7\ \mathrm V)/(1+0.09)=-6.42\%$。

### 核对一个可行工作点

作为示意数值验算，选取 $M_0$–$M_3$ 的 $\beta=5.36\ \mathrm{mA/V^2}$，另取 $\beta_4=53.6\ \mathrm{mA/V^2}$、$I_{REF}=100\ \mu\mathrm A$、$I_1=5\ \mu\mathrm A$、$V_{DD}=3\ \mathrm V$ 和输出 $2\ \mathrm V$。二极管与跟随器的电流关系为
$$
I_{REF}=\tfrac12\beta(V_{GS1}-V_{TH})^2(1+\lambda V_{GS1}),\qquad
I_1=\tfrac12\beta_4(V_{GS4}-V_{TH})^2[1+\lambda(V_{DD}-V_{G3})].
$$
由此得 $V_{GS1}=V_{GS0}=0.88515\ \mathrm V$、$V_{GS4}=0.71250\ \mathrm V$、$V_{G3}=1.05779\ \mathrm V$。对 $M_2$ 漏节点（$M_3$ 源极），令 $M_2$ 和 $M_3$ 的平方律电流相等，其中 $V_{GS3}=V_{G3}-V_{DS2}$、$V_{DS3}=2\ \mathrm V-V_{DS2}$。解得 $V_{DS2}=0.18588\ \mathrm V$，略高于 $V_{ov2}=0.18515\ \mathrm V$。$M_3$、$M_4$ 的漏源电压也高于各自过驱动。所得 $I_{out}=93.576\ \mu\mathrm A$，验证此偏置下电流偏低 $6.42\%$。
