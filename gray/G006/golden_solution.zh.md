# 参考答案 - G006

## 参考答案

$BV_{CEO}\approx 13.0\,\mathrm V$。对单边突变硅结，忽略内建电势，得到

$$
BV_{CBO}=\frac{\epsilon_{\mathrm{Si}}\mathcal E_{\mathrm{crit}}^2}{2qN_D}=48.75\,\mathrm V .
$$

其中 $N_D=6\times10^{15}\,\mathrm{cm^{-3}}$，$\epsilon_{\mathrm{Si}}=1.04\times10^{-12}\,\mathrm{F/cm}$，$q=1.60\times10^{-19}\,\mathrm C$。基极开路时，雪崩反馈在 $M\alpha_F=1$ 处达到单位环路增益，其中 $M$ 为集电结的雪崩倍增因子，$\alpha_F=\beta_F/(\beta_F+1)$。取 $V_{CB}\approx V_{CE}$，应用倍增关系 $M^{-1}=1-(V_{CB}/BV_{CBO})^n$，得到

$$
BV_{CEO}=BV_{CBO}(\beta_F+1)^{-1/n}
\approx \frac{BV_{CBO}}{\beta_F^{1/n}}
=\frac{48.75\,\mathrm V}{200^{1/4}}\approx 13.0\,\mathrm V .
$$

## 评分说明

- +2：$BV_{CEO}$ 在 12.5–13.5 V，且 $BV_{CBO}$ 约为 48–50 V。
- +1：方法正确，有小失误，例如得到 13.5–14.5 V。
- 0：$BV_{CBO}$ 正确，但因失误而误用 $BV_{CEO}$ 的关系式。
- −2（当作确定结果断言时）：用 $BV_{CEO}=BV_{CBO}/\beta_F$（约 0.24 V）或 $BV_{CBO}/\sqrt{\beta_F}$，断言 $BV_{CEO}>BV_{CBO}$，或因公式错误算错 $BV_{CBO}$。
