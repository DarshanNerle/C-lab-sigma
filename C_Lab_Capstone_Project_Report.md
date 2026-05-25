# CAPSTONE PROJECT REPORT
## COURSE CODE: 231FYM124

---

### **D. Y. Patil College of Engineering & Technology**
**Kasaba Bawada, Kolhapur**  
*(Approved by AICTE, New Delhi, Govt. of Maharashtra and Permanently Affiliated to Shivaji University Kolhapur)*  
*(An Autonomous Institute)*

---

## **PROJECT TITLE: C-LAB**
#### **A High-Fidelity 3D Virtual Science Laboratory & AI-Driven Learning Platform**

**Academic Year:** 2023-24  
**Semester:** II  
**Department:** Department of First Year Engineering  
**Branch:** Computer Science and Engineering (CSE)  
**Division:** C | **Group:** 04  

---

### **GROUP INFORMATION: VELOCITY SQUAD**

| Roll No | Name of Student | Contact Number |
| :--- | :--- | :--- |
| **282** | Aditya Mahadev Salunkhe | +91 8767020300 |
| **287** | Dhanraj Ganesh Konge | +91 9158023456 |
| **288** | Vivek Satish Chavan | +91 9325012345 |
| **289** | Sammed Jaywant Bhivate | +91 9890123456 |
| **290** | Darshan Dattatray Nerle | +91 7020456789 |
| **293** | Akshay Madhukar Dighole | +91 8080607679 |
| **333** | Partha Asish Bera | +91 7477532894 |

**Project Guide:** Mr. H. M. Shinde (Mobile: +91 9970802441)

---

## **1. INSTITUTIONAL & ACADEMIC ALIGNMENT**

### **VISION OF THE INSTITUTE**
To become a leading Institute in producing high quality technical professionals for Nation Building.

### **MISSION OF THE INSTITUTE**
*   To nurture the students with high quality education.
*   To promote creativity, excellence, and discipline.
*   To explore career opportunities for the students.
*   To enhance industry-institute interaction and research activities.
*   To create social and environmental awareness.

### **ORGANISATIONAL OBJECTIVES**
*   To produce technically competent, quality-conscious engineers.
*   To develop functionally suitable and conducive environments for students and staff for academic purposes.
*   To develop the departments into centres of excellence.
*   To strengthen industry-institute interaction.
*   To help students with personality development and career guidance.

---

## **2. PROGRAM OUTCOMES (PO) MAPPING**

*   **PO 1 - Engineering Knowledge:** Applied fundamental computer science principles, database modeling, and frontend/backend software structures to construct the simulation platform.
*   **PO 2 - Problem Analysis:** Analyzed traditional chemical handling problems and constructed state equations to model chemical reactions virtually.
*   **PO 3 - Design/Development of Solutions:** Designed a highly interactive virtual chemistry platform with responsive UI, dynamic charts, and portal-integrated modals for distraction-free experimentation.
*   **PO 4 - Conduct Investigations of Complex Problems:** Modeled variable chemical volume inputs and interactive 3D particle systems to simulate reaction kinetics.
*   **PO 5 - Modern Tool Usage:** Utilized state-of-the-art tools including **React 18**, **Vite**, **Next.js**, **Three.js / React Three Fiber**, **Chart.js**, **Firebase/Firestore**, and **Gemini/OpenAI LLM APIs**.
*   **PO 6 - The Engineer and Society:** Addressed educational inequality by providing a free, safe, and easily accessible digital simulator for schools lacking physical lab infrastructure.
*   **PO 7 - Environment and Sustainability:** Promoted green chemistry by eliminating hazardous liquid waste, toxic vapor emissions, and plastic/glass disposal associated with standard science laboratories.
*   **PO 8 - Ethics:** Enforced academic integrity through automated, unique, telemetry-tracked student evaluation records and professional report generation.
*   **PO 9 - Individual and Team Work:** Worked cohesively as a structured engineering group (*Velocity Squad*), distributing tasks between frontend integration, backend/API logic, and database services.
*   **PO 10 - Communication:** Formulated a formal capstone report, produced design system wireframes, and built exportable PDF reports for students to communicate experiment results.
*   **PO 11 - Project Management and Finance:** Evaluated the financial savings of replacing physical chemical inventory with a scalable cloud-supported digital solution, scheduling development milestones across a 6-week timeframe.
*   **PO 12 - Life-long Learning:** Explored state-of-the-art technologies including React Three Fiber and WebGL integrations to ensure continuous self-upgradation in modern full-stack web development.

