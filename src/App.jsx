import { useState, useRef, useEffect, useCallback } from "react";


/* ═══ Q&A DATABASE ═══ */
const QA = {
  en: [
    { q: ["what is leopos bio","tell me about leopos bio","what is this product","about leopos","leopos bio","what does leopos do","about this device","about product","what is this"], a: "LeoPOS Bio is a next-generation Smart Bio POS Terminal with Aadhaar L1/L0/MOSIP certified biometric sensors. One device, infinite possibilities — it supports Magnetic, IC Card, and NFC payments, all running on Android 14 Secure OS with a Quad-core Cortex-A53 processor." },
    { q: ["features","what are the features","key features","main features","feature list","what can it do","capabilities"], a: "LeoPOS Bio key features:\n\n• Aadhaar L1/L0/MOSIP certified biometric sensor\n• All payment modes — Magnetic, IC Card, NFC\n• Android 14 Secure OS\n• Quad-core 64-bit Cortex-A53 processor\n• Stylish, portable, ergonomic design\n• Long-lasting all-day battery\n• One device, infinite possibilities" },
    { q: ["processor","what processor","cpu","chip","chipset","performance","speed","how fast"], a: "Powered by a Quad-core 64-bit Cortex-A53 processor on Android 14 Secure OS. This delivers smooth multitasking, fast transaction processing, and reliable performance all day long." },
    { q: ["operating system","os","android","software","what os","which android"], a: "LeoPOS Bio runs Android 14 Secure OS — a modern, secure operating environment with the latest security patches, optimized for POS operations." },
    { q: ["biometric","aadhaar","fingerprint","fps","finger print sensor","biometric sensor","aadhar","aadhaar authentication","mosip"], a: "It features an Aadhaar L1/L0/MOSIP-compatible biometric fingerprint sensor (FPS). Supports Aadhaar-based authentication for secure identity verification — ideal for government services, banking, and KYC." },
    { q: ["l1 certification","l1 certified","what is l1","l0","mosip certified","l1"], a: "L1 is the highest UIDAI security standard for biometric devices. L0 is another certification tier. MOSIP is an international open-source identity framework. LeoPOS Bio is certified for all three." },
    { q: ["payment","payment modes","payment methods","how to pay","payment options","accept payments","card payment"], a: "Supports all major payment modes:\n\n• Magnetic stripe cards (swipe)\n• IC/EMV chip cards (insert)\n• NFC/contactless (tap)\n\nWorks with Visa, MasterCard, RuPay, and all popular digital wallets." },
    { q: ["nfc","contactless","tap to pay","tap and pay","tap payment"], a: "Yes! Full NFC support for contactless tap-to-pay. Customers can tap their card or phone for quick, secure payments." },
    { q: ["upi","upi payment","qr code","qr scan","bharat qr"], a: "Supports UPI payments and QR code scanning via Android 14. Accept UPI, Bharat QR, and other digital payment methods seamlessly." },
    { q: ["magnetic card","swipe card","magnetic stripe","swipe"], a: "Yes, supports magnetic stripe card payments. Customers can swipe traditional cards for transactions." },
    { q: ["chip card","emv","ic card","insert card","smart card"], a: "Built-in IC/EMV chip card reader for secure, encrypted transactions following the latest EMV standards." },
    { q: ["design","look","appearance","size","dimensions","how does it look","portable","ergonomic","stylish"], a: "Stylish, portable, and ergonomic. Built for comfort during long working hours while maintaining a professional, modern aesthetic." },
    { q: ["weight","how heavy","lightweight","light"], a: "Lightweight and portable — easy to carry for on-the-go transactions. Ergonomic design ensures comfort during extended use." },
    { q: ["display","screen","screen size","touchscreen","touch screen"], a: "Responsive touchscreen display running Android 14, providing a smooth interface for merchants and customers." },
    { q: ["battery","battery life","charging","how long battery","battery backup","charge","power"], a: "Long-lasting battery designed for all-day usage. Process transactions throughout your entire business day without interruption." },
    { q: ["security","secure","safe","data protection","encryption","is it safe","privacy"], a: "Security is core to LeoPOS Bio:\n\n• Android 14 Secure OS\n• Aadhaar L1 certified biometric sensor\n• EMV-compliant chip card reader\n• Encrypted NFC transactions\n• Tamper-proof hardware" },
    { q: ["pci","pci dss","compliance","certified","certification"], a: "Built with industry-standard compliance — Aadhaar L1/L0/MOSIP certification for biometrics, EMV-compliant card transactions for maximum security." },
    { q: ["connectivity","internet","wifi","4g","sim card","network","bluetooth","connection"], a: "Android 14 supports multiple connectivity options for uninterrupted transaction processing. Contact our team for detailed specs." },
    { q: ["use cases","who can use","which business","industries","where to use","applications"], a: "Perfect for retail stores, restaurants, banks, government centers, hospitals, insurance agencies, telecom outlets, fuel stations — any business needing payments or Aadhaar authentication." },
    { q: ["banking","bank","financial","fintech"], a: "Ideal for banking — Aadhaar L1 biometric auth, EMV cards, NFC payments. Perfect for branch banking, micro-ATM, account opening, and KYC." },
    { q: ["retail","shop","store","supermarket","mall"], a: "Excellent for retail. All payment modes make checkout fast and convenient for customers." },
    { q: ["government","govt","government services","e governance"], a: "Perfect for government services with Aadhaar L1/MOSIP biometric auth — identity verification, benefit disbursement, pensions, and e-governance." },
    { q: ["price","cost","how much","pricing","rate","buy","purchase","order","where to buy"], a: "Contact our sales team for pricing:\n\n📧 sales@leopos.com\n📞 Visit our website\n\nVolume discounts available for bulk orders." },
    { q: ["demo","demonstration","trial","try","test","sample"], a: "We'd love to show you a live demo! Contact our sales team to schedule an in-person or virtual demonstration." },
    { q: ["warranty","guarantee","warranty period","repair","service"], a: "Comes with standard manufacturer warranty. Contact our team for extended warranty options and service plans." },
    { q: ["support","help","customer support","technical support","service center","issue","problem"], a: "Comprehensive support available:\n\n• Dedicated helpline\n• Email: support@leopos.com\n• On-site service\n• Regular OTA updates" },
    { q: ["update","software update","firmware","upgrade"], a: "Android 14 receives regular security and feature updates, managed remotely for hassle-free maintenance." },
    { q: ["setup","installation","how to install","configure","getting started"], a: "Simple setup — power on, connect to network, follow the on-screen wizard. Our team can assist with remote or on-site configuration." },
    { q: ["compare","comparison","vs","versus","better","difference","competitor","alternative"], a: "LeoPOS Bio uniquely combines Aadhaar L1/MOSIP biometrics + all payment modes + Android 14 Secure OS in one portable, ergonomic device. Few competitors match this integration." },
    { q: ["advantage","benefits","why leopos","why choose","unique","special"], a: "Why LeoPOS Bio?\n\n• All-in-one: payments + biometrics\n• Aadhaar L1/MOSIP — highest security\n• All payment modes\n• Android 14\n• All-day battery\n• Portable & ergonomic" },
    { q: ["hello","hi","hey","good morning","good afternoon","good evening","namaste"], a: "Hello! 👋 Welcome to LeoPOS Bio. Ask me anything about our Smart Bio POS Terminal features, payments, biometrics, pricing, and more!" },
    { q: ["thank you","thanks","thank","bye","goodbye","see you"], a: "Thanks for your interest in LeoPOS Bio! Feel free to come back anytime. Have a great day! 😊" },
    { q: ["who are you","what are you","chatbot","bot","ai"], a: "I'm the LeoPOS Bio assistant! I speak English, Hindi, and Marathi. Ask me anything or use voice mode — just tap the mic!" },
    { q: ["language","languages","hindi","marathi","english","which language"], a: "I understand English, हिंदी, and मराठी. Just type or speak in your preferred language — I'll auto-detect and respond accordingly!" },
    { q: ["voice","voice mode","speak","talk","speech","microphone"], a: "Tap the mic button and speak in English, Hindi, or Marathi. I'll auto-detect your language and respond the same way!" },
    { q: ["printer","receipt","print","thermal printer","billing"], a: "Configurable with printing capabilities for receipts and billing. Contact sales for printer specifications." },
    { q: ["camera","scanner","barcode","qr scanner"], a: "Android 14 supports barcode and QR code scanning. Contact our team for scanner specifications." },
    { q: ["app","application","install app","play store","apps"], a: "Android 14 supports business applications tailored to your needs. Ask us about compatible apps and custom development." },
    { q: ["country","international","india","global","available where","availability"], a: "Designed for India and MOSIP-compatible countries. Contact sales for availability in your region." },
    { q: ["bulk order","wholesale","distributor","dealer","reseller","partnership"], a: "Welcome bulk orders and partnerships! Special pricing for distributors and large deployments. Email sales@leopos.com." },
    { q: ["micro atm","aeps","aadhaar enabled payment","banking correspondent","bc"], a: "Perfect for Micro ATM and AEPS. L1 biometrics enable cash withdrawal, balance inquiry, and mini statements in rural areas." },
    { q: ["kyc","know your customer","ekyc","verification"], a: "Ideal for KYC/eKYC — instant Aadhaar-based identity verification for banks, telecom, and more." },
    { q: ["training","how to use","user guide","manual","documentation"], a: "We provide on-site training, video tutorials, and detailed user manuals to get your team started quickly." },
    { q: ["customization","custom","white label","branding","customize"], a: "Supports custom branding and software configuration. Contact us for white-label solutions." },
    { q: ["return","refund","return policy","money back"], a: "For return and refund policy details, please contact our sales team directly." },
    { q: ["delivery","shipping","how long to deliver","dispatch"], a: "Contact our sales team for delivery timelines based on your location and order quantity." },
    { q: ["api","integration","sdk","developer","software integration"], a: "Supports standard Android APIs and SDKs for integration with your existing business systems." },
    { q: ["durability","rugged","drop proof","waterproof","tough"], a: "Built with quality materials for daily commercial use. Ergonomic yet durable design." },
    // 1
    { q: ["who made leopos bio", "who developed leopos bio", "who built this device"], a: "LeoPOS Bio is developed by the LeoPOS team for secure payment and biometric use cases. Contact our team for official company and manufacturing details." },
    // 2
    { q: ["which model is this", "model name", "device model"], a: "This device belongs to the LeoPOS Bio product line. For exact model code and hardware revision, please contact our sales team." },
    // 3
    { q: ["is this a smart pos", "smart pos terminal", "is leopos bio a smart pos"], a: "Yes, LeoPOS Bio is a smart bio POS terminal that combines biometric authentication and multi-mode payment support in one device." },
    // 4
    { q: ["what is pos", "full form of pos", "pos meaning"], a: "POS stands for Point of Sale. It is the place and system used to accept payments and manage transactions." },
    // 5
    { q: ["who should use this", "target users", "who is this for"], a: "LeoPOS Bio is suitable for retail, banking, BC agents, government service centers, telecom outlets, hospitals, insurance desks, and field teams." },
    // 6
    { q: ["give me a simple overview", "basic overview", "product summary"], a: "LeoPOS Bio is an Android-based portable payment and biometric device designed for secure identity verification and convenient digital transactions." },
    // 7
    { q: ["why use a smart bio terminal", "why choose bio pos", "why is this useful"], a: "It reduces the need for multiple devices by combining payments, biometrics, portability, and secure Android operations in one unit." },
    // 8
    { q: ["what problem does it solve", "why is it needed", "business problem solved"], a: "It helps businesses and service providers handle identity verification, digital payments, and customer service faster and more securely." },
    // 9
    { q: ["what is biometric authentication", "why fingerprint auth", "biometric verification"], a: "Biometric authentication verifies identity using fingerprint data. It is useful for Aadhaar-based services, eKYC, attendance, and secure access workflows." },
    // 10
    { q: ["can it be used for attendance", "attendance machine", "employee attendance"], a: "It can be configured for attendance and workforce use cases depending on the software deployed. Contact us for attendance-specific solutions." },
    // 11
    { q: ["can users enroll fingerprint", "fingerprint enrollment", "register fingerprint"], a: "Fingerprint enrollment depends on the application and use case. Please contact our technical team for supported enrollment workflows." },
    // 12
    { q: ["does it support ekyc", "aadhaar ekyc", "digital kyc"], a: "Yes, LeoPOS Bio is suitable for eKYC and identity-verification workflows where supported by the deployed application and partner ecosystem." },
    // 13
    { q: ["is it uidai compatible", "uidai support", "aadhaar compatible"], a: "It is designed for Aadhaar biometric use cases with certified biometric capability. Please confirm exact deployment scope with our team." },
    // 14
    { q: ["does it support iris", "iris scanner", "iris authentication"], a: "The standard configuration focuses on fingerprint biometric capability. Contact sales if you need iris or multi-biometric options." },
    // 15
    { q: ["does it support face authentication", "face auth", "facial authentication"], a: "Face authentication support depends on the camera hardware and software stack selected. Contact us for custom deployment options." },
    // 16
    { q: ["how fast is authentication", "authentication speed", "fingerprint speed"], a: "Authentication is designed to be quick and efficient for field use. Exact speed depends on network, application flow, and backend integration." },
    // 17
    { q: ["what if fingerprint quality is poor", "poor fingerprint", "low quality fingerprint"], a: "If a fingerprint is unclear, the user can retry with proper finger placement, clean hands, and a clean sensor surface." },
    // 18
    { q: ["does it support liveness detection", "liveness", "spoof detection"], a: "Security features depend on the biometric module and application workflow. Contact us for detailed anti-spoofing and security architecture information." },
    // 19
    { q: ["what if fingerprint fails", "fingerprint failed", "authentication failed"], a: "If fingerprint authentication fails, the operator can retry, clean the sensor, reposition the finger, or use an alternative approved workflow if available." },
    // 20
    { q: ["which payment gateway works", "payment gateway integration", "gateway support"], a: "Payment gateway compatibility depends on your acquiring bank, payment app, and deployment model. Contact us for supported partner integrations." },
    // 21
    { q: ["how does settlement happen", "payment settlement", "settlement time"], a: "Settlement is handled according to the payment application, bank, and acquiring partner. Please contact your deployment partner for exact timelines." },
    // 22
    { q: ["can i link it to my bank account", "merchant bank account", "settlement account"], a: "Yes, merchant-account linking is handled through the payment application or acquiring-bank onboarding process." },
    // 23
    { q: ["can customers tap phone to pay", "mobile tap payment", "contactless phone payment"], a: "Yes, NFC-enabled phones and contactless cards can be supported for tap-based transactions depending on the payment application." },
    // 24
    { q: ["can it work offline", "offline payments", "works without internet"], a: "Some workflows may support limited offline operation, but most real-time payment and identity services require network connectivity." },
    // 25
    { q: ["can it send sms receipt", "email receipt", "digital receipt"], a: "Digital receipt support depends on the billing or payment software used. SMS, email, and printed receipts can be configured in supported deployments." },
    // 26
    { q: ["can i process refunds", "refund transaction", "refund support"], a: "Refund support depends on the payment app and acquiring-partner rules. Contact your deployment provider for refund workflow details." },
    // 27
    { q: ["can i void a transaction", "void payment", "cancel transaction"], a: "Void and reversal options depend on the payment application and bank flow. In many deployments, these features can be enabled." },
    // 28
    { q: ["can i see transaction history", "transaction log", "payment history"], a: "Yes, transaction history can be made available through the app, dashboard, or reports module depending on your deployment." },
    // 29
    { q: ["does it provide reports", "sales reports", "analytics reports"], a: "Yes, reporting can be configured for transactions, operator activity, and usage insights depending on the software package." },
    // 30
    { q: ["can it print gst invoice", "gst bill", "tax invoice"], a: "GST invoice printing depends on the billing software integrated with the device. Contact us for invoicing-ready solutions." },
    // 31
    { q: ["does it manage inventory", "inventory support", "stock management"], a: "Inventory management is available through compatible Android business apps or custom solutions integrated with LeoPOS Bio." },
    // 32
    { q: ["can multiple users log in", "multi user login", "different operators"], a: "Yes, multi-user workflows can be supported through application-level login and permission controls." },
    // 33
    { q: ["are there roles and permissions", "user roles", "operator permissions"], a: "Yes, role-based access can be configured so admins, operators, and supervisors have different permissions." },
    // 34
    { q: ["is there a cloud dashboard", "web dashboard", "merchant portal"], a: "Cloud dashboard availability depends on the software stack. Many deployments include dashboards for monitoring and reporting." },
    // 35
    { q: ["can i monitor devices remotely", "remote monitoring", "fleet monitoring"], a: "Yes, remote device monitoring can be enabled through MDM or fleet-management tools depending on the deployment." },
    // 36
    { q: ["does it support wifi", "wifi connectivity", "wireless internet"], a: "Yes, LeoPOS Bio can be configured with wireless connectivity such as Wi-Fi for transactions and application usage." },
    // 37
    { q: ["does it support sim card", "4g sim", "mobile network"], a: "Mobile-network support depends on the selected hardware variant. Please contact us for SIM, 4G, and band details." },
    // 38
    { q: ["does it support bluetooth", "bluetooth connection", "pair with bluetooth"], a: "Yes, Bluetooth support can be available for peripherals and accessories depending on the hardware configuration." },
    // 39
    { q: ["does it have dual sim", "dual sim support", "two sim cards"], a: "Dual-SIM availability depends on the exact model variant. Contact sales for hardware-specific configurations." },
    // 40
    { q: ["does it have gps", "gps location", "location support"], a: "GPS capability depends on the selected device configuration and application permissions." },
    // 41
    { q: ["does it have usb port", "usb connectivity", "otg support"], a: "USB connectivity depends on the hardware design. Contact us for supported ports, OTG capability, and accessory compatibility." },
    // 42
    { q: ["what printer does it use", "printer type", "thermal printer details"], a: "Printer type and configuration vary by model and bundle. Contact our team for thermal-printer specifications and paper-size details." },
    // 43
    { q: ["does it support barcode scanner", "barcode reading", "scanner support"], a: "Barcode and QR scanning can be supported using built-in or external scanner options depending on the chosen configuration." },
    // 44
    { q: ["does it have camera", "front camera", "rear camera"], a: "Camera availability depends on the model variant and intended workflow. Contact sales for exact camera specifications." },
    // 45
    { q: ["what is screen size", "display size", "how big is the display"], a: "Display size depends on the model configuration. Please contact us for exact screen size, resolution, and touch-panel details." },
    // 46
    { q: ["is the screen bright enough outdoors", "screen brightness", "outdoor visibility"], a: "The display is designed for practical business usage. For outdoor brightness specifications and field-readability details, contact our team." },
    // 47
    { q: ["can it be used with gloves", "glove touch", "touchscreen with gloves"], a: "Touch behavior with gloves depends on the touchscreen technology and glove type. It is best to validate for your specific field use case." },
    // 48
    { q: ["what is battery capacity", "battery mah", "battery size"], a: "Battery capacity varies by device configuration. Contact sales for the exact mAh rating and backup expectations." },
    // 49
    { q: ["does it support fast charging", "fast charge", "quick charging"], a: "Charging speed depends on the adapter and hardware design. Please contact us for exact fast-charging support details." },
    // 50
    { q: ["which charging port", "usb c charging", "charging connector"], a: "Charging-port type depends on the device model. Contact us for connector and charger specifications." },
    // 51
    { q: ["is there a charging dock", "dock charger", "charging cradle"], a: "Charging dock or cradle accessories may be available depending on your deployment requirements and bundle selection." },
    // 52
    { q: ["is it rugged", "rugged device", "built tough"], a: "LeoPOS Bio is built for regular commercial usage with a durable and ergonomic design. Contact us for rugged-use recommendations." },
    // 53
    { q: ["what temperature can it handle", "operating temperature", "temperature range"], a: "Operating temperature range depends on the hardware design. Please contact our team for certified environmental specifications." },
    // 54
    { q: ["is it splash proof", "water resistant", "splash resistant"], a: "Water and dust protection depend on the model variant and certification level. Contact us for IP-rating details if required." },
    // 55
    { q: ["is it drop resistant", "drop test", "shock resistance"], a: "Drop resistance depends on the housing design and protective accessories. Contact us for field-use and durability guidance." },
    // 56
    { q: ["how much ram and storage", "ram and storage", "memory specification"], a: "RAM and storage capacity vary by model version. Contact sales for the exact memory configuration of your chosen unit." },
    // 57
    { q: ["can storage be expanded", "sd card support", "expand storage"], a: "Expandable storage depends on the hardware version and security policy. Please contact us for memory-expansion details." },
    // 58
    { q: ["does it have secure boot", "secure booting", "trusted boot"], a: "Security architecture may include secure boot and other device-hardening features depending on the deployment profile." },
    // 59
    { q: ["can i lock the device remotely", "remote lock", "lock lost device"], a: "Yes, remote lock is typically possible when the device is managed through MDM or enterprise device-management tools." },
    // 60
    { q: ["can apps be restricted", "app whitelist", "block apps"], a: "Yes, app restrictions and whitelist policies can be configured using enterprise mobility management or custom kiosk mode." },
    // 61
    { q: ["does it support mdm", "mobile device management", "enterprise management"], a: "Yes, LeoPOS Bio can be deployed with MDM or remote fleet-management solutions depending on your IT requirements." },
    // 62
    { q: ["how do updates work", "ota updates", "software patching"], a: "Updates can be managed through OTA or controlled deployment workflows depending on the software environment." },
    // 63
    { q: ["can i install my own app", "custom app install", "apk install"], a: "Yes, custom Android applications can be deployed subject to security policy, compatibility, and deployment controls." },
    // 64
    { q: ["is sdk available", "api available", "developer kit"], a: "Developer support may be available through SDKs, APIs, and technical integration guidance. Contact our team for developer access." },
    // 65
    { q: ["can it integrate with erp", "erp integration", "business software integration"], a: "Yes, integration with ERP, CRM, and business systems can be enabled through APIs, middleware, or custom app development." },
    // 66
    { q: ["can it connect with banking software", "cbs integration", "bank system integration"], a: "Banking-system integration depends on the partner software, compliance workflow, and deployment approvals." },
    // 67
    { q: ["does it support multiple languages", "multilingual ui", "language support"], a: "Yes, multilingual support can be configured. Your chatbot already supports English, Hindi, and Marathi." },
    // 68
    { q: ["does it support voice guidance", "voice assistant", "voice prompts"], a: "Yes, voice interaction can be configured through supported software flows, including speech input and spoken responses." },
    // 69
    { q: ["is it accessible for elderly users", "easy for seniors", "accessibility features"], a: "The device can be configured with simple UI flows, larger buttons, and guided interaction for user-friendly operation." },
    // 70
    { q: ["do you provide training", "user training", "staff training"], a: "Yes, training can be provided through demos, manuals, videos, and guided onboarding depending on the project scope." },
    // 71
    { q: ["can i get onsite demo", "physical demo", "live product demo"], a: "Yes, on-site or virtual demos can be arranged. Please contact our sales team to schedule a session." },
    // 72
    { q: ["how long does installation take", "setup time", "deployment time"], a: "Installation time depends on device quantity, software customization, and network readiness. Small deployments can be set up quickly." },
    // 73
    { q: ["is there user manual", "documentation", "product manual"], a: "Yes, user manuals, quick-start guides, and technical documents can be shared as required." },
    // 74
    { q: ["what warranty do i get", "standard warranty", "warranty period"], a: "Standard warranty is available on the device. Please contact our team for exact warranty duration and coverage terms." },
    // 75
    { q: ["can i buy extended warranty", "extended warranty", "extra warranty"], a: "Yes, extended warranty options may be available depending on the order size and support plan selected." },
    // 76
    { q: ["do you offer amc", "annual maintenance contract", "maintenance plan"], a: "Yes, AMC and service-support plans may be offered for enterprise and bulk deployments." },
    // 77
    { q: ["what is service turnaround time", "repair time", "service sla"], a: "Service turnaround depends on location, issue type, and support contract. Please contact support for SLA options." },
    // 78
    { q: ["do you provide replacement device", "replacement unit", "backup device"], a: "Replacement support depends on warranty terms, service plan, and stock availability." },
    // 79
    { q: ["are spare parts available", "spares", "replacement parts"], a: "Yes, service and spare support may be available for supported models and deployment partners." },
    // 80
    { q: ["what is the price", "device price", "cost of leopos bio"], a: "Pricing depends on configuration, quantity, software bundle, and region. Please contact sales for the latest quote." },
    // 81
    { q: ["what is bulk price", "bulk pricing", "wholesale price"], a: "Bulk pricing is available for higher quantities. Please share your expected order volume for a custom quotation." },
    // 82
    { q: ["is it available on rent", "rental option", "lease option"], a: "Rental, subscription, or project-based commercial options may be available depending on deployment size." },
    // 83
    { q: ["what is minimum order quantity", "moq", "minimum order"], a: "Minimum order quantity depends on the commercial plan and customization required. Contact sales for MOQ details." },
    // 84
    { q: ["how can i become a dealer", "dealership", "reseller enquiry"], a: "We welcome dealers, distributors, and channel partners. Contact our sales team for partnership terms and onboarding." },
    // 85
    { q: ["can you white label it", "white label", "custom branding"], a: "Yes, white-label and custom-branding options may be available for qualified orders and deployment volumes." },
    // 86
    { q: ["can you print my logo", "logo branding", "custom logo"], a: "Custom branding, logo placement, and packaging options can be discussed for bulk or OEM-style orders." },
    // 87
    { q: ["are there color options", "different colors", "custom color"], a: "Color options depend on manufacturing plans and order quantity. Contact sales for current and custom finish options." },
    // 88
    { q: ["where is it made", "country of origin", "made in india"], a: "Manufacturing and sourcing details depend on the product version and supply-chain plan. Contact us for official product documents." },
    // 89
    { q: ["can i get certification copies", "certification documents", "compliance papers"], a: "Yes, relevant certification and compliance documents can be shared with eligible customers during the sales process." },
    // 90
    { q: ["is it suitable for compliance audit", "audit ready", "security audit"], a: "The device can support compliance-focused deployments. Please contact us for documentation needed for audit evaluation." },
    // 91
    { q: ["can i deploy this in many branches", "multi branch deployment", "enterprise rollout"], a: "Yes, LeoPOS Bio is suitable for branch, field-force, and enterprise-scale deployments with centralized management options." },
    // 92
    { q: ["can i run a pilot project", "pilot deployment", "proof of concept"], a: "Yes, pilot and proof-of-concept deployments can be planned before a full rollout." },
    // 93
    { q: ["can it handle heavy usage", "high volume transactions", "busy store use"], a: "It is designed for day-long commercial use. Exact throughput depends on application design, network, and workflow." },
    // 94
    { q: ["can data be exported", "export reports", "download data"], a: "Yes, data-export features can be enabled through the application or reporting dashboard in supported deployments." },
    // 95
    { q: ["is backup and restore available", "backup restore", "data backup"], a: "Backup and restore options depend on the software stack, cloud setup, and device-management policy." },
    // 96
    { q: ["how is user data protected", "data privacy", "customer data safety"], a: "User-data protection depends on the deployed app, encryption policy, and organizational compliance controls." },
    // 97
    { q: ["what are support hours", "support timing", "customer care hours"], a: "Support hours depend on your service package and region. Contact support for standard and priority support availability." },
    // 98
    { q: ["how do i contact sales", "sales contact", "sales email"], a: "You can contact our sales team for pricing, demos, and commercial discussions through the official LeoPOS sales channel." },
    // 99
    { q: ["how do i contact support", "support contact", "technical help contact"], a: "You can contact our support team for technical help, service requests, and troubleshooting guidance." },
    // 100
    { q: ["why should i buy this instead of normal pos", "difference from regular pos", "compare with ordinary pos"], a: "LeoPOS Bio combines biometric identity capability, Android flexibility, and multiple payment modes in one portable device, making it more versatile than a standard POS terminal." },
  ],
  hi: [
    { q: ["leopos bio क्या है","लियोपॉस बायो क्या है","यह प्रोडक्ट क्या है","leopos bio","leopos क्या है","इस प्रोडक्ट के बारे में बताओ","यह क्या है","क्या है ये"], a: "LeoPOS Bio एक स्मार्ट बायो POS टर्मिनल है जो आधार L1/L0/MOSIP प्रमाणित बायोमेट्रिक सेंसर से लैस है। एक डिवाइस, अनंत संभावनाएं — मैग्नेटिक, IC कार्ड और NFC सहित सभी भुगतान मोड, Android 14 Secure OS पर।" },
    { q: ["फीचर्स","विशेषताएं","क्या क्या फीचर्स हैं","मुख्य फीचर्स","क्या कर सकता है"], a: "LeoPOS Bio के प्रमुख फीचर्स:\n\n• आधार L1/L0/MOSIP प्रमाणित बायोमेट्रिक सेंसर\n• सभी भुगतान मोड — मैग्नेटिक, IC कार्ड, NFC\n• Android 14 Secure OS\n• क्वाड-कोर 64-बिट Cortex-A53 प्रोसेसर\n• स्टाइलिश, पोर्टेबल डिज़ाइन\n• पूरे दिन चलने वाली बैटरी" },
    { q: ["प्रोसेसर","चिप","परफॉर्मेंस","स्पीड","कितना तेज़"], a: "क्वाड-कोर 64-बिट Cortex-A53 प्रोसेसर, Android 14 Secure OS। तेज़ ट्रांज़ैक्शन और स्मूथ मल्टीटास्किंग।" },
    { q: ["ऑपरेटिंग सिस्टम","सॉफ्टवेयर","कौन सा android","os"], a: "Android 14 Secure OS — नवीनतम सुरक्षा पैच और फीचर्स के साथ।" },
    { q: ["बायोमेट्रिक","आधार","फिंगरप्रिंट","अंगुली","उंगली का निशान","आधार प्रमाणीकरण"], a: "आधार L1/L0/MOSIP-संगत बायोमेट्रिक फिंगरप्रिंट सेंसर। सरकारी सेवाओं, बैंकिंग और KYC के लिए आदर्श।" },
    { q: ["भुगतान","पेमेंट","भुगतान के तरीके","कैसे भुगतान करें","कार्ड पेमेंट"], a: "सभी प्रमुख भुगतान मोड:\n\n• मैग्नेटिक स्ट्राइप (स्वाइप)\n• IC/EMV चिप (इन्सर्ट)\n• NFC/कॉन्टैक्टलेस (टैप)\n\nवीज़ा, मास्टरकार्ड, रुपे सब चलता है।" },
    { q: ["nfc","कॉन्टैक्टलेस","टैप टू पे","टैप पेमेंट"], a: "हां! NFC पूरी तरह सपोर्ट करता है। कार्ड या फोन टैप करें, पेमेंट हो जाएगा।" },
    { q: ["upi","यूपीआई","क्यूआर कोड","qr code","भारत qr"], a: "Android 14 के माध्यम से UPI और QR कोड स्कैनिंग सपोर्ट करता है।" },
    { q: ["डिज़ाइन","दिखने में","साइज़","पोर्टेबल","वजन"], a: "स्टाइलिश, पोर्टेबल और एर्गोनोमिक डिज़ाइन। लंबे समय तक आराम से उपयोग।" },
    { q: ["बैटरी","बैटरी लाइफ","चार्जिंग","कितनी देर चलती है","बैटरी बैकअप","पावर"], a: "पूरे दिन चलने वाली बैटरी। बिना चिंता पूरे दिन ट्रांज़ैक्शन करें।" },
    { q: ["सुरक्षा","सेफ","डेटा प्रोटेक्शन","एन्क्रिप्शन","क्या यह सुरक्षित है"], a: "पूर्ण सुरक्षा:\n\n• Android 14 Secure OS\n• आधार L1 प्रमाणित बायोमेट्रिक\n• EMV-अनुरूप चिप रीडर\n• एन्क्रिप्टेड NFC\n• टैम्पर-प्रूफ हार्डवेयर" },
    { q: ["कहां इस्तेमाल","किस बिज़नेस में","उपयोग","कौन इस्तेमाल कर सकता है"], a: "रिटेल, रेस्टोरेंट, बैंक, सरकारी केंद्र, अस्पताल, बीमा, टेलीकॉम, पेट्रोल पंप — सभी के लिए।" },
    { q: ["कीमत","दाम","price","कितने का है","खरीदना","ऑर्डर","कहां से खरीदें"], a: "कीमत के लिए संपर्क करें:\n\n📧 sales@leopos.com\n📞 वेबसाइट से संपर्क करें\n\nबल्क ऑर्डर पर विशेष छूट!" },
    { q: ["डेमो","ट्रायल","आज़माना","टेस्ट"], a: "लाइव डेमो के लिए सेल्स टीम से संपर्क करें!" },
    { q: ["वारंटी","गारंटी","रिपेयर","सर्विस"], a: "मानक निर्माता वारंटी। विस्तृत वारंटी और सर्विस प्लान उपलब्ध।" },
    { q: ["सपोर्ट","मदद","कस्टमर सपोर्ट","टेक्निकल सपोर्ट","समस्या"], a: "पूर्ण सहायता:\n\n• हेल्पलाइन\n• support@leopos.com\n• ऑन-साइट सर्विस\n• नियमित अपडेट" },
    { q: ["हैलो","नमस्ते","नमस्कार","हाय","शुभ प्रभात","शुभ संध्या"], a: "नमस्ते! 👋 LeoPOS Bio में आपका स्वागत है। कुछ भी पूछें!" },
    { q: ["धन्यवाद","शुक्रिया","थैंक यू","बाय","अलविदा"], a: "धन्यवाद! कभी भी पूछें। शुभ दिन! 😊" },
    { q: ["तुम कौन हो","यह चैटबॉट","बॉट","ai"], a: "मैं LeoPOS Bio का सहायक हूं। हिंदी, अंग्रेज़ी, मराठी में बात कर सकता हूं!" },
    { q: ["आवाज़","वॉइस मोड","बोलना","माइक्रोफोन"], a: "माइक बटन दबाएं और बोलें। मैं भाषा पहचानूंगा और उसी में जवाब दूंगा!" },
    { q: ["फायदे","क्यों चुनें","क्या खास है","लाभ"], a: "ऑल-इन-वन डिवाइस: पेमेंट + बायोमेट्रिक्स, आधार L1/MOSIP प्रमाणित, सभी भुगतान मोड, Android 14, पूरे दिन बैटरी।" },
    { q: ["माइक्रो atm","aeps","आधार इनेबल्ड पेमेंट","बैंकिंग कॉरेस्पोंडेंट","bc"], a: "माइक्रो ATM और AEPS के लिए बिल्कुल सही। L1 बायोमेट्रिक से कैश निकासी, बैलेंस पूछताछ सब संभव।" },
    { q: ["kyc","केवाईसी","ईकेवाईसी","पहचान सत्यापन"], a: "KYC/eKYC के लिए आदर्श। आधार L1 बायोमेट्रिक से तुरंत पहचान सत्यापन।" },
     // 1
    { q: ["leopos bio किसने बनाया", "इसे किसने बनाया", "यह डिवाइस किसने develop किया"], a: "LeoPOS Bio को LeoPOS टीम ने सुरक्षित पेमेंट और बायोमेट्रिक उपयोग के लिए विकसित किया है। कंपनी की आधिकारिक जानकारी के लिए हमारी टीम से संपर्क करें।" },
    // 2
    { q: ["यह कौन सा मॉडल है", "model name", "डिवाइस मॉडल क्या है"], a: "यह LeoPOS Bio प्रोडक्ट लाइन का मॉडल है। सही मॉडल कोड और हार्डवेयर वेरिएंट के लिए हमारी सेल्स टीम से संपर्क करें।" },
    // 3
    { q: ["क्या यह smart pos है", "smart pos terminal", "क्या leopos bio smart pos है"], a: "हाँ, LeoPOS Bio एक smart bio POS terminal है जो बायोमेट्रिक authentication और कई payment modes को एक डिवाइस में जोड़ता है।" },
    // 4
    { q: ["pos क्या है", "pos का full form", "pos meaning"], a: "POS का full form Point of Sale है। यह वही सिस्टम है जहाँ पेमेंट और ट्रांज़ैक्शन मैनेज किए जाते हैं।" },
    // 5
    { q: ["यह किसके लिए है", "target users", "कौन लोग इसे use करें"], a: "LeoPOS Bio retail, banking, BC agents, government centers, telecom outlets, hospitals, insurance desks और field teams के लिए उपयुक्त है।" },
    // 6
    { q: ["simple overview दो", "basic overview", "product summary"], a: "LeoPOS Bio एक Android-based portable payment और biometric device है जो secure identity verification और आसान digital transactions के लिए बनाया गया है।" },
    // 7
    { q: ["smart bio terminal क्यों use करें", "bio pos क्यों लें", "यह useful क्यों है"], a: "यह कई devices की ज़रूरत कम करता है क्योंकि इसमें payments, biometrics, portability और secure Android operations एक साथ मिलते हैं।" },
    // 8
    { q: ["यह कौन सी problem solve करता है", "इसकी need क्यों है", "business problem solved"], a: "यह businesses और service providers को identity verification, digital payments और customer handling तेज़ और सुरक्षित तरीके से करने में मदद करता है।" },
    // 9
    { q: ["biometric authentication क्या है", "fingerprint auth क्यों", "biometric verification"], a: "Biometric authentication fingerprint data से पहचान verify करता है। यह Aadhaar services, eKYC, attendance और secure access के लिए उपयोगी है।" },
    // 10
    { q: ["क्या attendance के लिए use कर सकते हैं", "attendance machine", "employee attendance"], a: "हाँ, सही software के साथ इसे attendance और workforce use cases के लिए configure किया जा सकता है।" },
    // 11
    { q: ["क्या fingerprint enroll कर सकते हैं", "fingerprint enrollment", "register fingerprint"], a: "Fingerprint enrollment application और use case पर depend करता है। Supported workflow के लिए technical team से संपर्क करें।" },
    // 12
    { q: ["क्या eKYC support है", "aadhaar ekyc", "digital kyc"], a: "हाँ, जहाँ supported application और partner ecosystem उपलब्ध हो, वहाँ LeoPOS Bio eKYC और identity verification workflows के लिए उपयोगी है।" },
    // 13
    { q: ["क्या यह uidai compatible है", "uidai support", "aadhaar compatible"], a: "यह Aadhaar biometric use cases के लिए certified biometric capability के साथ design किया गया है। Exact deployment details के लिए हमारी team से पुष्टि करें।" },
    // 14
    { q: ["क्या iris support है", "iris scanner", "iris authentication"], a: "Standard configuration मुख्य रूप से fingerprint biometric capability पर केंद्रित है। Iris या multi-biometric option के लिए sales team से संपर्क करें।" },
    // 15
    { q: ["क्या face authentication है", "face auth", "facial authentication"], a: "Face authentication camera hardware और software stack पर depend करता है। Custom deployment options के लिए हमसे संपर्क करें।" },
    // 16
    { q: ["authentication कितनी fast है", "authentication speed", "fingerprint speed"], a: "Authentication को fast और field use के लिए efficient बनाया गया है। Exact speed network, app flow और backend integration पर depend करती है।" },
    // 17
    { q: ["अगर fingerprint clear न हो", "poor fingerprint", "low quality fingerprint"], a: "अगर fingerprint clear न हो तो user दोबारा try कर सकता है, finger ठीक से रखना चाहिए, हाथ और sensor साफ होने चाहिए।" },
    // 18
    { q: ["क्या liveness detection है", "liveness", "spoof detection"], a: "Security features biometric module और application workflow पर depend करती हैं। Detailed anti-spoofing जानकारी के लिए हमसे संपर्क करें।" },
    // 19
    { q: ["अगर fingerprint fail हो जाए", "fingerprint failed", "authentication failed"], a: "Failure होने पर operator फिर से try कर सकता है, sensor साफ कर सकता है, finger reposition कर सकता है, या available alternative workflow use कर सकता है।" },
    // 20
    { q: ["कौन सा payment gateway चलेगा", "payment gateway integration", "gateway support"], a: "Payment gateway compatibility आपके bank, payment app और deployment model पर depend करती है। Supported partner integrations के लिए संपर्क करें।" },
    // 21
    { q: ["settlement कैसे होगा", "payment settlement", "settlement time"], a: "Settlement payment application, bank और acquiring partner के हिसाब से होता है। Exact timeline के लिए deployment partner से संपर्क करें।" },
    // 22
    { q: ["क्या bank account link कर सकते हैं", "merchant bank account", "settlement account"], a: "हाँ, merchant account linking payment app या acquiring bank onboarding process के through किया जाता है।" },
    // 23
    { q: ["क्या customer phone tap करके pay कर सकता है", "mobile tap payment", "contactless phone payment"], a: "हाँ, NFC-enabled phones और contactless cards के साथ tap-based transactions supported हो सकते हैं, यह payment application पर depend करता है।" },
    // 24
    { q: ["क्या offline काम करता है", "offline payments", "internet के बिना"], a: "कुछ workflows limited offline mode में चल सकते हैं, लेकिन अधिकतर real-time payment और identity services के लिए internet जरूरी होता है।" },
    // 25
    { q: ["क्या sms receipt भेज सकता है", "email receipt", "digital receipt"], a: "Digital receipt support billing या payment software पर depend करता है। Supported deployment में SMS, email और printed receipt configure किए जा सकते हैं।" },
    // 26
    { q: ["क्या refund कर सकते हैं", "refund transaction", "refund support"], a: "Refund support payment app और acquiring partner rules पर depend करता है। Exact refund workflow के लिए deployment provider से संपर्क करें।" },
    // 27
    { q: ["क्या transaction void कर सकते हैं", "void payment", "cancel transaction"], a: "Void और reversal options payment application और bank flow पर depend करती हैं। कई deployments में यह feature enabled किया जा सकता है।" },
    // 28
    { q: ["क्या transaction history देख सकते हैं", "transaction log", "payment history"], a: "हाँ, transaction history app, dashboard या reports module में उपलब्ध कराई जा सकती है, यह deployment पर depend करता है।" },
    // 29
    { q: ["क्या reports मिलेंगी", "sales reports", "analytics reports"], a: "हाँ, reporting को transactions, operator activity और usage insights के लिए configure किया जा सकता है।" },
    // 30
    { q: ["क्या gst invoice print होगा", "gst bill", "tax invoice"], a: "GST invoice printing integrated billing software पर depend करती है। Invoicing-ready solution के लिए हमसे संपर्क करें।" },
    // 31
    { q: ["क्या inventory manage करता है", "inventory support", "stock management"], a: "Inventory management compatible Android business apps या custom solutions के through available हो सकता है।" },
    // 32
    { q: ["क्या multiple users login कर सकते हैं", "multi user login", "different operators"], a: "हाँ, application-level login और permission controls के साथ multi-user workflows support किए जा सकते हैं।" },
    // 33
    { q: ["क्या roles और permissions हैं", "user roles", "operator permissions"], a: "हाँ, role-based access configure किया जा सकता है ताकि admin, operator और supervisor के अलग permissions हों।" },
    // 34
    { q: ["क्या cloud dashboard है", "web dashboard", "merchant portal"], a: "Cloud dashboard availability software stack पर depend करती है। कई deployments monitoring और reporting dashboards के साथ आते हैं।" },
    // 35
    { q: ["क्या remote monitoring है", "remote monitoring", "fleet monitoring"], a: "हाँ, MDM या fleet-management tools के माध्यम से remote device monitoring enable की जा सकती है।" },
    // 36
    { q: ["क्या wifi support है", "wifi connectivity", "wireless internet"], a: "हाँ, LeoPOS Bio को Wi-Fi जैसी wireless connectivity के साथ configure किया जा सकता है।" },
    // 37
    { q: ["क्या sim card support है", "4g sim", "mobile network"], a: "Mobile network support hardware variant पर depend करता है। SIM, 4G और band details के लिए हमसे संपर्क करें।" },
    // 38
    { q: ["क्या bluetooth support है", "bluetooth connection", "pair with bluetooth"], a: "हाँ, hardware configuration के अनुसार Bluetooth peripherals और accessories के लिए support उपलब्ध हो सकता है।" },
    // 39
    { q: ["क्या dual sim है", "dual sim support", "two sim cards"], a: "Dual-SIM availability exact model variant पर depend करती है। Hardware-specific details के लिए sales team से पूछें।" },
    // 40
    { q: ["क्या gps है", "gps location", "location support"], a: "GPS capability selected device configuration और application permissions पर depend करती है।" },
    // 41
    { q: ["क्या usb port है", "usb connectivity", "otg support"], a: "USB connectivity hardware design पर depend करती है। Supported ports और OTG details के लिए संपर्क करें।" },
    // 42
    { q: ["कौन सा printer use होता है", "printer type", "thermal printer details"], a: "Printer type और configuration model और bundle पर depend करते हैं। Thermal printer specifications के लिए टीम से संपर्क करें।" },
    // 43
    { q: ["क्या barcode scanner support है", "barcode reading", "scanner support"], a: "Barcode और QR scanning built-in या external scanner options के माध्यम से supported हो सकती है।" },
    // 44
    { q: ["क्या camera है", "front camera", "rear camera"], a: "Camera availability model variant और workflow पर depend करती है। Exact camera specifications के लिए contact करें।" },
    // 45
    { q: ["screen size क्या है", "display size", "display कितना बड़ा है"], a: "Display size model configuration पर depend करती है। Exact screen size, resolution और touch-panel details के लिए हमसे संपर्क करें।" },
    // 46
    { q: ["क्या screen outdoor में clear दिखती है", "screen brightness", "outdoor visibility"], a: "Display practical business use के लिए design किया गया है। Outdoor brightness और field-readability details के लिए team से संपर्क करें।" },
    // 47
    { q: ["क्या gloves के साथ use कर सकते हैं", "glove touch", "touchscreen with gloves"], a: "Gloves के साथ touch performance touchscreen technology और glove type पर depend करती है। Specific use case के लिए test करना बेहतर है।" },
    // 48
    { q: ["battery capacity क्या है", "battery mah", "battery size"], a: "Battery capacity device configuration पर depend करती है। Exact mAh rating और backup details के लिए sales team से संपर्क करें।" },
    // 49
    { q: ["क्या fast charging है", "fast charge", "quick charging"], a: "Charging speed adapter और hardware design पर depend करती है। Exact fast-charging details के लिए हमसे पूछें।" },
    // 50
    { q: ["कौन सा charging port है", "usb c charging", "charging connector"], a: "Charging-port type device model पर depend करता है। Connector और charger specifications के लिए contact करें।" },
    // 51
    { q: ["क्या charging dock है", "dock charger", "charging cradle"], a: "Charging dock या cradle accessories deployment requirement और bundle के अनुसार उपलब्ध हो सकती हैं।" },
    // 52
    { q: ["क्या यह rugged है", "rugged device", "built tough"], a: "LeoPOS Bio नियमित commercial use के लिए durable और ergonomic design के साथ बनाया गया है। Rugged-use recommendation के लिए contact करें।" },
    // 53
    { q: ["कितना temperature handle करता है", "operating temperature", "temperature range"], a: "Operating temperature range hardware design पर depend करती है। Certified environmental specifications के लिए हमारी team से संपर्क करें।" },
    // 54
    { q: ["क्या splash proof है", "water resistant", "splash resistant"], a: "Water और dust protection model variant और certification level पर depend करती है। जरूरत हो तो IP-rating details के लिए संपर्क करें।" },
    // 55
    { q: ["क्या drop resistant है", "drop test", "shock resistance"], a: "Drop resistance housing design और protective accessories पर depend करती है। Durability guidance के लिए हमसे संपर्क करें।" },
    // 56
    { q: ["ram और storage कितनी है", "memory specification", "ram and storage"], a: "RAM और storage capacity model version पर depend करती है। Exact memory configuration के लिए sales team से संपर्क करें।" },
    // 57
    { q: ["क्या storage बढ़ा सकते हैं", "sd card support", "expand storage"], a: "Expandable storage hardware version और security policy पर depend करता है। Memory expansion details के लिए contact करें।" },
    // 58
    { q: ["क्या secure boot है", "secure booting", "trusted boot"], a: "Security architecture में secure boot और device hardening features deployment profile के अनुसार शामिल हो सकते हैं।" },
    // 59
    { q: ["क्या device remotely lock कर सकते हैं", "remote lock", "lost device lock"], a: "हाँ, अगर device MDM या enterprise management से managed हो तो remote lock आमतौर पर possible होता है।" },
    // 60
    { q: ["क्या apps restrict कर सकते हैं", "app whitelist", "block apps"], a: "हाँ, app restrictions और whitelist policies enterprise mobility management या kiosk mode से configure की जा सकती हैं।" },
    // 61
    { q: ["क्या mdm support है", "mobile device management", "enterprise management"], a: "हाँ, LeoPOS Bio को MDM या remote fleet-management solutions के साथ deploy किया जा सकता है।" },
    // 62
    { q: ["updates कैसे होते हैं", "ota updates", "software patching"], a: "Updates OTA या controlled deployment workflow के माध्यम से manage किए जा सकते हैं, यह software environment पर depend करता है।" },
    // 63
    { q: ["क्या अपनी app install कर सकते हैं", "custom app install", "apk install"], a: "हाँ, security policy, compatibility और deployment control के अनुसार custom Android apps deploy की जा सकती हैं।" },
    // 64
    { q: ["क्या sdk available है", "api available", "developer kit"], a: "Developer support SDKs, APIs और technical integration guidance के रूप में उपलब्ध हो सकता है। Developer access के लिए संपर्क करें।" },
    // 65
    { q: ["क्या erp integration है", "business software integration", "erp integration"], a: "हाँ, ERP, CRM और business systems के साथ integration APIs, middleware या custom app development से संभव है।" },
    // 66
    { q: ["क्या banking software से connect होगा", "cbs integration", "bank system integration"], a: "Banking-system integration partner software, compliance workflow और deployment approvals पर depend करती है।" },
    // 67
    { q: ["क्या multiple languages support हैं", "multilingual ui", "language support"], a: "हाँ, multilingual support configure किया जा सकता है। आपका chatbot अभी English, Hindi और Marathi support करता है।" },
    // 68
    { q: ["क्या voice guidance है", "voice assistant", "voice prompts"], a: "हाँ, supported software flows के माध्यम से speech input और spoken responses configure किए जा सकते हैं।" },
    // 69
    { q: ["क्या बुजुर्गों के लिए easy है", "easy for seniors", "accessibility features"], a: "डिवाइस को simple UI, बड़े buttons और guided interaction के साथ user-friendly बनाया जा सकता है।" },
    // 70
    { q: ["क्या training देते हैं", "user training", "staff training"], a: "हाँ, project scope के अनुसार demo, manual, video और guided onboarding के माध्यम से training दी जा सकती है।" },
    // 71
    { q: ["क्या onsite demo मिलेगा", "physical demo", "live product demo"], a: "हाँ, on-site या virtual demo arrange किया जा सकता है। Session schedule करने के लिए sales team से संपर्क करें।" },
    // 72
    { q: ["installation में कितना time लगेगा", "setup time", "deployment time"], a: "Installation time device quantity, software customization और network readiness पर depend करता है। छोटे deployment जल्दी setup हो सकते हैं।" },
    // 73
    { q: ["क्या user manual है", "documentation", "product manual"], a: "हाँ, user manuals, quick-start guides और technical documents आवश्यकता अनुसार दिए जा सकते हैं।" },
    // 74
    { q: ["क्या warranty मिलेगी", "standard warranty", "warranty period"], a: "डिवाइस पर standard warranty उपलब्ध है। Exact duration और coverage terms के लिए हमारी team से संपर्क करें।" },
    // 75
    { q: ["क्या extended warranty है", "extended warranty", "extra warranty"], a: "हाँ, order size और support plan के अनुसार extended warranty options उपलब्ध हो सकते हैं।" },
    // 76
    { q: ["क्या amc देते हैं", "annual maintenance contract", "maintenance plan"], a: "हाँ, enterprise और bulk deployment के लिए AMC और service-support plans उपलब्ध हो सकते हैं।" },
    // 77
    { q: ["service turnaround time क्या है", "repair time", "service sla"], a: "Service turnaround location, issue type और support contract पर depend करता है। SLA details के लिए support team से संपर्क करें।" },
    // 78
    { q: ["क्या replacement device देते हैं", "replacement unit", "backup device"], a: "Replacement support warranty terms, service plan और stock availability पर depend करती है।" },
    // 79
    { q: ["क्या spare parts available हैं", "spares", "replacement parts"], a: "हाँ, supported models और deployment partners के लिए service और spare support उपलब्ध हो सकती है।" },
    // 80
    { q: ["price क्या है", "device price", "cost of leopos bio"], a: "Pricing configuration, quantity, software bundle और region पर depend करती है। Latest quote के लिए sales team से संपर्क करें।" },
    // 81
    { q: ["bulk price क्या है", "bulk pricing", "wholesale price"], a: "Higher quantities पर bulk pricing उपलब्ध है। Custom quotation के लिए expected order volume share करें।" },
    // 82
    { q: ["क्या rent पर मिलेगा", "rental option", "lease option"], a: "Rental, subscription या project-based commercial options deployment size के अनुसार उपलब्ध हो सकते हैं।" },
    // 83
    { q: ["minimum order quantity क्या है", "moq", "minimum order"], a: "Minimum order quantity commercial plan और customization requirement पर depend करती है। MOQ details के लिए sales team से संपर्क करें।" },
    // 84
    { q: ["dealer कैसे बनें", "dealership", "reseller enquiry"], a: "हम dealers, distributors और channel partners का स्वागत करते हैं। Partnership terms के लिए sales team से संपर्क करें।" },
    // 85
    { q: ["क्या white label कर सकते हैं", "white label", "custom branding"], a: "हाँ, qualified orders और deployment volume के लिए white-label और custom-branding options उपलब्ध हो सकते हैं।" },
    // 86
    { q: ["क्या मेरा logo print करेंगे", "logo branding", "custom logo"], a: "Bulk या OEM-style orders के लिए custom branding, logo placement और packaging options discuss किए जा सकते हैं।" },
    // 87
    { q: ["क्या अलग color options हैं", "different colors", "custom color"], a: "Color options manufacturing plan और order quantity पर depend करती हैं। Current और custom finish options के लिए sales team से संपर्क करें।" },
    // 88
    { q: ["यह कहाँ बना है", "country of origin", "made in india"], a: "Manufacturing और sourcing details product version और supply-chain plan पर depend करती हैं। Official product documents के लिए संपर्क करें।" },
    // 89
    { q: ["क्या certification copies मिल सकती हैं", "certification documents", "compliance papers"], a: "हाँ, sales process के दौरान eligible customers को relevant certification और compliance documents share किए जा सकते हैं।" },
    // 90
    { q: ["क्या audit के लिए suitable है", "audit ready", "security audit"], a: "यह device compliance-focused deployment को support कर सकता है। Audit evaluation के लिए जरूरी documents हेतु हमसे संपर्क करें।" },
    // 91
    { q: ["क्या कई branches में deploy कर सकते हैं", "multi branch deployment", "enterprise rollout"], a: "हाँ, LeoPOS Bio branch, field-force और enterprise-scale deployment के लिए suitable है, साथ में centralized management options भी हो सकते हैं।" },
    // 92
    { q: ["क्या pilot project कर सकते हैं", "pilot deployment", "proof of concept"], a: "हाँ, full rollout से पहले pilot और proof-of-concept deployment plan किया जा सकता है।" },
    // 93
    { q: ["क्या heavy usage handle करेगा", "high volume transactions", "busy store use"], a: "यह day-long commercial use के लिए design किया गया है। Exact throughput application design, network और workflow पर depend करता है।" },
    // 94
    { q: ["क्या data export कर सकते हैं", "export reports", "download data"], a: "हाँ, supported deployments में application या reporting dashboard के through data export features enable किए जा सकते हैं।" },
    // 95
    { q: ["क्या backup restore है", "data backup", "backup restore"], a: "Backup और restore options software stack, cloud setup और device-management policy पर depend करती हैं।" },
    // 96
    { q: ["user data कैसे protect होता है", "data privacy", "customer data safety"], a: "User-data protection deployed app, encryption policy और organizational compliance controls पर depend करती है।" },
    // 97
    { q: ["support hours क्या हैं", "support timing", "customer care hours"], a: "Support hours आपके service package और region पर depend करते हैं। Standard और priority support availability के लिए contact करें।" },
    // 98
    { q: ["sales से कैसे contact करें", "sales contact", "sales email"], a: "Pricing, demo और commercial discussions के लिए आप official LeoPOS sales channel से संपर्क कर सकते हैं।" },
    // 99
    { q: ["support से कैसे contact करें", "support contact", "technical help contact"], a: "Technical help, service request और troubleshooting guidance के लिए आप support team से संपर्क कर सकते हैं।" },
    // 100
    { q: ["normal pos से क्यों खरीदें", "regular pos से difference", "ordinary pos comparison"], a: "LeoPOS Bio में biometric identity capability, Android flexibility और multiple payment modes एक ही portable device में मिलते हैं, इसलिए यह standard POS से अधिक versatile है।" },
  ],
  mr: [
    { q: ["leopos bio काय आहे","लियोपॉस बायो काय आहे","हे प्रोडक्ट काय आहे","leopos bio","leopos काय आहे","या प्रोडक्टबद्दल सांगा","हे काय आहे"], a: "LeoPOS Bio हे स्मार्ट बायो POS टर्मिनल आहे — आधार L1/L0/MOSIP प्रमाणित बायोमेट्रिक सेन्सर, सर्व पेमेंट मोड, Android 14 Secure OS. एक डिव्हाइस, अमर्याद शक्यता." },
    { q: ["फीचर्स","वैशिष्ट्ये","काय काय फीचर्स आहेत","मुख्य फीचर्स","काय करू शकते"], a: "प्रमुख फीचर्स:\n\n• आधार L1/L0/MOSIP बायोमेट्रिक सेन्सर\n• सर्व पेमेंट मोड — मॅग्नेटिक, IC कार्ड, NFC\n• Android 14 Secure OS\n• क्वाड-कोर Cortex-A53 प्रोसेसर\n• स्टायलिश, पोर्टेबल डिझाइन\n• दिवसभर बॅटरी" },
    { q: ["प्रोसेसर","चिप","परफॉर्मन्स","स्पीड","किती वेगवान"], a: "क्वाड-कोर 64-बिट Cortex-A53, Android 14 Secure OS. जलद ट्रान्झॅक्शन आणि स्मूथ मल्टीटास्किंग." },
    { q: ["ऑपरेटिंग सिस्टम","सॉफ्टवेअर","कोणते android","os"], a: "Android 14 Secure OS — नवीनतम सुरक्षा पॅचसह." },
    { q: ["बायोमेट्रिक","आधार","फिंगरप्रिंट","बोट","बोटाचा ठसा","आधार प्रमाणीकरण"], a: "आधार L1/L0/MOSIP बायोमेट्रिक फिंगरप्रिंट सेन्सर. सरकारी सेवा, बँकिंग आणि KYC साठी आदर्श." },
    { q: ["पेमेंट","भुगतान","पेमेंट पद्धती","कसे पेमेंट करायचे","कार्ड पेमेंट"], a: "सर्व पेमेंट मोड:\n\n• मॅग्नेटिक (स्वाइप)\n• IC/EMV चिप (इन्सर्ट)\n• NFC/कॉन्टॅक्टलेस (टॅप)\n\nव्हिसा, मास्टरकार्ड, रुपे सर्व चालते." },
    { q: ["nfc","कॉन्टॅक्टलेस","टॅप टू पे","टॅप पेमेंट"], a: "हो! NFC पूर्णपणे सपोर्ट. कार्ड किंवा फोन टॅप करा." },
    { q: ["upi","यूपीआय","क्यूआर कोड","qr code","भारत qr"], a: "Android 14 द्वारे UPI आणि QR कोड स्कॅनिंग सपोर्ट." },
    { q: ["डिझाइन","दिसायला","साइझ","पोर्टेबल","वजन"], a: "स्टायलिश, पोर्टेबल, एर्गोनॉमिक. दीर्घकाळ आरामदायी." },
    { q: ["बॅटरी","बॅटरी लाइफ","चार्जिंग","किती वेळ चालते","बॅटरी बॅकअप","पावर"], a: "दिवसभर चालणारी बॅटरी. निश्चिंतपणे ट्रान्झॅक्शन करा." },
    { q: ["सुरक्षा","सेफ","डेटा प्रोटेक्शन","एन्क्रिप्शन","सुरक्षित आहे का"], a: "सर्वोच्च सुरक्षा:\n\n• Android 14 Secure OS\n• आधार L1 बायोमेट्रिक\n• EMV चिप रीडर\n• एन्क्रिप्टेड NFC" },
    { q: ["कुठे वापरता येते","कोणत्या बिझनेससाठी","उपयोग","कोण वापरू शकतो"], a: "रिटेल, रेस्टॉरंट, बँका, सरकारी केंद्रे, हॉस्पिटल, विमा, टेलिकॉम, पेट्रोल पंप — सर्वांसाठी." },
    { q: ["किंमत","दाम","price","किती रुपये","खरेदी","ऑर्डर","कुठून खरेदी करायचे"], a: "किंमतीसाठी संपर्क:\n\n📧 sales@leopos.com\n📞 वेबसाइटवरून संपर्क\n\nबल्क ऑर्डरवर सवलत!" },
    { q: ["डेमो","ट्रायल","आजमावणे","टेस्ट"], a: "लाइव्ह डेमो शेड्यूल करा — सेल्स टीमशी संपर्क साधा!" },
    { q: ["वॉरंटी","गॅरंटी","रिपेअर","सर्व्हिस"], a: "स्टँडर्ड वॉरंटीसह. विस्तारित वॉरंटी उपलब्ध." },
    { q: ["सपोर्ट","मदत","कस्टमर सपोर्ट","टेक्निकल सपोर्ट","समस्या"], a: "पूर्ण सहाय्य:\n\n• हेल्पलाइन\n• support@leopos.com\n• ऑन-साइट सर्व्हिस\n• नियमित अपडेट्स" },
    { q: ["हॅलो","नमस्कार","हाय","सुप्रभात","शुभ संध्याकाळ"], a: "नमस्कार! 👋 LeoPOS Bio मध्ये स्वागत. काहीही विचारा!" },
    { q: ["धन्यवाद","आभारी","थँक यू","बाय"], a: "धन्यवाद! कधीही विचारा. शुभ दिन! 😊" },
    { q: ["तुम्ही कोण","चॅटबॉट","बॉट","ai"], a: "मी LeoPOS Bio सहाय्यक. इंग्रजी, हिंदी, मराठी मध्ये बोलतो!" },
    { q: ["आवाज","व्हॉइस मोड","बोलणे","माइक्रोफोन"], a: "माइक बटण दाबा आणि बोला. भाषा ओळखतो आणि त्याच भाषेत उत्तर देतो!" },
    { q: ["फायदे","का निवडा","काय खास आहे","लाभ"], a: "ऑल-इन-वन: पेमेंट + बायोमेट्रिक्स, आधार L1/MOSIP, सर्व पेमेंट मोड, Android 14, दिवसभर बॅटरी." },
    { q: ["माइक्रो atm","aeps","आधार इनेबल्ड पेमेंट","बँकिंग कॉरेस्पॉन्डंट","bc"], a: "माइक्रो ATM आणि AEPS साठी उत्तम. L1 बायोमेट्रिकने कॅश विड्रॉल, बॅलन्स इन्क्वायरी शक्य." },
    { q: ["kyc","केवायसी","ईकेवायसी","ओळख पडताळणी"], a: "KYC/eKYC साठी आदर्श. तात्काळ ओळख पडताळणी." },
    // 1
    { q: ["leopos bio कोणी बनवले", "हे कोणी तयार केले", "हा device कोणी develop केला"], a: "LeoPOS Bio हे LeoPOS टीमने सुरक्षित पेमेंट आणि बायोमेट्रिक वापरासाठी विकसित केले आहे. अधिकृत कंपनी माहितीसाठी आमच्या टीमशी संपर्क साधा." },
    // 2
    { q: ["हा कोणता model आहे", "model name", "device model काय आहे"], a: "हा LeoPOS Bio प्रोडक्ट लाइनमधील मॉडेल आहे. अचूक model code आणि hardware variant साठी sales team शी संपर्क करा." },
    // 3
    { q: ["हा smart pos आहे का", "smart pos terminal", "leopos bio smart pos आहे का"], a: "हो, LeoPOS Bio हा smart bio POS terminal आहे जो biometric authentication आणि अनेक payment modes एका device मध्ये देतो." },
    // 4
    { q: ["pos म्हणजे काय", "pos full form", "pos meaning"], a: "POS म्हणजे Point of Sale. जिथे पेमेंट घेतले जाते आणि transactions manage केले जातात त्या सिस्टमला POS म्हणतात." },
    // 5
    { q: ["हे कोणासाठी आहे", "target users", "कोण वापरू शकतो"], a: "LeoPOS Bio retail, banking, BC agents, government service centers, telecom outlets, hospitals, insurance desks आणि field teams साठी योग्य आहे." },
    // 6
    { q: ["simple overview द्या", "basic overview", "product summary"], a: "LeoPOS Bio हे Android-based portable payment आणि biometric device आहे जे secure identity verification आणि digital transactions साठी बनवले आहे." },
    // 7
    { q: ["smart bio terminal का वापरावे", "bio pos का घ्यावे", "हे useful का आहे"], a: "हे payments, biometrics, portability आणि secure Android operations एकाच device मध्ये देऊन अनेक devices ची गरज कमी करते." },
    // 8
    { q: ["हे कोणती problem solve करते", "याची गरज का आहे", "business problem solved"], a: "हे businesses आणि service providers ला identity verification, digital payments आणि customer handling अधिक जलद आणि सुरक्षित पद्धतीने करण्यास मदत करते." },
    // 9
    { q: ["biometric authentication म्हणजे काय", "fingerprint auth", "biometric verification"], a: "Biometric authentication म्हणजे fingerprint data वापरून ओळख पडताळणे. हे Aadhaar services, eKYC, attendance आणि secure access साठी उपयुक्त आहे." },
    // 10
    { q: ["attendance साठी वापरू शकतो का", "attendance machine", "employee attendance"], a: "हो, योग्य software सोबत हे attendance आणि workforce use cases साठी configure करता येऊ शकते." },
    // 11
    { q: ["fingerprint enroll करता येतो का", "fingerprint enrollment", "register fingerprint"], a: "Fingerprint enrollment हे application आणि use case वर अवलंबून असते. Supported workflow साठी technical team शी संपर्क साधा." },
    // 12
    { q: ["eKYC support आहे का", "aadhaar ekyc", "digital kyc"], a: "हो, supported application आणि partner ecosystem असल्यास LeoPOS Bio eKYC आणि identity verification workflows साठी योग्य आहे." },
    // 13
    { q: ["uidai compatible आहे का", "uidai support", "aadhaar compatible"], a: "हे Aadhaar biometric use cases साठी certified biometric capability सह design केले आहे. Exact deployment scope साठी आमच्या टीमकडून खात्री करा." },
    // 14
    { q: ["iris support आहे का", "iris scanner", "iris authentication"], a: "Standard configuration मुख्यतः fingerprint biometric capability वर आधारित आहे. Iris किंवा multi-biometric option साठी sales team शी संपर्क करा." },
    // 15
    { q: ["face authentication आहे का", "face auth", "facial authentication"], a: "Face authentication camera hardware आणि software stack वर अवलंबून असते. Custom deployment options साठी संपर्क करा." },
    // 16
    { q: ["authentication किती fast आहे", "authentication speed", "fingerprint speed"], a: "Authentication field use साठी जलद आणि efficient बनवले आहे. Exact speed network, app flow आणि backend integration वर अवलंबून असते." },
    // 17
    { q: ["fingerprint clear नसेल तर", "poor fingerprint", "low quality fingerprint"], a: "Fingerprint स्पष्ट नसेल तर user ने पुन्हा प्रयत्न करावा, finger नीट ठेवावी, हात आणि sensor स्वच्छ असावेत." },
    // 18
    { q: ["liveness detection आहे का", "liveness", "spoof detection"], a: "Security features biometric module आणि application workflow वर अवलंबून असतात. Detailed anti-spoofing माहितीसाठी संपर्क करा." },
    // 19
    { q: ["fingerprint fail झाला तर", "fingerprint failed", "authentication failed"], a: "Failure झाल्यास operator पुन्हा try करू शकतो, sensor साफ करू शकतो, finger reposition करू शकतो किंवा alternative workflow वापरू शकतो." },
    // 20
    { q: ["कोणता payment gateway चालेल", "payment gateway integration", "gateway support"], a: "Payment gateway compatibility तुमच्या bank, payment app आणि deployment model वर अवलंबून असते. Supported partner integrations साठी संपर्क करा." },
    // 21
    { q: ["settlement कसे होईल", "payment settlement", "settlement time"], a: "Settlement payment application, bank आणि acquiring partner नुसार होते. Exact timeline साठी deployment partner शी संपर्क करा." },
    // 22
    { q: ["bank account link करता येईल का", "merchant bank account", "settlement account"], a: "हो, merchant account linking payment app किंवा acquiring bank onboarding process मधून केले जाते." },
    // 23
    { q: ["customer phone tap करून pay करू शकतो का", "mobile tap payment", "contactless phone payment"], a: "हो, NFC-enabled phones आणि contactless cards सोबत tap-based transactions supported होऊ शकतात. हे payment application वर अवलंबून असते." },
    // 24
    { q: ["offline काम करते का", "offline payments", "internet शिवाय"], a: "काही workflows limited offline mode मध्ये चालू शकतात, पण बहुतेक real-time payment आणि identity services साठी internet आवश्यक असते." },
    // 25
    { q: ["sms receipt पाठवते का", "email receipt", "digital receipt"], a: "Digital receipt support billing किंवा payment software वर अवलंबून असते. Supported deployment मध्ये SMS, email आणि printed receipt configure करता येतात." },
    // 26
    { q: ["refund करता येतो का", "refund transaction", "refund support"], a: "Refund support payment app आणि acquiring partner rules वर अवलंबून असते. Exact refund workflow साठी deployment provider शी संपर्क करा." },
    // 27
    { q: ["transaction void करता येतो का", "void payment", "cancel transaction"], a: "Void आणि reversal options payment application आणि bank flow वर अवलंबून असतात. अनेक deployments मध्ये हे feature enable करता येते." },
    // 28
    { q: ["transaction history पाहता येते का", "transaction log", "payment history"], a: "हो, transaction history app, dashboard किंवा reports module मध्ये उपलब्ध केली जाऊ शकते. हे deployment वर अवलंबून असते." },
    // 29
    { q: ["reports मिळतील का", "sales reports", "analytics reports"], a: "हो, reporting transactions, operator activity आणि usage insights साठी configure करता येते." },
    // 30
    { q: ["gst invoice print होईल का", "gst bill", "tax invoice"], a: "GST invoice printing integrated billing software वर अवलंबून असते. Invoicing-ready solution साठी आमच्याशी संपर्क साधा." },
    // 31
    { q: ["inventory manage करते का", "inventory support", "stock management"], a: "Inventory management compatible Android business apps किंवा custom solutions मधून उपलब्ध होऊ शकते." },
    // 32
    { q: ["multiple users login करू शकतात का", "multi user login", "different operators"], a: "हो, application-level login आणि permission controls सोबत multi-user workflows support करता येतात." },
    // 33
    { q: ["roles आणि permissions आहेत का", "user roles", "operator permissions"], a: "हो, role-based access configure करता येतो ज्यामुळे admin, operator आणि supervisor यांना वेगवेगळे permissions देता येतात." },
    // 34
    { q: ["cloud dashboard आहे का", "web dashboard", "merchant portal"], a: "Cloud dashboard availability software stack वर अवलंबून असते. अनेक deployments monitoring आणि reporting dashboards सोबत येतात." },
    // 35
    { q: ["remote monitoring आहे का", "remote monitoring", "fleet monitoring"], a: "हो, MDM किंवा fleet-management tools वापरून remote device monitoring enable करता येते." },
    // 36
    { q: ["wifi support आहे का", "wifi connectivity", "wireless internet"], a: "हो, LeoPOS Bio ला Wi-Fi सारख्या wireless connectivity सोबत configure करता येते." },
    // 37
    { q: ["sim card support आहे का", "4g sim", "mobile network"], a: "Mobile network support hardware variant वर अवलंबून असते. SIM, 4G आणि band details साठी संपर्क करा." },
    // 38
    { q: ["bluetooth support आहे का", "bluetooth connection", "pair with bluetooth"], a: "हो, hardware configuration नुसार Bluetooth peripherals आणि accessories साठी support उपलब्ध असू शकते." },
    // 39
    { q: ["dual sim आहे का", "dual sim support", "two sim cards"], a: "Dual-SIM availability exact model variant वर अवलंबून असते. Hardware-specific details साठी sales team शी संपर्क करा." },
    // 40
    { q: ["gps आहे का", "gps location", "location support"], a: "GPS capability selected device configuration आणि application permissions वर अवलंबून असते." },
    // 41
    { q: ["usb port आहे का", "usb connectivity", "otg support"], a: "USB connectivity hardware design वर अवलंबून असते. Supported ports आणि OTG details साठी संपर्क करा." },
    // 42
    { q: ["कोणता printer वापरतो", "printer type", "thermal printer details"], a: "Printer type आणि configuration model आणि bundle वर अवलंबून असतात. Thermal printer specifications साठी आमच्या टीमशी संपर्क साधा." },
    // 43
    { q: ["barcode scanner support आहे का", "barcode reading", "scanner support"], a: "Barcode आणि QR scanning built-in किंवा external scanner options मधून supported होऊ शकते." },
    // 44
    { q: ["camera आहे का", "front camera", "rear camera"], a: "Camera availability model variant आणि workflow वर अवलंबून असते. Exact camera specifications साठी संपर्क करा." },
    // 45
    { q: ["screen size काय आहे", "display size", "display किती मोठा आहे"], a: "Display size model configuration वर अवलंबून असते. Exact screen size, resolution आणि touch-panel details साठी संपर्क करा." },
    // 46
    { q: ["screen outdoor मध्ये clear दिसते का", "screen brightness", "outdoor visibility"], a: "Display practical business use साठी design केलेले आहे. Outdoor brightness आणि field-readability details साठी team शी संपर्क करा." },
    // 47
    { q: ["gloves सोबत वापरता येते का", "glove touch", "touchscreen with gloves"], a: "Gloves सोबत touch performance touchscreen technology आणि glove type वर अवलंबून असते. Specific field use साठी test करणे चांगले." },
    // 48
    { q: ["battery capacity काय आहे", "battery mah", "battery size"], a: "Battery capacity device configuration वर अवलंबून असते. Exact mAh rating आणि backup details साठी sales team शी संपर्क करा." },
    // 49
    { q: ["fast charging आहे का", "fast charge", "quick charging"], a: "Charging speed adapter आणि hardware design वर अवलंबून असते. Exact fast-charging details साठी संपर्क करा." },
    // 50
    { q: ["कोणता charging port आहे", "usb c charging", "charging connector"], a: "Charging-port type device model वर अवलंबून असतो. Connector आणि charger specifications साठी संपर्क साधा." },
    // 51
    { q: ["charging dock आहे का", "dock charger", "charging cradle"], a: "Charging dock किंवा cradle accessories deployment requirement आणि bundle नुसार उपलब्ध असू शकतात." },
    // 52
    { q: ["हे rugged आहे का", "rugged device", "built tough"], a: "LeoPOS Bio नियमित commercial use साठी durable आणि ergonomic design सह बनवलेले आहे. Rugged-use recommendation साठी संपर्क करा." },
    // 53
    { q: ["किती temperature handle करते", "operating temperature", "temperature range"], a: "Operating temperature range hardware design वर अवलंबून असते. Certified environmental specifications साठी आमच्या टीमशी संपर्क साधा." },
    // 54
    { q: ["splash proof आहे का", "water resistant", "splash resistant"], a: "Water आणि dust protection model variant आणि certification level वर अवलंबून असते. आवश्यक असल्यास IP-rating details साठी संपर्क करा." },
    // 55
    { q: ["drop resistant आहे का", "drop test", "shock resistance"], a: "Drop resistance housing design आणि protective accessories वर अवलंबून असते. Durability guidance साठी संपर्क करा." },
    // 56
    { q: ["ram आणि storage किती आहे", "memory specification", "ram and storage"], a: "RAM आणि storage capacity model version वर अवलंबून असते. Exact memory configuration साठी sales team शी संपर्क साधा." },
    // 57
    { q: ["storage वाढवता येते का", "sd card support", "expand storage"], a: "Expandable storage hardware version आणि security policy वर अवलंबून असते. Memory expansion details साठी संपर्क करा." },
    // 58
    { q: ["secure boot आहे का", "secure booting", "trusted boot"], a: "Security architecture मध्ये secure boot आणि device-hardening features deployment profile नुसार असू शकतात." },
    // 59
    { q: ["device remotely lock करता येतो का", "remote lock", "lost device lock"], a: "हो, device MDM किंवा enterprise management अंतर्गत असल्यास remote lock सहसा शक्य असते." },
    // 60
    { q: ["apps restrict करता येतात का", "app whitelist", "block apps"], a: "हो, app restrictions आणि whitelist policies enterprise mobility management किंवा kiosk mode द्वारे configure करता येतात." },
    // 61
    { q: ["mdm support आहे का", "mobile device management", "enterprise management"], a: "हो, LeoPOS Bio ला MDM किंवा remote fleet-management solutions सोबत deploy करता येते." },
    // 62
    { q: ["updates कसे होतात", "ota updates", "software patching"], a: "Updates OTA किंवा controlled deployment workflow द्वारे manage करता येतात. हे software environment वर अवलंबून असते." },
    // 63
    { q: ["आपली app install करता येते का", "custom app install", "apk install"], a: "हो, security policy, compatibility आणि deployment control नुसार custom Android apps deploy करता येतात." },
    // 64
    { q: ["sdk available आहे का", "api available", "developer kit"], a: "Developer support SDKs, APIs आणि technical integration guidance स्वरूपात उपलब्ध असू शकते. Developer access साठी संपर्क करा." },
    // 65
    { q: ["erp integration आहे का", "business software integration", "erp integration"], a: "हो, ERP, CRM आणि business systems सोबत integration APIs, middleware किंवा custom app development मधून शक्य आहे." },
    // 66
    { q: ["banking software सोबत connect होईल का", "cbs integration", "bank system integration"], a: "Banking-system integration partner software, compliance workflow आणि deployment approvals वर अवलंबून असते." },
    // 67
    { q: ["multiple languages support आहेत का", "multilingual ui", "language support"], a: "हो, multilingual support configure करता येते. तुमचा chatbot सध्या English, Hindi आणि Marathi support करतो." },
    // 68
    { q: ["voice guidance आहे का", "voice assistant", "voice prompts"], a: "हो, supported software flows द्वारे speech input आणि spoken responses configure करता येतात." },
    // 69
    { q: ["वृद्ध लोकांसाठी easy आहे का", "easy for seniors", "accessibility features"], a: "Device ला simple UI, मोठी buttons आणि guided interaction सोबत user-friendly बनवता येते." },
    // 70
    { q: ["training देता का", "user training", "staff training"], a: "हो, project scope नुसार demo, manual, video आणि guided onboarding मधून training दिली जाऊ शकते." },
    // 71
    { q: ["onsite demo मिळेल का", "physical demo", "live product demo"], a: "हो, on-site किंवा virtual demo arrange करता येतो. Session schedule करण्यासाठी sales team शी संपर्क करा." },
    // 72
    { q: ["installation ला किती time लागेल", "setup time", "deployment time"], a: "Installation time device quantity, software customization आणि network readiness वर अवलंबून असते. छोटे deployment लवकर setup होऊ शकतात." },
    // 73
    { q: ["user manual आहे का", "documentation", "product manual"], a: "हो, user manuals, quick-start guides आणि technical documents आवश्यकतेनुसार दिले जाऊ शकतात." },
    // 74
    { q: ["warranty मिळेल का", "standard warranty", "warranty period"], a: "Device वर standard warranty उपलब्ध आहे. Exact duration आणि coverage terms साठी आमच्या टीमशी संपर्क साधा." },
    // 75
    { q: ["extended warranty आहे का", "extended warranty", "extra warranty"], a: "हो, order size आणि support plan नुसार extended warranty options उपलब्ध असू शकतात." },
    // 76
    { q: ["amc देता का", "annual maintenance contract", "maintenance plan"], a: "हो, enterprise आणि bulk deployment साठी AMC आणि service-support plans उपलब्ध असू शकतात." },
    // 77
    { q: ["service turnaround time काय आहे", "repair time", "service sla"], a: "Service turnaround location, issue type आणि support contract वर अवलंबून असते. SLA details साठी support team शी संपर्क करा." },
    // 78
    { q: ["replacement device देता का", "replacement unit", "backup device"], a: "Replacement support warranty terms, service plan आणि stock availability वर अवलंबून असते." },
    // 79
    { q: ["spare parts available आहेत का", "spares", "replacement parts"], a: "हो, supported models आणि deployment partners साठी service आणि spare support उपलब्ध असू शकते." },
    // 80
    { q: ["price काय आहे", "device price", "cost of leopos bio"], a: "Pricing configuration, quantity, software bundle आणि region वर अवलंबून असते. Latest quote साठी sales team शी संपर्क साधा." },
    // 81
    { q: ["bulk price काय आहे", "bulk pricing", "wholesale price"], a: "जास्त quantity साठी bulk pricing उपलब्ध आहे. Custom quotation साठी expected order volume share करा." },
    // 82
    { q: ["rent वर मिळेल का", "rental option", "lease option"], a: "Rental, subscription किंवा project-based commercial options deployment size नुसार उपलब्ध असू शकतात." },
    // 83
    { q: ["minimum order quantity काय आहे", "moq", "minimum order"], a: "Minimum order quantity commercial plan आणि customization requirement वर अवलंबून असते. MOQ details साठी sales team शी संपर्क साधा." },
    // 84
    { q: ["dealer कसे बनायचे", "dealership", "reseller enquiry"], a: "आम्ही dealers, distributors आणि channel partners चे स्वागत करतो. Partnership terms साठी sales team शी संपर्क करा." },
    // 85
    { q: ["white label करता येईल का", "white label", "custom branding"], a: "हो, qualified orders आणि deployment volume साठी white-label आणि custom-branding options उपलब्ध असू शकतात." },
    // 86
    { q: ["माझा logo print कराल का", "logo branding", "custom logo"], a: "Bulk किंवा OEM-style orders साठी custom branding, logo placement आणि packaging options discuss करता येतात." },
    // 87
    { q: ["color options आहेत का", "different colors", "custom color"], a: "Color options manufacturing plan आणि order quantity वर अवलंबून असतात. Current आणि custom finish options साठी sales team शी संपर्क करा." },
    // 88
    { q: ["हे कुठे बनते", "country of origin", "made in india"], a: "Manufacturing आणि sourcing details product version आणि supply-chain plan वर अवलंबून असतात. Official product documents साठी संपर्क करा." },
    // 89
    { q: ["certification copies मिळतील का", "certification documents", "compliance papers"], a: "हो, sales process दरम्यान eligible customers ना relevant certification आणि compliance documents share केले जाऊ शकतात." },
    // 90
    { q: ["audit साठी suitable आहे का", "audit ready", "security audit"], a: "हे device compliance-focused deployment ला support करू शकते. Audit evaluation साठी आवश्यक documents मिळवण्यासाठी संपर्क करा." },
    // 91
    { q: ["अनेक branches मध्ये deploy करू शकतो का", "multi branch deployment", "enterprise rollout"], a: "हो, LeoPOS Bio branch, field-force आणि enterprise-scale deployment साठी योग्य आहे, आणि centralized management options देखील उपलब्ध होऊ शकतात." },
    // 92
    { q: ["pilot project करू शकतो का", "pilot deployment", "proof of concept"], a: "हो, full rollout आधी pilot आणि proof-of-concept deployment plan करता येते." },
    // 93
    { q: ["heavy usage handle करेल का", "high volume transactions", "busy store use"], a: "हे दिवसभर commercial use साठी design केलेले आहे. Exact throughput application design, network आणि workflow वर अवलंबून असते." },
    // 94
    { q: ["data export करता येईल का", "export reports", "download data"], a: "हो, supported deployments मध्ये application किंवा reporting dashboard मधून data export features enable करता येतात." },
    // 95
    { q: ["backup restore आहे का", "data backup", "backup restore"], a: "Backup आणि restore options software stack, cloud setup आणि device-management policy वर अवलंबून असतात." },
    // 96
    { q: ["user data कसा protect होतो", "data privacy", "customer data safety"], a: "User-data protection deployed app, encryption policy आणि organizational compliance controls वर अवलंबून असते." },
    // 97
    { q: ["support hours काय आहेत", "support timing", "customer care hours"], a: "Support hours तुमच्या service package आणि region वर अवलंबून असतात. Standard आणि priority support availability साठी संपर्क करा." },
    // 98
    { q: ["sales शी कसा संपर्क करायचा", "sales contact", "sales email"], a: "Pricing, demo आणि commercial discussions साठी तुम्ही official LeoPOS sales channel शी संपर्क करू शकता." },
    // 99
    { q: ["support शी कसा संपर्क करायचा", "support contact", "technical help contact"], a: "Technical help, service request आणि troubleshooting guidance साठी तुम्ही support team शी संपर्क करू शकता." },
    // 100
    { q: ["normal pos पेक्षा हे का घ्यावे", "regular pos difference", "ordinary pos comparison"], a: "LeoPOS Bio मध्ये biometric identity capability, Android flexibility आणि multiple payment modes एकाच portable device मध्ये मिळतात, त्यामुळे हे standard POS पेक्षा अधिक versatile आहे." },
  ],
};

