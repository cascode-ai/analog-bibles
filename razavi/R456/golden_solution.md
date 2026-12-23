# Golden Solution - R456

## Reference answer

$(W/L)_{3,4} \approx 119$ (half of $(W/L)_5$, i.e., $119.4$ from square law or $119.5$ from $239/2$), giving $W_3 = W_4 \approx 59.7\ \mu\mathrm{m} \approx 60\ \mu\mathrm{m}$ for $L_{eff} = 0.5\ \mu\mathrm{m}$.

- $M_3$, $M_4$, and $M_5$ all have grounded sources (no body effect, $V_{TH} = V_{TH0} = 0.7$ V) and operate in saturation, with $V_{GS5} = 0.7 + 0.25 = 0.95$ V. For $M_3$ (and identical $M_4$, so $V_Y = V_X = V_{GS3}$) to have the same $V_{GS}$ at half the current ($I_{D3} = 0.5$ mA vs. $I_{D5} = 1$ mA), its current density must match: $(W/L)_{3,4}/(W/L)_5 = I_{D3}/I_{D5} = 0.5$, yielding $(W/L)_{3,4} = 119.5 \approx 119$.
- Direct square-law check ($\lambda = 0$): $(W/L)_{3,4} = 2(0.5\ \mathrm{mA})/[134\ \mu\mathrm{A/V^2}\times(0.25\ \mathrm{V})^2] \approx 119.4 \approx 119$ (the $0.1$ difference from $119.5$ arises only because the given $(W/L)_5 = 239$ is rounded from $238.8$).

## Grading notes

+2: $(W/L)_{3,4} \approx 119$ ($\pm 5\%$, i.e., $113\text{–}125$, covering $119$, $119.4$, $119.5$, and $120$), supported by either the equal-current-density argument $(W/L)_3/(W/L)_5 = I_{D3}/I_{D5} = 0.5$ or the direct square-law computation with $I_{D3} = 0.5$ mA and $V_{ov3} = 0.25$ V (stating $W \approx 60\ \mu\mathrm{m}$ is optional since the question asks for aspect ratios). +1: correct current-density or square-law method with a minor slip (e.g., an arithmetic/rounding slip leaving the aspect ratio outside $\pm 5\%$ but within $\pm 15\%$, or reporting only $W \approx 60\ \mu\mathrm{m}$ with $L_{eff} = 0.5\ \mu\mathrm{m}$ without stating the dimensionless $W/L$). 0: right general goal ($V_{GS3} = V_{GS5}$) but a factor-of-2 structural or current error, such as claiming equal size to $M_5$ ($239$) from "same $V_{GS}$" while ignoring the current ratio or using the full $1$ mA tail current instead of $0.5$ mA, inverting the current ratio to get $478$, or omitting the $1/2$ factor in the square-law equation to get $\approx 60$. -2 (asserted as fact): PMOS mobility used for the NMOS $M_3$, $V_{GS3}$ matched to the PMOS load $M_6$ instead of $M_5$, or $V_{GS5} = 0.95$ V substituted directly in place of $V_{ov3} = 0.25$ V in the square-law equation ($\approx 8.3$).
