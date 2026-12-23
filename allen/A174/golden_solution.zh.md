电路 3 和电路 4（二者相等）。

依据（以电流 $I$ 下的 p 沟道跨导 $g_{mP}$ 和 n 沟道输出电阻 $r_{dsN} = 1/(\lambda_N I)$ 为基准：由 $W/L$ 相等、$K'_N = 2K'_P$ 及 $\lambda_P = 2\lambda_N$，得 $g_{mN} = \sqrt{2}\,g_{mP}$、$r_{dsP} = r_{dsN}/2$，且电流为 $2I$ 时有 $r_{dsN}(2I) = r_{dsN}/2$、$r_{dsP}(2I) = r_{dsP}/2 = r_{dsN}/4$；源极接电阻 $R_S$ 的共源共栅支路输出电阻为 $R_{\text{cas}} = r_{ds,\text{cas}} + (1 + g_{m,\text{cas}}r_{ds,\text{cas}})R_S \approx g_{m,\text{cas}}r_{ds,\text{cas}}R_S$，$g_mr_{ds} \gg 1$）：
- C1：n 输入管 + n 共源共栅管（$R_{dn} \approx g_{mN}r_{dsN}^2 = \sqrt{2}\,g_{mP}r_{dsN}^2$），简单 p 电流源负载（$R_{up} = r_{dsP} = 0.5\,r_{dsN}$）。$R_{out} \approx r_{dsP} = 0.5\,r_{dsN}$。
- C2：p 输入管 + p 共源共栅管（$R_{up} \approx g_{mP}r_{dsP}^2 = 0.25\,g_{mP}r_{dsN}^2$），简单 n 电流沉负载（$R_{dn} = r_{dsN}$）。$R_{out} \approx r_{dsN}$。
- C3：n 输入管 + n 共源共栅管（$R_{dn} \approx g_{mN}r_{dsN}^2 = \sqrt{2}\,g_{mP}r_{dsN}^2$），p 共源共栅负载（$R_{up} \approx g_{mP}r_{dsP}^2 = 0.25\,g_{mP}r_{dsN}^2$）。两侧均为共源共栅：$R_{out} \approx (g_{mP}r_{dsP}^2)\parallel(g_{mN}r_{dsN}^2) = \dfrac{8-\sqrt{2}}{31}\,g_{mP}r_{dsN}^2 \approx 0.212\,g_{mP}r_{dsN}^2$。
- C4：p 输入管 + p 共源共栅管，n 共源共栅负载。置 $v_{\text{in}} = 0$ 后，输出端两侧的小信号网络与 C3 完全相同，故 $R_{out,4} = R_{out,3} \approx 0.212\,g_{mP}r_{dsN}^2$。
- C5：流过 $2I$ 的 n 输入管与流过 $I$ 的额外 p 电流源共同接在 n 共源共栅管源极（$R_{S,5} = r_{dsN}(2I)\parallel r_{dsP} = r_{dsN}/4$，$R_{dn} \approx \frac{\sqrt{2}}{4}\,g_{mP}r_{dsN}^2 \approx 0.354\,g_{mP}r_{dsN}^2$），简单 p 电流源负载（$R_{up} = r_{dsP}$）。$R_{out} \approx r_{dsP} = 0.5\,r_{dsN}$。
- C6：流过 $2I$ 的 p 输入管与流过 $I$ 的额外 n 电流沉共同接在 p 共源共栅管源极（$R_{S,6} = r_{dsP}(2I)\parallel r_{dsN} = r_{dsN}/5$，$R_{up} \approx \frac{1}{10}\,g_{mP}r_{dsN}^2 = 0.100\,g_{mP}r_{dsN}^2$），简单 n 电流沉负载（$R_{dn} = r_{dsN}$）。$R_{out} \approx r_{dsN}$。
- 由于 $g_{mP}r_{dsN} = 2/(\lambda_N V_{ov,P}) \gg 1$，双侧共源共栅的 C3 和 C4 具有 $g_mr_{ds}^2$ 量级的输出电阻，比单侧简单电流源负载的 C1、C2、C5、C6（单个 $r_{ds}$ 量级）高约 $g_mr_{ds} \gg 1$ 倍，且严格满足 $R_{out,3} = R_{out,4}$。

## 评分说明

+2：指出电路 3 和电路 4 并列最高（二者相等），说明二者两侧均为共源共栅结构，给出 $R_{out} \approx (g_{mP}r_{dsP}^2)\parallel(g_{mN}r_{dsN}^2) = \frac{8-\sqrt{2}}{31}\,g_{mP}r_{dsN}^2 \approx 0.212\,g_{mP}r_{dsN}^2$（只要正确说明二者相等且量级为 $g_mr_{ds}^2 \gg r_{ds}$，未化简数值系数亦可给满分）。+1：选出电路 3 和电路 4 但论证不完整，或已认识到两侧均需共源共栅但仅写出二者之一（例如忽略输入端与电流源负载互换不改变 $R_{out}$）。0：正确写出各电路的输出电阻表达式，但未给出明确选择。−2（作为事实断言）：将任意一侧采用简单电流源/电流沉负载的电路（电路 1、2、5 或 6）判定为输出电阻最高。
