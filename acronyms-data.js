// AUTO-GENERATED from Acronyms.json by build_data.py - do not edit directly
window.ACRONYM_DATA = {
  "1.2 - The CIA Triad": {
    "domain": "1.0 - General Security Concepts",
    "page": "2",
    "cards": [
      {
        "id": "ac-0001",
        "q": "CIA",
        "a": "Confidentiality, Integrity, Availability",
        "detail": "The fundamentals of security. Confidentiality prevents unauthorized disclosure, integrity means data can't be modified without detection, and availability means systems are up and running for authorized users.",
        "page": "2"
      }
    ]
  },
  "1.2 - Authentication, Authorization, and Accounting": {
    "domain": "1.0 - General Security Concepts",
    "page": "4",
    "cards": [
      {
        "id": "ac-0002",
        "q": "AAA",
        "a": "Authentication, Authorization, and Accounting",
        "detail": "A framework (with identification) for proving who you are, deciding what access you get, and tracking the resources you use - login time, data sent and received, logout time.",
        "page": "4"
      }
    ]
  },
  "1.2 - Zero Trust": {
    "domain": "1.0 - General Security Concepts",
    "page": "5-6",
    "cards": [
      {
        "id": "ac-0003",
        "q": "PEP",
        "a": "Policy Enforcement Point",
        "detail": "The zero trust gatekeeper in the data plane. It allows, monitors, and terminates connections between subjects and enterprise resources. Plane: data plane (zero trust).",
        "page": "5"
      },
      {
        "id": "ac-0004",
        "q": "PDP",
        "a": "Policy Decision Point",
        "detail": "The zero trust process for making an authentication decision, made up of the Policy Engine (grant, deny, revoke) and the Policy Administrator (tells the PEP). Plane: control plane (zero trust).",
        "page": "6"
      }
    ]
  },
  "1.2 - Physical Security": {
    "domain": "1.0 - General Security Concepts",
    "page": "7",
    "cards": [
      {
        "id": "ac-0005",
        "q": "CCTV",
        "a": "Closed circuit television",
        "detail": "Video surveillance that can replace physical guards. Features like motion recognition and object detection (license plates, faces) matter; cameras are networked and recorded over time.",
        "page": "7"
      }
    ]
  },
  "1.4 - Public Key Infrastructure": {
    "domain": "1.0 - General Security Concepts",
    "page": "10",
    "cards": [
      {
        "id": "ac-0006",
        "q": "PKI",
        "a": "Public Key Infrastructure",
        "detail": "The policies, procedures, hardware, software, and people used to create, distribute, manage, store, and revoke digital certificates - binding public keys to people or devices through a CA.",
        "page": "10"
      }
    ]
  },
  "1.4 - Encrypting Data": {
    "domain": "1.0 - General Security Concepts",
    "page": "11",
    "cards": [
      {
        "id": "ac-0007",
        "q": "EFS",
        "a": "Encrypting File System",
        "detail": "Windows file-level encryption that protects individual files on a storage device (data at rest).",
        "page": "11"
      }
    ]
  },
  "1.4 - Encryption Technologies": {
    "domain": "1.0 - General Security Concepts",
    "page": "12",
    "cards": [
      {
        "id": "ac-0008",
        "q": "TPM",
        "a": "Trusted Platform Module",
        "detail": "Cryptographic hardware on a device - a crypto processor, random number and key generators, keys burned in during manufacturing, and secure storage for things like BitLocker keys.",
        "page": "12"
      },
      {
        "id": "ac-0009",
        "q": "HSM",
        "a": "Hardware Security Module",
        "detail": "High-end cryptographic hardware (plug-in card or separate device) for large environments. It securely stores thousands of keys, backs them up, and offloads crypto work with accelerators.",
        "page": "12"
      }
    ]
  },
  "1.4 - Certificates": {
    "domain": "1.0 - General Security Concepts",
    "page": "16-17",
    "cards": [
      {
        "id": "ac-0010",
        "q": "CA",
        "a": "Certificate Authority",
        "detail": "A trusted third party that digitally signs certificates. You trust the CA, therefore you trust the website. Organizations can also run their own private CA.",
        "page": "16"
      },
      {
        "id": "ac-0011",
        "q": "CSR",
        "a": "Certificate signing request",
        "detail": "You create a key pair and send the public key (with identifying info) to the CA to be signed. The CA validates the request, signs the certificate, and returns it.",
        "page": "16"
      },
      {
        "id": "ac-0012",
        "q": "SAN",
        "a": "Subject Alternative Name / Storage Area Network",
        "detail": "An X.509 certificate extension that lists additional identification information, allowing one certificate to support many different domains. Also: Storage Area Network - a high-speed network that provides block-level storage to servers, commonly used in enterprise data centers.",
        "page": "16"
      },
      {
        "id": "ac-0013",
        "q": "CRL",
        "a": "Certificate Revocation List",
        "detail": "A list of revoked certificates maintained by the CA. It can contain many revocations in a large file.",
        "page": "16"
      },
      {
        "id": "ac-0014",
        "q": "OCSP",
        "a": "Online Certificate Status Protocol",
        "detail": "Lets a browser check certificate revocation by asking an OCSP responder, usually over HTTP - more efficient than downloading a CRL. OCSP stapling puts the status in the TLS handshake.",
        "page": "17"
      }
    ]
  },
  "2.1 - Threat Actors": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "18-19",
    "cards": [
      {
        "id": "ac-0015",
        "q": "APT",
        "a": "Advanced Persistent Threat",
        "detail": "A threat actor, commonly a nation state, with constant attacks, massive resources, and the highest sophistication.",
        "page": "18"
      }
    ]
  },
  "2.2 - Common Threat Vectors": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "19-20",
    "cards": [
      {
        "id": "ac-0016",
        "q": "SVG",
        "a": "Scalable Vector Graphic",
        "detail": "An image format described in XML. It can carry HTML injection or JavaScript attack code, so browsers must provide input validation.",
        "page": "19"
      },
      {
        "id": "ac-0017",
        "q": "XML",
        "a": "Extensible Markup Language",
        "detail": "A markup language used to describe data - for example, SVG images are described in XML. It's also an injectable data type.",
        "page": "19"
      },
      {
        "id": "ac-0018",
        "q": "MSP",
        "a": "Managed service provider",
        "detail": "A provider that accesses many different customer networks from one location - a supply chain vector for attackers.",
        "page": "20"
      }
    ]
  },
  "2.3 - Memory Injections": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "22",
    "cards": [
      {
        "id": "ac-0019",
        "q": "DLL",
        "a": "Dynamic Link Library",
        "detail": "A Windows library containing code and data that many applications can use. In DLL injection, attackers inject the path to a malicious DLL so it runs inside a target process.",
        "page": "22"
      }
    ]
  },
  "2.3 - Race Conditions": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "23",
    "cards": [
      {
        "id": "ac-0020",
        "q": "TOCTOU",
        "a": "Time-of-check to time-of-use",
        "detail": "A race condition attack where something changes between when the system checks a value and when it uses the result of that check.",
        "page": "23"
      }
    ]
  },
  "2.3 - SQL Injection": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "25",
    "cards": [
      {
        "id": "ac-0021",
        "q": "SQL",
        "a": "Structured Query Language",
        "detail": "The most common relational database management system language.",
        "page": "25"
      },
      {
        "id": "ac-0022",
        "q": "SQLi",
        "a": "SQL injection",
        "detail": "Putting your own SQL requests into an existing application, often through a web form or field - possibly viewing or deleting all database information.",
        "page": "25"
      }
    ]
  },
  "2.3 - Cross-site Scripting": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "25-26",
    "cards": [
      {
        "id": "ac-0023",
        "q": "XSS",
        "a": "Cross-site scripting",
        "detail": "A common web app attack that uses the trust a user has for a site, usually with JavaScript. Reflected XSS uses a malicious link; stored XSS saves the payload for every viewer.",
        "page": "25"
      },
      {
        "id": "ac-0024",
        "q": "CSS",
        "a": "Cascading Style Sheets",
        "detail": "Something entirely different from cross-site scripting - which is why cross-site scripting is abbreviated XSS instead.",
        "page": "25"
      }
    ]
  },
  "2.3 - Hardware Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "26",
    "cards": [
      {
        "id": "ac-0025",
        "q": "EOL",
        "a": "End of life",
        "detail": "The manufacturer stops selling a product but may continue supporting it with security patches and updates.",
        "page": "26"
      },
      {
        "id": "ac-0026",
        "q": "EOSL",
        "a": "End of service life",
        "detail": "The manufacturer stops selling a product and support is no longer available - no ongoing security patches or updates (a premium support option may exist).",
        "page": "26"
      }
    ]
  },
  "2.3 - Zero-day Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "29",
    "cards": [
      {
        "id": "ac-0027",
        "q": "CVE",
        "a": "Common Vulnerabilities and Exposures",
        "detail": "A public list of known vulnerabilities (cve.mitre.org) that vulnerability scanners and the National Vulnerability Database cross-reference.",
        "page": "29"
      }
    ]
  },
  "2.4 - Physical Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "32",
    "cards": [
      {
        "id": "ac-0028",
        "q": "HVAC",
        "a": "Heating, Ventilation, and Air Conditioning",
        "detail": "Environmental controls a data center depends on for cooling and humidity - a target of environmental attacks.",
        "page": "32"
      }
    ]
  },
  "2.4 - Denial of Service": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "33",
    "cards": [
      {
        "id": "ac-0029",
        "q": "DoS",
        "a": "Denial of Service",
        "detail": "Forcing a service to fail by overloading it or exploiting a design failure or vulnerability. It can also be a smokescreen for another exploit.",
        "page": "33"
      },
      {
        "id": "ac-0030",
        "q": "DDoS",
        "a": "Distributed Denial of Service",
        "detail": "Launching an army of computers (usually a botnet) to bring down a service by using all its bandwidth or resources. Reflection and amplification make it bigger.",
        "page": "33"
      }
    ]
  },
  "2.4 - Wireless Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "34",
    "cards": [
      {
        "id": "ac-0031",
        "q": "RF",
        "a": "Radio frequency",
        "detail": "RF jamming is a wireless denial of service that transmits interfering signals to decrease the signal-to-noise ratio at the receiver.",
        "page": "34"
      }
    ]
  },
  "2.4 - Application Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "36-37",
    "cards": [
      {
        "id": "ac-0032",
        "q": "CSRF",
        "a": "Cross-site request forgery",
        "detail": "Also XSRF or 'sea surf.' It takes advantage of the trust a web application has for the user, making requests without the user's consent. Prevented with anti-forgery tokens.",
        "page": "37"
      },
      {
        "id": "ac-0033",
        "q": "DEP",
        "a": "Data Execution Prevention",
        "detail": "A privilege escalation mitigation where only data in executable areas can run.",
        "page": "37"
      }
    ]
  },
  "2.4 - Cryptographic Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "38",
    "cards": [
      {
        "id": "ac-0034",
        "q": "MD5",
        "a": "Message Digest Algorithm 5",
        "detail": "A hash algorithm published in 1992 with collisions identified in 1996 - don't use it for anything important. Researchers used MD5 collisions to fake a CA certificate in 2008.",
        "page": "38"
      },
      {
        "id": "ac-0035",
        "q": "POODLE",
        "a": "Padding Oracle On Downgraded Legacy Encryption",
        "detail": "A 2014 on-path downgrade attack that forced clients to fall back to SSL 3.0. Because of it, modern browsers won't fall back to SSL 3.0.",
        "page": "38"
      }
    ]
  },
  "2.4 - Indicators of Compromise": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "39-40",
    "cards": [
      {
        "id": "ac-0036",
        "q": "IOC",
        "a": "Indicator of compromise",
        "detail": "An event that indicates an intrusion with high confidence - e.g., unusual network activity, changed file hashes, impossible travel, missing logs.",
        "page": "39"
      }
    ]
  },
  "2.5 - Segmentation and Access Control": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "40",
    "cards": [
      {
        "id": "ac-0037",
        "q": "ACL",
        "a": "Access control list",
        "detail": "A list of permissions that allows or disallows traffic or access based on source/destination IP, port, time of day, application, or user.",
        "page": "40"
      }
    ]
  },
  "2.5 - Mitigation Techniques": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "41",
    "cards": [
      {
        "id": "ac-0038",
        "q": "FDE",
        "a": "Full disk encryption",
        "detail": "Encrypting everything on the drive - e.g., BitLocker or FileVault.",
        "page": "41"
      },
      {
        "id": "ac-0039",
        "q": "EDR",
        "a": "Endpoint Detection and Response",
        "detail": "Endpoint protection with a lightweight agent that detects threats using behavioral analysis, machine learning, and process monitoring, then investigates and responds automatically.",
        "page": "41"
      }
    ]
  },
  "2.5 - Hardening Techniques": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "41-42",
    "cards": [
      {
        "id": "ac-0040",
        "q": "HIPS",
        "a": "Host-based Intrusion Prevention System",
        "detail": "Endpoint software that recognizes and blocks known attacks using signatures, heuristics, and behavior - e.g., buffer overflows, registry updates, writing to the Windows folder.",
        "page": "42"
      }
    ]
  },
  "3.1 - Cloud Infrastructures": {
    "domain": "3.0 - Security Architecture",
    "page": "42-43",
    "cards": [
      {
        "id": "ac-0041",
        "q": "FaaS",
        "a": "Function as a Service",
        "detail": "Serverless architecture - apps are separated into individual, autonomous functions in stateless containers, and the OS is managed by a third party.",
        "page": "43"
      },
      {
        "id": "ac-0042",
        "q": "API",
        "a": "Application Programming Interface",
        "detail": "The 'glue' that lets microservices work together as an application. Automation also uses APIs to talk to cloud services, firewalls, and operating systems. Plane: management plane (SDN) - an API is one way to configure and manage a device, along with SSH and a browser.",
        "page": "43"
      }
    ]
  },
  "3.1 - Network Infrastructure Concepts": {
    "domain": "3.0 - Security Architecture",
    "page": "44",
    "cards": [
      {
        "id": "ac-0043",
        "q": "VLAN",
        "a": "Virtual Local Area Network",
        "detail": "Logical (not physical) network segmentation. Devices in different VLANs can't communicate without a Layer 3 device / router.",
        "page": "44"
      },
      {
        "id": "ac-0044",
        "q": "SDN",
        "a": "Software Defined Networking",
        "detail": "Splitting a network device's functions into separate logical units - data, control, and management planes. Perfectly built for the cloud. Plane: all three - data, control, and management.",
        "page": "44"
      }
    ]
  },
  "3.1 - Other Infrastructure Concepts": {
    "domain": "3.0 - Security Architecture",
    "page": "44-45",
    "cards": [
      {
        "id": "ac-0045",
        "q": "IoT",
        "a": "Internet of Things",
        "detail": "Sensors, smart devices, wearables, and facility automation. A common weakness is weak defaults - IoT manufacturers are not security professionals.",
        "page": "44"
      },
      {
        "id": "ac-0046",
        "q": "SCADA",
        "a": "Supervisory Control and Data Acquisition",
        "detail": "A large-scale, multi-site industrial control system where a PC manages equipment like power generation and manufacturing. Requires extensive segmentation.",
        "page": "45"
      },
      {
        "id": "ac-0047",
        "q": "ICS",
        "a": "Industrial Control Systems",
        "detail": "Systems that control industrial equipment; SCADA is a large-scale, multi-site ICS.",
        "page": "45"
      },
      {
        "id": "ac-0048",
        "q": "RTOS",
        "a": "Real-Time Operating System",
        "detail": "An OS with a deterministic processing schedule - no time to wait for other processes. Used in industrial equipment, automobiles, and military environments.",
        "page": "45"
      },
      {
        "id": "ac-0049",
        "q": "HA",
        "a": "High availability",
        "detail": "Always on, always available - possibly many components working together (active/active). Higher availability almost always means higher costs.",
        "page": "45"
      }
    ]
  },
  "3.2 - Intrusion Prevention": {
    "domain": "3.0 - Security Architecture",
    "page": "48",
    "cards": [
      {
        "id": "ac-0050",
        "q": "IPS",
        "a": "Intrusion Prevention System",
        "detail": "Watches network traffic and stops exploits before they get into the network. Commonly connected inline (active monitoring).",
        "page": "48"
      },
      {
        "id": "ac-0051",
        "q": "IDS",
        "a": "Intrusion Detection System",
        "detail": "Watches network traffic and sends an alarm or alert. Commonly passive, examining a copy of the traffic, so it can't block in real time.",
        "page": "48"
      }
    ]
  },
  "3.2 - Port Security": {
    "domain": "3.0 - Security Architecture",
    "page": "50",
    "cards": [
      {
        "id": "ac-0052",
        "q": "EAP",
        "a": "Extensible Authentication Protocol",
        "detail": "An authentication framework with many RFC-based methods. It integrates with 802.1X to prevent network access until authentication succeeds.",
        "page": "50"
      },
      {
        "id": "ac-0053",
        "q": "NAC",
        "a": "Network Access Control",
        "detail": "IEEE 802.1X is port-based NAC - you don't get access to the network until you authenticate.",
        "page": "50"
      }
    ]
  },
  "3.2 - Firewall Types": {
    "domain": "3.0 - Security Architecture",
    "page": "50-51",
    "cards": [
      {
        "id": "ac-0054",
        "q": "NAT",
        "a": "Network Address Translation",
        "detail": "A firewall/router function that translates addresses at the network edge. It's one of the simplest 'proxies' - a network-level proxy. Plane: data plane - the translation happens in the data plane, while the control plane manages the NAT tables.",
        "page": "50"
      },
      {
        "id": "ac-0055",
        "q": "UTM",
        "a": "Unified Threat Management",
        "detail": "An all-in-one security appliance - URL filter, content and malware inspection, spam filter, router/switch, firewall, IDS/IPS, bandwidth shaper, and VPN endpoint.",
        "page": "51"
      },
      {
        "id": "ac-0056",
        "q": "NGFW",
        "a": "Next-generation firewall",
        "detail": "A layer 7 (application) firewall that analyzes all data in every packet - also called an application layer gateway, stateful multilayer inspection, or deep packet inspection.",
        "page": "51"
      },
      {
        "id": "ac-0057",
        "q": "WAF",
        "a": "Web application firewall",
        "detail": "Applies rules to HTTP/HTTPS conversations and allows or denies based on expected input - e.g., blocking SQL injection.",
        "page": "51"
      },
      {
        "id": "ac-0058",
        "q": "PCI DSS",
        "a": "Payment Card Industry Data Security Standard",
        "detail": "The security standard for card data. WAFs are a major focus, segmentation is mandated, and it requires annual risk assessments.",
        "page": "51"
      }
    ]
  },
  "3.2 - Secure Communication": {
    "domain": "3.0 - Security Architecture",
    "page": "51-52",
    "cards": [
      {
        "id": "ac-0059",
        "q": "VPN",
        "a": "Virtual Private Network",
        "detail": "Encrypted (private) data traversing a public network. SSL/TLS VPNs are used for user access; IPsec tunnels for site-to-site.",
        "page": "51"
      },
      {
        "id": "ac-0060",
        "q": "SSL",
        "a": "Secure Sockets Layer",
        "detail": "SSL/TLS VPNs use the common SSL/TLS protocol on tcp/443, with almost no firewall issues, from a browser or light client.",
        "page": "51"
      },
      {
        "id": "ac-0061",
        "q": "SD-WAN",
        "a": "Software Defined Networking in a Wide Area Network",
        "detail": "A WAN built for the cloud - cloud apps communicate directly to the cloud without hopping through a central point. It doesn't adequately address security.",
        "page": "51"
      },
      {
        "id": "ac-0062",
        "q": "SASE",
        "a": "Secure Access Service Edge",
        "detail": "A 'next generation' VPN with security technologies in the cloud and SASE clients on all devices - a complete network and security solution.",
        "page": "51"
      }
    ]
  },
  "3.3 - Data Types and Classifications": {
    "domain": "3.0 - Security Architecture",
    "page": "53",
    "cards": [
      {
        "id": "ac-0063",
        "q": "PII",
        "a": "Personally Identifiable Information",
        "detail": "Data that can be used to identify an individual - name, date of birth, mother's maiden name, biometric information.",
        "page": "53"
      },
      {
        "id": "ac-0064",
        "q": "PHI",
        "a": "Protected Health Information",
        "detail": "Health information associated with an individual - health status, health care records, payments for health care.",
        "page": "53"
      }
    ]
  },
  "3.3 - States of Data": {
    "domain": "3.0 - Security Architecture",
    "page": "53-54",
    "cards": [
      {
        "id": "ac-0065",
        "q": "TLS",
        "a": "Transport Layer Security",
        "detail": "Transport encryption that protects data in transit.",
        "page": "53"
      },
      {
        "id": "ac-0066",
        "q": "IPsec",
        "a": "Internet Protocol Security",
        "detail": "Transport encryption that protects data in transit, commonly used for site-to-site VPN tunnels.",
        "page": "53"
      }
    ]
  },
  "3.4 - Resiliency": {
    "domain": "3.0 - Security Architecture",
    "page": "55-56",
    "cards": [
      {
        "id": "ac-0067",
        "q": "COOP",
        "a": "Continuity of operations planning",
        "detail": "Documented, tested alternatives for when technology fails - manual transactions, paper receipts, phone calls for transaction approvals.",
        "page": "56"
      }
    ]
  },
  "3.4 - Power Resiliency": {
    "domain": "3.0 - Security Architecture",
    "page": "58",
    "cards": [
      {
        "id": "ac-0068",
        "q": "UPS",
        "a": "Uninterruptible Power Supply",
        "detail": "Short-term backup power for blackouts, brownouts, and surges. Types: offline/standby, line-interactive, on-line/double-conversion. It covers the time a generator needs to start.",
        "page": "58"
      }
    ]
  },
  "4.1 - Hardening Targets": {
    "domain": "4.0 - Security Operations",
    "page": "59-60",
    "cards": [
      {
        "id": "ac-0069",
        "q": "C2C",
        "a": "Cloud to Cloud",
        "detail": "A backup approach for cloud infrastructure - always have backups.",
        "page": "59"
      }
    ]
  },
  "4.1 - Securing Wireless and Mobile": {
    "domain": "4.0 - Security Operations",
    "page": "60-61",
    "cards": [
      {
        "id": "ac-0070",
        "q": "MDM",
        "a": "Mobile Device Management",
        "detail": "Centralized management of company- and user-owned mobile devices - set policies on apps, data, and camera, and force screen locks and PINs.",
        "page": "60"
      },
      {
        "id": "ac-0071",
        "q": "BYOD",
        "a": "Bring Your Own Device",
        "detail": "The employee owns the device but it must meet company requirements. Difficult to secure since it's both a home and work device.",
        "page": "60"
      },
      {
        "id": "ac-0072",
        "q": "COPE",
        "a": "Corporate owned, personally enabled",
        "detail": "The company buys the device for both corporate and personal use, and keeps full control - information can be deleted at any time.",
        "page": "61"
      },
      {
        "id": "ac-0073",
        "q": "CYOD",
        "a": "Choose Your Own Device",
        "detail": "Similar to COPE, but the user chooses the device.",
        "page": "61"
      },
      {
        "id": "ac-0074",
        "q": "PAN",
        "a": "Personal Area Network",
        "detail": "Bluetooth's high-speed, short-distance network connecting phones, headsets, health monitors, cars, and smartwatches.",
        "page": "61"
      }
    ]
  },
  "4.1 - Wireless Security Settings": {
    "domain": "4.0 - Security Operations",
    "page": "61-62",
    "cards": [
      {
        "id": "ac-0075",
        "q": "MIC",
        "a": "Message integrity check",
        "detail": "Verifies received wireless data is identical to the original sent data.",
        "page": "61"
      },
      {
        "id": "ac-0076",
        "q": "PSK",
        "a": "Pre-shared key",
        "detail": "A shared wireless password. WPA2 PSKs can be brute forced after capturing the hash; WPA3-Personal uses PSK with SAE.",
        "page": "61"
      },
      {
        "id": "ac-0077",
        "q": "WPA3",
        "a": "Wi-Fi Protected Access 3",
        "detail": "Introduced in 2018. Uses GCMP (AES with GMAC integrity) and SAE instead of the four-way handshake, so no hash to brute force.",
        "page": "61"
      },
      {
        "id": "ac-0078",
        "q": "GCMP",
        "a": "Galois/Counter Mode Protocol",
        "detail": "WPA3's block cipher mode - stronger than WPA2. Provides confidentiality with AES and a message integrity check with GMAC.",
        "page": "61"
      },
      {
        "id": "ac-0079",
        "q": "GMAC",
        "a": "Galois Message Authentication Code",
        "detail": "Provides the message integrity check in GCMP.",
        "page": "61"
      },
      {
        "id": "ac-0080",
        "q": "SAE",
        "a": "Simultaneous Authentication of Equals",
        "detail": "WPA3's Diffie-Hellman derived key exchange with mutual authentication (the dragonfly handshake). Everyone gets a different session key, even with the same PSK.",
        "page": "61"
      },
      {
        "id": "ac-0081",
        "q": "RADIUS",
        "a": "Remote Authentication Dial-in User Service",
        "detail": "A common AAA protocol that centralizes authentication for routers, switches, firewalls, servers, VPN, and 802.1X - not just for dial-in.",
        "page": "62"
      }
    ]
  },
  "4.1 - Application Security": {
    "domain": "4.0 - Security Operations",
    "page": "62-63",
    "cards": [
      {
        "id": "ac-0082",
        "q": "QA",
        "a": "Quality Assurance",
        "detail": "The testing process - 'testing, testing, testing' - in secure coding.",
        "page": "62"
      },
      {
        "id": "ac-0083",
        "q": "SAST",
        "a": "Static Application Security Testing",
        "detail": "Static code analyzers that find flaws like buffer overflows and database injections. Not everything can be found, and false positives must be verified.",
        "page": "63"
      },
      {
        "id": "ac-0084",
        "q": "UAC",
        "a": "User Account Control",
        "detail": "A Windows sandboxing feature - applications can't access unrelated resources.",
        "page": "63"
      }
    ]
  },
  "4.3 - Vulnerability Scanning": {
    "domain": "4.0 - Security Operations",
    "page": "64",
    "cards": [
      {
        "id": "ac-0085",
        "q": "CERT",
        "a": "Computer Emergency Response Team",
        "detail": "Carnegie Mellon's CERT publishes the Basic Fuzzing Framework (BFF).",
        "page": "64"
      },
      {
        "id": "ac-0086",
        "q": "BFF",
        "a": "Basic Fuzzing Framework",
        "detail": "CERT's fuzzing framework for sending random input to applications to find faults.",
        "page": "64"
      }
    ]
  },
  "4.3 - Threat Intelligence": {
    "domain": "4.0 - Security Operations",
    "page": "65",
    "cards": [
      {
        "id": "ac-0087",
        "q": "OSINT",
        "a": "Open-source intelligence",
        "detail": "Threat intelligence from publicly available sources - Internet discussion groups and social media, government data, and commercial data.",
        "page": "65"
      },
      {
        "id": "ac-0088",
        "q": "CTA",
        "a": "Cyber Threat Alliance",
        "detail": "An information-sharing organization. Members upload threat intelligence; CTA scores and validates it so other members can extract it.",
        "page": "65"
      }
    ]
  },
  "4.3 - Penetration Testing": {
    "domain": "4.0 - Security Operations",
    "page": "65-66",
    "cards": [
      {
        "id": "ac-0089",
        "q": "NIST",
        "a": "National Institute of Standards and Technology",
        "detail": "Publishes security guidance, such as the Technical Guide to Information Security Testing and Assessment, SP 800-61 for incident handling, and SCAP.",
        "page": "65"
      }
    ]
  },
  "4.3 - Analyzing Vulnerabilities": {
    "domain": "4.0 - Security Operations",
    "page": "66-67",
    "cards": [
      {
        "id": "ac-0090",
        "q": "CVSS",
        "a": "Common Vulnerability Scoring System",
        "detail": "Quantitative scoring of a vulnerability from 0 to 10. Scoring standards change over time (CVSS 2.0 vs 3.x).",
        "page": "66"
      }
    ]
  },
  "4.4 - Security Monitoring": {
    "domain": "4.0 - Security Operations",
    "page": "68-69",
    "cards": [
      {
        "id": "ac-0091",
        "q": "SIEM",
        "a": "Security Information and Event Management",
        "detail": "Consolidates logs from many systems to a central database for real-time alerts, long-term storage, reporting, correlation, and forensic analysis.",
        "page": "68"
      },
      {
        "id": "ac-0092",
        "q": "SEM",
        "a": "Security Information and Event Manager",
        "detail": "Another name used for a SIEM - it consolidates many different logs into a central database.",
        "page": "68"
      }
    ]
  },
  "4.4 - Security Tools": {
    "domain": "4.0 - Security Operations",
    "page": "69-70",
    "cards": [
      {
        "id": "ac-0093",
        "q": "SCAP",
        "a": "Security Content Automation Protocol",
        "detail": "A NIST-managed standard that lets different security tools identify and act on the same criteria - validating configurations, confirming patches, and enabling automation.",
        "page": "69"
      },
      {
        "id": "ac-0094",
        "q": "CIS",
        "a": "Center for Internet Security",
        "detail": "Publishes popular security benchmarks - best-practice minimum settings for OSes, cloud providers, mobile devices, and more.",
        "page": "69"
      },
      {
        "id": "ac-0095",
        "q": "DLP",
        "a": "Data Loss Prevention",
        "detail": "Stops sensitive data (SSNs, card numbers, medical records) from leaking - on endpoints (in use), the network (in motion), servers (at rest), email, and cloud.",
        "page": "70"
      },
      {
        "id": "ac-0096",
        "q": "SNMP",
        "a": "Simple Network Management Protocol",
        "detail": "Polls devices for statistics over udp/161 to build historical graphs. SNMP traps send threshold alerts over udp/162.",
        "page": "70"
      },
      {
        "id": "ac-0097",
        "q": "MIB",
        "a": "Management Information Base",
        "detail": "The SNMP database of data, which contains OIDs.",
        "page": "70"
      },
      {
        "id": "ac-0098",
        "q": "OID",
        "a": "Object Identifier",
        "detail": "An entry in the SNMP MIB.",
        "page": "70"
      }
    ]
  },
  "4.5 - Web Filtering": {
    "domain": "4.0 - Security Operations",
    "page": "71-72",
    "cards": [
      {
        "id": "ac-0099",
        "q": "URL",
        "a": "Uniform Resource Locator",
        "detail": "A web address. URL scanning allows or restricts access by specific URL or category using allow and block lists.",
        "page": "71"
      },
      {
        "id": "ac-0100",
        "q": "URI",
        "a": "Uniform Resource Identifier",
        "detail": "Another name for a URL in URL scanning and filtering.",
        "page": "71"
      }
    ]
  },
  "4.5 - Operating System Security": {
    "domain": "4.0 - Security Operations",
    "page": "72",
    "cards": [
      {
        "id": "ac-0101",
        "q": "SELinux",
        "a": "Security-Enhanced Linux",
        "detail": "Open-source security patches for the Linux kernel that add mandatory access control, limiting application access so a breach has limited scope.",
        "page": "72"
      }
    ]
  },
  "4.5 - Email Security": {
    "domain": "4.0 - Security Operations",
    "page": "73",
    "cards": [
      {
        "id": "ac-0102",
        "q": "SPF",
        "a": "Sender Policy Framework",
        "detail": "A DNS TXT record listing all servers authorized to send email for a domain, so receivers can check mail came from an authorized host.",
        "page": "73"
      },
      {
        "id": "ac-0103",
        "q": "DKIM",
        "a": "Domain Keys Identified Mail",
        "detail": "The mail server digitally signs all outgoing mail; receivers validate it with the public key in the DKIM DNS TXT record.",
        "page": "73"
      },
      {
        "id": "ac-0104",
        "q": "DMARC",
        "a": "Domain-based Message Authentication, Reporting, and Conformance",
        "detail": "An extension of SPF and DKIM. The domain owner's DNS policy tells receivers to accept, send to spam, or reject failing mail, and compliance reports are sent back.",
        "page": "73"
      }
    ]
  },
  "4.5 - Monitoring Data": {
    "domain": "4.0 - Security Operations",
    "page": "73-74",
    "cards": [
      {
        "id": "ac-0105",
        "q": "FIM",
        "a": "File Integrity Monitoring",
        "detail": "Monitors important OS and application files that should never change and identifies when changes occur - e.g., SFC on Windows, Tripwire on Linux.",
        "page": "73"
      },
      {
        "id": "ac-0106",
        "q": "SFC",
        "a": "System File Checker",
        "detail": "The Windows file integrity monitoring tool.",
        "page": "73"
      }
    ]
  },
  "4.5 - Endpoint Security": {
    "domain": "4.0 - Security Operations",
    "page": "74-75",
    "cards": [
      {
        "id": "ac-0107",
        "q": "XDR",
        "a": "Extended Detection and Response",
        "detail": "An evolution of EDR that adds network-based detection and correlates endpoint, network, and cloud data - often with user behavior analytics.",
        "page": "75"
      }
    ]
  },
  "4.6 - Identity and Access Management": {
    "domain": "4.0 - Security Operations",
    "page": "75-76",
    "cards": [
      {
        "id": "ac-0108",
        "q": "IAM",
        "a": "Identity and Access Management",
        "detail": "Giving the right permissions to the right people at the right time - identity lifecycle, access control, authentication and authorization, and identity governance.",
        "page": "75"
      },
      {
        "id": "ac-0109",
        "q": "SSO",
        "a": "Single sign-on",
        "detail": "Provide credentials one time to access all available or assigned resources. Usually limited by time, and the infrastructure must support it.",
        "page": "75"
      },
      {
        "id": "ac-0110",
        "q": "LDAP",
        "a": "Lightweight Directory Access Protocol",
        "detail": "The protocol for reading and writing directories over an IP network - used to query and update an X.500 directory like Active Directory.",
        "page": "76"
      },
      {
        "id": "ac-0111",
        "q": "ITU",
        "a": "International Telecommunications Union",
        "detail": "Wrote the X.500 directory specification.",
        "page": "76"
      },
      {
        "id": "ac-0112",
        "q": "SAML",
        "a": "Security Assertion Markup Language",
        "detail": "An open standard for authentication and authorization through a third party. Its largest roadblock: it wasn't originally designed for mobile apps.",
        "page": "76"
      }
    ]
  },
  "4.6 - Access Controls": {
    "domain": "4.0 - Security Operations",
    "page": "77",
    "cards": [
      {
        "id": "ac-0113",
        "q": "MAC",
        "a": "Mandatory Access Control / Media Access Control",
        "detail": "The OS limits operations based on security clearance labels (confidential, secret, top secret). The administrator decides; users can't change it. Also: Media Access Control - the data-link layer addressing used by Ethernet and Wi-Fi devices, commonly used for local network delivery, device identification, and filtering.",
        "page": "77"
      },
      {
        "id": "ac-0114",
        "q": "DAC",
        "a": "Discretionary Access Control",
        "detail": "Used in most OSes - the owner controls who has access. Very flexible but very weak security.",
        "page": "77"
      },
      {
        "id": "ac-0115",
        "q": "RBAC",
        "a": "Role-based access control",
        "detail": "Access based on your role in the organization (manager, team lead). Rights are gained implicitly; Windows uses Groups.",
        "page": "77"
      },
      {
        "id": "ac-0116",
        "q": "ABAC",
        "a": "Attribute-based access control",
        "detail": "A context-aware 'next generation' model combining many parameters - resource, IP address, time of day, desired action, relationship to the data.",
        "page": "77"
      }
    ]
  },
  "4.6 - Multifactor Authentication": {
    "domain": "4.0 - Security Operations",
    "page": "78",
    "cards": [
      {
        "id": "ac-0117",
        "q": "MFA",
        "a": "Multifactor authentication",
        "detail": "Proving who you are with different factors - something you know, have, are, and somewhere you are. It's why a cloned RFID badge alone isn't enough.",
        "page": "78"
      },
      {
        "id": "ac-0118",
        "q": "PIN",
        "a": "Personal identification number",
        "detail": "A 'something you know' factor, not typically contained anywhere on a smart card or ATM card.",
        "page": "78"
      }
    ]
  },
  "4.8 - Digital Forensics": {
    "domain": "4.0 - Security Operations",
    "page": "82",
    "cards": [
      {
        "id": "ac-0119",
        "q": "ESI",
        "a": "Electronically stored information",
        "detail": "Data preserved in a separate repository during a legal hold, with unique workflow and retention requirements.",
        "page": "82"
      }
    ]
  },
  "5.1 - Security Policies": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "84-85",
    "cards": [
      {
        "id": "ac-0120",
        "q": "AUP",
        "a": "Acceptable use policy",
        "detail": "Defines acceptable use of company assets (Internet, phones, computers, mobile devices) and limits legal liability.",
        "page": "84"
      },
      {
        "id": "ac-0121",
        "q": "SDLC",
        "a": "Software development lifecycle",
        "detail": "The framework for getting from idea to application (also systems or application development life cycle). There's no single 'best way.'",
        "page": "85"
      }
    ]
  },
  "5.1 - Security Standards": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "85",
    "cards": [
      {
        "id": "ac-0122",
        "q": "ISO",
        "a": "International Organization for Standardization",
        "detail": "Publishes security standards organizations can adopt, such as ISO/IEC 27001 for information security management systems.",
        "page": "85"
      }
    ]
  },
  "5.1 - Security Procedures": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "86",
    "cards": [
      {
        "id": "ac-0123",
        "q": "SOAR",
        "a": "Security Orchestration, Automation, and Response",
        "detail": "A platform that integrates playbooks with third-party tools and data sources to make security teams more effective.",
        "page": "86"
      }
    ]
  },
  "5.1 - Security Considerations": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "87",
    "cards": [
      {
        "id": "ac-0124",
        "q": "SOX",
        "a": "Sarbanes-Oxley Act",
        "detail": "The Public Company Accounting Reform and Investor Protection Act of 2002 - a regulatory requirement for public companies.",
        "page": "87"
      },
      {
        "id": "ac-0125",
        "q": "HIPAA",
        "a": "Health Insurance Portability and Accountability Act",
        "detail": "Extensive healthcare standards for the storage, use, and transmission of health care information, with fines and prison time for violations.",
        "page": "87"
      }
    ]
  },
  "5.2 - Risk Analysis": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "88-89",
    "cards": [
      {
        "id": "ac-0126",
        "q": "ARO",
        "a": "Annualized Rate of Occurrence",
        "detail": "How likely an event is to happen in a year - e.g., a hurricane in Florida vs. Montana. ALE = ARO x SLE.",
        "page": "88"
      },
      {
        "id": "ac-0127",
        "q": "AV",
        "a": "Asset value",
        "detail": "The value of an asset to the organization, including its cost, effect on sales, and potential regulatory fines. SLE = AV x EF.",
        "page": "88"
      },
      {
        "id": "ac-0128",
        "q": "EF",
        "a": "Exposure factor",
        "detail": "The percentage of value lost due to an incident - losing a quarter is 0.25, losing the entire asset is 1.0.",
        "page": "88"
      },
      {
        "id": "ac-0129",
        "q": "SLE",
        "a": "Single Loss Expectancy",
        "detail": "The monetary loss if a single event occurs: SLE = AV x EF. A $1,000 laptop stolen = $1,000.",
        "page": "88"
      },
      {
        "id": "ac-0130",
        "q": "ALE",
        "a": "Annualized Loss Expectancy",
        "detail": "The expected yearly loss: ALE = ARO x SLE. Seven $1,000 laptops stolen a year = $7,000.",
        "page": "88"
      }
    ]
  },
  "5.2 - Business Impact Analysis": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "89",
    "cards": [
      {
        "id": "ac-0131",
        "q": "RTO",
        "a": "Recovery time objective",
        "detail": "How long to get back up and running to a particular service level - you're not up until the database and web server are operational.",
        "page": "89"
      },
      {
        "id": "ac-0132",
        "q": "RPO",
        "a": "Recovery point objective",
        "detail": "How much data loss is acceptable - how far back the restored data goes.",
        "page": "89"
      },
      {
        "id": "ac-0133",
        "q": "MTTR",
        "a": "Mean time to repair",
        "detail": "The average time required to fix an issue, including diagnosis - important for the cost of unplanned outages.",
        "page": "89"
      },
      {
        "id": "ac-0134",
        "q": "MTBF",
        "a": "Mean time between failures",
        "detail": "The time between outages: total uptime / number of breakdowns. Used to statistically plan for outages.",
        "page": "89"
      }
    ]
  },
  "5.3 - Agreement Types": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "91",
    "cards": [
      {
        "id": "ac-0135",
        "q": "SLA",
        "a": "Service Level Agreement",
        "detail": "Minimum terms for services provided - uptime, response time - commonly between customers and service providers.",
        "page": "91"
      },
      {
        "id": "ac-0136",
        "q": "MOU",
        "a": "Memorandum of Understanding",
        "detail": "Both sides agree in general - usually common goals. An informal letter of intent, not a signed contract.",
        "page": "91"
      },
      {
        "id": "ac-0137",
        "q": "MOA",
        "a": "Memorandum of Agreement",
        "detail": "The next step above an MOU - both sides conditionally agree to the objectives. May not contain legally enforceable promises.",
        "page": "91"
      },
      {
        "id": "ac-0138",
        "q": "MSA",
        "a": "Master Service Agreement",
        "detail": "A legal contract and broad framework of terms; future projects are based on it.",
        "page": "91"
      },
      {
        "id": "ac-0139",
        "q": "SOW",
        "a": "Statement of Work",
        "detail": "A specific list of items to complete, used with an MSA - scope, location, deliverables, schedule, and acceptance criteria.",
        "page": "91"
      },
      {
        "id": "ac-0140",
        "q": "WO",
        "a": "Work order",
        "detail": "Another name for a statement of work - the specific list of items to be completed under an MSA.",
        "page": "91"
      },
      {
        "id": "ac-0141",
        "q": "NDA",
        "a": "Non-disclosure agreement",
        "detail": "A formal confidentiality contract protecting trade secrets and business activities. Can be unilateral (one-way) or bilateral (mutual).",
        "page": "91"
      },
      {
        "id": "ac-0142",
        "q": "BPA",
        "a": "Business Partners Agreement / Business Process Analysis",
        "detail": "An agreement for going into business together - owner stake, financial contract, decision-making, and contingencies like disaster recovery. Also: Business Process Analysis - a structured review of how a business process works and how it can improve, commonly used to identify process risks, controls, and inefficiencies.",
        "page": "91"
      }
    ]
  },
  "5.4 - Compliance": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "92",
    "cards": [
      {
        "id": "ac-0143",
        "q": "GLBA",
        "a": "Gramm-Leach-Bliley Act",
        "detail": "A 1999 law governing the disclosure of privacy information from financial institutions.",
        "page": "92"
      },
      {
        "id": "ac-0144",
        "q": "CCO",
        "a": "Central Compliance Officer",
        "detail": "In large organizations, the person who monitors and reports on organizational compliance efforts.",
        "page": "92"
      }
    ]
  },
  "5.4 - Privacy": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "93",
    "cards": [
      {
        "id": "ac-0145",
        "q": "GDPR",
        "a": "General Data Protection Regulation",
        "detail": "An EU regulation for data protection and privacy. It controls export of personal data, gives data subjects a 'right to be forgotten,' and requires EU citizens' data to be stored in the EU.",
        "page": "93"
      }
    ]
  },
  "Additional Acronyms": {
    "domain": "Additional Acronyms",
    "cards": [
      {
        "id": "ac-0146",
        "q": "AES",
        "a": "Advanced Encryption Standard",
        "detail": "A symmetric block-cipher standard for protecting data using the same secret key to encrypt and decrypt. Commonly used for full-disk encryption, Wi-Fi protection, VPNs, and encrypted files."
      },
      {
        "id": "ac-0147",
        "q": "AI",
        "a": "Artificial Intelligence",
        "detail": "Computer systems that perform tasks associated with human intelligence, including pattern recognition and decision support. Commonly used in detection tools, automation, content generation, and security analysis."
      },
      {
        "id": "ac-0148",
        "q": "AP",
        "a": "Access Point",
        "detail": "A network device that provides wireless clients access to a wired network. Commonly used to provide Wi-Fi connectivity."
      },
      {
        "id": "ac-0149",
        "q": "ASLR",
        "a": "Address Space Layout Randomization",
        "detail": "A memory-protection technique that randomizes where code and data are placed in memory. Commonly used to make memory-exploitation attacks less reliable."
      },
      {
        "id": "ac-0150",
        "q": "BCP",
        "a": "Business Continuity Plan",
        "detail": "A plan for maintaining or restoring critical business functions during disruption. Commonly used to guide continuity actions during outages or disasters."
      },
      {
        "id": "ac-0151",
        "q": "BIOS",
        "a": "Basic Input/Output System",
        "detail": "Firmware that initializes hardware and begins the boot process on older systems. Commonly used in legacy systems; modern systems generally use UEFI."
      },
      {
        "id": "ac-0152",
        "q": "BSSID",
        "a": "Basic Service Set Identifier",
        "detail": "The identifier for a specific wireless access point radio, usually its MAC address. Commonly used to distinguish Wi-Fi access points and troubleshoot wireless networks."
      },
      {
        "id": "ac-0153",
        "q": "CAPTCHA",
        "a": "Completely Automated Public Turing test to tell Computers and Humans Apart",
        "detail": "A challenge intended to distinguish human users from automated bots. Commonly used on login, registration, and web-form pages to reduce automated abuse."
      },
      {
        "id": "ac-0154",
        "q": "CASB",
        "a": "Cloud Access Security Broker",
        "detail": "A security control point between users and cloud services that provides visibility and policy enforcement. Commonly used to govern SaaS use, data protection, and shadow IT."
      },
      {
        "id": "ac-0155",
        "q": "CBC",
        "a": "Cipher Block Chaining",
        "detail": "A block-cipher mode that chains each plaintext block to the previous ciphertext block. Encountered in older encryption implementations; requires careful IV and integrity handling."
      },
      {
        "id": "ac-0156",
        "q": "CER",
        "a": "Certificate Enrollment Request",
        "detail": "A request file used to obtain a digital certificate from a certificate authority. Commonly used in PKI certificate enrollment workflows."
      },
      {
        "id": "ac-0157",
        "q": "CIRT",
        "a": "Computer Incident Response Team",
        "detail": "A team responsible for preparing for, responding to, and recovering from cybersecurity incidents. Commonly used for incident coordination, triage, containment, and lessons learned."
      },
      {
        "id": "ac-0158",
        "q": "CISO",
        "a": "Chief Information Security Officer",
        "detail": "The senior executive responsible for an organization's information-security program. Commonly used as the accountable security leadership role."
      },
      {
        "id": "ac-0159",
        "q": "CMS",
        "a": "Content Management System",
        "detail": "Software used to create, manage, and publish digital content. Commonly used for websites, portals, and intranets."
      },
      {
        "id": "ac-0160",
        "q": "CP",
        "a": "Contingency Plan",
        "detail": "A documented approach for responding to an interruption of operations or systems. Commonly used for IT service recovery and operational continuity."
      },
      {
        "id": "ac-0161",
        "q": "CSP",
        "a": "Cloud Service Provider",
        "detail": "A provider that delivers cloud computing services such as IaaS, PaaS, or SaaS. Commonly used when discussing cloud responsibility and service models."
      },
      {
        "id": "ac-0162",
        "q": "CTM",
        "a": "Continuous Threat Monitoring",
        "detail": "Ongoing collection and analysis of security signals to identify threats. Commonly used in SOC monitoring and detection programs."
      },
      {
        "id": "ac-0163",
        "q": "DHCP",
        "a": "Dynamic Host Configuration Protocol",
        "detail": "A protocol that automatically assigns IP configuration to network clients. Commonly used to provide IP addresses, gateways, DNS servers, and leases."
      },
      {
        "id": "ac-0164",
        "q": "DHE",
        "a": "Diffie-Hellman Ephemeral",
        "detail": "An ephemeral key-exchange method that provides forward secrecy when used correctly. Commonly used in modern TLS cipher suites."
      },
      {
        "id": "ac-0165",
        "q": "DMZ",
        "a": "Demilitarized Zone",
        "detail": "A separated network segment for systems that must be reachable from untrusted networks. Commonly used to host public-facing services such as web or mail gateways."
      },
      {
        "id": "ac-0166",
        "q": "DNS",
        "a": "Domain Name System",
        "detail": "A distributed service that translates domain names into IP addresses and other records. Commonly used for name resolution; also a target for spoofing and tunneling."
      },
      {
        "id": "ac-0167",
        "q": "DNSSEC",
        "a": "Domain Name System Security Extensions",
        "detail": "DNS extensions that add origin authentication and integrity protection to DNS data. Commonly used to reduce DNS spoofing and cache-poisoning risk."
      },
      {
        "id": "ac-0168",
        "q": "DRP",
        "a": "Disaster Recovery Plan",
        "detail": "A plan for restoring IT systems, data, and services after a disruptive event. Commonly used for recovery procedures, alternate sites, backups, and testing."
      },
      {
        "id": "ac-0169",
        "q": "DSA",
        "a": "Digital Signature Algorithm",
        "detail": "A public-key algorithm for creating and verifying digital signatures. Encountered in cryptographic systems; newer alternatives are often preferred."
      },
      {
        "id": "ac-0170",
        "q": "DSR",
        "a": "Data Subject Request",
        "detail": "A request by an individual to exercise privacy rights related to their personal data. Commonly used in privacy compliance workflows."
      },
      {
        "id": "ac-0171",
        "q": "ECB",
        "a": "Electronic Codebook",
        "detail": "A block-cipher mode that encrypts identical plaintext blocks into identical ciphertext blocks. Usually avoided because it can reveal patterns in data."
      },
      {
        "id": "ac-0172",
        "q": "ECC",
        "a": "Elliptic Curve Cryptography",
        "detail": "Public-key cryptography based on elliptic-curve mathematics. Commonly used for efficient key exchange, digital signatures, and mobile/embedded systems."
      },
      {
        "id": "ac-0173",
        "q": "ECDHE",
        "a": "Elliptic Curve Diffie-Hellman Ephemeral",
        "detail": "An ephemeral elliptic-curve key-exchange method that can provide forward secrecy. Commonly used in modern TLS connections."
      },
      {
        "id": "ac-0174",
        "q": "ECDSA",
        "a": "Elliptic Curve Digital Signature Algorithm",
        "detail": "A digital-signature algorithm that uses elliptic-curve cryptography. Commonly used in certificates, code signing, and cryptocurrency systems."
      },
      {
        "id": "ac-0175",
        "q": "EOS",
        "a": "End of Support",
        "detail": "The date or status after which a vendor no longer provides technical support or security updates. Commonly used to identify systems that require replacement, isolation, or compensating controls."
      },
      {
        "id": "ac-0176",
        "q": "ERP",
        "a": "Enterprise Resource Planning",
        "detail": "Business software that integrates core organizational processes such as finance, supply chain, and HR. Commonly used as a high-value enterprise application requiring strong access controls."
      },
      {
        "id": "ac-0177",
        "q": "ESN",
        "a": "Electronic Serial Number",
        "detail": "A unique identifier assigned to certain electronic or mobile devices. Commonly used for device inventory and mobile-service identification."
      },
      {
        "id": "ac-0178",
        "q": "FACL",
        "a": "File System Access Control List",
        "detail": "An ACL that controls permissions to files and directories. Commonly used to restrict read, write, execute, and modify access."
      },
      {
        "id": "ac-0179",
        "q": "FTP",
        "a": "File Transfer Protocol",
        "detail": "An older protocol for transferring files over a network. Commonly used in legacy environments; not secure unless protected by another mechanism."
      },
      {
        "id": "ac-0180",
        "q": "FTPS",
        "a": "File Transfer Protocol Secure",
        "detail": "FTP protected with TLS encryption. Commonly used when an organization needs a secured FTP-compatible file-transfer service."
      },
      {
        "id": "ac-0181",
        "q": "GCM",
        "a": "Galois/Counter Mode",
        "detail": "An authenticated-encryption mode that combines encryption with integrity protection. Commonly used with AES in modern TLS, VPN, and application protocols."
      },
      {
        "id": "ac-0182",
        "q": "GPO",
        "a": "Group Policy Object",
        "detail": "A Windows Active Directory collection of configuration and security settings. Commonly used to enforce passwords, hardening settings, scripts, and software policies."
      },
      {
        "id": "ac-0183",
        "q": "GPS",
        "a": "Global Positioning System",
        "detail": "A satellite-based system used to determine location and time. Commonly used in mobile devices; location data can be a privacy and tracking concern."
      },
      {
        "id": "ac-0184",
        "q": "GRC",
        "a": "Governance, Risk, and Compliance",
        "detail": "The organizational disciplines for directing security, managing risk, and meeting obligations. Commonly used to describe security program management and compliance work."
      },
      {
        "id": "ac-0185",
        "q": "GRE",
        "a": "Generic Routing Encapsulation",
        "detail": "A tunneling protocol that encapsulates packets inside other IP packets. Commonly used to create tunnels; often paired with IPsec for confidentiality."
      },
      {
        "id": "ac-0186",
        "q": "HDD",
        "a": "Hard Disk Drive",
        "detail": "A storage device that uses magnetic disks and moving parts. Commonly used in endpoints and servers; can require secure sanitization at disposal."
      },
      {
        "id": "ac-0187",
        "q": "HIDS",
        "a": "Host-based Intrusion Detection System",
        "detail": "An intrusion-detection tool that monitors activity on an individual host. Commonly used to detect suspicious processes, logs, and file changes."
      },
      {
        "id": "ac-0188",
        "q": "HMAC",
        "a": "Hash-based Message Authentication Code",
        "detail": "A keyed method that uses a hash function to provide message integrity and authenticity. Commonly used in APIs, authentication tokens, and secure protocol implementations."
      },
      {
        "id": "ac-0189",
        "q": "HOTP",
        "a": "HMAC-based One-Time Password",
        "detail": "A one-time password algorithm that creates codes from a shared secret and counter. Commonly used in hardware or software token-based MFA systems."
      },
      {
        "id": "ac-0190",
        "q": "HTML",
        "a": "Hypertext Markup Language",
        "detail": "The standard markup language used to structure web pages. Commonly used in web applications; unsafe input handling can contribute to XSS."
      },
      {
        "id": "ac-0191",
        "q": "HTTP",
        "a": "Hypertext Transfer Protocol",
        "detail": "An application protocol used to transfer web content. Commonly used for web traffic; it does not encrypt data by itself."
      },
      {
        "id": "ac-0192",
        "q": "HTTPS",
        "a": "Hypertext Transfer Protocol Secure",
        "detail": "HTTP carried over TLS to provide encryption and server authentication. Commonly used to protect web browsing, web APIs, and web application sessions."
      },
      {
        "id": "ac-0193",
        "q": "IaaS",
        "a": "Infrastructure as a Service",
        "detail": "A cloud model that provides virtualized compute, storage, and networking resources. Commonly used when customers manage operating systems and applications in cloud infrastructure."
      },
      {
        "id": "ac-0194",
        "q": "IaC",
        "a": "Infrastructure as Code",
        "detail": "The practice of defining and managing infrastructure through machine-readable code. Commonly used to automate cloud and infrastructure deployment; requires code and secret controls."
      },
      {
        "id": "ac-0195",
        "q": "ICMP",
        "a": "Internet Control Message Protocol",
        "detail": "A network-layer protocol used for diagnostics and error reporting. Commonly used by ping and traceroute; can be filtered to reduce abuse."
      },
      {
        "id": "ac-0196",
        "q": "IDE",
        "a": "Integrated Development Environment",
        "detail": "Software that provides tools for writing, testing, and debugging code. Commonly used by developers; extensions and other dependencies can create supply-chain risk."
      },
      {
        "id": "ac-0197",
        "q": "IDF",
        "a": "Intermediate Distribution Frame",
        "detail": "A telecommunications room that distributes network connections to a local area. Commonly used in building network infrastructure."
      },
      {
        "id": "ac-0198",
        "q": "IEEE",
        "a": "Institute of Electrical and Electronics Engineers",
        "detail": "A professional organization that publishes technical standards, including networking standards. Commonly used as the standards body behind technologies such as 802.1X and 802.11."
      },
      {
        "id": "ac-0199",
        "q": "IKE",
        "a": "Internet Key Exchange",
        "detail": "A protocol used to negotiate security associations and keys for IPsec. Commonly used when establishing IPsec VPN tunnels."
      },
      {
        "id": "ac-0200",
        "q": "IM",
        "a": "Instant Messaging",
        "detail": "Real-time text communication between users. Commonly used for collaboration; can be a vector for phishing and data leakage."
      },
      {
        "id": "ac-0201",
        "q": "IMAP",
        "a": "Internet Message Access Protocol",
        "detail": "An email protocol that keeps messages on the mail server for synchronized access. Commonly used by email clients that access mail from multiple devices."
      },
      {
        "id": "ac-0202",
        "q": "IP",
        "a": "Internet Protocol",
        "detail": "The network-layer protocol that addresses and routes packets across networks. Commonly used as the foundation of modern networking."
      },
      {
        "id": "ac-0203",
        "q": "IR",
        "a": "Incident Response",
        "detail": "The organized process of preparing for, detecting, containing, eradicating, and recovering from security incidents. Commonly used by SOC and incident-response teams."
      },
      {
        "id": "ac-0204",
        "q": "IRC",
        "a": "Internet Relay Chat",
        "detail": "A text-based chat protocol. Commonly encountered in legacy communications and malware command-and-control discussions."
      },
      {
        "id": "ac-0205",
        "q": "IRP",
        "a": "Incident Response Plan",
        "detail": "A documented plan that defines roles, actions, communication, and escalation for incidents. Commonly used to coordinate incident handling."
      },
      {
        "id": "ac-0206",
        "q": "ISA",
        "a": "Interconnection Security Agreement",
        "detail": "An agreement defining the security requirements for a connection between systems or organizations. Commonly used to document authorized system interconnections."
      },
      {
        "id": "ac-0207",
        "q": "ISP",
        "a": "Internet Service Provider",
        "detail": "An organization that provides connectivity to the Internet. Commonly used for public internet access, DNS, and upstream network services."
      },
      {
        "id": "ac-0208",
        "q": "IV",
        "a": "Initialization Vector",
        "detail": "A value used with certain encryption modes to ensure identical plaintext encrypts differently. Commonly used with block-cipher modes; it must meet the mode's uniqueness or randomness requirements."
      },
      {
        "id": "ac-0209",
        "q": "JIT",
        "a": "Just-in-Time",
        "detail": "A practice of granting access, resources, or privileges only when needed and for a limited time. Commonly used to reduce standing administrative privileges."
      },
      {
        "id": "ac-0210",
        "q": "JWT",
        "a": "JSON Web Token",
        "detail": "A compact, signed token format that carries claims between parties. Commonly used in web and API authentication/authorization."
      },
      {
        "id": "ac-0211",
        "q": "KDC",
        "a": "Key Distribution Center",
        "detail": "A service that issues tickets and session keys in Kerberos authentication. Commonly used in Active Directory Kerberos environments."
      },
      {
        "id": "ac-0212",
        "q": "KPI",
        "a": "Key Performance Indicator",
        "detail": "A measurable value used to assess performance against an objective. Commonly used to report security-program or operational performance."
      },
      {
        "id": "ac-0213",
        "q": "KRI",
        "a": "Key Risk Indicator",
        "detail": "A metric that signals a change in risk exposure. Commonly used to monitor emerging or increasing security risk."
      },
      {
        "id": "ac-0214",
        "q": "LAN",
        "a": "Local Area Network",
        "detail": "A network spanning a limited geographic area such as an office or building. Commonly used to connect enterprise users, servers, and network equipment locally."
      },
      {
        "id": "ac-0215",
        "q": "LEAP",
        "a": "Lightweight Extensible Authentication Protocol",
        "detail": "A Cisco wireless authentication method using a username and password. Encountered as a legacy Wi-Fi method; considered weak and generally avoided."
      },
      {
        "id": "ac-0216",
        "q": "LLM",
        "a": "Large Language Model",
        "detail": "A machine-learning model trained on large amounts of text to predict and generate language. Commonly used in generative AI; relevant to prompt injection and data-exposure risks."
      },
      {
        "id": "ac-0217",
        "q": "LUN",
        "a": "Logical Unit Number",
        "detail": "An identifier for a logical storage device exposed by a storage system. Commonly used in SAN storage configuration and access control."
      },
      {
        "id": "ac-0218",
        "q": "MAM",
        "a": "Mobile Application Management",
        "detail": "Management and security controls focused on applications and their data on mobile devices. Commonly used to protect work apps without managing the entire personal device."
      },
      {
        "id": "ac-0219",
        "q": "MAN",
        "a": "Metropolitan Area Network",
        "detail": "A network spanning a city or large campus area. Commonly used to connect multiple LANs across a metropolitan region."
      },
      {
        "id": "ac-0220",
        "q": "MDF",
        "a": "Main Distribution Frame",
        "detail": "The primary telecommunications room where external and internal network circuits converge. Commonly used in building network infrastructure."
      },
      {
        "id": "ac-0221",
        "q": "MFP",
        "a": "Multifunction Printer",
        "detail": "A device that combines printing, scanning, copying, and often faxing. Commonly used in offices; may store sensitive documents and require hardening."
      },
      {
        "id": "ac-0222",
        "q": "MITM",
        "a": "Man-in-the-Middle",
        "detail": "An attack in which an adversary intercepts or alters communications between parties. Commonly used to describe interception risks on insecure networks or protocols."
      },
      {
        "id": "ac-0223",
        "q": "MNO",
        "a": "Mobile Network Operator",
        "detail": "A company that operates a cellular network. Commonly used in mobile-service and SIM-related security discussions."
      },
      {
        "id": "ac-0224",
        "q": "MPLS",
        "a": "Multiprotocol Label Switching",
        "detail": "A routing technique that forwards traffic using labels rather than only IP lookups. Commonly used by providers to deliver private WAN services."
      },
      {
        "id": "ac-0225",
        "q": "MSCHAP",
        "a": "Microsoft Challenge-Handshake Authentication Protocol",
        "detail": "A Microsoft authentication protocol family using challenge-response mechanisms. Encountered in legacy VPN and wireless authentication contexts."
      },
      {
        "id": "ac-0226",
        "q": "MTTF",
        "a": "Mean Time To Failure",
        "detail": "The average expected time until failure for a non-repairable component. Commonly used for reliability planning and component lifecycle analysis."
      },
      {
        "id": "ac-0227",
        "q": "NAS",
        "a": "Network Attached Storage",
        "detail": "File-level storage connected to a network. Commonly used to provide shared file storage and backups."
      },
      {
        "id": "ac-0228",
        "q": "NFC",
        "a": "Near Field Communication",
        "detail": "A short-range wireless technology used for data exchange between nearby devices. Commonly used for contactless payments, badges, and device pairing."
      },
      {
        "id": "ac-0229",
        "q": "NIDS",
        "a": "Network-based Intrusion Detection System",
        "detail": "An IDS that monitors network traffic for suspicious activity. Commonly used at network choke points or taps."
      },
      {
        "id": "ac-0230",
        "q": "NIPS",
        "a": "Network-based Intrusion Prevention System",
        "detail": "An IPS that monitors and can block malicious traffic on a network. Commonly used inline at network boundaries or critical segments."
      },
      {
        "id": "ac-0231",
        "q": "NTP",
        "a": "Network Time Protocol",
        "detail": "A protocol used to synchronize device clocks over a network. Commonly used to keep logs, certificates, authentication, and incident timelines accurate."
      },
      {
        "id": "ac-0232",
        "q": "OIDC",
        "a": "OpenID Connect",
        "detail": "An identity layer built on OAuth 2.0 that provides authentication and identity claims. Commonly used for single sign-on to web and cloud applications."
      },
      {
        "id": "ac-0233",
        "q": "OS",
        "a": "Operating System",
        "detail": "The core software that manages hardware and provides services for applications. Commonly used on endpoints, servers, mobile devices, and embedded systems."
      },
      {
        "id": "ac-0234",
        "q": "OSPF",
        "a": "Open Shortest Path First",
        "detail": "A link-state interior routing protocol. Commonly used for dynamic routing inside enterprise networks."
      },
      {
        "id": "ac-0235",
        "q": "OT",
        "a": "Operational Technology",
        "detail": "Hardware and software that monitors or controls physical devices and industrial processes. Commonly used in manufacturing, utilities, transportation, and building-control environments."
      },
      {
        "id": "ac-0236",
        "q": "OTA",
        "a": "Over-the-Air",
        "detail": "Wireless delivery of updates or configuration to a device. Commonly used for mobile, IoT, vehicle, and firmware updates."
      },
      {
        "id": "ac-0237",
        "q": "OTG",
        "a": "On-The-Go",
        "detail": "A USB capability that lets a mobile device act as a host for USB peripherals. Commonly used when connecting phones or tablets to USB devices."
      },
      {
        "id": "ac-0238",
        "q": "P12",
        "a": "PKCS #12",
        "detail": "A file format that can store a private key, certificate, and certificate chain, usually password-protected. Commonly used to import or export personal certificates."
      },
      {
        "id": "ac-0239",
        "q": "P2P",
        "a": "Peer-to-Peer",
        "detail": "A model in which devices communicate directly and may act as both clients and servers. Commonly used in file-sharing; can create security and policy concerns."
      },
      {
        "id": "ac-0240",
        "q": "PaaS",
        "a": "Platform as a Service",
        "detail": "A cloud model that provides a managed application-development and deployment platform. Commonly used when customers deploy applications without managing underlying infrastructure."
      },
      {
        "id": "ac-0241",
        "q": "PAC",
        "a": "Proxy Auto-Configuration",
        "detail": "A file that tells clients which proxy server to use for a requested URL. Commonly used to automate web-proxy routing in enterprise networks."
      },
      {
        "id": "ac-0242",
        "q": "PAM",
        "a": "Privileged Access Management",
        "detail": "Controls and processes for securing elevated accounts, credentials, and sessions. Commonly used to limit, monitor, and audit administrator access."
      },
      {
        "id": "ac-0243",
        "q": "PAP",
        "a": "Password Authentication Protocol",
        "detail": "A legacy authentication protocol that sends passwords with weak protection. Encountered in older PPP connections; generally avoided."
      },
      {
        "id": "ac-0244",
        "q": "PAT",
        "a": "Port Address Translation",
        "detail": "A form of NAT that maps many private hosts to one public IP using different ports. Commonly used in home and enterprise internet gateways."
      },
      {
        "id": "ac-0245",
        "q": "PBKDF2",
        "a": "Password-Based Key Derivation Function 2",
        "detail": "A key-derivation function that applies repeated hashing to make password guessing more expensive. Commonly used to store password-derived keys more safely."
      },
      {
        "id": "ac-0246",
        "q": "PCAP",
        "a": "Packet Capture",
        "detail": "The collection of network packets for analysis, often stored in a capture file. Commonly used in troubleshooting, forensics, and network investigations."
      },
      {
        "id": "ac-0247",
        "q": "PE",
        "a": "Portable Executable",
        "detail": "The standard executable file format used by Windows. Commonly used in malware analysis and Windows application security."
      },
      {
        "id": "ac-0248",
        "q": "PEAP",
        "a": "Protected Extensible Authentication Protocol",
        "detail": "An EAP method that creates a protected TLS tunnel before authenticating the user. Commonly used for enterprise Wi-Fi authentication."
      },
      {
        "id": "ac-0249",
        "q": "PEM",
        "a": "Privacy-Enhanced Mail",
        "detail": "A Base64-encoded container format commonly used for certificates, keys, and CSRs. Commonly used for TLS certificates and keys on servers."
      },
      {
        "id": "ac-0250",
        "q": "PoC",
        "a": "Proof of Concept",
        "detail": "A demonstration that a concept, vulnerability, or exploit works. Commonly used in testing, security research, and validating remediation urgency."
      },
      {
        "id": "ac-0251",
        "q": "POP3",
        "a": "Post Office Protocol version 3",
        "detail": "An email protocol that downloads messages from a server to a client. Commonly used by legacy email clients; often less suitable for multi-device synchronization."
      },
      {
        "id": "ac-0252",
        "q": "POTS",
        "a": "Plain Old Telephone Service",
        "detail": "Traditional analog telephone service. Commonly used in legacy telephony, fax, alarm, and modem contexts."
      },
      {
        "id": "ac-0253",
        "q": "PPP",
        "a": "Point-to-Point Protocol",
        "detail": "A data-link protocol for direct network connections. Commonly used in legacy dial-up and some WAN connections."
      },
      {
        "id": "ac-0254",
        "q": "PTZ",
        "a": "Pan-Tilt-Zoom",
        "detail": "A camera capability that allows remote movement and zoom control. Commonly used in CCTV surveillance systems."
      },
      {
        "id": "ac-0255",
        "q": "RACI",
        "a": "Responsible, Accountable, Consulted, and Informed",
        "detail": "A responsibility-assignment matrix that clarifies who performs, owns, advises on, and receives information about a task. Commonly used to define roles in projects, security programs, and incident response."
      },
      {
        "id": "ac-0256",
        "q": "RAID",
        "a": "Redundant Array of Independent Disks",
        "detail": "A storage technique that combines multiple disks for redundancy, performance, or both. Commonly used to improve storage availability; it is not a backup."
      },
      {
        "id": "ac-0257",
        "q": "RAT",
        "a": "Remote Access Trojan",
        "detail": "Malware that gives an attacker remote control of a compromised system. Commonly used in espionage, persistence, and unauthorized remote access."
      },
      {
        "id": "ac-0258",
        "q": "RCE",
        "a": "Remote Code Execution",
        "detail": "A vulnerability or attack that lets an attacker run code on a remote system. Commonly used to describe severe application and service vulnerabilities."
      },
      {
        "id": "ac-0259",
        "q": "RFC",
        "a": "Request for Comments",
        "detail": "A publication series that documents Internet standards and technical specifications. Commonly used as a reference for network and protocol behavior."
      },
      {
        "id": "ac-0260",
        "q": "RFID",
        "a": "Radio-Frequency Identification",
        "detail": "A wireless technology that uses tags and readers to identify or track objects. Commonly used for badges, inventory, access control, and asset tracking."
      },
      {
        "id": "ac-0261",
        "q": "RIA",
        "a": "Rich Internet Application",
        "detail": "A web application with interactive features similar to desktop software. Commonly used in web-app architecture discussions."
      },
      {
        "id": "ac-0262",
        "q": "RIP",
        "a": "Routing Information Protocol",
        "detail": "A distance-vector routing protocol. Commonly used in small or legacy networks; limited by hop-count constraints."
      },
      {
        "id": "ac-0263",
        "q": "ROI",
        "a": "Return on Investment",
        "detail": "A measure comparing a benefit or gain to its cost. Commonly used to justify security investments and projects."
      },
      {
        "id": "ac-0264",
        "q": "RSA",
        "a": "Rivest-Shamir-Adleman",
        "detail": "A public-key cryptographic algorithm used for encryption, key exchange, and digital signatures. Commonly used in PKI and older TLS implementations."
      },
      {
        "id": "ac-0265",
        "q": "RSS",
        "a": "Really Simple Syndication",
        "detail": "A web-feed format for distributing frequently updated content. Commonly used for news or threat-intelligence feeds."
      },
      {
        "id": "ac-0266",
        "q": "RTBH",
        "a": "Remotely Triggered Black Hole",
        "detail": "A network technique that discards traffic destined for a targeted address. Commonly used as a last-resort DDoS mitigation."
      },
      {
        "id": "ac-0267",
        "q": "S/MIME",
        "a": "Secure/Multipurpose Internet Mail Extensions",
        "detail": "A standard for encrypting and digitally signing email using certificates. Commonly used to provide email confidentiality, integrity, and sender authentication."
      },
      {
        "id": "ac-0268",
        "q": "SaaS",
        "a": "Software as a Service",
        "detail": "A cloud model in which the provider delivers a complete application over the internet. Commonly used for email, collaboration, CRM, and business applications."
      },
      {
        "id": "ac-0269",
        "q": "SCEP",
        "a": "Simple Certificate Enrollment Protocol",
        "detail": "A protocol for automated certificate enrollment. Commonly used to provision certificates to network devices and endpoints."
      },
      {
        "id": "ac-0270",
        "q": "SDK",
        "a": "Software Development Kit",
        "detail": "A collection of tools, libraries, and documentation for building software for a platform. Commonly used by developers; dependencies require supply-chain review."
      },
      {
        "id": "ac-0271",
        "q": "SDP",
        "a": "Software-Defined Perimeter",
        "detail": "An architecture that verifies identity and device context before exposing application connectivity. Commonly used as a zero-trust-style approach to application access."
      },
      {
        "id": "ac-0272",
        "q": "SEH",
        "a": "Structured Exception Handling",
        "detail": "A Windows mechanism for handling exceptions in programs. Commonly used in Windows development; protections can reduce exploitability."
      },
      {
        "id": "ac-0273",
        "q": "SFTP",
        "a": "SSH File Transfer Protocol",
        "detail": "A secure file-transfer protocol that runs over SSH. Commonly used for encrypted administrative and automated file transfers."
      },
      {
        "id": "ac-0274",
        "q": "SHA",
        "a": "Secure Hash Algorithm",
        "detail": "A family of cryptographic hash functions. Commonly used for integrity checks, digital signatures, password protection, and HMAC."
      },
      {
        "id": "ac-0275",
        "q": "SIM",
        "a": "Subscriber Identity Module",
        "detail": "A card or embedded module that identifies a subscriber on a cellular network. Commonly used in mobile devices; SIM swapping is a relevant account-takeover risk."
      },
      {
        "id": "ac-0276",
        "q": "SMS",
        "a": "Short Message Service",
        "detail": "A text-messaging service for mobile devices. Commonly used for communications and one-time codes; vulnerable to SIM-swap and interception risks."
      },
      {
        "id": "ac-0277",
        "q": "SMTP",
        "a": "Simple Mail Transfer Protocol",
        "detail": "A protocol used to send and relay email. Commonly used by mail servers and clients for outbound email."
      },
      {
        "id": "ac-0278",
        "q": "SOAP",
        "a": "Simple Object Access Protocol",
        "detail": "A messaging protocol for exchanging structured information in web services. Commonly used in enterprise web-service integrations."
      },
      {
        "id": "ac-0279",
        "q": "SoC",
        "a": "System on a Chip",
        "detail": "An integrated circuit that combines multiple computing components on one chip. Commonly used in mobile, embedded, and IoT devices."
      },
      {
        "id": "ac-0280",
        "q": "SOC",
        "a": "Security Operations Center",
        "detail": "A team or facility that monitors, detects, investigates, and responds to security events. Commonly used for continuous security monitoring and incident response."
      },
      {
        "id": "ac-0281",
        "q": "SOHO",
        "a": "Small Office/Home Office",
        "detail": "A small-scale network or work environment. Commonly used in discussions of consumer-grade routers and limited IT resources."
      },
      {
        "id": "ac-0282",
        "q": "SPoF",
        "a": "Single Point of Failure",
        "detail": "A component whose failure can cause an entire system or service to fail. Commonly used in availability and resilience assessments."
      },
      {
        "id": "ac-0283",
        "q": "SRTP",
        "a": "Secure Real-time Transport Protocol",
        "detail": "A protocol that protects real-time voice and video media streams. Commonly used to secure VoIP and video conferencing media."
      },
      {
        "id": "ac-0284",
        "q": "SSH",
        "a": "Secure Shell",
        "detail": "A cryptographic network protocol for secure remote access and command execution. Commonly used for secure server administration and SFTP."
      },
      {
        "id": "ac-0285",
        "q": "SSID",
        "a": "Service Set Identifier",
        "detail": "The human-readable name of a Wi-Fi network. Commonly used by wireless clients to find and join a network."
      },
      {
        "id": "ac-0286",
        "q": "STIX",
        "a": "Structured Threat Information Expression",
        "detail": "A standardized language and format for representing cyber threat intelligence. Commonly used to share indicators, tactics, techniques, and threat relationships."
      },
      {
        "id": "ac-0287",
        "q": "TACACS+",
        "a": "Terminal Access Controller Access-Control System Plus",
        "detail": "A centralized AAA protocol commonly used for network-device administration. Commonly used to control administrative access to routers, switches, and firewalls."
      },
      {
        "id": "ac-0288",
        "q": "TAXII",
        "a": "Trusted Automated Exchange of Intelligence Information",
        "detail": "An application protocol for exchanging cyber threat intelligence. Commonly used to transport STIX threat-intelligence data."
      },
      {
        "id": "ac-0289",
        "q": "TCP",
        "a": "Transmission Control Protocol",
        "detail": "A connection-oriented transport protocol that provides reliable, ordered delivery. Commonly used by web, email, file-transfer, and many application services."
      },
      {
        "id": "ac-0290",
        "q": "TGT",
        "a": "Ticket-Granting Ticket",
        "detail": "A Kerberos ticket used to request service tickets without re-entering credentials. Commonly used in Active Directory Kerberos authentication."
      },
      {
        "id": "ac-0291",
        "q": "TKIP",
        "a": "Temporal Key Integrity Protocol",
        "detail": "A legacy Wi-Fi security protocol created as an interim improvement over WEP. Encountered in older wireless networks; generally avoided in favor of WPA2/WPA3."
      },
      {
        "id": "ac-0292",
        "q": "TOTP",
        "a": "Time-based One-Time Password",
        "detail": "A one-time password algorithm that derives codes from a shared secret and current time. Commonly used by authenticator apps for MFA."
      },
      {
        "id": "ac-0293",
        "q": "TTP",
        "a": "Tactics, Techniques, and Procedures",
        "detail": "The behavior patterns an adversary uses to achieve objectives. Commonly used in threat intelligence, MITRE ATT&CK mapping, and detection engineering."
      },
      {
        "id": "ac-0294",
        "q": "UAT",
        "a": "User Acceptance Testing",
        "detail": "Testing performed by intended users to confirm that a system meets business requirements. Commonly used before deploying an application or major change."
      },
      {
        "id": "ac-0295",
        "q": "UDP",
        "a": "User Datagram Protocol",
        "detail": "A connectionless transport protocol with low overhead and no built-in delivery guarantees. Commonly used for DNS, streaming, VoIP, and real-time services."
      },
      {
        "id": "ac-0296",
        "q": "UEBA",
        "a": "User and Entity Behavior Analytics",
        "detail": "Security analytics that identify anomalous behavior by users, devices, or other entities. Commonly used to detect insider threats and compromised accounts."
      },
      {
        "id": "ac-0297",
        "q": "UEFI",
        "a": "Unified Extensible Firmware Interface",
        "detail": "Modern firmware that initializes hardware and starts the operating system. Commonly used with Secure Boot to protect the boot process."
      },
      {
        "id": "ac-0298",
        "q": "USB",
        "a": "Universal Serial Bus",
        "detail": "A standard for connecting peripherals and transferring data or power. Commonly used for keyboards, storage, phones, and peripherals; removable media is a security risk."
      },
      {
        "id": "ac-0299",
        "q": "VDE",
        "a": "Virtual Desktop Environment",
        "detail": "A desktop environment delivered from centralized infrastructure rather than a local endpoint. Commonly used to centrally manage user desktops and data."
      },
      {
        "id": "ac-0300",
        "q": "VDI",
        "a": "Virtual Desktop Infrastructure",
        "detail": "A technology that hosts desktop operating systems on centralized servers and delivers them remotely. Commonly used for controlled remote desktops and centralized management."
      },
      {
        "id": "ac-0301",
        "q": "VM",
        "a": "Virtual Machine",
        "detail": "A software-defined computer running on virtualized hardware. Commonly used for servers, desktops, labs, and cloud workloads."
      },
      {
        "id": "ac-0302",
        "q": "VMI",
        "a": "Virtual Mobile Infrastructure",
        "detail": "A model that runs a mobile operating environment in a data center and streams it to a device. Commonly used to keep sensitive mobile data off the endpoint."
      },
      {
        "id": "ac-0303",
        "q": "VoIP",
        "a": "Voice over Internet Protocol",
        "detail": "Voice communications carried over IP networks. Commonly used for IP phones and unified communications; may use SIP and SRTP."
      },
      {
        "id": "ac-0304",
        "q": "VPS",
        "a": "Virtual Private Server",
        "detail": "A virtual server instance hosted on shared physical infrastructure. Commonly used for web hosting and cloud workloads."
      },
      {
        "id": "ac-0305",
        "q": "WAN",
        "a": "Wide Area Network",
        "detail": "A network spanning large geographic areas and connecting LANs. Commonly used to connect sites, branches, and data centers."
      },
      {
        "id": "ac-0306",
        "q": "WAP",
        "a": "Wireless Access Point",
        "detail": "A device that provides Wi-Fi connectivity to wireless clients. Commonly used in enterprise and home wireless networks."
      },
      {
        "id": "ac-0307",
        "q": "WEP",
        "a": "Wired Equivalent Privacy",
        "detail": "An obsolete Wi-Fi security protocol with serious cryptographic weaknesses. Encountered as a legacy wireless technology; should not be used."
      },
      {
        "id": "ac-0308",
        "q": "WIDS",
        "a": "Wireless Intrusion Detection System",
        "detail": "A system that monitors wireless activity for rogue access points or attacks. Commonly used to detect unauthorized or suspicious Wi-Fi devices."
      },
      {
        "id": "ac-0309",
        "q": "WIPS",
        "a": "Wireless Intrusion Prevention System",
        "detail": "A system that detects and can respond to unauthorized wireless activity. Commonly used to contain rogue access points and wireless attacks."
      },
      {
        "id": "ac-0310",
        "q": "WLAN",
        "a": "Wireless Local Area Network",
        "detail": "A LAN that uses Wi-Fi radio communications. Commonly used to provide local wireless network access."
      },
      {
        "id": "ac-0311",
        "q": "WMI",
        "a": "Windows Management Instrumentation",
        "detail": "A Windows framework for management and automation. Commonly used by administrators and attackers for remote queries and execution."
      },
      {
        "id": "ac-0312",
        "q": "WPA",
        "a": "Wi-Fi Protected Access",
        "detail": "A Wi-Fi security protocol introduced to improve on WEP. Encountered in older networks; WPA2 or WPA3 is preferred."
      },
      {
        "id": "ac-0313",
        "q": "WPA2",
        "a": "Wi-Fi Protected Access 2",
        "detail": "A Wi-Fi security standard based on AES-CCMP. Commonly used for secure Wi-Fi; Enterprise mode uses 802.1X."
      },
      {
        "id": "ac-0314",
        "q": "WPS",
        "a": "Wi-Fi Protected Setup",
        "detail": "A setup feature intended to simplify adding devices to Wi-Fi networks. Commonly found on consumer routers; PIN-based WPS has known security weaknesses."
      },
      {
        "id": "ac-0315",
        "q": "X.509",
        "a": "X.509 Certificate Standard",
        "detail": "A standard that defines the format of public-key certificates. Commonly used for TLS certificates, code signing, and PKI."
      },
      {
        "id": "ac-0316",
        "q": "XaaS",
        "a": "Anything as a Service",
        "detail": "A broad term for services delivered through a cloud service model. Commonly used to describe the general cloud-service ecosystem."
      },
      {
        "id": "ac-0317",
        "q": "XOR",
        "a": "Exclusive OR",
        "detail": "A logical operation that returns true when inputs differ. Commonly used in cryptography and bitwise operations."
      },
      {
        "id": "ac-0318",
        "q": "ZTNA",
        "a": "Zero Trust Network Access",
        "detail": "An access approach that grants application access based on verified identity, device, and context rather than broad network trust. Commonly used as a replacement or complement to traditional remote-access VPNs."
      }
    ]
  }
};
