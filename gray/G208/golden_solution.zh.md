$v_o/v_i \approx -69.5$。

- $r_{\pi1} = 100/(1.92\ \mathrm{mA/V}) = 52\ \mathrm{k\Omega}$；$r_{\pi2} = 2.6\ \mathrm{k\Omega}$；$r_{\pi2}\|R_B = 2.22\ \mathrm{k\Omega}$。
- $R_i = r_{\pi1} + (\beta + 1)(r_{\pi2}\|R_B) = 52 + 223.8 = 275.8\ \mathrm{k\Omega}$；$i_{b1} = v_i/(R_S + R_i) = v_i/375.8\ \mathrm{k\Omega}$。
- $i_{b2} = (\beta + 1)i_{b1}\,R_B/(R_B + r_{\pi2}) = 86.1\,i_{b1}$；输出电流 $\beta i_{b1} + \beta i_{b2} = 8708\,i_{b1}$。
- $v_o/v_i = -8708\times3\ \mathrm{k}/375.8\ \mathrm{k} = -69.5$。

## 评分说明

+2：−69.5（±4%），计入两管集电极电流，正确处理 $R_B$ 与 $r_{\pi2}$ 之间的分流以及由 $I_{C1} = 50\ \mu\mathrm{A}$ 得到的 $r_{\pi1} = 52\ \mathrm{k\Omega}$。+1：漏掉 $Q_1$ 的集电极电流（−68.7）或有轻微疏漏。0：方法正确，但有算术错误。−2（作为事实断言）：在小信号电路中忽略泄放电阻（旧偏置下得 −49，新偏置下得 ≈ −74），或忽略 $R_S$。