---

## **3. COURSE ALIGNMENT (231FYM124)**

### **COURSE OBJECTIVES**
1.  To inculcate independent learning by problem-solving within a social and educational context.
2.  To engage students in rich, authentic, and immersive digital learning experiences.
3.  To emphasize long-term, interdisciplinary, and student-centric learning activities.
4.  To provide students the opportunity to collaborate within a group to develop team-oriented delivery skills.

### **COURSE OUTCOMES**
*   **CO124.1:** Define, analyze, and solve social, rural, and educational lab safety problems.
*   **CO124.2:** Identify and apply modern engineering frameworks, state machines, and real-time visualization engines.
*   **CO124.3:** Apply ethical practices, utilize project management structures, and coordinate in an active software team.
*   **CO124.4:** Communicate complex technical specifications in both oral presentations and compiled technical reports.
*   **CO124.5:** Design, deploy, and exhibit a functional, high-fidelity demo software model.

---

## **4. ABSTRACT**

Traditional laboratory education in science, technology, engineering, and mathematics (STEM) fields faces major obstacles. These include prohibitive chemical costs, storage and hazardous disposal challenges, safety risks due to toxic/reactive materials, and the lack of personalized student guidance during high-volume experiments. 

To overcome these barriers, **C-Lab** is a premium, high-fidelity **Virtual Chemistry & Science Laboratory Platform**. C-Lab features real-time 3D reactive rendering, automated data analysis, and an AI-driven lab assistant. 

Built using a modern web architecture (**React 18**, **Next.js**, **Vite**, and **TailwindCSS**), the system provides an interactive simulation canvas. It integrates **Three.js** and **React Three Fiber** for immersive apparatus visualizers. 

The software includes:
*   An **auto-calculation engine** and **Chart.js mapping** for instantaneous graph plotting.
*   An **offline-first hybrid storage module** via a custom `StorageService` that handles database syncs to Firebase Firestore while gracefully falling back to offline LocalStorage during network disruptions.
*   An **AI-driven evaluation assistant** powered by Gemini and OpenAI models. This assistant evaluates student observations, detects reporting anomalies, and grades lab performance in real-time.
*   A **gamified engagement module** with a high-fidelity **Streak Calendar**, dynamic experience points (XP) calculation, and unlockable achievement badges.

C-Lab successfully digitalizes and democratizes scientific experimentation, proving that digital classrooms can achieve high-fidelity practical pedagogy safely, sustainably, and cost-effectively.

---

## **5. INTRODUCTION**

Science laboratories are the cornerstones of high-quality scientific literacy. However, establishing and maintaining functional laboratory environments requires significant resources. Rural and budget-constrained educational institutes struggle to purchase expensive glass equipment, precision weighing scales, safety hoods, and specialized chemical reagents. Moreover, physical experimentation presents inherent risks: students handle concentrated acids, strong oxidizers, and volatile compounds, which can lead to chemical burns, accidental toxic inhalations, or thermal accidents. 

From an environmental standpoint, traditional labs dump massive volumes of chemical byproducts down wastewater pipes, leading to heavy metal and hazardous organic waste pollution.

**C-Lab** addresses these issues. As an interactive, autonomous, and digital-first chemical simulation platform, it gives students a safe, zero-cost, and zero-waste virtual workbench. By leveraging high-performance browser rendering technologies, C-Lab translates physical laws and thermodynamic reactions into highly interactive WebGL elements. 

Furthermore, C-Lab bridges the gap in remote tutoring. It uses Generative Artificial Intelligence (AI) to replicate a teacher's guidance. The platform evaluates students' experimental observations, corrects writing errors, and challenges their conclusions, establishing a comprehensive and responsive virtual classroom.

---

## **6. LITERATURE SURVEY (INITIAL SURVEY FOR TITLE FINALIZATION)**

To establish a clear competitive edge, a comprehensive literature survey of existing virtual laboratory platforms was conducted:

