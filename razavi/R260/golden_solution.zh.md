# 参考答案 - R260

## 参考答案

假设输出节点电压足够高以使 $M_3$ 保持饱和（且 $M_4$ 饱和），在 $M_2$ 设计的饱和边界附近，输出电流偏低约 $6$–$7\%$。跟随器使 $V_{DS2}=V_{GS0}+V_{GS1}-V_{GS4}-V_{GS3}\approx V_{GS1}-V_{GS4}$，而 $V_{DS1}=V_{GS1}$。$M_1$ 与 $M_2$ 共用 $V_{GS1}$，由饱和电流比得到
$$
\frac{I_{out}-I_{REF}}{I_{REF}}\approx-\frac{\lambda V_{GS4}}{1+\lambda V_{GS1}}
\approx-\frac{\lambda V_{TH}}{1+\lambda V_{GS1}}.
$$
例如 $\lambda=0.1\ \mathrm{V^{-1}}$、$V_{GS1}=0.9\ \mathrm V$、$V_{GS4}\approx0.7\ \mathrm V$ 时，失配约为 $-6.4\%$。

## 评分说明

- +2：用 $V_{DS2}\approx V_{GS1}-V_{GS4}\approx V_{GS1}-V_{TH}$ 与 $V_{DS1}=V_{GS1}$ 比较，得出相对电流减小 $\lambda V_{TH}/(1+\lambda V_{GS1})$，或偏低约 $6$–$7\%$（接受 $5$–$8\%$）。
- +1：机制和符号正确，只给出 $\lambda\,\Delta V$ 而未指出 $\Delta V\approx V_{TH}$，或幅度有约 $1.5$ 倍的失误。
- 0：漏极偏压正确，但没有量化失配。
- -2（当作确定结论时）：声称失配为零、给出 $I_{out}>I_{REF}$，或把镜像对的栅源电压当作不等并据此得出百分之几十的失配。