const normalizeText = (text = "") =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const STOP_WORDS = {
  en: new Set(["what","is","the","a","an","about","tell","me","please","can","you","do","does","how","to","i","want","know","this","that","of","for"]),
  hi: new Set(["क्या","है","के","का","की","को","में","और","यह","वह","मुझे","बताओ","कृपया","कैसे","कौन","कहां"]),
  mr: new Set(["काय","आहे","च्या","ची","चे","मध्ये","आणि","हे","ते","मला","सांगा","कृपया","कसे","कोण","कुठे"]),
};

const detectLang = (t) => {
  if (!/[\u0900-\u097F]/.test(t)) return "en";
  if (/(आहे|करा|आहेत|करू|शकतो|शकता|शकते|काय|कसे|कुठे|तुम्ही|बद्दल|साठी|मध्ये|आणि|किंवा|पण|सांगा|बोला|करतो|करते|येते|आवडेल|विचारा|चालते|आदर्श|उत्तम|शक्य|पूर्ण|दिवसभर)/i.test(t)) return "mr";
  return "hi";
};

const tokenize = (text, lang) =>
  normalizeText(text)
    .split(" ")
    .filter((w) => w.length > 1 && !STOP_WORDS[lang]?.has(w));

const scoreMatch = (query, phrase, lang) => {
  const q = normalizeText(query);
  const p = normalizeText(phrase);

  if (!q || !p) return 0;
  if (q === p) return 100;
  if (q.includes(p) || p.includes(q)) return Math.min(90, Math.min(q.length, p.length) * 2);

  const qw = tokenize(q, lang);
  const pw = tokenize(p, lang);
  if (!qw.length || !pw.length) return 0;

  const overlap = qw.filter((w) => pw.includes(w)).length;
  if (!overlap) return 0;

  const coverage = overlap / qw.length;
  const density = overlap / pw.length;
  return overlap * 20 + coverage * 40 + density * 20;
};

