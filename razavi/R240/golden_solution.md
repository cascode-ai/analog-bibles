# Golden Solution - R240

## Reference answer

The output can swing from 0.527 to 2.639 V, or 2.112 V peak-to-peak. At the two saturation boundaries,

$$
V_{out,\min}=V_{in,CM}-V_{TH2}(V_P)\approx0.527\ \mathrm V,\qquad
V_{out,\max}=V_{DD}-|V_{ov4}|\approx2.639\ \mathrm V.
$$

The matched PMOS mirror sets $I_{D4}=I_1=0.25$ mA in the square-law model, and output KCL gives $I_{D2}=I_{D4}$. The saturation currents give $|V_{ov4}|=\sqrt{2I_1/[\mu_p C_{ox}(W/L)_4]}\approx0.361$ V and $V_{ov2}\approx0.193$ V. With body effect, $V_P=V_{in,CM}-V_{TH2}(V_P)-V_{ov2}$ gives $V_P\approx0.334$ V and $V_{TH2}\approx0.773$ V. Without body effect the limits are 0.60–2.64 V (2.04 V peak-to-peak).

## Grading notes

- +2: lower limit ≈ 0.53 V (body effect; 0.50–0.56 V) and upper limit ≈ 2.64 V (2.62–2.66 V), swing ≈ 2.1 V.
- +1: body effect neglected (lower limit 0.6 V, swing ≈ 2.04 V) with the rest right, or one limit slipped.
- 0: saturation conditions right, one limit within tolerance and the other wrong, e.g. because its overdrive was computed with a wrong current (such as 0.5 mA per device). Reading $M_1$'s drain as tied to the $M_3$/$I_1$ node (in the figure it goes to $V_{DD}$), so that $M_3$/$M_4$ or $M_2$ is assigned a current other than 0.25 mA, is a misread connection: 0 only if one limit is still within tolerance, otherwise -2.
- -2 (asserted as fact): limits from cutoff instead of saturation (e.g., $V_{out,min} = V_P$ or $V_{out,max} = V_{DD} - |V_{TH}|$), PMOS data used for $M_2$, both limits wrong because of wrong device currents (misread connection or wrong current split), or a swing larger than 2.5 V.
