# Golden Solution - A264

## Reference answer

- For p-channel devices in saturation (neglecting channel-length modulation and the body effect, with matched $K'_P$ and $|V_{TP}|$), $I = \frac{K'_P}{2}S(V_{SG} - |V_{TP}|)^2$, so $V_{SG} = |V_{TP}| + \sqrt{\frac{2I}{K'_P S}}$. Hence $V_{SG4} = V_{SG6}$ if and only if they have equal overdrive, i.e. equal current per unit $W/L$: $\dfrac{I_6}{S_6} = \dfrac{I_4}{S_4} \iff \dfrac{S_6}{S_4} = \dfrac{I_6}{I_4}$.
- In a balanced first stage ($S_1 = S_2$, $S_3 = S_4$, $v_{\mathrm{in}} = 0$), the tail current splits equally ($I_1 = I_2 = I_5/2$); with zero dc gate current into M6 and $C_c$ open at dc, $I_4 = I_2 = I_5/2$.
- At dc ($C_c$ and $C_L$ open), M6 and M7 are in series, so $I_6 = I_7$. M5 and M7 are matched saturated n-channel devices with the same $V_{GS} = V_{\mathrm{BIAS}}$, so $I_7/I_5 = S_7/S_5$.
- Combining these relations gives $\dfrac{S_6}{S_4} = \dfrac{I_6}{I_4} = \dfrac{I_7}{I_5/2} = 2\dfrac{S_7}{S_5}$.

## Grading notes

+2: equal-overdrive condition giving $S_6/S_4 = I_6/I_4$, plus $I_4 = I_5/2$, $I_6 = I_7$ and $I_7/I_5 = S_7/S_5$, combined to yield $S_6/S_4 = 2S_7/S_5$. +1: correct chain with one step only asserted. 0: correct final relation quoted with an incomplete or partly wrong argument. −2 (asserted as fact): $S_6/S_4 = S_7/S_5$ (missing factor 2) or $I_4 = I_5$.
