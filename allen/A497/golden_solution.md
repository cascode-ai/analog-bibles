# Golden Solution - A497

## Reference answer

Not monotonic. Treating the horizontal axis of [Fig. 1] as the normalized analog input $v_{in}/V_{REF}$ (fraction of full scale), at $v_{in} = 9V_{REF}/16$ (4.5/8 of full scale) the output code drops from 101 to 100 (a $-1$ LSB vertical step; under the digital-output-code-referenced convention $\text{DNL} = (D_{cx} - 1)\ \text{LSB}$, this gives $\text{DNL} = -2\ \text{LSB} < -1\ \text{LSB}$). Consequently, inputs in $[9V_{REF}/16,\,12V_{REF}/16)$ produce code 100, which is smaller than code 101 produced for inputs in $[7V_{REF}/16,\,9V_{REF}/16)$. (Code 010 is also missing, skipped by the $+2$ LSB step $001 \to 011$ at $3V_{REF}/16$; a missing code alone does not make an ADC nonmonotonic.)

## Grading notes

+2: "not monotonic" with the downward step identified (code 101 → 100 at about 4.5/8 of full scale, i.e. $9V_{REF}/16$). +1: correct verdict with only a vague reason ("the code decreases somewhere") or the location slightly misplaced. 0: correct verdict justified only by the missing code 010 (wrong reason). −2 (asserted as fact): "monotonic".
