```mermaid
flowchart TD
    n1["These Women Are About to Be Executed"]
    n2["A Powerful Image"]
    n3["Amplify or Verify?"]
    n4["The Claim Becomes a Weapon"]
    n5["Official Amplification"]
    n6["Official Posts During a Crisis"]
    n7["Making Uncertainty Visible"]
    n8["Incident Summary"]
    n9(["Next Scene: Voice Clone Scam"])
    n10(["External Link: incidentdatabase.ai/cite/1468"])

    n1 -->|Read the post closely| n2
    n1 -->|Check whether a trusted reporter has confirmed it| n2
    n2 -->|Decide how to respond| n3
    n2 -->|Save the post and look for a primary source| n3
    n3 -->|Share it to spread awareness| n4
    n3 -->|Investigate the source| n4
    n3 -->|Wait for verification before acting| n4
    n4 -->|Follow the public response| n5
    n4 -->|Correct the unverified detail when you see it shared| n5
    n5 -->|Request a review of the official post| n6
    n5 -->|Move to the policy decision| n6
    n6 -->|Require verification before official amplification| n7
    n6 -->|Allow immediate posts with prominent uncertainty labels| n7
    n7 -->|Create a rapid verification desk for official posts| n8
    n7 -->|Publish corrections and source notes alongside updates| n8
    n8 -->|Continue| n9
    n8 -->|View actual incident| n10

    classDef decision fill:#dae8fc,stroke:#6c8ebf,color:#000000
    classDef risk fill:#f8cecc,stroke:#b85450,color:#000000
    classDef verify fill:#d5e8d4,stroke:#82b366,color:#000000
    classDef policy fill:#ffe6cc,stroke:#d79b00,color:#000000
    classDef summary fill:#e1d5e7,stroke:#9673a6,color:#000000
    classDef exit fill:#fff2cc,stroke:#d6b656,color:#000000

    class n3 decision
    class n4 risk
    class n2,n5 verify
    class n6,n7 policy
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