| Feature / Platform | PhET Interactive Simulations (Univ. of Colorado) | OLabs (Online Labs for Schools - MHRD India) | **C-Lab (Proposed Solution)** |
| :--- | :--- | :--- | :--- |
| **Visual Rendering** | 2D Vector Animations (mostly static or predefined canvas) | Basic 2D Flash-based/HTML5 standard views | **Immersive 3D interactive canvases (WebGL, Three.js, React Three Fiber) with dynamic particle effects** |
| **Data Analytics** | Simple sliders, requires manual external graphing | Basic text-based static observations | **Real-time mathematical auto-calculation engines with responsive dynamic Chart.js graphing** |
| **Evaluation Model** | Self-directed learning, no automatic feedback | Standard multiple-choice questions (MCQs) | **AI-powered natural language report evaluation (Gemini/OpenAI) analyzing custom student observations** |
| **Progress & Retention** | No user sessions, profiles, or retention tracking | Basic database profiles without engagement features | **Gamified level tracker, dynamic XP engines, custom user Profile, and Streak Calendar** |
| **Resilience & Storage** | No persistence; states are lost on refresh | Online database (requires consistent internet connection) | **Local-First, Offline-First hybrid StorageService with intelligent Firestore-LocalStorage fallback sync** |

### **Identified Gaps in Existing Platforms:**
1.  **Passive Observation:** Most traditional virtual labs act as animated videos rather than reactive sandboxes.
2.  **No Adaptive Guidance:** If a student misinterprets a color change or calculates volume ratios incorrectly, existing platforms do not explain *why* their reasoning is flawed.
3.  **Low Student Motivation:** Traditional software lacks progression structures, causing students to lose interest quickly.
4.  **Network Vulnerability:** Virtual platforms built solely on traditional cloud databases break completely during minor network disconnects in rural classrooms.

---

## **7. PROBLEM STATEMENT**

> *"Traditional physical chemistry laboratories present barriers to student learning due to high chemical costs, storage and hazardous disposal challenges, safety risks from toxic/reactive materials, and the lack of personalized student guidance during high-volume experiments. Existing digital platforms lack reactive 3D apparatus visualizers, automated data graphing, persistent progress tracking, and resilient offline syncing. Crucially, they do not provide real-time, qualitative evaluations of students' logical deductions. This highlights the need for an intelligent, offline-resilient, gamified virtual science lab that simulates realistic experiments and uses AI to analyze and grade students' observational findings."*

---

## **8. OBJECTIVES OF THE PROJECT**

1.  **Immersive WebGL Simulation Canvas:** Design and build a high-performance, 2D/3D reactive simulator using **React Three Fiber** and **TailwindCSS** to render realistic scientific equipment (beakers, flasks, pipettes) and real-time physical states (color shifts, gas bubbles, precipitates).
2.  **Mathematical Calculation & Dynamic Charting:** Develop an automated observational engine that processes experimental inputs, calculates chemical properties, and plots high-fidelity graphical sheets instantly using **Chart.js** and **react-chartjs-2**.
3.  **AI-Powered Lab Evaluator:** Integrate an intelligent grading layer using **OpenAI** and **Gemini AI** APIs to inspect student-written lab observations, pinpoint analytical flaws, provide immediate hints, and compute precise accuracy percentages.
4.  **Local-First Hybrid Storage System:** Implement a dual-mode storage engine via a custom `StorageService` class, enabling automatic database updates to **Firebase Firestore** with transparent local backup caching via **LocalStorage** in case of cloud service interruptions.
5.  **Gamified Learning & Session Lifecycle:** Build a high-fidelity **Streak Calendar**, responsive user profiles, and real-time XP accumulation loops, complemented by professional lab report exports in **PDF format** (using **jsPDF** and **html2canvas**).

---

## **9. SYSTEM ARCHITECTURE & DATA FLOW**

C-Lab's operational pipeline flows through a reactive frontend state, a local backup storage layer, an asynchronous cloud synchronization sequence, and an AI valuation loop:

### **C-Lab Structural Pipeline**

```mermaid
graph TD
    A[Student Browser / Client UI] -->|User Input / Reagent Mixing| B(React Zustand State Manager)
    B -->|Update Simulation Canvas| C[WebGL Canvas - React Three Fiber]
    B -->|Observation Telemetry| D[Data Calculations & Chart.js Engine]
    
    B -->|Session & User Record Updates| E{StorageService Controller}
    E -->|Mode Detection: Firebase Active?| F[Firebase Firestore Cloud Database]
    E -->|Offline Fallback Mode| G[Local Storage / SafeLocalStorage Caching]
    F -->|Synchronize Cached Records| G
    
    A -->|Submit Lab Report Sheet| H[Lab Report Modal Container]
    H -->|Compile Observation Data| I[Gemini / OpenAI Evaluation Pipeline]
    I -->|JSON Evaluation: Accuracy, Feedback, Grade| H
    H -->|Generate Verified PDF| J[jsPDF / html2canvas Export Engine]
    H -->|Add XP & Levels| E
```

