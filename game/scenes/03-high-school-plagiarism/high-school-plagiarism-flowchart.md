```mermaid
flowchart TD
    n1["I Swear I Wrote This!"]
    n2["The Citation Check"]
    n3["A Failing Grade"]
    n4["What Counts as Your Work?"]
    n5["A Policy Gap"]
    n6["Writing the AI Policy"]
    n7["Supporting Students and Teachers"]
    n8["Incident Summary"]
    n9(["Next Scene: Iran Protester Images"])
    n10(["External Link: incidentdatabase.ai/cite/843"])

    n1 -->|Continue| n2
    n2 -->|Open the integrity notice| n3
    n2 -->|Ask your teacher which citations were flagged| n3
    n3 -->|Decide how to respond| n4
    n3 -->|Collect your draft history first| n4
    n4 -->|Dispute the accusation| n5
    n4 -->|Accept responsibility for the citations| n5
    n4 -->|Ask your parents to challenge the school| n5
    n5 -->|Ask the school to clarify its AI rules| n6
    n5 -->|Move to the policy decision| n6
    n6 -->|Allow limited AI help with citation verification| n7
    n6 -->|Keep a broad prohibition on AI-assisted work| n7
    n7 -->|Teach citation checks alongside AI literacy| n8
    n7 -->|Create an appeal process with human review| n8
    n8 -->|Continue| n9
    n8 -->|View actual incident| n10

    classDef decision fill:#dae8fc,stroke:#6c8ebf,color:#000000
    classDef risk fill:#f8cecc,stroke:#b85450,color:#000000
    classDef verify fill:#d5e8d4,stroke:#82b366,color:#000000
    classDef policy fill:#ffe6cc,stroke:#d79b00,color:#000000
    classDef summary fill:#e1d5e7,stroke:#9673a6,color:#000000
    classDef exit fill:#fff2cc,stroke:#d6b656,color:#000000

    class n4,n6 decision
    class n2,n3,n5 verify
    class n7 policy
    class n8 summary
    class n9,n10 exit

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
