```mermaid
flowchart TD
    n1["Your Dog Is Missing"]
    n2["No Immediate Leads (flyers)"]
    n3["A Public Plea for Help (social post)"]
    n4["Someone Says They Found Her"]
    n5["Payment Sent"]
    n6["Which Clinic?"]
    n7["Your Dog Is Fine (neighbor)"]
    n8["No One Has Seen Your Dog (paid clinic)"]
    n9["The Clinic Has No Record (unpaid clinic)"]
    n10["Number No Longer in Service"]
    n11["Hundreds of Similar Stories"]
    n12["Your Dog Is Safe"]
    n13["A Growing Pattern"]
    n14["Making the Response Work"]
    n15["Incident Summary"]
    n16(["Next Scene: Fake Evidence in Court"])
    n17(["External Link: incidentdatabase.ai/cite/1478"])

    n1 -->|Post on Facebook| n3
    n1 -->|Put up flyers| n2
    n2 -->|Post on Facebook| n3
    n3 -->|Answer urgent call| n4
    n4 -->|Send money| n5
    n4 -->|Search & drive to clinic| n6
    n5 -->|Open door| n7
    n5 -->|Ignore, drive to clinic| n8
    n6 -->|Call official number| n9
    n7 -->|Call back number| n10
    n7 -->|Drive to clinic| n8
    n8 -->|Call number again| n10
    n8 -->|Drive home| n12
    n9 -->|Call number again| n10
    n9 -->|Drive home| n12
    n10 -->|Search reports| n11
    n10 -->|Stop, check dog| n12
    n11 -->|Save reports| n12
    n11 -->|Turn attention back| n12
    n12 -->|Report what happened| n13
    n12 -->|Thank neighbor, accept loss| n13
    n13 -->|Issue urgent warning| n14
    n13 -->|Pressure platforms| n14
    n14 -->|Publish checklist| n15
    n14 -->|Coordinate takedowns| n15
    n15 -->|Continue| n16
    n15 -->|View actual incident| n17

    classDef decision fill:#dae8fc,stroke:#6c8ebf,color:#000000
    classDef risk fill:#f8cecc,stroke:#b85450,color:#000000
    classDef verify fill:#d5e8d4,stroke:#82b366,color:#000000
    classDef policy fill:#ffe6cc,stroke:#d79b00,color:#000000
    classDef summary fill:#e1d5e7,stroke:#9673a6,color:#000000
    classDef exit fill:#fff2cc,stroke:#d6b656,color:#000000

    class n1,n4 decision
    class n5 risk
    class n6,n12 verify
    class n13,n14 policy
    class n15 summary
    class n16,n17 exit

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