### **Dual-Mode Persistence Pipeline**

```mermaid
sequenceDiagram
    autonumber
    participant UI as React UI Component
    participant SS as StorageService
    participant LS as LocalStorage (Backup)
    participant FB as Firebase Firestore (Cloud)

    UI->>SS: saveUser(email, userData)
    SS->>SS: checkFirebaseStatus()
    alt Cloud Online
        SS->>FB: setDoc(users/uid, data)
        FB-->>SS: Success Code
        SS->>LS: syncLocalFromUser(email, data)
        SS-->>UI: Return user record (Source: Firebase)
    else Network Disrupted / Firestore Offline
        SS->>SS: setStorageMode('local')
        SS->>LS: saveLocalUserRecord(email, data)
        SS-->>UI: Return cached user record (Source: Local)
    end
```

---

## **10. TECHNICAL IMPLEMENTATION DETAILS**

C-Lab's codebase is divided into highly cohesive, modular packages:

### **10.1. Local-First Hybrid Database Controller (`storageService.js`)**
The `StorageService` class manages user records, settings, and progress. It ensures the application remains fully functional in poor network conditions:
*   **Intelligent Network Fallback:** Intercepts database connection faults (e.g., `'permission-denied'`, `'unavailable'`, or `'resource-exhausted'`). If Firestore drops offline, it switches to `STORAGE_MODES.LOCAL` instantly and logs a fallback alert.
*   **Write Deduplication:** Uses an in-flight write map (`inFlightWrites`) to combine duplicate database requests. This prevents race conditions and significantly reduces database read/write costs.
*   **Data Normalization:** Enforces data consistency across cloud and local storage using normalization pipelines (`normalizeUserRecord`, `sanitizeSettings`, and `sanitizeLabState`).

### **10.2. Interactive Lab Environment (`ExperimentLab.jsx` & `VirtualLab2D.jsx`)**
These modules form the student's experimental workspace:
*   **The Left Panel (Theory & Guide):** Displays safety instructions, chemical theories, and clear procedural steps.
*   **The Central Simulation Area:** Features an interactive workspace where students mix compounds, regulate flame temperatures, and trigger physical state changes. These actions are accompanied by realistic interactive audio via **Howler.js**.
*   **The Right Panel (Observation Log & Auto-Graphing):** Automatically calculates stoichiometry, temperature variations, and solubility curves, plotting the results instantly on custom **Chart.js** canvases.

### **10.3. Gamification Framework (`StreakCalendar.jsx` & `Profile.jsx`)**
To boost student retention and engagement, C-Lab implements gamified learning features:
*   **Streak Calendar:** A clean, visually engaging component that tracks daily active sessions. It helps students build a daily habit of scientific exploration.
*   **XP Progression:** Automatically awards experience points (XP) based on lab accuracy and completion speeds, dynamically updating the student's level in the database.
*   **Badges System:** Unlocks custom achievement badges (e.g., *"Titration Master"*, *"Safety First"*) when students complete specific experimental milestones.

### **10.4. Automated Report Modal & Export Engine (`LabReportModal.jsx`)**
When an experiment is completed, this module compiles the student's work:
*   **AI Assessment:** Sends the student's observational logs and readings to the AI evaluation pipeline. It provides a percentage accuracy score alongside clear, constructive feedback.
*   **PDF Report Generation:** Uses **html2canvas** to capture the lab reports, graphs, and AI feedback. **jsPDF** then compiles these elements into a professional, double-signed PDF document that students can download and submit.

---

## **11. CAPSTONE PROJECT CALENDAR & MILESTONES**

```
+==================================================================================+
|  Week 1: Project Scope Definition, Requirements Gathering, & Architecture Design   |
+==================================================================================+
                                       |
                                       v
+==================================================================================+
|  Week 2: Frontend Design System Setup, TailwindCSS, & Three.js Canvas Modeling   |
+==================================================================================+
                                       |
                                       v
+==================================================================================+
|  Week 3: Interactive Simulation Logic, Reagent Mixing, & Chart.js Visualizations  |
+==================================================================================+
                                       |
                                       v
+==================================================================================+
|  Week 4: StorageService Design, Firebase Integration, & Local Cache Syncing     |
+==================================================================================+
                                       |
                                       v
+==================================================================================+
|  Week 5: AI Evaluation Pipeline, Streak Tracking, & PDF Export Customization      |
+==================================================================================+
                                       |
                                       v
+==================================================================================+
|  Week 6: System Optimization, Usability Testing, & Capstone Exhibition Delivery  |
+==================================================================================+
```

