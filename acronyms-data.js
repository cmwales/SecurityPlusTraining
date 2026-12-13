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
        "page": "2",
        "hook": {
          "type": "image",
          "text": "Picture a spy agency guarding a vault: it keeps the secrets, makes sure nobody tampers with them, and is always open for the people allowed in."
        },
        "priority": "High"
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
        "page": "4",
        "hook": {
          "type": "image",
          "text": "Like a triple-A roadside service call: first they check who you are, then what your plan lets you have, then they log the tow on your account."
        },
        "priority": "High"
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
        "page": "5",
        "hook": {
          "type": "meaning",
          "text": "PDP Decides; PEP Enforces. Both are Policy ___ Points. Think judge (D) versus bouncer (E)."
        },
        "priority": "High"
      },
      {
        "id": "ac-0004",
        "q": "PDP",
        "a": "Policy Decision Point",
        "detail": "The zero-trust component that decides whether access to a resource is allowed, denied or revoked. It includes the Policy Engine (makes the decision) and Policy Administrator (communicates the decision and establishes or terminates access through the PEP). Plane: control plane.",
        "page": "6",
        "hook": {
          "type": "meaning",
          "text": "The D in the middle is the Decider: the brain that says yes or no. Its partner at the door just carries out the decision."
        },
        "priority": "High"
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
        "page": "7",
        "hook": {
          "type": "image",
          "text": "The camera feed runs in a closed loop to your own monitors. It's never broadcast like regular TV."
        },
        "priority": "Low"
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
        "page": "10",
        "hook": {
          "type": "image",
          "text": "A Public Key needs roads, bridges and trust signs: the I is the Infrastructure that supports it."
        },
        "priority": "High"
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
        "page": "11",
        "hook": {
          "type": "meaning",
          "text": "Windows encrypting individual files and folders, as opposed to BitLocker encrypting the whole disk."
        },
        "priority": "Low"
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
        "page": "12",
        "hook": {
          "type": "phrase",
          "text": "\"The Protected Motherboard\": a tiny trusted chip soldered onto one computer's board, holding that computer's keys."
        },
        "priority": "High"
      },
      {
        "id": "ac-0009",
        "q": "HSM",
        "a": "Hardware Security Module",
        "detail": "High-end cryptographic hardware (plug-in card or separate device) for large environments. It securely stores thousands of keys, backs them up, and offloads crypto work with accelerators.",
        "page": "12",
        "hook": {
          "type": "phrase",
          "text": "\"Heavy Security Machine\": a dedicated box, often rack-mounted, that stores and protects keys for many servers at once."
        },
        "priority": "High"
      },
      {
        "id": "ac-0327",
        "q": "PFS",
        "a": "Perfect Forward Secrecy",
        "detail": "Uses ephemeral key agreement so later compromise of a long-term private key does not expose previously established session keys.",
        "hook": {
          "type": "meaning",
          "text": "Forward secrecy protects past sessions."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0333",
        "q": "3DES",
        "a": "Triple Data Encryption Standard",
        "detail": "Legacy symmetric cipher that applies DES three times. It is deprecated and should not be used for new designs.",
        "hook": {
          "type": "meaning",
          "text": "Three DES operations; AES is the modern choice."
        },
        "priority": "Medium"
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
        "page": "16",
        "hook": {
          "type": "image",
          "text": "A Certificate is like a passport; the Authority is the office authorized to issue and sign it."
        },
        "priority": "High"
      },
      {
        "id": "ac-0011",
        "q": "CSR",
        "a": "Certificate signing request",
        "detail": "You create a key pair and send the public key (with identifying info) to the CA to be signed. The CA validates the request, signs the certificate, and returns it.",
        "page": "16",
        "hook": {
          "type": "phrase",
          "text": "\"Can you Sign this Request?\" You send your public key and details off, asking to be issued a certificate."
        },
        "priority": "High"
      },
      {
        "id": "ac-0012",
        "q": "SAN",
        "a": "Subject Alternative Name / Storage Area Network",
        "detail": "An X.509 certificate extension that lists additional identification information, allowing one certificate to support many different domains. Also: Storage Area Network - a high-speed network that provides block-level storage to servers, commonly used in enterprise data centers.",
        "page": "16",
        "hook": {
          "type": "phrase",
          "text": "SAN has two homes: certificates have a Subject with Alternative Names; servers store data in a Storage Area Network."
        },
        "priority": "High"
      },
      {
        "id": "ac-0013",
        "q": "CRL",
        "a": "Certificate Revocation List",
        "detail": "A list of revoked certificates maintained by the CA. It can contain many revocations in a large file.",
        "page": "16",
        "hook": {
          "type": "phrase",
          "text": "Certificate RIP List: the R means Revoked (Revocation). Imagine a list of canceled certificates stamped RIP."
        },
        "priority": "High"
      },
      {
        "id": "ac-0014",
        "q": "OCSP",
        "a": "Online Certificate Status Protocol",
        "detail": "Lets a browser check certificate revocation by asking an OCSP responder, usually over HTTP - more efficient than downloading a CRL. OCSP stapling puts the status in the TLS handshake.",
        "page": "17",
        "hook": {
          "type": "meaning",
          "text": "Instead of downloading the CA's whole revocation list, ask online about the status of just this one certificate."
        },
        "priority": "High"
      },
      {
        "id": "ac-0349",
        "q": "RA",
        "a": "Registration Authority / Recovery Agent",
        "detail": "In PKI, a registration authority verifies identities before certificate issuance; a recovery agent is authorized to help recover protected keys or encrypted data.",
        "hook": {
          "type": "meaning",
          "text": "Register identity or Recover data; context tells you which."
        },
        "priority": "Medium"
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
        "detail": "A sophisticated, well-resourced adversary or campaign that pursues a target over an extended period, adapts to defenses and seeks sustained access. Often associated with nation-states, but not limited to them.",
        "page": "18",
        "hook": {
          "type": "image",
          "text": "Like a squatter moving into your APaRTment: skilled, well funded, and stays hidden for months."
        },
        "priority": "High"
      }
    ]
  },
  "2.2 - Common Threat Vectors": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "19-20",
    "cards": [
      {
        "id": "ac-0017",
        "q": "XML",
        "a": "Extensible Markup Language",
        "detail": "A markup language used to describe data - for example, SVG images are described in XML. It's also an injectable data type.",
        "page": "19",
        "hook": {
          "type": "meaning",
          "text": "The X is eXtensible: you make up your own tags, like <name> or <price>, to describe the data."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0018",
        "q": "MSP",
        "a": "Managed service provider",
        "detail": "A provider that accesses many different customer networks from one location - a supply chain vector for attackers.",
        "page": "20",
        "hook": {
          "type": "phrase",
          "text": "\"My Support People\": the outside company you hand your IT to, and a back door into every one of its clients."
        },
        "priority": "High"
      },
      {
        "id": "ac-0324",
        "q": "MSSP",
        "a": "Managed Security Service Provider",
        "detail": "An external provider that manages security functions such as monitoring and incident detection. Distinguish from a general MSP.",
        "hook": {
          "type": "meaning",
          "text": "MSP plus Security = MSSP."
        },
        "priority": "High"
      },
      {
        "id": "ac-0331",
        "q": "BEC",
        "a": "Business Email Compromise",
        "detail": "Social engineering that impersonates a trusted business contact or compromises an email account to trick people into payments or disclosure.",
        "hook": {
          "type": "meaning",
          "text": "Fake boss or vendor email asking for money."
        },
        "priority": "High"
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
        "page": "22",
        "hook": {
          "type": "image",
          "text": "Dynamically Link to a Library book only when your program needs it: the DLL is the shared book."
        },
        "priority": "Medium"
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
        "page": "23",
        "hook": {
          "type": "sound",
          "text": "Say it \"tock-too\": in the tick-tock between checking something and using it, an attacker swaps it out."
        },
        "priority": "High"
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
        "page": "25",
        "hook": {
          "type": "sound",
          "text": "Say SEQUEL: a Structured Question (Query) Language. Picture a database answering your structured questions."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0022",
        "q": "SQLi",
        "a": "SQL injection",
        "detail": "Putting your own SQL requests into an existing application, often through a web form or field - possibly viewing or deleting all database information.",
        "page": "25",
        "hook": {
          "type": "meaning",
          "text": "SQL + i: picture a syringe labeled SQL injecting a query into a web form. The little i is injection."
        },
        "priority": "High"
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
        "page": "25",
        "hook": {
          "type": "meaning",
          "text": "The X looks like a cross: script crosses from one site into another user's browser. The obvious 3-letter name was already taken by stylesheets."
        },
        "priority": "High"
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
        "page": "26",
        "hook": {
          "type": "image",
          "text": "The product has reached the end of the road: the vendor stops selling it, and support is winding down."
        },
        "priority": "High"
      },
      {
        "id": "ac-0026",
        "q": "EOSL",
        "a": "End of service life",
        "detail": "The manufacturer stops selling a product and support is no longer available - no ongoing security patches or updates (a premium support option may exist).",
        "page": "26",
        "hook": {
          "type": "meaning",
          "text": "One letter longer than its cousin, and that extra S is for Service: it's completely gone. No patches, no help."
        },
        "priority": "Medium"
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
        "page": "29",
        "hook": {
          "type": "phrase",
          "text": "\"Catalog of Vulnerabilities for Everyone\": each known flaw gets a public ID number, like 2024-1234."
        },
        "priority": "High"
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
        "page": "32",
        "hook": {
          "type": "image",
          "text": "H heats, V ventilates, AC air-conditions: imagine a server room with three thermostat switches marked H, V and AC."
        },
        "priority": "Low"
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
        "page": "33",
        "hook": {
          "type": "image",
          "text": "One attacker slamming the door so nobody else can get service."
        },
        "priority": "High"
      },
      {
        "id": "ac-0030",
        "q": "DDoS",
        "a": "Distributed Denial of Service",
        "detail": "Launching an army of computers (usually a botnet) to bring down a service by using all its bandwidth or resources. Reflection and amplification make it bigger.",
        "page": "33",
        "hook": {
          "type": "meaning",
          "text": "The extra D at the front: the attack is spread out, a whole botnet slamming the door at once."
        },
        "priority": "High"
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
        "page": "34",
        "hook": {
          "type": "meaning",
          "text": "Tune a Radio to a different Frequency; Wi-Fi and jammers use radio waves too."
        },
        "priority": "Low"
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
        "page": "37",
        "hook": {
          "type": "sound",
          "text": "Say it \"sea-surf\": the attacker surfs on your logged-in session and forges a request that the site trusts because it comes from your browser."
        },
        "priority": "High"
      },
      {
        "id": "ac-0033",
        "q": "DEP",
        "a": "Data Execution Prevention",
        "detail": "A memory-protection feature that prevents code from executing in memory regions marked non-executable, helping mitigate attacks that try to run injected data as instructions.",
        "page": "37",
        "hook": {
          "type": "meaning",
          "text": "Data is NOT code. Execution of data? Prevent it. Picture a red stop sign on a data-only memory page."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0320",
        "q": "ARP",
        "a": "Address Resolution Protocol",
        "detail": "Maps IPv4 addresses to local link-layer MAC addresses. ARP spoofing can redirect local traffic for an on-path attack.",
        "hook": {
          "type": "meaning",
          "text": "ARP asks: which MAC owns this IP?"
        },
        "priority": "Medium"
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
        "page": "38",
        "hook": {
          "type": "phrase",
          "text": "Imagine a Message swallowed by a stomach that Digests it into a hash, marked with a big 5. The missing A is Algorithm."
        },
        "priority": "Medium"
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
        "page": "39",
        "hook": {
          "type": "meaning",
          "text": "A broken window is an Indicator Of a Compromise. IOC is the digital clue, not the attack itself."
        },
        "priority": "Medium"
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
        "page": "40",
        "hook": {
          "type": "image",
          "text": "Picture a bouncer holding an Access guest List to Control who enters. Think A-C-L, not the guests themselves."
        },
        "priority": "High"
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
        "page": "41",
        "hook": {
          "type": "meaning",
          "text": "Full Disk, not just a file: E is the lock (Encryption) covering the entire disk."
        },
        "priority": "High"
      },
      {
        "id": "ac-0039",
        "q": "EDR",
        "a": "Endpoint Detection and Response",
        "detail": "Endpoint protection with a lightweight agent that detects threats using behavioral analysis, machine learning, and process monitoring, then investigates and responds automatically.",
        "page": "41",
        "hook": {
          "type": "meaning",
          "text": "Antivirus grown up: it watches the endpoint, detects bad behavior, and responds (isolates, kills, rolls back)."
        },
        "priority": "High"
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
        "page": "42",
        "hook": {
          "type": "sound",
          "text": "Protects the hips: the body of one Host. It blocks attacks on that single machine."
        },
        "priority": "High"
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
        "page": "43",
        "hook": {
          "type": "phrase",
          "text": "\"Fast as a Service\": upload one function and it runs on demand. Also called serverless."
        },
        "priority": "High"
      },
      {
        "id": "ac-0042",
        "q": "API",
        "a": "Application Programming Interface",
        "detail": "The 'glue' that lets microservices work together as an application. Automation also uses APIs to talk to cloud services, firewalls, and operating systems. Plane: management plane (SDN) - an API is one way to configure and manage a device, along with SSH and a browser.",
        "page": "43",
        "hook": {
          "type": "image",
          "text": "An Application and a Programmer shake hands at an Interface, like a waiter taking a standardized order."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0346",
        "q": "VPC",
        "a": "Virtual Private Cloud",
        "detail": "A logically isolated virtual network in a cloud provider environment; uses subnets, routing and access controls.",
        "hook": {
          "type": "meaning",
          "text": "A private network inside a public cloud."
        },
        "priority": "Medium"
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
        "page": "44",
        "hook": {
          "type": "meaning",
          "text": "One physical switch split into separate virtual LANs that can't talk to each other without a router."
        },
        "priority": "High"
      },
      {
        "id": "ac-0044",
        "q": "SDN",
        "a": "Software Defined Networking",
        "detail": "Splitting a network device's functions into separate logical units - data, control, and management planes. Perfectly built for the cloud. Plane: all three - data, control, and management.",
        "page": "44",
        "hook": {
          "type": "meaning",
          "text": "The network's brain (control plane) moves into software, separate from the hardware that forwards traffic."
        },
        "priority": "High"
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
        "page": "44",
        "hook": {
          "type": "image",
          "text": "Your smart fridge, thermostat and doorbell, all online and often with weak default passwords."
        },
        "priority": "High"
      },
      {
        "id": "ac-0046",
        "q": "SCADA",
        "a": "Supervisory Control and Data Acquisition",
        "detail": "A large-scale, multi-site industrial control system where a PC manages equipment like power generation and manufacturing. Requires extensive segmentation.",
        "page": "45",
        "hook": {
          "type": "sound",
          "text": "Sounds like \"SCAry DAta\": the system that supervises and controls a whole power grid or factory."
        },
        "priority": "High"
      },
      {
        "id": "ac-0047",
        "q": "ICS",
        "a": "Industrial Control Systems",
        "detail": "Systems that control industrial equipment; SCADA is a large-scale, multi-site ICS.",
        "page": "45",
        "hook": {
          "type": "meaning",
          "text": "A factory labeled Industrial has a Control room full of Systems that run the machines."
        },
        "priority": "High"
      },
      {
        "id": "ac-0048",
        "q": "RTOS",
        "a": "Real-Time Operating System",
        "detail": "An OS with a deterministic processing schedule - no time to wait for other processes. Used in industrial equipment, automobiles, and military environments.",
        "page": "45",
        "hook": {
          "type": "meaning",
          "text": "Real-Time + OS: an Operating System must meet a deadline. Picture a brake pedal that cannot wait."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0049",
        "q": "HA",
        "a": "High availability",
        "detail": "Always on, always available - possibly many components working together (active/active). Higher availability almost always means higher costs.",
        "page": "45",
        "hook": {
          "type": "phrase",
          "text": "\"HA! It never goes down!\" Redundancy keeps it always up."
        },
        "priority": "High"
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
        "page": "48",
        "hook": {
          "type": "meaning",
          "text": "IDS Detects; IPS Prevents. Both start with Intrusion and end with System. P = the bouncer who blocks the door."
        },
        "priority": "High"
      },
      {
        "id": "ac-0051",
        "q": "IDS",
        "a": "Intrusion Detection System",
        "detail": "Watches network traffic and sends an alarm or alert. Commonly passive, examining a copy of the traffic, so it can't block in real time.",
        "page": "48",
        "hook": {
          "type": "phrase",
          "text": "\"I Detect Stuff\": it watches and alerts, but doesn't block anything."
        },
        "priority": "High"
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
        "page": "50",
        "hook": {
          "type": "meaning",
          "text": "Extend the Authentication Protocol like a power strip: plug in TLS, TTLS or other methods. E = Extensible."
        },
        "priority": "High"
      },
      {
        "id": "ac-0053",
        "q": "NAC",
        "a": "Network Access Control",
        "detail": "IEEE 802.1X is port-based NAC - you don't get access to the network until you authenticate.",
        "page": "50",
        "hook": {
          "type": "phrase",
          "text": "\"No Admission without a Check-up\": a device must pass a health and identity check before it gets on the network."
        },
        "priority": "High"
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
        "page": "50",
        "hook": {
          "type": "image",
          "text": "A Network receptionist Translates your private Address to a public Address. N-A-T: network, address, translation."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0055",
        "q": "UTM",
        "a": "Unified Threat Management",
        "detail": "An all-in-one security appliance - URL filter, content and malware inspection, spam filter, router/switch, firewall, IDS/IPS, bandwidth shaper, and VPN endpoint.",
        "page": "51",
        "hook": {
          "type": "phrase",
          "text": "Unify many Threat defenses under one Manager: picture one Swiss Army knife labeled UTM."
        },
        "priority": "High"
      },
      {
        "id": "ac-0056",
        "q": "NGFW",
        "a": "Next-generation firewall",
        "detail": "A layer 7 (application) firewall that analyzes all data in every packet - also called an application layer gateway, stateful multilayer inspection, or deep packet inspection.",
        "page": "51",
        "hook": {
          "type": "meaning",
          "text": "The \"next generation\" of the classic: it understands applications, not just ports."
        },
        "priority": "High"
      },
      {
        "id": "ac-0057",
        "q": "WAF",
        "a": "Web application firewall",
        "detail": "Applies rules to HTTP/HTTPS conversations and allows or denies based on expected input - e.g., blocking SQL injection.",
        "page": "51",
        "hook": {
          "type": "image",
          "text": "A big dog going \"WAF!\" at the door of your website, barking at SQL injection and XSS."
        },
        "priority": "High"
      },
      {
        "id": "ac-0058",
        "q": "PCI DSS",
        "a": "Payment Card Industry Data Security Standard",
        "detail": "The security standard for card data. WAFs are a major focus, segmentation is mandated, and it requires annual risk assessments.",
        "page": "51",
        "hook": {
          "type": "meaning",
          "text": "Split the six letters into two signs: PCI = the Payment Card Industry; DSS = its Data Security rulebook (Standard)."
        },
        "priority": "High"
      },
      {
        "id": "ac-0329",
        "q": "SWG",
        "a": "Secure Web Gateway",
        "detail": "Filters and inspects web traffic to enforce policy and help block malicious sites and downloads.",
        "hook": {
          "type": "meaning",
          "text": "A security gate for web traffic."
        },
        "priority": "Medium"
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
        "page": "51",
        "hook": {
          "type": "image",
          "text": "A private, encrypted tunnel through the public internet."
        },
        "priority": "High"
      },
      {
        "id": "ac-0060",
        "q": "SSL",
        "a": "Secure Sockets Layer",
        "detail": "A legacy cryptographic protocol for securing network communications, superseded by TLS. Modern HTTPS and so-called SSL VPNs generally use TLS; SSL itself is obsolete.",
        "page": "51",
        "hook": {
          "type": "meaning",
          "text": "Picture a socket with a padlock and a protective Layer around it: Secure + Sockets + Layer. SSL is the older one."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0061",
        "q": "SD-WAN",
        "a": "Software Defined Networking in a Wide Area Network",
        "detail": "A WAN built for the cloud - cloud apps communicate directly to the cloud without hopping through a central point. It doesn't adequately address security.",
        "page": "51",
        "hook": {
          "type": "meaning",
          "text": "A wide-area network run by software, picking the best path to cloud apps over any link."
        },
        "priority": "High"
      },
      {
        "id": "ac-0062",
        "q": "SASE",
        "a": "Secure Access Service Edge",
        "detail": "A cloud-delivered architecture combining networking (often SD-WAN) with security services such as secure web gateways, CASB and zero-trust network access. It applies access and security policy close to users and applications.",
        "page": "51",
        "hook": {
          "type": "sound",
          "text": "Say it \"sassy\": a sassy cloud edge that bundles networking and security close to wherever the user is."
        },
        "priority": "High"
      },
      {
        "id": "ac-0328",
        "q": "RDP",
        "a": "Remote Desktop Protocol",
        "detail": "Provides graphical remote access to a computer. Restrict exposure and secure it with strong authentication and access controls.",
        "hook": {
          "type": "meaning",
          "text": "Remote Desktop = control another screen."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0342",
        "q": "SMB",
        "a": "Server Message Block",
        "detail": "A protocol for network file and printer sharing; restrict exposure and use secure versions.",
        "hook": {
          "type": "meaning",
          "text": "SMB shares files; legacy SMB can be risky."
        },
        "priority": "Medium"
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
        "page": "53",
        "hook": {
          "type": "meaning",
          "text": "Any info that points to one specific person: name, SSN, birthdate, address."
        },
        "priority": "High"
      },
      {
        "id": "ac-0064",
        "q": "PHI",
        "a": "Protected Health Information",
        "detail": "Health information associated with an individual - health status, health care records, payments for health care.",
        "page": "53",
        "hook": {
          "type": "meaning",
          "text": "The H is for Health: medical records, which HIPAA protects."
        },
        "priority": "High"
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
        "page": "53",
        "hook": {
          "type": "meaning",
          "text": "A security guard riding the Transport Layer: TLS protects data traveling between applications. T = Transport, L = Layer."
        },
        "priority": "High"
      },
      {
        "id": "ac-0066",
        "q": "IPsec",
        "a": "Internet Protocol Security",
        "detail": "A suite of protocols that protects IP packets at the network layer through authentication, integrity and optionally encryption. Commonly used in site-to-site VPNs; supports transport and tunnel modes.",
        "page": "53",
        "hook": {
          "type": "meaning",
          "text": "Security bolted onto the IP layer itself, encrypting every packet. It's the classic site-to-site VPN."
        },
        "priority": "High"
      },
      {
        "id": "ac-0334",
        "q": "AH",
        "a": "Authentication Header",
        "detail": "IPsec protocol providing integrity and origin authentication, but not encryption of the payload.",
        "hook": {
          "type": "meaning",
          "text": "AH authenticates; it does not hide data."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0335",
        "q": "ESP",
        "a": "Encapsulating Security Payload",
        "detail": "IPsec protocol that can encrypt payloads and provide integrity and authentication.",
        "hook": {
          "type": "meaning",
          "text": "ESP protects the payload, including confidentiality."
        },
        "priority": "Medium"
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
        "page": "56",
        "hook": {
          "type": "image",
          "text": "A chicken coop where the hens keep laying eggs right through the storm: keep operations going during a disaster."
        },
        "priority": "High"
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
        "page": "58",
        "hook": {
          "type": "image",
          "text": "UPS keeps the Power UP. The S is the Supply that must be Uninterruptible: imagine a PC still glowing in a blackout."
        },
        "priority": "High"
      }
    ]
  },
  "4.1 - Hardening Targets": {
    "domain": "4.0 - Security Operations",
    "page": "59-60",
    "cards": [
      {
        "id": "ac-0347",
        "q": "SED",
        "a": "Self-Encrypting Drive",
        "detail": "Storage device that performs encryption internally to protect data at rest.",
        "hook": {
          "type": "meaning",
          "text": "The drive encrypts itself."
        },
        "priority": "Medium"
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
        "page": "60",
        "hook": {
          "type": "meaning",
          "text": "The company manages the entire phone or tablet: policies, apps, and remote wipe."
        },
        "priority": "High"
      },
      {
        "id": "ac-0071",
        "q": "BYOD",
        "a": "Bring Your Own Device",
        "detail": "The employee owns the device but it must meet company requirements. Difficult to secure since it's both a home and work device.",
        "page": "60",
        "hook": {
          "type": "image",
          "text": "Like BYOB, but you bring your own phone or laptop to the party (work)."
        },
        "priority": "High"
      },
      {
        "id": "ac-0072",
        "q": "COPE",
        "a": "Corporate owned, personally enabled",
        "detail": "The company buys the device for both corporate and personal use, and keeps full control - information can be deleted at any time.",
        "page": "61",
        "hook": {
          "type": "meaning",
          "text": "The company owns it, but you're allowed to use it personally. You COPE with both roles on one phone."
        },
        "priority": "High"
      },
      {
        "id": "ac-0073",
        "q": "CYOD",
        "a": "Choose Your Own Device",
        "detail": "Similar to COPE, but the user chooses the device.",
        "page": "61",
        "hook": {
          "type": "meaning",
          "text": "Choose from the company's menu of approved models. The company still owns it."
        },
        "priority": "High"
      },
      {
        "id": "ac-0074",
        "q": "PAN",
        "a": "Personal Area Network",
        "detail": "A short-range network around an individual, connecting devices such as phones, watches and earbuds. Bluetooth is a common wireless PAN technology; PANs are not limited to Bluetooth.",
        "page": "61",
        "hook": {
          "type": "image",
          "text": "Picture yourself standing in a frying PAN with a tiny Personal Area Network of phone, watch and earbuds inside it."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0322",
        "q": "COBO",
        "a": "Corporate-Owned, Business-Only",
        "detail": "A company-owned device restricted to business use, unlike COPE, which allows personal use.",
        "hook": {
          "type": "meaning",
          "text": "The last two letters mean Business Only."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0330",
        "q": "UEM",
        "a": "Unified Endpoint Management",
        "detail": "Centrally manages and secures endpoints across device types, including desktops, laptops and mobile devices.",
        "hook": {
          "type": "meaning",
          "text": "Unified = one management platform for endpoints."
        },
        "priority": "Medium"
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
        "page": "61",
        "hook": {
          "type": "meaning",
          "text": "A MIC (microphone) repeats a Message; Check its Integrity to make sure nobody changed the words."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0076",
        "q": "PSK",
        "a": "Pre-shared key",
        "detail": "A shared wireless password. WPA2 PSKs can be brute forced after capturing the hash; WPA3-Personal uses PSK with SAE.",
        "page": "61",
        "hook": {
          "type": "meaning",
          "text": "Everyone gets the same Wi-Fi password ahead of time."
        },
        "priority": "High"
      },
      {
        "id": "ac-0077",
        "q": "WPA3",
        "a": "Wi-Fi Protected Access 3",
        "detail": "The third generation of Wi-Fi Protected Access, introduced in 2018. WPA3-Personal uses SAE instead of WPA2-Personal's PSK-based authentication, making passive offline password guessing much harder; it still uses a four-way handshake to establish session keys. Uses AES-based cipher suites and requires protected management frames.",
        "page": "61",
        "hook": {
          "type": "meaning",
          "text": "A Wi-Fi door marked Protected Access, version 3. The 3 is the generation, not a different acronym from WPA2."
        },
        "priority": "High"
      },
      {
        "id": "ac-0080",
        "q": "SAE",
        "a": "Simultaneous Authentication of Equals",
        "detail": "WPA3's Diffie-Hellman derived key exchange with mutual authentication (the dragonfly handshake). Everyone gets a different session key, even with the same PSK.",
        "page": "61",
        "hook": {
          "type": "image",
          "text": "Two equals shaking hands at the same time (the Dragonfly handshake). No hash for an attacker to crack offline."
        },
        "priority": "High"
      },
      {
        "id": "ac-0081",
        "q": "RADIUS",
        "a": "Remote Authentication Dial-in User Service",
        "detail": "A common AAA protocol that centralizes authentication for routers, switches, firewalls, servers, VPN, and 802.1X - not just for dial-in.",
        "page": "62",
        "hook": {
          "type": "image",
          "text": "Draw a RADIUS from a central server to a Remote User dialing in for Authentication Service. The D is Dial-in."
        },
        "priority": "High"
      },
      {
        "id": "ac-0336",
        "q": "CCMP",
        "a": "Counter Mode with Cipher Block Chaining Message Authentication Code Protocol",
        "detail": "AES-based Wi-Fi protection providing confidentiality and integrity, associated with WPA2.",
        "hook": {
          "type": "meaning",
          "text": "CCMP is the AES protection used by WPA2."
        },
        "priority": "Medium"
      }
    ]
  },
  "4.1 - Application Security": {
    "domain": "4.0 - Security Operations",
    "page": "62-63",
    "cards": [
      {
        "id": "ac-0083",
        "q": "SAST",
        "a": "Static Application Security Testing",
        "detail": "Static code analyzers that find flaws like buffer overflows and database injections. Not everything can be found, and false positives must be verified.",
        "page": "63",
        "hook": {
          "type": "meaning",
          "text": "Static means it reads the source code without running it."
        },
        "priority": "High"
      },
      {
        "id": "ac-0084",
        "q": "UAC",
        "a": "User Account Control",
        "detail": "A Windows security feature that normally runs applications with standard privileges and prompts for consent or administrator credentials when elevated privileges are needed. It helps prevent unauthorized system changes; it is not an application sandbox.",
        "page": "63",
        "hook": {
          "type": "image",
          "text": "Windows asks whether a User Account can take Control of administrator-level changes. Picture that elevation prompt."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0326",
        "q": "OWASP",
        "a": "Open Worldwide Application Security Project",
        "detail": "A nonprofit project providing application security guidance, including the OWASP Top 10 web application risk categories.",
        "hook": {
          "type": "meaning",
          "text": "Think OWASP Top 10 = common web application risks."
        },
        "priority": "High"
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
        "detail": "A team that prepares for, coordinates and responds to computer-security incidents. Carnegie Mellon's CERT is a well-known example and publishes the Basic Fuzzing Framework (BFF).",
        "page": "64",
        "hook": {
          "type": "meaning",
          "text": "Picture an ambulance marked CERT: a Computer Emergency gets a Response Team, not a medical team."
        },
        "priority": "Medium"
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
        "page": "65",
        "hook": {
          "type": "meaning",
          "text": "OS + INT: Open Source + Intelligence. Imagine an open newspaper full of intelligence clues."
        },
        "priority": "High"
      },
      {
        "id": "ac-0332",
        "q": "ATT&CK",
        "a": "Adversarial Tactics, Techniques, and Common Knowledge",
        "detail": "MITRE knowledge base categorizing adversary behaviors; useful for threat hunting and mapping detection coverage.",
        "hook": {
          "type": "meaning",
          "text": "Tactics = why; techniques = how."
        },
        "priority": "Medium"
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
        "page": "65",
        "hook": {
          "type": "meaning",
          "text": "NIST = National Institute + Standards and Technology. Picture a national laboratory with a ruler (standards) and a computer (technology)."
        },
        "priority": "High"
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
        "page": "66",
        "hook": {
          "type": "meaning",
          "text": "CVE names the flaw. This one scores it from 0 to 10."
        },
        "priority": "High"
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
        "page": "68",
        "hook": {
          "type": "sound",
          "text": "SEE 'EM: see Security Information and Events all Managed together. Imagine a dashboard where you can SEE 'EM all."
        },
        "priority": "High"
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
        "page": "69",
        "hook": {
          "type": "meaning",
          "text": "Security Content gets Automated by a common Protocol. Picture scanners following the same security checklist automatically."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0094",
        "q": "CIS",
        "a": "Center for Internet Security",
        "detail": "Publishes popular security benchmarks - best-practice minimum settings for OSes, cloud providers, mobile devices, and more.",
        "page": "69",
        "hook": {
          "type": "meaning",
          "text": "A Center devoted to Internet Security: picture a central building handing out hardening benchmarks."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0095",
        "q": "DLP",
        "a": "Data Loss Prevention",
        "detail": "Stops sensitive data (SSNs, card numbers, medical records) from leaking - on endpoints (in use), the network (in motion), servers (at rest), email, and cloud.",
        "page": "70",
        "hook": {
          "type": "phrase",
          "text": "\"Don't Let it Pass\": stops sensitive data from leaving the organization."
        },
        "priority": "High"
      },
      {
        "id": "ac-0096",
        "q": "SNMP",
        "a": "Simple Network Management Protocol",
        "detail": "Polls devices for statistics over udp/161 to build historical graphs. SNMP traps send threshold alerts over udp/162.",
        "page": "70",
        "hook": {
          "type": "meaning",
          "text": "Simple Network Manager Polls. P really means Protocol: picture a manager polling every network device for its stats."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0097",
        "q": "MIB",
        "a": "Management Information Base",
        "detail": "The SNMP database of data, which contains OIDs.",
        "page": "70",
        "hook": {
          "type": "image",
          "text": "\"Men In Black\" files: the database of everything a device knows about itself. SNMP looks things up in it."
        },
        "priority": "Low"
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
        "page": "71",
        "hook": {
          "type": "meaning",
          "text": "UR = Uniform Resource. L = Locator: a map pin showing WHERE the resource lives. URI instead Identifies it."
        },
        "priority": "Low"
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
        "page": "72",
        "hook": {
          "type": "meaning",
          "text": "Linux, security-enhanced by the NSA with mandatory access control."
        },
        "priority": "Medium"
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
        "page": "73",
        "hook": {
          "type": "image",
          "text": "Like sunscreen protects your skin, this DNS record protects your domain: a list of servers allowed to send your mail."
        },
        "priority": "High"
      },
      {
        "id": "ac-0103",
        "q": "DKIM",
        "a": "DomainKeys Identified Mail",
        "detail": "The mail server digitally signs all outgoing mail; receivers validate it with the public key in the DKIM DNS TXT record.",
        "page": "73",
        "hook": {
          "type": "meaning",
          "text": "Outgoing mail gets a digital signature made with keys, and the public key is published in the domain's DNS."
        },
        "priority": "High"
      },
      {
        "id": "ac-0104",
        "q": "DMARC",
        "a": "Domain-based Message Authentication, Reporting, and Conformance",
        "detail": "An extension of SPF and DKIM. The domain owner's DNS policy tells receivers to accept, send to spam, or reject failing mail, and compliance reports are sent back.",
        "page": "73",
        "hook": {
          "type": "meaning",
          "text": "DM + ARC: Domain-based Message + Authentication, Reporting, Conformance. Picture a mail arch checking identity, sending a report, and enforcing policy."
        },
        "priority": "High"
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
        "page": "73",
        "hook": {
          "type": "meaning",
          "text": "Raises an alarm when an important file's integrity changes."
        },
        "priority": "High"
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
        "page": "75",
        "hook": {
          "type": "meaning",
          "text": "EDR extended beyond the endpoint to network, cloud and email, all correlated together."
        },
        "priority": "High"
      },
      {
        "id": "ac-0345",
        "q": "UBA",
        "a": "User Behavior Analytics",
        "detail": "Analyzes user activity for anomalies such as unusual access patterns; UEBA extends analysis to entities such as devices.",
        "hook": {
          "type": "meaning",
          "text": "UBA = unusual user behavior; UEBA adds entities."
        },
        "priority": "High"
      },
      {
        "id": "ac-0348",
        "q": "PUP",
        "a": "Potentially Unwanted Program",
        "detail": "Software that may be unwanted or risky, such as adware or bundled applications, even if not clearly malicious.",
        "hook": {
          "type": "meaning",
          "text": "Unwanted does not always mean malware."
        },
        "priority": "Medium"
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
        "page": "75",
        "hook": {
          "type": "sound",
          "text": "\"I am\": who I am, and what I'm allowed to access."
        },
        "priority": "High"
      },
      {
        "id": "ac-0109",
        "q": "SSO",
        "a": "Single sign-on",
        "detail": "Provide credentials one time to access all available or assigned resources. Usually limited by time, and the infrastructure must support it.",
        "page": "75",
        "hook": {
          "type": "meaning",
          "text": "Log in once, get into many apps."
        },
        "priority": "High"
      },
      {
        "id": "ac-0110",
        "q": "LDAP",
        "a": "Lightweight Directory Access Protocol",
        "detail": "The protocol for reading and writing directories over an IP network - used to query and update an X.500 directory like Active Directory.",
        "page": "76",
        "hook": {
          "type": "meaning",
          "text": "The lightweight way to look things up in a directory like Active Directory (port 389)."
        },
        "priority": "High"
      },
      {
        "id": "ac-0112",
        "q": "SAML",
        "a": "Security Assertion Markup Language",
        "detail": "An open standard for authentication and authorization through a third party. Its largest roadblock: it wasn't originally designed for mobile apps.",
        "page": "76",
        "hook": {
          "type": "sound",
          "text": "Say it \"Sam-el\": Sam vouches for you in an XML assertion so another website lets you in."
        },
        "priority": "High"
      },
      {
        "id": "ac-0323",
        "q": "IdP",
        "a": "Identity Provider",
        "detail": "A service that verifies a user's identity and provides identity assertions or tokens to other services in federated authentication.",
        "hook": {
          "type": "meaning",
          "text": "The IdP vouches for who you are."
        },
        "priority": "High"
      },
      {
        "id": "ac-0325",
        "q": "OAuth",
        "a": "Open Authorization",
        "detail": "A delegated authorization framework that lets an application receive limited access to a resource without sharing the user's password. OAuth alone is not an authentication protocol.",
        "hook": {
          "type": "meaning",
          "text": "OAuth grants access; OIDC adds identity."
        },
        "priority": "High"
      },
      {
        "id": "ac-0337",
        "q": "CHAP",
        "a": "Challenge Handshake Authentication Protocol",
        "detail": "Legacy challenge-response authentication protocol; avoids sending a plaintext password but is not a modern strong authentication choice.",
        "hook": {
          "type": "meaning",
          "text": "Challenge, response, verification."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0343",
        "q": "NTLM",
        "a": "NT LAN Manager",
        "detail": "Legacy Windows challenge-response authentication protocol. Kerberos is generally preferred in modern Active Directory environments.",
        "hook": {
          "type": "meaning",
          "text": "NTLM = older Windows authentication."
        },
        "priority": "Medium"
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
        "a": "Mandatory Access Control / Media Access Control / Message Authentication Code",
        "detail": "The OS limits operations based on security clearance labels (confidential, secret, top secret). The administrator decides; users can't change it. Also: Media Access Control - the data-link layer addressing used by Ethernet and Wi-Fi devices, commonly used for local network delivery, device identification, and filtering. Also: Message Authentication Code — a keyed cryptographic tag for verifying message integrity and authenticity.",
        "page": "77",
        "hook": {
          "type": "meaning",
          "text": "Three meanings: Mandatory = clearance labels; Media = network hardware address; Message = keyed integrity tag."
        },
        "priority": "High"
      },
      {
        "id": "ac-0114",
        "q": "DAC",
        "a": "Discretionary Access Control",
        "detail": "Used in most OSes - the owner controls who has access. Very flexible but very weak security.",
        "page": "77",
        "hook": {
          "type": "meaning",
          "text": "The owner decides, at their own discretion, who gets access."
        },
        "priority": "High"
      },
      {
        "id": "ac-0115",
        "q": "RBAC",
        "a": "Role-based Access Control / Rule-based Access Control",
        "detail": "Access based on your role in the organization (manager, team lead). Rights are gained implicitly; Windows uses Groups. Rule-based access control instead evaluates rules or conditions, such as time or network restrictions.",
        "page": "77",
        "hook": {
          "type": "meaning",
          "text": "Role = job; Rule = condition."
        },
        "priority": "High"
      },
      {
        "id": "ac-0116",
        "q": "ABAC",
        "a": "Attribute-based access control",
        "detail": "A context-aware 'next generation' model combining many parameters - resource, IP address, time of day, desired action, relationship to the data.",
        "page": "77",
        "hook": {
          "type": "meaning",
          "text": "Lots of attributes (who, where, when, what device) all feed into the access decision."
        },
        "priority": "High"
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
        "page": "78",
        "hook": {
          "type": "meaning",
          "text": "More than one type: something you know, have, or are."
        },
        "priority": "High"
      },
      {
        "id": "ac-0118",
        "q": "PIN",
        "a": "Personal identification number",
        "detail": "A 'something you know' factor, not typically contained anywhere on a smart card or ATM card.",
        "page": "78",
        "hook": {
          "type": "meaning",
          "text": "A PIN is your Personal IDentification Number: picture pinning a number badge to yourself before using an ATM."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0319",
        "q": "2FA",
        "a": "Two-Factor Authentication",
        "detail": "Authentication using two distinct factor types, such as a password and a physical security key. A subset of MFA.",
        "hook": {
          "type": "meaning",
          "text": "Two factors, not two passwords."
        },
        "priority": "High"
      },
      {
        "id": "ac-0338",
        "q": "OTP",
        "a": "One-Time Password",
        "detail": "A code intended for one use or short validity, generated by a token or authentication service. HOTP uses a counter; TOTP uses time.",
        "hook": {
          "type": "meaning",
          "text": "One code, one use."
        },
        "priority": "High"
      },
      {
        "id": "ac-0339",
        "q": "FAR",
        "a": "False Acceptance Rate",
        "detail": "The rate at which a biometric system incorrectly accepts an unauthorized person.",
        "hook": {
          "type": "meaning",
          "text": "False Accept = wrong person gets in."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0340",
        "q": "FRR",
        "a": "False Rejection Rate",
        "detail": "The rate at which a biometric system incorrectly rejects an authorized person.",
        "hook": {
          "type": "meaning",
          "text": "False Reject = right person gets blocked."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0341",
        "q": "PIV",
        "a": "Personal Identity Verification",
        "detail": "A federal identity credential standard used with smart cards and certificates for authentication.",
        "hook": {
          "type": "meaning",
          "text": "PIV is a government identity smart card credential."
        },
        "priority": "Medium"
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
        "detail": "Information stored electronically, including email, documents, messages, databases and logs. In litigation, ESI may be preserved under a legal hold and collected during e-discovery.",
        "page": "82",
        "hook": {
          "type": "meaning",
          "text": "Electronic evidence Stored as Information: imagine a lawyer placing email, files and logs in a digital evidence locker."
        },
        "priority": "Low"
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
        "page": "84",
        "hook": {
          "type": "meaning",
          "text": "Acceptable Use? Policy. Picture an AUP sign above your work computer listing what is acceptable."
        },
        "priority": "High"
      },
      {
        "id": "ac-0121",
        "q": "SDLC",
        "a": "Software development lifecycle",
        "detail": "The framework for getting from idea to application (also systems or application development life cycle). There's no single 'best way.'",
        "page": "85",
        "hook": {
          "type": "meaning",
          "text": "Plan, code, test, deploy, maintain: a cycle for building software."
        },
        "priority": "High"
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
        "page": "85",
        "hook": {
          "type": "meaning",
          "text": "The global standards body behind 27001. The name comes from the Greek \"isos\", meaning equal."
        },
        "priority": "Medium"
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
        "page": "86",
        "hook": {
          "type": "image",
          "text": "Your SOC soars: orchestration and automation let the response fly without manual clicks."
        },
        "priority": "High"
      },
      {
        "id": "ac-0350",
        "q": "SOP",
        "a": "Standard Operating Procedure",
        "detail": "A documented sequence of steps for consistently performing a task, such as handling alerts or provisioning accounts.",
        "hook": {
          "type": "meaning",
          "text": "Standard steps for operations."
        },
        "priority": "High"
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
        "page": "87",
        "hook": {
          "type": "phrase",
          "text": "Keep the company's financial SOX clean: US rules for public companies' financial reporting, passed after Enron."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0125",
        "q": "HIPAA",
        "a": "Health Insurance Portability and Accountability Act",
        "detail": "Extensive healthcare standards for the storage, use, and transmission of health care information, with fines and prison time for violations.",
        "page": "87",
        "hook": {
          "type": "meaning",
          "text": "HIP + AA: Health Insurance Portability + Accountability Act. Picture carrying your health insurance on your HIP, with two A stamps (Accountability Act)."
        },
        "priority": "High"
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
        "detail": "The expected number of occurrences of an event per year. For example, one event every five years gives ARO = 0.2; four events per year gives ARO = 4. ALE = ARO x SLE.",
        "page": "88",
        "hook": {
          "type": "meaning",
          "text": "Annualized = per year; Rate of Occurrence = how often. Picture tally marks on a yearly calendar, even fractions of an event."
        },
        "priority": "High"
      },
      {
        "id": "ac-0127",
        "q": "AV",
        "a": "Asset Value / Antivirus",
        "detail": "The value of an asset to the organization, including its cost, effect on sales, and potential regulatory fines. SLE = AV x EF. In endpoint security, AV can also mean antivirus, software that detects and helps prevent malware.",
        "page": "88",
        "hook": {
          "type": "meaning",
          "text": "Risk equation: asset value in dollars. Endpoint security: antivirus."
        },
        "priority": "High"
      },
      {
        "id": "ac-0128",
        "q": "EF",
        "a": "Exposure factor",
        "detail": "The percentage of value lost due to an incident - losing a quarter is 0.25, losing the entire asset is 1.0.",
        "page": "88",
        "hook": {
          "type": "meaning",
          "text": "The percentage of the asset you lose in one incident."
        },
        "priority": "High"
      },
      {
        "id": "ac-0129",
        "q": "SLE",
        "a": "Single Loss Expectancy",
        "detail": "The monetary loss if a single event occurs: SLE = AV x EF. A $1,000 laptop stolen = $1,000.",
        "page": "88",
        "hook": {
          "type": "meaning",
          "text": "AV × EF: the cost of ONE incident."
        },
        "priority": "High"
      },
      {
        "id": "ac-0130",
        "q": "ALE",
        "a": "Annualized Loss Expectancy",
        "detail": "The expected yearly loss: ALE = ARO x SLE. Seven $1,000 laptops stolen a year = $7,000.",
        "page": "88",
        "hook": {
          "type": "phrase",
          "text": "SLE × ARO: the yearly bill. Buy everyone an ale every year."
        },
        "priority": "High"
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
        "page": "89",
        "hook": {
          "type": "meaning",
          "text": "TIME: how long until we're back up and running."
        },
        "priority": "High"
      },
      {
        "id": "ac-0132",
        "q": "RPO",
        "a": "Recovery point objective",
        "detail": "How much data loss is acceptable - how far back the restored data goes.",
        "page": "89",
        "hook": {
          "type": "meaning",
          "text": "POINT: how far back the last good data is, meaning how much data you can afford to lose."
        },
        "priority": "High"
      },
      {
        "id": "ac-0133",
        "q": "MTTR",
        "a": "Mean time to repair",
        "detail": "The average time required to fix an issue, including diagnosis - important for the cost of unplanned outages.",
        "page": "89",
        "hook": {
          "type": "meaning",
          "text": "MT = Mean Time. TR = To Repair: start a stopwatch at the breakdown and stop it at the fix. R = Repair."
        },
        "priority": "High"
      },
      {
        "id": "ac-0134",
        "q": "MTBF",
        "a": "Mean time between failures",
        "detail": "The time between outages: total uptime / number of breakdowns. Used to statistically plan for outages.",
        "page": "89",
        "hook": {
          "type": "meaning",
          "text": "MT = Mean Time. BF = Between Failures: measure the running time from one failure to the next, not the repair time."
        },
        "priority": "High"
      },
      {
        "id": "ac-0321",
        "q": "BIA",
        "a": "Business Impact Analysis",
        "detail": "Identifies critical business functions and the consequences of disruptions, helping set recovery priorities and targets such as RTO and RPO.",
        "hook": {
          "type": "meaning",
          "text": "Impact first; recovery targets follow."
        },
        "priority": "High"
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
        "page": "91",
        "hook": {
          "type": "meaning",
          "text": "A contract's promised uptime and response times, with penalties if they're missed."
        },
        "priority": "High"
      },
      {
        "id": "ac-0136",
        "q": "MOU",
        "a": "Memorandum of Understanding",
        "detail": "A written statement of shared understanding, goals and intended cooperation between parties. It is often nonbinding, but enforceability depends on its wording and applicable law.",
        "page": "91",
        "hook": {
          "type": "meaning",
          "text": "MOU = Memorandum Of Understanding: picture two parties saying \"we understand our shared goals\" before spelling out specific commitments in an MOA."
        },
        "priority": "High"
      },
      {
        "id": "ac-0137",
        "q": "MOA",
        "a": "Memorandum of Agreement",
        "detail": "A written agreement specifying parties' agreed responsibilities, objectives and commitments. Often more specific than an MOU; whether it is legally binding depends on its terms and applicable law.",
        "page": "91",
        "hook": {
          "type": "meaning",
          "text": "One step up from \"understanding\": both sides agree to specific roles and duties, but it's still not a full contract."
        },
        "priority": "High"
      },
      {
        "id": "ac-0138",
        "q": "MSA",
        "a": "Master Service Agreement",
        "detail": "A legal contract and broad framework of terms; future projects are based on it.",
        "page": "91",
        "hook": {
          "type": "meaning",
          "text": "The master contract. Future SOWs and work orders hang off it."
        },
        "priority": "High"
      },
      {
        "id": "ac-0139",
        "q": "SOW",
        "a": "Statement of Work",
        "detail": "A specific list of items to complete, used with an MSA - scope, location, deliverables, schedule, and acceptance criteria.",
        "page": "91",
        "hook": {
          "type": "phrase",
          "text": "What you SOW you reap: exactly what work will be done, by when, and for how much."
        },
        "priority": "High"
      },
      {
        "id": "ac-0140",
        "q": "WO",
        "a": "Work order",
        "detail": "An authorization or instruction to perform a specific task or service, often under an MSA. A SOW describes the scope and deliverables; a work order directs or authorizes the work.",
        "page": "91",
        "hook": {
          "type": "meaning",
          "text": "A WO is a Work Order: picture a boss handing you a slip ORDERING one specific piece of WORK."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0141",
        "q": "NDA",
        "a": "Non-disclosure agreement",
        "detail": "A formal confidentiality contract protecting trade secrets and business activities. Can be unilateral (one-way) or bilateral (mutual).",
        "page": "91",
        "hook": {
          "type": "meaning",
          "text": "You agree to keep the secrets secret."
        },
        "priority": "High"
      },
      {
        "id": "ac-0142",
        "q": "BPA",
        "a": "Business Partners Agreement",
        "detail": "An agreement for going into business together - owner stake, financial contract, decision-making, and contingencies like disaster recovery.",
        "page": "91",
        "hook": {
          "type": "meaning",
          "text": "Partners agree on ownership, responsibilities and obligations."
        },
        "priority": "High"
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
        "page": "92",
        "hook": {
          "type": "meaning",
          "text": "G-L-B: three surnames on a bank vault (Gramm, Leach, Bliley). A = Act; their law protects financial customer information."
        },
        "priority": "Low"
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
        "page": "93",
        "hook": {
          "type": "meaning",
          "text": "The EU privacy law: consent, breach notice, the right to be forgotten."
        },
        "priority": "High"
      },
      {
        "id": "ac-0344",
        "q": "DPO",
        "a": "Data Protection Officer",
        "detail": "A role responsible for advising on data protection and monitoring privacy compliance; the title may also be called Data Privacy Officer in study materials.",
        "hook": {
          "type": "meaning",
          "text": "DPO focuses on protecting personal data."
        },
        "priority": "Medium"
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
        "detail": "A symmetric block-cipher standard for protecting data using the same secret key to encrypt and decrypt. Commonly used for full-disk encryption, Wi-Fi protection, VPNs, and encrypted files.",
        "hook": {
          "type": "meaning",
          "text": "Picture the gold Standard of Advanced Encryption: one key locks and unlocks the same safe. AES = the symmetric standard."
        },
        "priority": "High"
      },
      {
        "id": "ac-0147",
        "q": "AI",
        "a": "Artificial Intelligence",
        "detail": "Computer systems that perform tasks associated with human intelligence, including pattern recognition and decision support. Commonly used in detection tools, automation, content generation, and security analysis.",
        "hook": {
          "type": "meaning",
          "text": "Machines that learn and reason, and that attackers and defenders both now use."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0148",
        "q": "AP",
        "a": "Access Point",
        "detail": "A network device that provides wireless clients access to a wired network. Commonly used to provide Wi-Fi connectivity.",
        "hook": {
          "type": "meaning",
          "text": "A wireless Access Point is the point where you gain Access. Picture a Wi-Fi access door on the ceiling."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0149",
        "q": "ASLR",
        "a": "Address Space Layout Randomization",
        "detail": "A memory-protection technique that randomizes where code and data are placed in memory. Commonly used to make memory-exploitation attacks less reliable.",
        "hook": {
          "type": "image",
          "text": "Shuffles where things load in memory every time, like moving the furniture so a burglar can't find anything in the dark."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0150",
        "q": "BCP",
        "a": "Business Continuity Plan",
        "detail": "A plan for maintaining or restoring critical business functions during disruption. Commonly used to guide continuity actions during outages or disasters.",
        "hook": {
          "type": "meaning",
          "text": "Business Continues, Plan activated. BCP keeps the business working; DRP gets damaged IT back."
        },
        "priority": "High"
      },
      {
        "id": "ac-0151",
        "q": "BIOS",
        "a": "Basic Input/Output System",
        "detail": "Firmware that initializes hardware and begins the boot process on older systems. Commonly used in legacy systems; modern systems generally use UEFI.",
        "hook": {
          "type": "meaning",
          "text": "The old basic firmware that starts the PC and handles input and output. UEFI replaced it."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0153",
        "q": "CAPTCHA",
        "a": "Completely Automated Public Turing test to tell Computers and Humans Apart",
        "detail": "A challenge intended to distinguish human users from automated bots. Commonly used on login, registration, and web-form pages to reduce automated abuse.",
        "hook": {
          "type": "sound",
          "text": "CAP = Completely Automated Public; T = Turing test; C-H-A = Computers and Humans Apart. A CAPTCHA captures bots by telling the two apart."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0154",
        "q": "CASB",
        "a": "Cloud Access Security Broker",
        "detail": "A security control point between users and cloud services that provides visibility and policy enforcement. Commonly used to govern SaaS use, data protection, and shadow IT.",
        "hook": {
          "type": "sound",
          "text": "Picture a CASB security Broker standing between your Cloud Access and the cloud apps: a gatekeeper who enforces Security."
        },
        "priority": "High"
      },
      {
        "id": "ac-0155",
        "q": "CBC",
        "a": "Cipher Block Chaining",
        "detail": "A block-cipher mode that chains each plaintext block to the previous ciphertext block. Encountered in older encryption implementations; requires careful IV and integrity handling.",
        "hook": {
          "type": "meaning",
          "text": "Picture a chain of Cipher Blocks: each block links to the previous ciphertext. C-B-C = Cipher Block Chaining."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0157",
        "q": "CIRT",
        "a": "Computer Incident Response Team",
        "detail": "A team responsible for preparing for, responding to, and recovering from cybersecurity incidents. Commonly used for incident coordination, triage, containment, and lessons learned.",
        "hook": {
          "type": "sound",
          "text": "CIRT responds to an Incident; CERT responds to an Emergency. Both are Computer Response Teams."
        },
        "priority": "High"
      },
      {
        "id": "ac-0158",
        "q": "CISO",
        "a": "Chief Information Security Officer",
        "detail": "The senior executive responsible for an organization's information-security program. Commonly used as the accountable security leadership role.",
        "hook": {
          "type": "meaning",
          "text": "Chief + Information Security + Officer. Picture the executive wearing a badge marked Chief of Info Security, not the Chief Information Officer (CIO)."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0160",
        "q": "CP",
        "a": "Contingency Plan",
        "detail": "A documented approach for responding to an interruption of operations or systems. Commonly used for IT service recovery and operational continuity.",
        "hook": {
          "type": "meaning",
          "text": "A Contingency is a possible unexpected event. Picture a backup Plan labeled 'In Case Of Emergency'."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0161",
        "q": "CSP",
        "a": "Cloud Service Provider",
        "detail": "A provider that delivers cloud computing services such as IaaS, PaaS, or SaaS. Commonly used when discussing cloud responsibility and service models.",
        "hook": {
          "type": "meaning",
          "text": "AWS, Azure, Google Cloud: the companies that provide cloud services."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0163",
        "q": "DHCP",
        "a": "Dynamic Host Configuration Protocol",
        "detail": "A protocol that automatically assigns IP configuration to network clients. Commonly used to provide IP addresses, gateways, DNS servers, and leases.",
        "hook": {
          "type": "meaning",
          "text": "D = Dynamic (automatic), H = Host (your PC), C = Configuration (IP settings), P = Protocol. Picture a router automatically handing your PC its network settings."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0164",
        "q": "DHE",
        "a": "Diffie-Hellman Ephemeral",
        "detail": "An ephemeral key-exchange method that provides forward secrecy when used correctly. Commonly used in modern TLS cipher suites.",
        "hook": {
          "type": "meaning",
          "text": "Key exchange with temporary (ephemeral) keys every session, which gives perfect forward secrecy."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0165",
        "q": "DMZ",
        "a": "Demilitarized Zone",
        "detail": "A separated network segment for systems that must be reachable from untrusted networks. Commonly used to host public-facing services such as web or mail gateways.",
        "hook": {
          "type": "image",
          "text": "The no-man's land between the internet and your internal network, where public servers live."
        },
        "priority": "High"
      },
      {
        "id": "ac-0166",
        "q": "DNS",
        "a": "Domain Name System",
        "detail": "A distributed service that translates domain names into IP addresses and other records. Commonly used for name resolution; also a target for spoofing and tunneling.",
        "hook": {
          "type": "image",
          "text": "Domain Names in, IP addresses out: picture a phone book with a Domain Name on every line. S is the System doing the lookup."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0167",
        "q": "DNSSEC",
        "a": "Domain Name System Security Extensions",
        "detail": "DNS extensions that add origin authentication and integrity protection to DNS data. Commonly used to reduce DNS spoofing and cache-poisoning risk.",
        "hook": {
          "type": "meaning",
          "text": "Security extensions for the internet's phone book: records are digitally signed so they can't be spoofed."
        },
        "priority": "High"
      },
      {
        "id": "ac-0168",
        "q": "DRP",
        "a": "Disaster Recovery Plan",
        "detail": "A plan for restoring IT systems, data, and services after a disruptive event. Commonly used for recovery procedures, alternate sites, backups, and testing.",
        "hook": {
          "type": "meaning",
          "text": "How IT recovers after a disaster. BCP keeps the business going while it does."
        },
        "priority": "High"
      },
      {
        "id": "ac-0169",
        "q": "DSA",
        "a": "Digital Signature Algorithm",
        "detail": "A public-key algorithm for creating and verifying digital signatures. Encountered in cryptographic systems; newer alternatives are often preferred.",
        "hook": {
          "type": "meaning",
          "text": "The US government's algorithm for signing, not encrypting."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0170",
        "q": "DSR",
        "a": "Data Subject Request",
        "detail": "A request by an individual to exercise privacy rights related to their personal data. Commonly used in privacy compliance workflows.",
        "hook": {
          "type": "meaning",
          "text": "A Data Subject is the person the data describes. Picture that person submitting a Request to see or correct it."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0171",
        "q": "ECB",
        "a": "Electronic Codebook",
        "detail": "A block-cipher mode that encrypts identical plaintext blocks into identical ciphertext blocks. Usually avoided because it can reveal patterns in data.",
        "hook": {
          "type": "image",
          "text": "Each block is looked up the same way, like in a codebook, so identical blocks give identical output. Picture the famous penguin image still visible after encryption."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0172",
        "q": "ECC",
        "a": "Elliptic Curve Cryptography",
        "detail": "Public-key cryptography based on elliptic-curve mathematics. Commonly used for efficient key exchange, digital signatures, and mobile/embedded systems.",
        "hook": {
          "type": "meaning",
          "text": "Draw an Elliptic Curve with a padlock on it: Cryptography using the curve, not RSA's factoring."
        },
        "priority": "High"
      },
      {
        "id": "ac-0173",
        "q": "ECDHE",
        "a": "Elliptic Curve Diffie-Hellman Ephemeral",
        "detail": "An ephemeral elliptic-curve key-exchange method that can provide forward secrecy. Commonly used in modern TLS connections.",
        "hook": {
          "type": "meaning",
          "text": "Curve + temporary-key Diffie-Hellman: fast key exchange with forward secrecy."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0174",
        "q": "ECDSA",
        "a": "Elliptic Curve Digital Signature Algorithm",
        "detail": "A digital-signature algorithm that uses elliptic-curve cryptography. Commonly used in certificates, code signing, and cryptocurrency systems.",
        "hook": {
          "type": "meaning",
          "text": "Curve + DSA: digital signatures using elliptic curves."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0179",
        "q": "FTP",
        "a": "File Transfer Protocol",
        "detail": "An older protocol for transferring files over a network. Commonly used in legacy environments; not secure unless protected by another mechanism.",
        "hook": {
          "type": "meaning",
          "text": "The classic way to move files, sent in clear text on ports 20/21."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0180",
        "q": "FTPS",
        "a": "File Transfer Protocol Secure",
        "detail": "FTP protected with TLS encryption. Commonly used when an organization needs a secured FTP-compatible file-transfer service.",
        "hook": {
          "type": "meaning",
          "text": "Old file transfer + S for an SSL/TLS layer. Don't mix it up with the SSH-based one."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0181",
        "q": "GCM",
        "a": "Galois/Counter Mode",
        "detail": "An authenticated-encryption mode that combines encryption with integrity protection. Commonly used with AES in modern TLS, VPN, and application protocols.",
        "hook": {
          "type": "meaning",
          "text": "Counter mode plus built-in authentication: fast, and everywhere in TLS."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0182",
        "q": "GPO",
        "a": "Group Policy Object",
        "detail": "A Windows Active Directory collection of configuration and security settings. Commonly used to enforce passwords, hardening settings, scripts, and software policies.",
        "hook": {
          "type": "meaning",
          "text": "Windows settings pushed to groups of users or computers through Active Directory."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0184",
        "q": "GRC",
        "a": "Governance, Risk, and Compliance",
        "detail": "The organizational disciplines for directing security, managing risk, and meeting obligations. Commonly used to describe security program management and compliance work.",
        "hook": {
          "type": "meaning",
          "text": "Three pillars: run it well, manage risk, follow the rules."
        },
        "priority": "High"
      },
      {
        "id": "ac-0187",
        "q": "HIDS",
        "a": "Host-based Intrusion Detection System",
        "detail": "An intrusion-detection tool that monitors activity on an individual host. Commonly used to detect suspicious processes, logs, and file changes.",
        "hook": {
          "type": "meaning",
          "text": "Watches one host and alerts, but doesn't block."
        },
        "priority": "High"
      },
      {
        "id": "ac-0188",
        "q": "HMAC",
        "a": "Hash-based Message Authentication Code",
        "detail": "A keyed method that uses a hash function to provide message integrity and authenticity. Commonly used in APIs, authentication tokens, and secure protocol implementations.",
        "hook": {
          "type": "meaning",
          "text": "A hash mixed with a secret key, which proves both integrity and who sent it."
        },
        "priority": "High"
      },
      {
        "id": "ac-0189",
        "q": "HOTP",
        "a": "HMAC-based One-Time Password",
        "detail": "A one-time password algorithm that creates codes from a shared secret and counter. Commonly used in hardware or software token-based MFA systems.",
        "hook": {
          "type": "meaning",
          "text": "One-time codes driven by a counter: the code changes each time you press the button. The H stands for HMAC."
        },
        "priority": "High"
      },
      {
        "id": "ac-0191",
        "q": "HTTP",
        "a": "Hypertext Transfer Protocol",
        "detail": "An application protocol used to transfer web content. Commonly used for web traffic; it does not encrypt data by itself.",
        "hook": {
          "type": "meaning",
          "text": "How browsers talk to web servers, in clear text on port 80."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0192",
        "q": "HTTPS",
        "a": "Hypertext Transfer Protocol Secure",
        "detail": "HTTP carried over TLS to provide encryption and server authentication. Commonly used to protect web browsing, web APIs, and web application sessions.",
        "hook": {
          "type": "meaning",
          "text": "The same web protocol plus S for TLS, on port 443."
        },
        "priority": "High"
      },
      {
        "id": "ac-0193",
        "q": "IaaS",
        "a": "Infrastructure as a Service",
        "detail": "A cloud model that provides virtualized compute, storage, and networking resources. Commonly used when customers manage operating systems and applications in cloud infrastructure.",
        "hook": {
          "type": "image",
          "text": "Pizza analogy: you rent the kitchen. You bring the OS, apps and data yourself."
        },
        "priority": "High"
      },
      {
        "id": "ac-0194",
        "q": "IaC",
        "a": "Infrastructure as Code",
        "detail": "The practice of defining and managing infrastructure through machine-readable code. Commonly used to automate cloud and infrastructure deployment; requires code and secret controls.",
        "hook": {
          "type": "meaning",
          "text": "Servers and networks defined in code files, for repeatable, automated deployments."
        },
        "priority": "High"
      },
      {
        "id": "ac-0195",
        "q": "ICMP",
        "a": "Internet Control Message Protocol",
        "detail": "A network-layer protocol used for diagnostics and error reporting. Commonly used by ping and traceroute; can be filtered to reduce abuse.",
        "hook": {
          "type": "meaning",
          "text": "Internet Control Messages travel by Protocol: picture a ping echo and an error sign reporting network problems."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0199",
        "q": "IKE",
        "a": "Internet Key Exchange",
        "detail": "A protocol used to negotiate security associations and keys for IPsec. Commonly used when establishing IPsec VPN tunnels.",
        "hook": {
          "type": "image",
          "text": "IKE shakes hands to Exchange Keys over the Internet. I-K-E is the setup for IPsec, not the encrypted tunnel itself."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0201",
        "q": "IMAP",
        "a": "Internet Message Access Protocol",
        "detail": "An email protocol that keeps messages on the mail server for synchronized access. Commonly used by email clients that access mail from multiple devices.",
        "hook": {
          "type": "meaning",
          "text": "I'M Accessing Mail: I = Internet, M = Message, A = Access, P = Protocol. Picture three devices reading the same mailbox without emptying it."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0203",
        "q": "IR",
        "a": "Incident Response",
        "detail": "The organized process of preparing for, detecting, containing, eradicating, and recovering from security incidents. Commonly used by SOC and incident-response teams.",
        "hook": {
          "type": "meaning",
          "text": "What you do when an incident happens."
        },
        "priority": "High"
      },
      {
        "id": "ac-0205",
        "q": "IRP",
        "a": "Incident Response Plan",
        "detail": "A documented plan that defines roles, actions, communication, and escalation for incidents. Commonly used to coordinate incident handling.",
        "hook": {
          "type": "meaning",
          "text": "The written playbook for responding to incidents."
        },
        "priority": "High"
      },
      {
        "id": "ac-0206",
        "q": "ISA",
        "a": "Interconnection Security Agreement",
        "detail": "An agreement defining the security requirements for a connection between systems or organizations. Commonly used to document authorized system interconnections.",
        "hook": {
          "type": "meaning",
          "text": "Two organizations sign an Agreement about the Security of their Interconnection. Picture a contract across a network bridge."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0208",
        "q": "IV",
        "a": "Initialization Vector",
        "detail": "A value used with certain encryption modes to ensure identical plaintext encrypts differently. Commonly used with block-cipher modes; it must meet the mode's uniqueness or randomness requirements.",
        "hook": {
          "type": "image",
          "text": "Like an IV drip starting the treatment: a random starting value, so the same plaintext never encrypts the same way twice."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0209",
        "q": "JIT",
        "a": "Just-in-Time",
        "detail": "A practice of granting access, resources, or privileges only when needed and for a limited time. Commonly used to reduce standing administrative privileges.",
        "hook": {
          "type": "meaning",
          "text": "Admin rights given only when needed, then taken away automatically."
        },
        "priority": "High"
      },
      {
        "id": "ac-0210",
        "q": "JWT",
        "a": "JSON Web Token",
        "detail": "A compact JSON-based format for carrying claims between parties, commonly used for authentication and authorization. JWTs may be signed, MAC-protected, encrypted or unsecured; a receiver must validate the token and relevant claims before trusting them.",
        "hook": {
          "type": "sound",
          "text": "J-W-T: a JSON note wrapped as a Web Token. Imagine a ticket containing claims that the receiving app must verify."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0211",
        "q": "KDC",
        "a": "Key Distribution Center",
        "detail": "A service that issues tickets and session keys in Kerberos authentication. Commonly used in Active Directory Kerberos environments.",
        "hook": {
          "type": "meaning",
          "text": "Kerberos has a Key Distribution Center: picture a central ticket booth distributing tickets and session keys."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0212",
        "q": "KPI",
        "a": "Key Performance Indicator",
        "detail": "A measurable value used to assess performance against an objective. Commonly used to report security-program or operational performance.",
        "hook": {
          "type": "meaning",
          "text": "Key ___ Indicator: P is Performance (are we meeting goals?), while R in KRI is Risk (are we in danger?)."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0213",
        "q": "KRI",
        "a": "Key Risk Indicator",
        "detail": "A metric that signals a change in risk exposure. Commonly used to monitor emerging or increasing security risk.",
        "hook": {
          "type": "meaning",
          "text": "Key ___ Indicator: R is Risk, like a warning gauge turning red; P in KPI is Performance against a goal."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0218",
        "q": "MAM",
        "a": "Mobile Application Management",
        "detail": "Management and security controls focused on applications and their data on mobile devices. Commonly used to protect work apps without managing the entire personal device.",
        "hook": {
          "type": "meaning",
          "text": "MDM manages the Device; MAM manages the Application. Both start with Mobile and end with Management."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0222",
        "q": "MITM",
        "a": "Man-in-the-Middle",
        "detail": "An attack in which an adversary intercepts or alters communications between parties. Commonly used to describe interception risks on insecure networks or protocols.",
        "hook": {
          "type": "image",
          "text": "Someone sitting between two people passing notes, reading and changing them."
        },
        "priority": "High"
      },
      {
        "id": "ac-0225",
        "q": "MSCHAP",
        "a": "Microsoft Challenge-Handshake Authentication Protocol",
        "detail": "A Microsoft authentication protocol family using challenge-response mechanisms. Encountered in legacy VPN and wireless authentication contexts.",
        "hook": {
          "type": "meaning",
          "text": "Microsoft's version of a challenge-and-handshake login. Version 2 is crackable."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0226",
        "q": "MTTF",
        "a": "Mean Time To Failure",
        "detail": "The average expected time until failure for a non-repairable component. Commonly used for reliability planning and component lifecycle analysis.",
        "hook": {
          "type": "meaning",
          "text": "MT = Mean Time. TF = To Failure: a clock on a disposable component runs until it dies. Unlike MTBF, no repair cycle."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0227",
        "q": "NAS",
        "a": "Network Attached Storage",
        "detail": "File-level storage connected to a network. Commonly used to provide shared file storage and backups.",
        "hook": {
          "type": "meaning",
          "text": "A file-server box attached to the network that serves whole files. A SAN serves blocks instead."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0228",
        "q": "NFC",
        "a": "Near Field Communication",
        "detail": "A short-range wireless technology used for data exchange between nearby devices. Commonly used for contactless payments, badges, and device pairing.",
        "hook": {
          "type": "meaning",
          "text": "Tap to pay: it only works a few centimeters away."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0229",
        "q": "NIDS",
        "a": "Network-based Intrusion Detection System",
        "detail": "An IDS that monitors network traffic for suspicious activity. Commonly used at network choke points or taps.",
        "hook": {
          "type": "meaning",
          "text": "N + IDS: Network + Intrusion Detection System. D = Detect only; P in NIPS means Prevent."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0230",
        "q": "NIPS",
        "a": "Network-based Intrusion Prevention System",
        "detail": "An IPS that monitors and can block malicious traffic on a network. Commonly used inline at network boundaries or critical segments.",
        "hook": {
          "type": "meaning",
          "text": "N + IPS: Network + Intrusion Prevention System. P = Prevent; D in NIDS means Detect only."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0231",
        "q": "NTP",
        "a": "Network Time Protocol",
        "detail": "A protocol used to synchronize device clocks over a network. Commonly used to keep logs, certificates, authentication, and incident timelines accurate.",
        "hook": {
          "type": "meaning",
          "text": "Network Time Protocol: picture every network device setting its clock from one time server."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0232",
        "q": "OIDC",
        "a": "OpenID Connect",
        "detail": "An identity layer built on OAuth 2.0 that provides authentication and identity claims. Commonly used for single sign-on to web and cloud applications.",
        "hook": {
          "type": "meaning",
          "text": "\"Log in with Google\": an authentication layer on top of OAuth."
        },
        "priority": "High"
      },
      {
        "id": "ac-0235",
        "q": "OT",
        "a": "Operational Technology",
        "detail": "Hardware and software that monitors or controls physical devices and industrial processes. Commonly used in manufacturing, utilities, transportation, and building-control environments.",
        "hook": {
          "type": "meaning",
          "text": "The technology running the physical world: factories, utilities. It's the opposite side from IT."
        },
        "priority": "High"
      },
      {
        "id": "ac-0240",
        "q": "PaaS",
        "a": "Platform as a Service",
        "detail": "A cloud model that provides a managed application-development and deployment platform. Commonly used when customers deploy applications without managing underlying infrastructure.",
        "hook": {
          "type": "image",
          "text": "Pizza analogy: they provide the platform. You just bring your code (the toppings)."
        },
        "priority": "High"
      },
      {
        "id": "ac-0242",
        "q": "PAM",
        "a": "Privileged Access Management / Pluggable Authentication Modules",
        "detail": "Controls and processes for securing elevated accounts, credentials, and sessions. Commonly used to limit, monitor, and audit administrator access. In Linux/Unix, PAM can also refer to a modular framework that provides authentication services to applications.",
        "hook": {
          "type": "meaning",
          "text": "Privileged = admin access; Pluggable = Linux authentication modules."
        },
        "priority": "High"
      },
      {
        "id": "ac-0243",
        "q": "PAP",
        "a": "Password Authentication Protocol",
        "detail": "A legacy PPP authentication protocol that sends a username and password without encryption at the PAP layer. It is vulnerable to interception unless protected by another mechanism and is generally avoided.",
        "hook": {
          "type": "phrase",
          "text": "\"Password As Plaintext\": it sends the password in the clear."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0244",
        "q": "PAT",
        "a": "Port Address Translation",
        "detail": "A form of NAT that maps many private hosts to one public IP using different ports. Commonly used in home and enterprise internet gateways.",
        "hook": {
          "type": "meaning",
          "text": "NAT translates Network addresses; PAT translates Ports as well. Picture one public address with many numbered apartment doors."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0245",
        "q": "PBKDF2",
        "a": "Password-Based Key Derivation Function 2",
        "detail": "A key-derivation function that applies repeated hashing to make password guessing more expensive. Commonly used to store password-derived keys more safely.",
        "hook": {
          "type": "meaning",
          "text": "Split PB-KDF-2: Password-Based + Key Derivation Function + version 2. Imagine a password being worked repeatedly into a key."
        },
        "priority": "High"
      },
      {
        "id": "ac-0246",
        "q": "PCAP",
        "a": "Packet Capture",
        "detail": "The collection of network packets for analysis, often stored in a capture file. Commonly used in troubleshooting, forensics, and network investigations.",
        "hook": {
          "type": "meaning",
          "text": "A capture file of network packets, as in Wireshark."
        },
        "priority": "High"
      },
      {
        "id": "ac-0248",
        "q": "PEAP",
        "a": "Protected Extensible Authentication Protocol",
        "detail": "An EAP method that creates a protected TLS tunnel before authenticating the user. Commonly used for enterprise Wi-Fi authentication.",
        "hook": {
          "type": "meaning",
          "text": "EAP wrapped inside a protective TLS tunnel."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0249",
        "q": "PEM",
        "a": "Privacy-Enhanced Mail",
        "detail": "A Base64-encoded container format commonly used for certificates, keys, and CSRs. Commonly used for TLS certificates and keys on servers.",
        "hook": {
          "type": "meaning",
          "text": "Privacy-Enhanced Mail: picture a private envelope labeled PEM. Today the name lives on in text-armored certificates and keys."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0250",
        "q": "PoC",
        "a": "Proof of Concept",
        "detail": "A demonstration that a concept, vulnerability, or exploit works. Commonly used in testing, security research, and validating remediation urgency.",
        "hook": {
          "type": "meaning",
          "text": "A demo that proves an exploit or idea actually works."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0251",
        "q": "POP3",
        "a": "Post Office Protocol version 3",
        "detail": "An email protocol that downloads messages from a server to a client. Commonly used by legacy email clients; often less suitable for multi-device synchronization.",
        "hook": {
          "type": "meaning",
          "text": "POP into the Post Office, follow the Protocol, and pick up 3 envelopes. POP3 retrieves mail, unlike SMTP which sends it."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0254",
        "q": "PTZ",
        "a": "Pan-Tilt-Zoom",
        "detail": "A camera capability that allows remote movement and zoom control. Commonly used in CCTV surveillance systems.",
        "hook": {
          "type": "meaning",
          "text": "The camera that swivels side to side, tilts up and down, and zooms in."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0255",
        "q": "RACI",
        "a": "Responsible, Accountable, Consulted, and Informed",
        "detail": "A responsibility-assignment matrix that clarifies who performs, owns, advises on, and receives information about a task. Commonly used to define roles in projects, security programs, and incident response.",
        "hook": {
          "type": "meaning",
          "text": "R does the work (Responsible); A owns the result (Accountable); C gives advice (Consulted); I gets the update (Informed). Think Do, Own, Ask, Tell."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0256",
        "q": "RAID",
        "a": "Redundant Array of Independent Disks",
        "detail": "A storage technique that combines multiple disks for redundancy, performance, or both. Commonly used to improve storage availability; it is not a backup.",
        "hook": {
          "type": "image",
          "text": "A raid party of disks working together for redundancy or speed."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0257",
        "q": "RAT",
        "a": "Remote Access Trojan",
        "detail": "Malware that gives an attacker remote control of a compromised system. Commonly used in espionage, persistence, and unauthorized remote access.",
        "hook": {
          "type": "image",
          "text": "A rat sneaking in disguised as a gift, letting the attacker control your machine from far away."
        },
        "priority": "High"
      },
      {
        "id": "ac-0258",
        "q": "RCE",
        "a": "Remote Code Execution",
        "detail": "A vulnerability or attack that lets an attacker run code on a remote system. Commonly used to describe severe application and service vulnerabilities.",
        "hook": {
          "type": "meaning",
          "text": "Remote + Code + Execution: imagine someone far away pressing RUN on code that executes on your machine."
        },
        "priority": "High"
      },
      {
        "id": "ac-0260",
        "q": "RFID",
        "a": "Radio-Frequency Identification",
        "detail": "A wireless technology that uses tags and readers to identify or track objects. Commonly used for badges, inventory, access control, and asset tracking.",
        "hook": {
          "type": "meaning",
          "text": "RF + ID: Radio Frequency + Identification. Picture a reader identifying your badge by radio without touching it."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0263",
        "q": "ROI",
        "a": "Return on Investment",
        "detail": "A measure comparing a benefit or gain to its cost. Commonly used to justify security investments and projects.",
        "hook": {
          "type": "meaning",
          "text": "What you get back for what you spent."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0264",
        "q": "RSA",
        "a": "Rivest-Shamir-Adleman",
        "detail": "A public-key cryptographic algorithm used for encryption, key exchange, and digital signatures. Commonly used in PKI and older TLS implementations.",
        "hook": {
          "type": "meaning",
          "text": "Three names, three letters: Rivest, Shamir, Adleman. Imagine R, S and A each holding a corner of a giant public-key padlock."
        },
        "priority": "High"
      },
      {
        "id": "ac-0267",
        "q": "S/MIME",
        "a": "Secure/Multipurpose Internet Mail Extensions",
        "detail": "A standard for encrypting and digitally signing email using certificates. Commonly used to provide email confidentiality, integrity, and sender authentication.",
        "hook": {
          "type": "meaning",
          "text": "Email attachments (MIME) made secure: sign and encrypt mail with certificates."
        },
        "priority": "High"
      },
      {
        "id": "ac-0268",
        "q": "SaaS",
        "a": "Software as a Service",
        "detail": "A cloud model in which the provider delivers a complete application over the internet. Commonly used for email, collaboration, CRM, and business applications.",
        "hook": {
          "type": "image",
          "text": "Pizza analogy: it's delivered ready to eat. You just use the app, like Gmail or Microsoft 365."
        },
        "priority": "High"
      },
      {
        "id": "ac-0271",
        "q": "SDP",
        "a": "Software-Defined Perimeter",
        "detail": "An architecture that verifies identity and device context before exposing application connectivity. Commonly used as a zero-trust-style approach to application access.",
        "hook": {
          "type": "meaning",
          "text": "The perimeter is drawn in software, per user. Everything stays invisible until you authenticate."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0273",
        "q": "SFTP",
        "a": "SSH File Transfer Protocol",
        "detail": "A secure file-transfer protocol that runs over SSH. Commonly used for encrypted administrative and automated file transfers.",
        "hook": {
          "type": "meaning",
          "text": "File transfer running inside SSH, on port 22. Don't mix it up with FTP+TLS."
        },
        "priority": "High"
      },
      {
        "id": "ac-0274",
        "q": "SHA",
        "a": "Secure Hash Algorithm",
        "detail": "A family of cryptographic hash functions, such as SHA-256 and SHA-3, used for integrity checks, digital signatures and HMAC. Plain fast SHA hashes are not suitable for password storage; use a dedicated password-hashing or key-derivation function.",
        "hook": {
          "type": "meaning",
          "text": "Secure Hash Algorithm: picture an algorithm shredding a message into a fixed-size fingerprint, not encrypting it for later recovery."
        },
        "priority": "High"
      },
      {
        "id": "ac-0275",
        "q": "SIM",
        "a": "Subscriber Identity Module",
        "detail": "A card or embedded module that identifies a subscriber on a cellular network. Commonly used in mobile devices; SIM swapping is a relevant account-takeover risk.",
        "hook": {
          "type": "meaning",
          "text": "Subscriber Identity Module: your SIM is a tiny module carrying your subscriber identity for the cellular network."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0276",
        "q": "SMS",
        "a": "Short Message Service",
        "detail": "A text-messaging service for mobile devices. Commonly used for communications and one-time codes; vulnerable to SIM-swap and interception risks.",
        "hook": {
          "type": "meaning",
          "text": "Short text messages. They're a weak MFA factor."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0277",
        "q": "SMTP",
        "a": "Simple Mail Transfer Protocol",
        "detail": "A protocol used to send and relay email. Commonly used by mail servers and clients for outbound email.",
        "hook": {
          "type": "phrase",
          "text": "\"Send Mail To People\": moves mail between servers (port 25, or 587 to submit)."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0280",
        "q": "SOC",
        "a": "Security Operations Center",
        "detail": "A team or facility that monitors, detects, investigates, and responds to security events. Commonly used for continuous security monitoring and incident response.",
        "hook": {
          "type": "meaning",
          "text": "SOC = Security Operations Center (people watching security); SoC = System on a Chip (hardware). Picture a control room versus a tiny chip."
        },
        "priority": "High"
      },
      {
        "id": "ac-0282",
        "q": "SPoF",
        "a": "Single Point of Failure",
        "detail": "A component whose failure can cause an entire system or service to fail. Commonly used in availability and resilience assessments.",
        "hook": {
          "type": "meaning",
          "text": "If this one thing breaks, everything breaks."
        },
        "priority": "High"
      },
      {
        "id": "ac-0283",
        "q": "SRTP",
        "a": "Secure Real-time Transport Protocol",
        "detail": "A protocol that protects real-time voice and video media streams. Commonly used to secure VoIP and video conferencing media.",
        "hook": {
          "type": "meaning",
          "text": "S + RTP: Secure + Real-time Transport Protocol. Picture a padlock on a live voice or video stream."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0284",
        "q": "SSH",
        "a": "Secure Shell",
        "detail": "A cryptographic network protocol for secure remote access and command execution. Commonly used for secure server administration and SFTP.",
        "hook": {
          "type": "sound",
          "text": "\"Shhh\": a quiet, encrypted remote terminal on port 22."
        },
        "priority": "High"
      },
      {
        "id": "ac-0285",
        "q": "SSID",
        "a": "Service Set Identifier",
        "detail": "The human-readable name of a Wi-Fi network. Commonly used by wireless clients to find and join a network.",
        "hook": {
          "type": "meaning",
          "text": "SSID = Service Set IDentifier. Picture a name tag on a Wi-Fi network; BSSID adds B for the Basic service set (AP radio identity)."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0286",
        "q": "STIX",
        "a": "Structured Threat Information Expression",
        "detail": "A standardized language and format for representing cyber threat intelligence. Commonly used to share indicators, tactics, techniques, and threat relationships.",
        "hook": {
          "type": "image",
          "text": "STIX: Structured Threat Information eXpression (X from expression). Imagine threat information organized into sticks that a TAXII taxi carries."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0287",
        "q": "TACACS+",
        "a": "Terminal Access Controller Access-Control System Plus",
        "detail": "A centralized AAA protocol commonly used for network-device administration. Commonly used to control administrative access to routers, switches, and firewalls.",
        "hook": {
          "type": "meaning",
          "text": "Split TAC-ACS+: Terminal Access Controller + Access-Control System + Plus. Picture an administrator's terminal passing through the central access controller."
        },
        "priority": "High"
      },
      {
        "id": "ac-0288",
        "q": "TAXII",
        "a": "Trusted Automated Exchange of Intelligence Information",
        "detail": "An application protocol for exchanging cyber threat intelligence. Commonly used to transport STIX threat-intelligence data.",
        "hook": {
          "type": "image",
          "text": "TAXII taxi: Trusted Automated eXchange of Intelligence Information. It transports STIX threat data between organizations."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0289",
        "q": "TCP",
        "a": "Transmission Control Protocol",
        "detail": "A connection-oriented transport protocol that provides reliable, ordered delivery. Commonly used by web, email, file-transfer, and many application services.",
        "hook": {
          "type": "meaning",
          "text": "Transmission Control Protocol: picture a traffic controller checking that transmitted packets arrive in order and resending missing ones."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0290",
        "q": "TGT",
        "a": "Ticket-Granting Ticket",
        "detail": "A Kerberos ticket used to request service tickets without re-entering credentials. Commonly used in Active Directory Kerberos authentication.",
        "hook": {
          "type": "image",
          "text": "Kerberos' all-day wristband: show it to get individual ride tickets."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0291",
        "q": "TKIP",
        "a": "Temporal Key Integrity Protocol",
        "detail": "A legacy Wi-Fi security protocol created as an interim improvement over WEP. Encountered in older wireless networks; generally avoided in favor of WPA2/WPA3.",
        "hook": {
          "type": "meaning",
          "text": "Temporal = time-related; Key Integrity Protocol. Picture Wi-Fi keys changing with time. TKIP was the temporary WEP fix."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0292",
        "q": "TOTP",
        "a": "Time-based One-Time Password",
        "detail": "A one-time password algorithm that derives codes from a shared secret and current time. Commonly used by authenticator apps for MFA.",
        "hook": {
          "type": "meaning",
          "text": "A new six-digit code every 30 seconds, in your authenticator app. Driven by the clock."
        },
        "priority": "High"
      },
      {
        "id": "ac-0293",
        "q": "TTP",
        "a": "Tactics, Techniques, and Procedures",
        "detail": "The behavior patterns an adversary uses to achieve objectives. Commonly used in threat intelligence, MITRE ATT&CK mapping, and detection engineering.",
        "hook": {
          "type": "meaning",
          "text": "Tactics = the goal (why); Techniques = the method (how); Procedures = the specific steps (exactly how). T-T-P."
        },
        "priority": "High"
      },
      {
        "id": "ac-0294",
        "q": "UAT",
        "a": "User Acceptance Testing",
        "detail": "Testing performed by intended users to confirm that a system meets business requirements. Commonly used before deploying an application or major change.",
        "hook": {
          "type": "meaning",
          "text": "Real users test it and accept it before it goes live."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0295",
        "q": "UDP",
        "a": "User Datagram Protocol",
        "detail": "A connectionless transport protocol with low overhead and no built-in delivery guarantees. Commonly used for DNS, streaming, VoIP, and real-time services.",
        "hook": {
          "type": "phrase",
          "text": "User Datagram Protocol: a User sends a Datagram like a postcard. P = Protocol; no delivery confirmation built in. U is User, NOT Unreliable."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0296",
        "q": "UEBA",
        "a": "User and Entity Behavior Analytics",
        "detail": "Security analytics that identify anomalous behavior by users, devices, or other entities. Commonly used to detect insider threats and compromised accounts.",
        "hook": {
          "type": "meaning",
          "text": "UE + BA: Users and Entities + Behavior Analytics. Picture a graph comparing a person's and a device's behavior to their usual patterns."
        },
        "priority": "High"
      },
      {
        "id": "ac-0297",
        "q": "UEFI",
        "a": "Unified Extensible Firmware Interface",
        "detail": "Modern firmware that initializes hardware and starts the operating system. Commonly used with Secure Boot to protect the boot process.",
        "hook": {
          "type": "meaning",
          "text": "UE + FI: Unified Extensible + Firmware Interface. Picture one expandable interface between modern firmware and the operating system."
        },
        "priority": "High"
      },
      {
        "id": "ac-0298",
        "q": "USB",
        "a": "Universal Serial Bus",
        "detail": "A standard for connecting peripherals and transferring data or power. Commonly used for keyboards, storage, phones, and peripherals; removable media is a security risk.",
        "hook": {
          "type": "meaning",
          "text": "The universal plug, and a classic way to bring in malware."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0300",
        "q": "VDI",
        "a": "Virtual Desktop Infrastructure",
        "detail": "A technology that hosts desktop operating systems on centralized servers and delivers them remotely. Commonly used for controlled remote desktops and centralized management.",
        "hook": {
          "type": "meaning",
          "text": "VDI = Virtual Desktop Infrastructure: the servers and systems behind virtual desktops. VDE = the Environment users see."
        },
        "priority": "High"
      },
      {
        "id": "ac-0301",
        "q": "VM",
        "a": "Virtual Machine",
        "detail": "A software-defined computer running on virtualized hardware. Commonly used for servers, desktops, labs, and cloud workloads.",
        "hook": {
          "type": "meaning",
          "text": "A whole computer running in software on a hypervisor."
        },
        "priority": "High"
      },
      {
        "id": "ac-0306",
        "q": "WAP",
        "a": "Wireless Access Point",
        "detail": "A device that provides Wi-Fi connectivity to wireless clients. Commonly used in enterprise and home wireless networks.",
        "hook": {
          "type": "meaning",
          "text": "W + AP = Wireless + Access Point. Picture the point where a wireless device gains network access."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0307",
        "q": "WEP",
        "a": "Wired Equivalent Privacy",
        "detail": "An obsolete Wi-Fi security protocol with serious cryptographic weaknesses. Encountered as a legacy wireless technology; should not be used.",
        "hook": {
          "type": "phrase",
          "text": "Wired Equivalent Privacy: imagine Wi-Fi trying (and failing) to provide the privacy of a wired network. WEP is broken."
        },
        "priority": "High"
      },
      {
        "id": "ac-0308",
        "q": "WIDS",
        "a": "Wireless Intrusion Detection System",
        "detail": "A system that monitors wireless activity for rogue access points or attacks. Commonly used to detect unauthorized or suspicious Wi-Fi devices.",
        "hook": {
          "type": "meaning",
          "text": "W + IDS: Wireless Intrusion Detection System. D = Detect; picture an alarm listening to Wi-Fi."
        },
        "priority": "High"
      },
      {
        "id": "ac-0309",
        "q": "WIPS",
        "a": "Wireless Intrusion Prevention System",
        "detail": "A system that detects and can respond to unauthorized wireless activity. Commonly used to contain rogue access points and wireless attacks.",
        "hook": {
          "type": "meaning",
          "text": "W + IPS: Wireless Intrusion Prevention System. P = Prevent; picture a wireless alarm that can also act to contain a threat."
        },
        "priority": "High"
      },
      {
        "id": "ac-0312",
        "q": "WPA",
        "a": "Wi-Fi Protected Access",
        "detail": "A Wi-Fi security protocol introduced to improve on WEP. Encountered in older networks; WPA2 or WPA3 is preferred.",
        "hook": {
          "type": "meaning",
          "text": "The first fix after WEP, using TKIP."
        },
        "priority": "Medium"
      },
      {
        "id": "ac-0313",
        "q": "WPA2",
        "a": "Wi-Fi Protected Access 2",
        "detail": "A Wi-Fi security standard based on AES-CCMP. Commonly used for secure Wi-Fi; Enterprise mode uses 802.1X.",
        "hook": {
          "type": "meaning",
          "text": "The long-time standard: AES-CCMP. Its PSK handshake can be brute-forced offline."
        },
        "priority": "High"
      },
      {
        "id": "ac-0314",
        "q": "WPS",
        "a": "Wi-Fi Protected Setup",
        "detail": "A setup feature intended to simplify adding devices to Wi-Fi networks. Commonly found on consumer routers; PIN-based WPS has known security weaknesses.",
        "hook": {
          "type": "phrase",
          "text": "Wi-Fi Protected Setup: picture the router's setup button. S = Setup (not security); PIN-based WPS is vulnerable."
        },
        "priority": "High"
      },
      {
        "id": "ac-0315",
        "q": "X.509",
        "a": "X.509 Certificate Standard",
        "detail": "A standard that defines the format of public-key certificates. Commonly used for TLS certificates, code signing, and PKI.",
        "hook": {
          "type": "meaning",
          "text": "The standard format for digital certificates, from the ITU."
        },
        "priority": "High"
      },
      {
        "id": "ac-0317",
        "q": "XOR",
        "a": "Exclusive OR",
        "detail": "A logical operation that returns true when inputs differ. Commonly used in cryptography and bitwise operations.",
        "hook": {
          "type": "meaning",
          "text": "1 if the bits are different, 0 if they're the same. It's at the heart of many ciphers."
        },
        "priority": "Low"
      },
      {
        "id": "ac-0318",
        "q": "ZTNA",
        "a": "Zero Trust Network Access",
        "detail": "An access approach that grants application access based on verified identity, device, and context rather than broad network trust. Commonly used as a replacement or complement to traditional remote-access VPNs.",
        "hook": {
          "type": "meaning",
          "text": "ZT + NA = Zero Trust + Network Access. Picture a locked application door that verifies you every time access is granted."
        },
        "priority": "High"
      }
    ]
  }
};