const findBestAnswer = (input, lang) => {
  const list = QA[lang] || QA.en;
  let best = { score: 0, answer: null };

  for (const entry of list) {
    for (const phrase of entry.q) {
      const score = scoreMatch(input, phrase, lang);
      if (score > best.score) {
        best = { score, answer: entry.a };
      }
    }
  }

  return best;
};

const findAnswer = (input, lang) => {
  let best = findBestAnswer(input, lang);

  if (lang !== "en") {
    const englishBest = findBestAnswer(input, "en");
    if (englishBest.score > best.score) best = englishBest;
  }

  const fb = {
    en: "I didn't understand that clearly. Please ask about features, payments, biometric, battery, security, or pricing.",
    hi: "मैंने इसे ठीक से नहीं समझा। कृपया फीचर्स, पेमेंट, बायोमेट्रिक, बैटरी, सुरक्षा या कीमत के बारे में पूछें।",
    mr: "मला हे नीट समजले नाही. कृपया फीचर्स, पेमेंट, बायोमेट्रिक, बॅटरी, सुरक्षा किंवा किंमत बद्दल विचारा.",
  };

  return best.score >= 55 ? best.answer : (fb[lang] || fb.en);
};

/* ═══ Scroll Reveal ═══ */
const useInView = (th = 0.12) => {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.unobserve(el); } }, { threshold: th });
    o.observe(el); return () => o.disconnect();
  }, []);
  return [ref, v];
};

