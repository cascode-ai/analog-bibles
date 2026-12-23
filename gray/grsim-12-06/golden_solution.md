# Golden Solution - grsim-12-06

## Reference answer

(a) $a'_{cm} \approx -0.0050$.
- $g_{m1} = 1$ mA/V, $r_{o1} = 200$ kΩ, $r_{o3} = 400$ kΩ, $r_{o5h} = 200$ kΩ, $g_{m5h} = 1$ mA/V.
- Open-loop CM gain $a_{cm} \approx -(R_{o(\text{down})}\parallel r_{o3})/r_{o5h} = -396\ \text{k}/200\ \text{k} = -1.98$, with $R_{o(\text{down})} \approx r_{o1}g_{m1}r_{o5h} = 40$ MΩ.
- CMC gain $a_{cmc} = -g_{m5h}(R_{o(\text{down})}\parallel r_{o3}) \approx -396$.
- $a'_{cm} = a_{cm}/[1 + a_{cms}(-a_{cmc})] = -1.98/397 \approx -0.0050$ (−46 dB), matching $-1/(g_{m5}r_{o5}) = -1/200$.

(b) Expected plot: $|a'_{cm}|$ is flat from 100 Hz up to the MHz range at about 0.0039 (−48.1 dB) with the stated level-1 SPICE deck ($(W/L)_5 \approx 157$), compared with the hand value 0.0050 (−46 dB).
- The ~21% lower plateau in level-1 SPICE comes from channel-length modulation in $M_5$ ($1 + \lambda_n V_{DS5} \approx 1.17$): $r_{o5} = (1+\lambda_n V_{DS5})/(\lambda_n I_{D5}) \approx 117$ kΩ and $V_{ov5}$ decreases by $\sqrt{1+\lambda_n V_{DS5}}$ to $0.093$ V ($g_{m5} \approx 2.16$ mS), raising $g_{m5}r_{o5}$ from 200 to 253 ($1/253 \approx 0.0040$; exact closed-loop 0.00393). Re-sizing $(W/L)_5$ for $V_{ov5} = 0.1$ V under level-1 gives $\approx 0.0043$ (−47.4 dB).
- At higher frequencies $|a'_{cm}|$ rises, approaching +20 dB/decade. With only the explicit $C_{gs} = 180$ fF and $C_{gd} = 20$ fF (no junction capacitances), the rise begins above ~10 MHz, reaches +3 dB near 55 MHz (−45.1 dB), and hits 0.0083 (−41.7 dB) at 100 MHz, driven by $C_{gd1,2}$ input-to-output feedthrough and $C_{gd5}$ tail shunting (net RHP zero near 56 MHz). If drain/source junction capacitances are included ($C_{\text{tail}} \sim 100$ fF), tail shunting dominates and lowers the corner into the 1–15 MHz range (near $1/(2\pi r_{o5}C_{\text{tail}})$).
- The output pole is common to $a_{cm}$ and $a_{cmc}$. In the closed CMFB loop it is pushed out to about $g_{m5h}/(2\pi C_{\text{out}})$, well beyond 100 MHz (GHz range), so it does not cause a roll-off within the plotted range.

## Grading notes

(a) +2 level: −0.0050 (±10%), using $a_{cm} \approx -1.98$ (exact −1.96) and $a_{cmc} \approx -396$ (exact −394). (b) A correct simulation shows a low-frequency plateau of ≈ 0.0039 (−48.1 dB) with the stated level-1 deck ($(W/L)_5 \approx 157$, ±10% around 0.0039), or between 0.0039 and 0.0050 (−48 to −46 dB, within about 25% of the hand value) if $(W/L)_5$ is re-adjusted for $\lambda$ or an idealized small-signal model is used; and a high-frequency rise (beginning in the 1–100 MHz range, depending on whether junction capacitances are included; +3 dB near 55 MHz with explicit $C_{gs}$/$C_{gd}$ only) with no roll-off below 100 MHz. Credit split about equally between (a) and (b) (one part correct ≈ 0 on the signed scale). A plateau near 2 (CMFB not closed) or a sign error that turns the CMFB into positive feedback (unstable or large gain) means the simulation is set up wrongly (−2).
