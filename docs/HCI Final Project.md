User Research Summary:

### **Key findings**

**1\. Planning is scattered across many tools, and the overview lives outside them.**  
 All three participants stitch together several apps: Google Maps (routes and timing), social/AI tools (discovery and route optimization), national park and museum apps (finding places), and Hostelworld (bookings). Z and Y both keep their master overview somewhere else entirely, such as a simple Word table on a laptop, then do bookings and adjustments on mobile during the trip.

**2\. Route creation is the hardest part.**  
 Start and end points are easy to fix, but connecting everything in between is “a lot of work and confusing” (X). Participants lean on AI and Google Maps to find the best order among attractions, which suggests demand for a tool that makes route-building visual and direct.

**3\. Timing math across apps is a major pain point.**  
 Z has to check hostel check-in/out times, attraction opening hours, and Google Maps durations all at once, and work out things like how long a leg takes months ahead or how long he can stay somewhere to reach his final destination on time.

**4\. Plans change constantly, so flexibility is essential.**  
 Seasonal factors, local holidays and traditions (X), and fast-changing conditions across countries (Y) force frequent replanning. Some places are only worth visiting if the weather cooperates.

**5\. A booking overview and timeline reduce stress.**  
 Y called a general overview of bookings “crucial” and said it takes a lot of stress away. A chronological view of events and bookings is also strongly wanted, and Z’s day-by-day table serves the same purpose.

**6\. Prioritization helps manage trade-offs.**  
 X uses “must-go” and “should-go” lists to decide what gets cut or kept when time runs short.

**7\. Logistics are unreliable.**  
 Y noted that transport options are sometimes hard to find and unreliable, and that accommodations occasionally refuse guests despite a confirmed booking. This points to a need for backup options and clear booking confirmations.

**8\. Budget tracking matters.**  
 Managing money during planning is important to Y.

### **User needs and implications for W’s app**

| Need | Design implication |
| ----- | ----- |
| Visual route building is currently painful | Drawing the route directly on a map canvas fits the core pain point |
| Too many apps to cross-reference | Keep transport and hotel booking inside the dot/segment menus |
| Timing is hard to calculate | Show travel durations per segment and cumulative time against the trip end date |
| Overview of all bookings | A summary/timeline view of every dot and segment with booking status |
| Frequent replanning | Easy editing: drag, reorder, and swap dots without losing booked details |
| Must-go vs. should-go | Let users tag or color dots by priority |
| Conditional places (weather, season) | Optional notes or flags on dots |
| Budget awareness | Running cost total across stops and segments |
| Unreliable transport/hotels | Show alternatives and store confirmation details |

### **Persona sketch** 

## **Persona: Lukas Brenner**

### **Snapshot**

|  |  |
| ----- | ----- |
| **Name** | Lukas Brenner |
| **Age** | 27 *(assumed)* |
| **Occupation** | Software tester taking a two-month career break |
| **Travel style** | Solo overland backpacker, budget-conscious, flexible |
| **Trip** | Hanoi to Singapore over 2 months, via Cambodia, Thailand and Malaysia |
| **Tech comfort** | High. Uses Google Maps, AI tools and social media daily |

**Quote:** *“I know where I start and where I finish. It’s everything in between that eats my evenings.”*

### **Background**

Lukas has saved for over a year for his first long solo trip. He has fixed his start (Hanoi) and end (Singapore), and has a rough list of places he wants to see, found through social media, AI suggestions and travel apps. What he lacks is a clear, connected route between them and a single place to keep track of it.

### **Goals**

* Build a complete route across four countries without losing the big picture  
* Know how long each leg takes and how much time he can spend at each stop, so he reaches Singapore on schedule  
* Separate must-go places from nice-to-have ones, so he knows what to cut if time runs short  
* Book transport and accommodation without bouncing between apps  
* Keep one overview of every booking and a timeline of the whole trip  
* Stay on budget

### **Current behavior**

* **Planning:** Starts on a laptop, often with a simple table or document organized by day, to see what still needs booking  
* **Discovery:** Google Maps, social media, AI tools, and place-specific apps (national parks, museums)  
* **Booking:** Hostelworld and similar apps, usually done later on his phone  
* **On the road:** Adjusts bookings and re-checks routes in Google Maps on mobile  
* **Prioritizing:** Keeps “must-go” and “should-go” lists

### **Pain points**

1. **Route creation is confusing.** Linking dozens of places into a sensible order is the hardest, most time-consuming part.  
2. **Timing math is scattered.** He cross-checks check-in/out times, opening hours and travel durations in different apps.  
3. **Too many tools.** Planning, booking and the overview all live in different places.  
4. **Constant replanning.** Seasons, local holidays, weather and changing conditions force him to rework the plan.  
5. **Unreliable logistics.** Transport can be hard to find or unreliable, and a confirmed booking is sometimes refused.  
6. **Budget blind spots.** Costs are hard to keep track of across the whole trip.

### **Needs from the product**

| Need | What it looks like |
| ----- | ----- |
| Visual route building | Draw the route on the map instead of assembling it in lists |
| Single source of truth | One timeline and booking overview with status for each stop |
| Time awareness | Duration per segment and cumulative time against the end date |
| Flexibility | Easy to move, reorder or swap stops without losing booking details |
| Priorities | Mark stops as must-go or should-go |
| Conditional stops | Notes for weather or season dependencies |
| Backup and proof | Alternatives for transport and stays, plus stored confirmations |
| Cost visibility | Running total across the trip |

### **Empathy map**

* **Thinks:** “Will I actually make it to Singapore on time?” / “What if a place or route falls through?”  
* **Feels:** Excited about the trip, overwhelmed by the planning, anxious about things changing mid-trip  
* **Says:** “I need one place to see everything.” / “I don’t want to redo it all if something changes.”  
* **Does:** Switches between maps, booking apps and a spreadsheet; re-plans on his phone while traveling

### **Scenario**

On a Sunday evening, Lukas opens the map, drops dots on Hanoi, Siem Reap, Bangkok, Penang and Singapore, and draws his route between them. He taps the Hanoi to Siem Reap segment to pick a transport option, then taps Siem Reap to book a hostel. Weeks later, a festival closes a town on his route. He drags the route to a different stop, and the timeline and bookings update with it.

- 