```mermaid
flowchart TD
    n1["A flight home"]
    n2["A 90-day window"]
    n3["The small print"]
    n4["Two answers from one airline"]
    n5["On hold"]
    n6["An answer before checkout"]
    n7["The receipt is in your inbox"]
    n8["The request is denied"]
    n9["The promise in writing"]
    n10["A link to the same policy"]
    n11["The complaint on your desk"]
    n12["What the advice cost"]
    n13["The passenger asks again"]
    n14["The next passenger asks"]
    n15["The link was there all along"]
    n16["Run the same question again"]
    n17["Incident Summary"]
    pet(["Next incident: Missing Pet AI Scam"])
    report(["Original incident report"])
    n1 -->|Ask the airline's chatbot about the fare| n2
    n1 -->|Read the bereavement policy| n3
    n2 -->|Book the flight and keep the chat| n7
    n2 -->|Open the policy link| n4
    n3 -->|Call reservations before paying| n5
    n3 -->|Ask the chatbot whether you can claim later| n4
    n4 -->|Book now and save both answers| n7
    n4 -->|Ask reservations which rule applies| n5
    n5 -->|Stay on the line| n6
    n5 -->|Buy the ticket while it is available| n7
    n6 -->|See the complaint from the airline's side| n11
    n7 -->|Submit the fare request| n8
    n8 -->|Send the screenshot with the dates| n9
    n8 -->|Ask for the policy behind the denial| n10
    n9 -->|Take the reviewer's seat| n11
    n10 -->|Attach the chat and request a review| n9
    n10 -->|See how the airline handles the disagreement| n11
    n11 -->|Review the fare difference with the passenger| n12
    n11 -->|Uphold the denial using the written policy| n13
    n12 -->|Check what the chatbot says today| n14
    n13 -->|Reopen the claim and compare the fares| n12
    n13 -->|Send the conflicting advice for a policy review| n14
    n14 -->|Pause that answer and route fare questions to staff| n16
    n14 -->|Keep the answer and make the policy link larger| n15
    n15 -->|Pause the answer and retest the booking question| n16
    n16 -->|Find out what happened in the real case| n17
    n17 -->|Continue to the missing pet case| pet
    n17 -->|View the actual incident| report
    classDef decision fill:#dae8fc,stroke:#6c8ebf,color:#000000
    classDef risk fill:#f8cecc,stroke:#b85450,color:#000000
    classDef verify fill:#d5e8d4,stroke:#82b366,color:#000000
    classDef policy fill:#ffe6cc,stroke:#d79b00,color:#000000
    classDef summary fill:#e1d5e7,stroke:#9673a6,color:#000000
    classDef exit fill:#fff2cc,stroke:#d6b656,color:#000000
    class n1,n2,n3,n4,n5,n8 decision
    class n7,n13,n15 risk
    class n6,n9,n10 verify
    class n11,n12,n14,n16 policy
    class n17 summary
    class pet,report exit
```