const Reveal = ({ children, delay = 0, style = {} }) => {
  const [ref, v] = useInView();
  return <div ref={ref} style={{ ...style, opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(40px)", transition: `opacity .7s ease ${delay}s, transform .7s ease ${delay}s` }}>{children}</div>;
};

/* ═══ Bot Avatar ═══ */
const BotIcon = ({ size = 28 }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.32, border: "1.5px solid #e0e0e0", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.55, flexShrink: 0, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>🤖</div>
);

/* ═══ MAIN ═══ */
export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakId, setSpeakId] = useState(null);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [typing, setTyping] = useState(false);
  const [touched, setTouched] = useState(false);
  const [micLang, setMicLang] = useState("en-IN");
  const endRef = useRef(null);
  const recRef = useRef(null);
  const lastTranscriptRef = useRef("");
  const lastAutoSpokenIdRef = useRef(null);
  const finalTranscriptRef = useRef("");
  const silenceTimeoutRef = useRef(null);

  const R = "#d42020";
  const TEXT = "#1d1d1f";
  const MUTED = "#4b5563";
  const PAGE_BG = "#ffffff";
  const SOFT_BG = "#f5f5f7";

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => {
    return () => {
      clearTimeout(silenceTimeoutRef.current);
      try { recRef.current?.stop(); } catch {}
    };
  }, []);

  useEffect(() => {
    if (chatOpen && msgs.length === 0) {
      setMsgs([
        {
          id: 0,
          role: "bot",
          text: "Hello! 👋 I'm your LeoPOS Bio assistant.\nAsk me anything type or tap the mic.\nI understand English, हिंदी, and मराठी.",
          lang: "en",
          time: new Date(),
        },
      ]);
    }
  }, [chatOpen, msgs.length]);

  const send = useCallback((text) => {
    if (!text.trim()) return;
    setTouched(true);
    const lang = detectLang(text);
    setMsgs((p) => [
      ...p,
      { id: Date.now(), role: "user", text: text.trim(), lang, time: new Date() },
    ]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMsgs((p) => [
        ...p,
        {
          id: Date.now() + 1,
          role: "bot",
          text: findAnswer(text, lang),
          lang,
          time: new Date(),
        },
      ]);
    }, 450 + Math.random() * 350);
  }, []);

  const speak = useCallback((text, lang, mid) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(text.replace(/[•📧📞\n]/g, " "));
    u.lang = { en: "en-IN", hi: "hi-IN", mr: "mr-IN" }[lang] || "en-IN";
    u.rate = 0.93;

    const v = window.speechSynthesis.getVoices().find((x) => x.lang === u.lang);
    if (v) u.voice = v;

    u.onstart = () => {
      setIsSpeaking(true);
      setSpeakId(mid);
    };
    u.onend = () => {
      setIsSpeaking(false);
      setSpeakId(null);
    };
    u.onerror = () => {
      setIsSpeaking(false);
      setSpeakId(null);
    };

    window.speechSynthesis.speak(u);
  }, []);

  const stopSpeak = useCallback(() => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
    setSpeakId(null);
  }, []);

  const stopListen = useCallback(() => {
    clearTimeout(silenceTimeoutRef.current);
    try { recRef.current?.stop(); } catch {}
    setIsListening(false);
  }, []);

  const startListen = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Speech recognition not supported. Use Chrome or Edge.");
      return;
    }

    clearTimeout(silenceTimeoutRef.current);
    try { recRef.current?.stop(); } catch {}
    lastTranscriptRef.current = "";
    finalTranscriptRef.current = "";
    setInput("");

    const r = new SR();
    r.lang = micLang;
    r.continuous = false;
    r.interimResults = true;
    r.maxAlternatives = 1;

    const resetSilenceTimer = () => {
      clearTimeout(silenceTimeoutRef.current);
      silenceTimeoutRef.current = setTimeout(() => {
        try { r.stop(); } catch {}
      }, 1200);
    };

    r.onstart = () => {
      setIsListening(true);
      resetSilenceTimer();
    };

    r.onresult = (e) => {
      let finalChunk = "";
      let interimChunk = "";

      for (let i = e.resultIndex; i < e.results.length; i += 1) {
        const chunk = e.results[i][0]?.transcript?.trim() || "";
        if (e.results[i].isFinal) finalChunk += `${chunk} `;
        else interimChunk += `${chunk} `;
      }

      if (finalChunk) {
        finalTranscriptRef.current = `${finalTranscriptRef.current} ${finalChunk}`.trim();
      }

      const preview = `${finalTranscriptRef.current} ${interimChunk}`.trim();
      lastTranscriptRef.current = preview;
      setInput(preview);
      resetSilenceTimer();
    };

    r.onerror = () => {
      clearTimeout(silenceTimeoutRef.current);
      setIsListening(false);
    };

    r.onend = () => {
      clearTimeout(silenceTimeoutRef.current);
      setIsListening(false);

      const finalText = (finalTranscriptRef.current || lastTranscriptRef.current).trim();
      lastTranscriptRef.current = "";
      finalTranscriptRef.current = "";

      if (finalText) {
        setInput("");
        send(finalText);
      }
    };

    recRef.current = r;
    r.start();
  }, [micLang, send]);

  const fmtTime = (d) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const latestBotMessage = [...msgs].reverse().find((m) => m.role === "bot");

  useEffect(() => {
    if (!autoSpeak || !latestBotMessage) return;
    if (lastAutoSpokenIdRef.current === latestBotMessage.id) return;
    lastAutoSpokenIdRef.current = latestBotMessage.id;
    speak(latestBotMessage.text, latestBotMessage.lang, latestBotMessage.id);
  }, [autoSpeak, latestBotMessage, speak]);

  const chips = ["What is LeoPOS Bio?", "Key features", "Payment modes", "Battery life", "Pricing"];

  return (
    <div
      style={{
        fontFamily: "-apple-system,'SF Pro Display','Helvetica Neue',Helvetica,sans-serif",
        background: PAGE_BG,
        color: TEXT,
        width: "100%",
        minWidth: 0,
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/* NAV */}
      <nav
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    height: 72,
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 clamp(20px, 4vw, 56px)",
    background: "rgba(255,255,255,0.96)",
    backdropFilter: "saturate(180%) blur(20px)",
    WebkitBackdropFilter: "saturate(180%) blur(20px)",
    borderBottom: "0.5px solid rgba(0,0,0,0.09)",
  }}