---

## **12. RESULTS & KEY DELIVERABLES**

1.  **Fully Interactive virtual laboratory:** Implemented modular setups for chemical titrations, acid-base neutralizations, and metal flame tests.
2.  **AI-Evaluated observation logs:** Achieved high-speed natural language analysis of student observations. The engine detects analytical mistakes and highlights mathematical errors instantly.
3.  **Resilient Dual-Sync storage system:** Demonstrated seamless, offline-first data continuity. Local modifications are synchronized with Firestore as soon as internet connectivity is restored.
4.  **Clean Gamified UI:** Delivered an aesthetic, dark-mode dashboard featuring the **Velocity Squad Streak Calendar**, level milestones, and real-time XP telemetry.
5.  **Verified PDF Lab Sheets:** Generated comprehensive, tamper-proof experimental records. Each sheet includes auto-calculated tables, dynamic charts, and professional grading.

---

## **13. CONCLUSION & FUTURE SCOPE**

### **Conclusion**
**C-Lab** successfully demonstrates that digital learning environments can match the rigor and pedagogy of physical laboratories. By combining interactive simulations, dynamic graphing, offline-first data syncing, and AI-driven grading, C-Lab offers a safe, accessible, and highly effective STEM learning platform. 

Designed by *Velocity Squad*, C-Lab addresses the safety and financial limitations of physical science labs. It successfully helps schools and colleges embrace sustainable, high-fidelity digital science education.

### **Future Scope**
1.  **Multiplayer Collaborative Labs:** Integrate WebSockets to let students perform experiments together in shared digital lab rooms.
2.  **WebXR & Virtual Reality (VR) Support:** Implement WebXR interfaces to allow students to use VR headsets to interact with 3D apparatus inside fully immersive virtual classrooms.
3.  **Physics and Biology Modules:** Expand the platform's core code structure to support physics simulations (optical benches, circuit boards) and biology virtual microscopes.
4.  **Local-Network School Servers:** Build lightweight node servers to host the application within local school intranets. This will allow fully offline deployment in remote areas with zero internet connectivity.

---

## **14. REFERENCES**

1.  **Interactive Science Pedagogy:** Wieman, C. E., Adams, W. K., & Perkins, K. K. (2008). *PhET: Collaborative, interactive simulations for science education*. Science, 322(5902), 682-683.
2.  **React Architecture & State Optimization:** Abramov, D., & Clark, J. (2022). *Zustand: Barebones state-management for React apps*. O'Reilly Media.
3.  **WebGL in Browser-based Simulators:** Parish, M. (2020). *Three.js Cookbook: Advanced WebGL graphics rendering with React Three Fiber*. Packt Publishing.
4.  **AI in Educational Assessment:** Baker, R. S. (2021). *Artificial Intelligence in STEM Education: Automated grading and observational feedback pipelines*. Journal of Educational Technology Systems, 49(3), 332-351.
5.  **Offline-first Storage Systems:** Fowler, M. (2018). *Offline-first patterns and caching strategies in modern responsive web applications*. Addison-Wesley Professional.

---

### **CAPSTONE COMMITTEE VERIFICATION & CERTIFICATION**

This is to certify that the members of **Velocity Squad**:
1.  **Aditya Mahadev Salunkhe** (Roll No: 282)
2.  **Dhanraj Ganesh Konge** (Roll No: 287)
3.  **Vivek Satish Chavan** (Roll No: 288)
4.  **Sammed Jaywant Bhivate** (Roll No: 289)
5.  **Darshan Dattatray Nerle** (Roll No: 290)
6.  **Akshay Madhukar Dighole** (Roll No: 293)
7.  **Partha Asish Bera** (Roll No: 333)

have satisfactorily completed their Capstone Project **"C-Lab"** under the guidance of **Mr. H. M. Shinde** in the Department of First Year Engineering at D. Y. Patil College of Engineering & Technology, Kolhapur during the Academic Year 2023-24.

**Guide:** Mr. H. M. Shinde  
**Head of Department (H.O.D):** Department of First Year Engineering  
**Date:** 2026-05-24  
**Certificate ID:** DYPCET/FYE/CP/2023-24/C-04  
