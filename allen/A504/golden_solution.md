# Golden Solution - A504

## Reference answer

10110011 (decimal 179, i.e. $179V_{REF}/256 = 0.69921875\,V_{REF} \approx 0.6992\,V_{REF}$).

Trial sequence (normalized DAC output $V_{DAC}/V_{REF}$; keep if $0.7 > V_{DAC}/V_{REF}$):
1. 1000 0000 = 0.5 → keep (1)
2. 1100 0000 = 0.75 → clear (0)
3. 1010 0000 = 0.625 → keep (1)
4. 1011 0000 = 0.6875 → keep (1)
5. 1011 1000 = 0.71875 → clear (0)
6. 1011 0100 = 0.703125 → clear (0)
7. 1011 0010 = 0.6953125 → keep (1)
8. 1011 0011 = 0.69921875 → keep (1)

Check: $0.7\times256 = 179.2$ → largest integer strictly below $179.2$ is $179 = 10110011_2$.

## Grading notes

+2: 10110011 (or 1011 0011), supported by a correct 8-trial sequence or the equivalent strict-inequality truncation of $0.7\times256 = 179.2$ to $179 = 10110011_2$. +1: correct binary word 10110011 with no justification, valid justification arriving at decimal 179 without converting to binary, or a correct trial sequence with a transcription slip in one displayed intermediate value. 0: correct SAR procedure, DAC formula, and comparison polarity, but a single comparison or arithmetic slip that alters that bit and any subsequent trials (giving a shifted word such as 10110010 = 178, 10110001 = 177, 10110100 = 180 from a trial-6 arithmetic slip, or 10111000 = 184). −2 (asserted as fact): 10110100 obtained by rounding $179.2$ up to $180$ (violating the stated comparator rule), or another wrong word arising from a wrong decision rule (e.g., keeping bits when $V_{in} < V_{DAC}$), a wrong DAC formula (e.g., using $D\,V_{REF}/255$), or an unsupported wrong answer rather than a single slip under the correct procedure.