>
  <div
    style={{
      fontWeight: 700,
      fontSize: 24,
      letterSpacing: -0.4,
      color: TEXT,
      lineHeight: 1,
    }}
  >
    Leo<span style={{ color: R }}>POS</span> Bio
  </div>

  <button
    onClick={() => setChatOpen(true)}
    style={{
      padding: "10px 22px",
      borderRadius: 999,
      border: "none",
      background: R,
      color: "#fff",
      fontWeight: 600,
      fontSize: 14,
      cursor: "pointer",
      fontFamily: "inherit",
      letterSpacing: 0.2,
      lineHeight: 1,
    }}
  >
    Chat
  </button>
</nav>

      {/* HERO */}
      <section
        style={{
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "130px clamp(16px, 5vw, 60px) 80px",
          background: PAGE_BG,
        }}
      >
        <Reveal>
          <p
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: R,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            One Device · Infinite Possibilities
          </p>

          <h1
            style={{
              fontSize: "clamp(48px, 9vw, 96px)",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -4,
              margin: "0 0 22px",
              color: TEXT,
            }}
          >
            Leo<span style={{ color: R }}>POS</span> Bio
          </h1>

          <p
            style={{
              fontSize: "clamp(18px, 2.5vw, 26px)",
              color: MUTED,
              maxWidth: 580,
              margin: "0 auto 44px",
              lineHeight: 1.45,
              fontWeight: 400,
            }}
          >
            Smart Bio POS Terminal. Aadhaar L1 Certified.
            <br />
            Every payment mode. One powerful device.
          </p>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => setChatOpen(true)}
              style={{
                padding: "15px 36px",
                borderRadius: 980,
                border: "none",
                background: "#1d1d1f",
                color: "#fff",
                fontWeight: 600,
                fontSize: 16,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "transform .2s",
              }}
              onMouseEnter={(e) => (e.target.style.transform = "scale(1.04)")}
              onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
            >
              Talk to Assistant
            </button>

            <a
              href="#overview"
              style={{
                padding: "15px 36px",
                borderRadius: 980,
                border: "1.5px solid #d2d2d7",
                background: "transparent",
                color: TEXT,
                fontWeight: 600,
                fontSize: 16,
                cursor: "pointer",
                fontFamily: "inherit",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Learn More ↓
            </a>
          </div>
        </Reveal>
      </section>

      {/* OVERVIEW */}
      <section
        id="overview"
        style={{
          width: "100%",
          padding: "100px clamp(16px, 5vw, 60px)",
          background: SOFT_BG,
        }}
      >
        <Reveal>
          <p
            style={{
              textAlign: "center",
              fontSize: 13,
              fontWeight: 600,
              color: R,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Overview
          </p>

          <h2
            style={{
              textAlign: "center",
              fontSize: "clamp(34px, 5.5vw, 56px)",
              fontWeight: 700,
              letterSpacing: -2,
              marginBottom: 14,
              lineHeight: 1.08,
              color: TEXT,
            }}
          >
            Built for everything.
          </h2>

          <p
            style={{
              textAlign: "center",
              fontSize: "clamp(16px, 2vw, 20px)",
              color: MUTED,
              maxWidth: 520,
              margin: "0 auto 56px",
              lineHeight: 1.5,
            }}
          >
            Every feature designed to make transactions seamless, secure, and smart.
          </p>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
            gap: 14,
            maxWidth: 1120,
            margin: "0 auto",
            width: "100%",
          }}
        >
          {[
            {
              icon: "👆",
              title: "Aadhaar Biometric",
              desc: "L1/L0/MOSIP certified fingerprint sensor. The gold standard in biometric identity verification.",
            },
            {
              icon: "💳",
              title: "Every Payment Mode",
              desc: "Magnetic swipe, EMV chip insert, NFC contactless tap, UPI, and QR codes.",
            },
            {
              icon: "🛡️",
              title: "Bank-Grade Security",
              desc: "Android 14 Secure OS, EMV compliance, encrypted NFC, tamper-proof hardware.",
            },
            {
              icon: "⚡",
              title: "Powerful Performance",
              desc: "Quad-core 64-bit Cortex-A53. Sub-second processing. Smooth multitasking.",
            },
            {
              icon: "🔋",
              title: "All-Day Battery",
              desc: "Engineered for non-stop usage. Opening to closing without a charger.",
            },
            {
              icon: "✨",
              title: "Crafted Design",
              desc: "Ergonomic, portable, lightweight. Comfortable for 12-hour shifts.",
            },
          ].map((f, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div
                style={{
                  padding: "clamp(24px, 3vw, 36px)",
                  borderRadius: 18,
                  background: "#fff",
                  border: "1px solid rgba(0,0,0,0.06)",
                  transition: "all .25s",
                  height: "100%",
                  boxSizing: "border-box",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ fontSize: 34, marginBottom: 14 }}>{f.icon}</div>
                <h3
                  style={{
                    fontSize: 19,
                    fontWeight: 600,
                    marginBottom: 8,
                    letterSpacing: -0.3,
                    margin: "0 0 8px",
                    color: TEXT,
                  }}
                >
                  {f.title}
                </h3>
                <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BIOMETRIC */}
      <section
        style={{
          width: "100%",
          padding: "120px clamp(16px, 5vw, 60px)",
          background: PAGE_BG,
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))",
            gap: "clamp(40px, 6vw, 80px)",
            alignItems: "center",
            width: "100%",
          }}
        >
          <Reveal>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: R,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Biometric Authentication
            </p>

            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 52px)",
                fontWeight: 700,
                letterSpacing: -2,
                marginBottom: 18,
                lineHeight: 1.08,
                color: TEXT,
              }}
            >
              Your fingerprint
              <br />
              is the key.
            </h2>

            <p
              style={{
                fontSize: "clamp(16px, 1.7vw, 19px)",
                color: MUTED,
                lineHeight: 1.65,
                marginBottom: 26,
              }}
            >
              Aadhaar L1 certified the highest security standard for biometric devices in India.
              MOSIP-compatible for global identity frameworks.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["Aadhaar L1", "L0 Certified", "MOSIP", "Instant eKYC"].map((tag, i) => (
                <span
                  key={i}
                  style={{
                    padding: "7px 16px",
                    borderRadius: 980,
                    background: "rgba(212,32,32,0.05)",
                    color: R,
                    fontSize: 13,
                    fontWeight: 600,
                    border: "1px solid rgba(212,32,32,0.12)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div
              style={{
                aspectRatio: "1",
                borderRadius: 28,
                background: SOFT_BG,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 110,
                border: "1px solid rgba(0,0,0,0.06)",
                width: "100%",
              }}
            >
              👆
            </div>
          </Reveal>
        </div>
      </section>

      {/* PAYMENTS */}
      <section
        style={{
          width: "100%",
          padding: "120px clamp(16px, 5vw, 60px)",
          background: SOFT_BG,
        }}
      >
        <Reveal>
          <p
            style={{
              textAlign: "center",
              fontSize: 13,
              fontWeight: 600,
              color: R,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Payments
          </p>

          <h2
            style={{
              textAlign: "center",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 700,
              letterSpacing: -2,
              marginBottom: 18,
              lineHeight: 1.08,
              color: TEXT,
            }}
          >
            However they pay,
            <br />
            you're ready.
          </h2>

          <p
            style={{
              textAlign: "center",
              fontSize: "clamp(16px, 1.7vw, 19px)",
              color: MUTED,
              maxWidth: 540,
              margin: "0 auto 50px",
              lineHeight: 1.55,
            }}
          >
            Swipe. Insert. Tap. Scan. Every payment method your customers use.
          </p>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(210px, 100%), 1fr))",
            gap: 14,
            maxWidth: 960,
            margin: "0 auto",
            width: "100%",
          }}
        >
          {[
            { icon: "💳", title: "Magnetic Swipe", desc: "Legacy magnetic stripe support." },
            { icon: "🔲", title: "EMV Chip", desc: "End-to-end encrypted chip transactions." },
            { icon: "📡", title: "NFC Tap", desc: "Contactless cards, phones, wearables." },
            { icon: "📱", title: "UPI & QR", desc: "UPI, Bharat QR, digital wallets." },
          ].map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div
                style={{
                  padding: "clamp(22px, 3vw, 30px)",
                  borderRadius: 18,
                  background: "#fff",
                  border: "1px solid rgba(0,0,0,0.06)",
                  textAlign: "center",
                  height: "100%",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ fontSize: 38, marginBottom: 12 }}>{p.icon}</div>
                <h3
                  style={{
                    fontSize: 17,
                    fontWeight: 600,
                    marginBottom: 6,
                    margin: "0 0 6px",
                    color: TEXT,
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.5, margin: 0 }}>{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PERFORMANCE */}
      <section
        style={{
          width: "100%",
          padding: "120px clamp(16px, 5vw, 60px)",
          background: PAGE_BG,
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))",
            gap: "clamp(40px, 6vw, 80px)",
            alignItems: "center",
            width: "100%",
          }}
        >
          <Reveal delay={0.08}>
            <div
              style={{
                aspectRatio: "1",
                borderRadius: 28,
                background: SOFT_BG,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 110,
                border: "1px solid rgba(0,0,0,0.06)",
                width: "100%",
              }}
            >
              ⚡
            </div>
          </Reveal>

          <Reveal>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: R,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Performance
            </p>

            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 52px)",
                fontWeight: 700,
                letterSpacing: -2,
                marginBottom: 18,
                lineHeight: 1.08,
                color: TEXT,
              }}
            >
              Fast. Smooth.
              <br />
              All day long.
            </h2>

            <p
              style={{
                fontSize: "clamp(16px, 1.7vw, 19px)",
                color: MUTED,
                lineHeight: 1.65,
                marginBottom: 26,
              }}
            >
              Quad-core Cortex-A53 paired with Android 14 Secure OS. Sub-second transactions.
              Zero lag.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { val: "4-Core", label: "64-bit Processor" },
                { val: "A14", label: "Android Secure OS" },
                { val: "<1s", label: "Transaction Speed" },
                { val: "12hr+", label: "Battery Life" },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    background: SOFT_BG,
                    border: "1px solid rgba(0,0,0,0.05)",
                  }}
                >
                  <div style={{ fontSize: 22, fontWeight: 700, color: R, letterSpacing: -0.5 }}>
                    {s.val}
                  </div>
                  <div style={{ fontSize: 13, color: "#6b7280", marginTop: 3 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECURITY */}
      <section
        style={{
          width: "100%",
          padding: "120px clamp(16px, 5vw, 60px)",
          background: SOFT_BG,
        }}
      >
        <Reveal>
          <p
            style={{
              textAlign: "center",
              fontSize: 13,
              fontWeight: 600,
              color: R,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Security
          </p>

          <h2
            style={{
              textAlign: "center",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 700,
              letterSpacing: -2,
              marginBottom: 18,
              lineHeight: 1.08,
              color: TEXT,
            }}
          >
            Protected at
            <br />
            every layer.
          </h2>

          <p
            style={{
              textAlign: "center",
              fontSize: "clamp(16px, 1.7vw, 19px)",
              color: MUTED,
              maxWidth: 520,
              margin: "0 auto 50px",
              lineHeight: 1.55,
            }}
          >
            Hardware to software every component engineered for safety.
          </p>
        </Reveal>

        <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: 14,
    maxWidth: 1100,
    margin: "0 auto",
    width: "100%",
  }}
>
  {[
    { title: "Secure OS", desc: "Android 14 hardened kernel, latest patches." },
    { title: "Encrypted Comms", desc: "End-to-end encryption for all transactions." },
    { title: "Tamper-Proof", desc: "Hardware security prevents physical attacks." },
    { title: "L1 Biometric", desc: "Highest UIDAI fingerprint certification." },
  ].map((s, i) => (
    <Reveal key={i} delay={i * 0.07}>
      <div
        style={{
          padding: 26,
          borderRadius: 18,
          background: "#fff",
          border: "1px solid rgba(0,0,0,0.06)",
          height: "100%",
          boxSizing: "border-box",
        }}
      >
        <h3
          style={{
            fontSize: 17,
            fontWeight: 600,
            margin: "0 0 6px",
            color: TEXT,
          }}
        >
          {s.title}
        </h3>

        <p
          style={{
            fontSize: 14,
            color: MUTED,
            lineHeight: 1.55,
            margin: 0,
          }}
        >
          {s.desc}
        </p>
      </div>
    </Reveal>
  ))}
</div>
      </section>

      {/* INDUSTRIES */}
      <section
        style={{
          width: "100%",
          padding: "120px clamp(16px, 5vw, 60px)",
          background: PAGE_BG,
        }}
      >
        <Reveal>
          <p
            style={{
              textAlign: "center",
              fontSize: 13,
              fontWeight: 600,
              color: R,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Industries
          </p>

          <h2
            style={{
              textAlign: "center",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 700,
              letterSpacing: -2,
              marginBottom: 50,
              lineHeight: 1.08,
              color: TEXT,
            }}
          >
            Built for your business.
          </h2>
        </Reveal>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
            maxWidth: 880,
            margin: "0 auto",
            width: "100%",
          }}
        >
          {[
            "🏪 Retail",
            "🍽️ Restaurants",
            "🏦 Banking",
            "🏥 Healthcare",
            "🏛️ Government",
            "📡 Telecom",
            "⛽ Fuel Stations",
            "🏢 Insurance",
            "🔗 AEPS / Micro ATM",
            "📋 KYC Centers",
          ].map((ind, i) => (
            <Reveal key={i} delay={i * 0.03}>
              <div
                style={{
                  padding: "12px 22px",
                  borderRadius: 980,
                  background: SOFT_BG,
                  border: "1px solid rgba(0,0,0,0.06)",
                  fontSize: 15,
                  fontWeight: 500,
                  cursor: "default",
                  transition: "all .2s",
                  color: TEXT,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(212,32,32,0.04)";
                  e.currentTarget.style.borderColor = "rgba(212,32,32,0.15)";
                  e.currentTarget.style.color = R;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = SOFT_BG;
                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.06)";
                  e.currentTarget.style.color = TEXT;
                }}
              >
                {ind}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          width: "100%",
          padding: "120px clamp(16px, 5vw, 60px) 100px",
          background: SOFT_BG,
          textAlign: "center",
        }}
      >
        <Reveal>
          <h2
            style={{
              fontSize: "clamp(32px, 5.5vw, 56px)",
              fontWeight: 700,
              letterSpacing: -2,
              marginBottom: 18,
              lineHeight: 1.08,
              color: TEXT,
            }}
          >
            Ready to transform
            <br />
            your business?
          </h2>

          <p
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              color: MUTED,
              maxWidth: 480,
              margin: "0 auto 36px",
              lineHeight: 1.5,
            }}
          >
            Chat with our assistant or reach out to our team.
          </p>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => setChatOpen(true)}
              style={{
                padding: "15px 36px",
                borderRadius: 980,
                border: "none",
                background: "#1d1d1f",
                color: "#fff",
                fontWeight: 600,
                fontSize: 16,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              💬 Start Conversation
            </button>

            <button
              style={{
                padding: "15px 36px",
                borderRadius: 980,
                border: "1.5px solid #d2d2d7",
                background: "#fff",
                color: TEXT,
                fontWeight: 600,
                fontSize: 16,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              📧 Contact Sales
            </button>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          width: "100%",
          padding: "36px clamp(16px, 5vw, 60px)",
          borderTop: "0.5px solid rgba(0,0,0,0.09)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          background: PAGE_BG,
        }}
      >
        <div style={{ fontSize: 12, color: "#6b7280" }}>© 2026 LeoPOS. All rights reserved.</div>

        <div style={{ display: "flex", gap: 20, fontSize: 12, color: "#6b7280" }}>
          <span style={{ cursor: "pointer" }}>Privacy</span>
          <span style={{ cursor: "pointer" }}>Terms</span>
          <span style={{ cursor: "pointer" }}>Support</span>
        </div>
      </footer>

      {/* FAB */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: "2px solid #e0e0e0",
            background: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            zIndex: 1000,
            transition: "transform .2s",
            fontSize: 26,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          🤖
        </button>
      )}

      {/* CHAT */}
      {chatOpen && (
  <div
    style={{
      position: "fixed",
      bottom: 16,
      right: 16,
      width: "min(400px, calc(100vw - 24px))",
      height: "min(600px, calc(100vh - 32px))",
      borderRadius: 20,
      background: "#fff",
      border: "1px solid rgba(0,0,0,0.1)",
      zIndex: 1001,
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      boxShadow: "0 20px 60px rgba(0,0,0,0.12), 0 0 0 0.5px rgba(0,0,0,0.05)",
    }}
  >
    {/* Header */}
    <div
      style={{
        padding: "14px 18px",
        borderBottom: "0.5px solid rgba(0,0,0,0.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexShrink: 0,
        background: "#fafafa",
      }}
    >
<div style={{ display: "flex", alignItems: "center", gap: 10 }}>
  <BotIcon size={32} />
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 3,
      lineHeight: 1.1,
    }}
  >
    <div
      style={{
        fontWeight: 600,
        fontSize: 14,
        color: TEXT,
        margin: 0,
      }}
    >
      LeoPOS Bio
    </div>

    <div
      style={{
        fontSize: 11,
        color: "#34c759",
        display: "flex",
        alignItems: "center",
        gap: 4,
        margin: 0,
        lineHeight: 1,
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: "#34c759",
          display: "inline-block",
        }}
      />
      Online
    </div>
  </div>
</div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button
          onClick={() => {
            setAutoSpeak((prev) => {
              const next = !prev;
              if (next) {
                lastAutoSpokenIdRef.current = latestBotMessage?.id ?? null;
              } else {
                stopSpeak();
              }
              return next;
            });
          }}
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            border: autoSpeak ? `1px solid ${R}` : "1px solid rgba(0,0,0,0.08)",
            background: autoSpeak ? "rgba(212,32,32,0.08)" : "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          title={autoSpeak ? "Auto-read replies is on" : "Auto-read replies is off"}
        >
          {autoSpeak ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill={R}>
              <path d="M11 5 6 9H2v6h4l5 4z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" stroke={R} strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#86868b"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
        </button>

        <button
          onClick={() => setChatOpen(false)}
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            border: "1px solid rgba(0,0,0,0.08)",
            background: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#86868b" strokeWidth="2.2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>

    {/* Messages */}
<div
  style={{
    flex: 1,
    overflowY: "auto",
    padding: "14px 14px 6px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  }}
>
  {msgs.map((m) => (
    <div
      key={m.id}
      style={{
        display: "flex",
        width: "100%",
        justifyContent: m.role === "user" ? "flex-end" : "flex-start",
      }}
    >
      {m.role === "bot" && (
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 8,
            maxWidth: "85%",
            marginRight: "auto",
          }}
        >
          <BotIcon size={26} />
          <div>
            <div
              style={{
                padding: "10px 14px",
                borderRadius: "4px 16px 16px 16px",
                background: "#f0f0f0",
                color: TEXT,
                fontSize: 13,
                lineHeight: 1.6,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                textAlign: "left",
              }}
            >
              {m.text}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginTop: 3,
                paddingLeft: 2,
              }}
            >
              <span style={{ fontSize: 10, color: "#86868b" }}>
                {fmtTime(m.time)}
              </span>

              <button
                onClick={() => {
                  if (speakId === m.id && isSpeaking) stopSpeak();
                  else {
                    setSpeakId(m.id);
                    speak(m.text, m.lang, m.id);
                  }
                }}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 2,
                  display: "flex",
                }}
              >
                {speakId === m.id && isSpeaking ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill={R}>
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#86868b"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {m.role === "user" && (
        <div
          style={{
            maxWidth: "78%",
            marginLeft: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              padding: "10px 14px",
              borderRadius: "16px 16px 4px 16px",
              background: R,
              color: "#fff",
              fontSize: 13,
              lineHeight: 1.55,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              fontWeight: 500,
              minWidth: 110,
              textAlign: "left",
            }}
          >
            {m.text}
          </div>

          <div
            style={{
              textAlign: "right",
              marginTop: 3,
              paddingRight: 2,
            }}
          >
            <span style={{ fontSize: 10, color: "#86868b" }}>
              {fmtTime(m.time)}
            </span>
          </div>
        </div>
      )}
    </div>
  ))}

  {typing && (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 8,
        width: "100%",
        justifyContent: "flex-start",
      }}
    >
      <BotIcon size={26} />
      <div
        style={{
          padding: "12px 18px",
          borderRadius: "4px 16px 16px 16px",
          background: "#f0f0f0",
        }}
      >
        <div style={{ display: "flex", gap: 5 }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: R,
                opacity: 0.35,
                animation: `bDot 1.2s ease ${i * 0.15}s infinite`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )}

  {!touched && msgs.length > 0 && !typing && (
    <div style={{ paddingLeft: 34, paddingTop: 4 }}>
      <div
        style={{
          fontSize: 10,
          color: "#86868b",
          marginBottom: 6,
          fontWeight: 500,
        }}
      >
        Try asking:
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
        {chips.map((c, i) => (
          <button
            key={i}
            onClick={() => send(c)}
            style={{
              padding: "5px 12px",
              borderRadius: 980,
              fontSize: 11,
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "inherit",
              background: "rgba(212,32,32,0.04)",
              border: "1px solid rgba(212,32,32,0.12)",
              color: R,
              transition: "all .15s",
            }}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )}

  <div ref={endRef} />
</div>
    {/* Input */}
    <div
      style={{
        padding: "10px 14px 14px",
        borderTop: "0.5px solid rgba(0,0,0,0.08)",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
        {[
          { label: "English", value: "en-IN" },
          { label: "हिंदी", value: "hi-IN" },
          { label: "मराठी", value: "mr-IN" },
        ].map((lang) => (
          <button
            key={lang.value}
            onClick={() => setMicLang(lang.value)}
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              border: micLang === lang.value ? `1px solid ${R}` : "1px solid rgba(0,0,0,0.08)",
              background: micLang === lang.value ? "rgba(212,32,32,0.08)" : "#fff",
              color: micLang === lang.value ? R : TEXT,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {lang.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            background: SOFT_BG,
            borderRadius: 980,
            border: "1px solid rgba(0,0,0,0.08)",
            padding: "0 4px 0 16px",
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(input)}
            placeholder="Type or use the mic..."
            style={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              color: TEXT,
              fontSize: 13,
              padding: "11px 0",
              fontFamily: "inherit",
            }}
          />

          <button
            onClick={() => send(input)}
            disabled={!input.trim()}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "none",
              background: input.trim() ? R : "transparent",
              cursor: input.trim() ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all .15s",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke={input.trim() ? "#fff" : "#aaa"}
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>

        <button
          onClick={isListening ? stopListen : startListen}
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            cursor: "pointer",
            flexShrink: 0,
            border: isListening ? `2px solid ${R}` : "1px solid rgba(0,0,0,0.08)",
            background: isListening ? "rgba(212,32,32,0.06)" : SOFT_BG,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all .2s",
            position: "relative",
          }}
          title={isListening ? "Stop listening" : "Start listening"}
        >
          {isListening && (
            <div
              style={{
                position: "absolute",
                inset: -6,
                borderRadius: "50%",
                border: "2px solid rgba(212,32,32,0.18)",
                animation: "pulse 1.4s ease infinite",
              }}
            />
          )}

          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isListening ? R : "#86868b"}
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="23" />
            <line x1="8" y1="23" x2="16" y2="23" />
          </svg>
        </button>
      </div>

      {isListening && (
        <div style={{ textAlign: "center", marginTop: 6, fontSize: 11, color: R, fontWeight: 500 }}>
          Listening... speak now
        </div>
      )}
    </div>
  </div>
)}

      <style>{`
        @keyframes pulse {
          0%,100% { opacity:.4; transform:scale(1); }
          50% { opacity:0; transform:scale(1.3); }
        }

        @keyframes bDot {
          0%,100% { opacity:.2; transform:translateY(0); }
          50% { opacity:.85; transform:translateY(-4px); }
        }

        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }

        html,
        body,
        #root {
          margin: 0;
          padding: 0;
          width: 100%;
          max-width: 100%;
          min-height: 100%;
          overflow-x: hidden;
          background: #ffffff;
          color: #1d1d1f;
        }

        body {
          font-family: -apple-system, 'SF Pro Display', 'Helvetica Neue', Helvetica, sans-serif;
        }

        section,
        nav,
        footer {
          width: 100%;
        }

        h1, h2, h3, h4, h5, h6 {
          color: #1d1d1f;
        }

        p, span, div, a, button, input {
          color: inherit;
        }

        ::-webkit-scrollbar {
          width: 4px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.1);
          border-radius: 4px;
        }

        input::placeholder {
          color: #86868b;
        }
      `}</style>
    </div>
  );
}