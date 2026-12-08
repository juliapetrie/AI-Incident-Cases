```mermaid
flowchart TD
    n1["Your Grandmother Gets a Call"]
    n2["A Demand for $13,000"]
    n3["Hours of Pressure"]
    n4["Urgency Is the Trap"]
    n5["The Call Can Last for Hours"]
    n6["More People Are Reporting It"]
    n7["Where Should Resources Go?"]
    n8["Reaching People Before the Call"]
    n9["Incident Summary"]
    n10(["Next Scene: The End Screen"])
    n11(["External Link: incidentdatabase.ai/cite/1482"])

    n1 -->|Listen to the caller| n2
    n1 -->|Ask where her granddaughter is| n2
    n2 -->|Stay on the line| n3
    n2 -->|Ask for a detail only her granddaughter would know| n3
    n3 -->|Decide what to do| n4
    n3 -->|Text a family member for a quiet check-in| n4
    n4 -->|Transfer the funds| n5
    n4 -->|Call her granddaughter directly| n5
    n4 -->|Pause, hang up, and ask for help| n5
    n5 -->|Report the call| n6
    n5 -->|Tell family and friends what happened| n6
    n6 -->|Add your report to the fraud data| n7
    n6 -->|Move to the fraud response| n7
    n7 -->|Fund public awareness and verification habits| n8
    n7 -->|Put more resources into fraud investigations| n8
    n8 -->|Create simple call-verification campaigns| n9
    n8 -->|Partner with banks and community groups on warnings| n9
    n9 -->|Continue to the conclusion| n10
    n9 -->|View actual incident| n11

    classDef decision fill:#dae8fc,stroke:#6c8ebf,color:#000000
    classDef risk fill:#f8cecc,stroke:#b85450,color:#000000
    classDef verify fill:#d5e8d4,stroke:#82b366,color:#000000
    classDef policy fill:#ffe6cc,stroke:#d79b00,color:#000000
    classDef summary fill:#e1d5e7,stroke:#9673a6,color:#000000
    classDef exit fill:#fff2cc,stroke:#d6b656,color:#000000

    class n4 decision
    class n5 risk
    class n2,n3,n6 verify
    class n7,n8 policy
    class n9 summary
    class n10,n11 exit
    
        subgraph Legend["Legend"]
        direction LR
        L1["Decision point"]:::decision
        L2["Risk / consequence"]:::risk
        L3["Verification step"]:::verify
        L4["Policy response"]:::policy
        L5["Summary"]:::summary
        L6["Exit"]:::exit
    end

    
```
