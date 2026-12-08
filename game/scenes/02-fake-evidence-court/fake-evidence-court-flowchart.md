```mermaid
flowchart TD
    n1["A No-Contact Bond"]
    n2["A Screenshot Is Submitted"]
    n3["It Looks Convincing"]
    n4["They Show You the Screenshot"]
    n5["Ask for the Source"]
    n6["Look Closely"]
    n7["How Should It Be Verified?"]
    n8["No Verification Trail"]
    n9["An Inconclusive Tool"]
    n10["Records Do Not Match"]
    n11["A Message From Court Marshals"]
    n12["Accepted Without Verification"]
    n13["You've Been Arrested"]
    n14["Waiting Costs Time"]
    n15["Too Late"]
    n16["Two Days in Jail (waited)"]
    n17["Appointed Legal Counsel"]
    n18["Two Days in Jail (hired)"]
    n19["Phone Data and Records"]
    n20["Request the Original Evidence"]
    n21["Compare the Records"]
    n22["The Verification Gap"]
    n23["Eight Months Later (acquitted)"]
    n24["Digital Evidence Rules"]
    n25["Putting Verification Into Practice"]
    n26["Incident Summary"]
    n27(["Next Scene: High School Plagiarism"])
    n28(["External Link: incidentdatabase.ai/cite/1379"])

    n1 -->|Continue| n2
    n2 -->|Review the allegation| n3
    n3 -->|Ask what evidence is against you| n4
    n3 -->|Assume error will be obvious, ignore it| n11
    n4 -->|Ask to inspect original phone/export| n5
    n4 -->|Record visible dates, names, timestamps| n6
    n5 -->|Decide what verification is needed| n7
    n6 -->|Decide what verification is needed| n7
    n7 -->|Ask proof of how screenshot was created| n8
    n7 -->|Ask them to use an AI detection tool| n9
    n7 -->|Request phone records| n10
    n8 -->|Ask how court will handle the gap| n12
    n9 -->|Ask how court will handle the uncertainty| n12
    n10 -->|Ask court to compare the records| n12
    n11 -->|Ask to see the screenshot| n4
    n12 -->|Wait for the system to correct itself| n14
    n12 -->|Hire legal counsel immediately| n15
    n13 -->|Continue| n16
    n14 -->|Wait for the court's decision| n13
    n15 -->|Continue| n18
    n16 -->|Meet your appointed counsel| n17
    n17 -->|Share your phone data and records| n19
    n18 -->|Meet with your lawyer| n19
    n19 -->|Ask lawyer to request original source files| n20
    n19 -->|Compare alleged messages with records| n21
    n20 -->|Present the verification gap| n22
    n21 -->|Present the conflicting records| n22
    n22 -->|Continue the legal challenge| n23
    n23 -->|How could this have been prevented| n24
    n24 -->|Require metadata authentication| n25
    n24 -->|Keep current process, plan upgrades| n25
    n25 -->|Fund court staff training and tools| n26
    n25 -->|Pilot process in high-risk cases first| n26
    n26 -->|Continue| n27
    n26 -->|View actual incident| n28

    classDef decision fill:#dae8fc,stroke:#6c8ebf,color:#000000
    classDef risk fill:#f8cecc,stroke:#b85450,color:#000000
    classDef verify fill:#d5e8d4,stroke:#82b366,color:#000000
    classDef policy fill:#ffe6cc,stroke:#d79b00,color:#000000
    classDef summary fill:#e1d5e7,stroke:#9673a6,color:#000000
    classDef exit fill:#fff2cc,stroke:#d6b656,color:#000000

    class n3,n7,n12,n19 decision
    class n11,n13,n14,n15,n16,n18 risk
    class n4,n5,n6,n8,n9,n10,n17,n20,n21,n22 verify
    class n24,n25 policy
    class n26 summary
    class n27,n28 exit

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
