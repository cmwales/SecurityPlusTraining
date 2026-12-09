// AUTO-GENERATED from Flashcards.json by build_data.py - do not edit directly
window.FLASHCARD_DATA = {
  "1.1 - Security Controls": {
    "domain": "1.0 - General Security Concepts",
    "page": "1-2",
    "cards": [
      {
        "id": "fc-0001",
        "q": "What are the four security control categories?",
        "a": "Technical, Managerial, Operational, and Physical. Technical = implemented using systems; Managerial = administrative policies and procedures; Operational = implemented by people; Physical = limits physical access.",
        "page": "1"
      },
      {
        "id": "fc-0002",
        "q": "Is a firewall a technical or managerial control?",
        "a": "Technical. Technical controls are implemented using systems - operating system controls, firewalls, and anti-virus.",
        "page": "1"
      },
      {
        "id": "fc-0003",
        "q": "Is a security policy a technical or managerial control?",
        "a": "Managerial (administrative). Managerial controls are tied to security design and implementation - security policies and standard operating procedures.",
        "page": "1"
      },
      {
        "id": "fc-0004",
        "q": "Are security guards and awareness programs operational or technical controls?",
        "a": "Operational. Operational controls are implemented by people instead of systems - e.g., security guards and awareness programs.",
        "page": "1"
      },
      {
        "id": "fc-0005",
        "q": "Name the six security control types.",
        "a": "Preventive, Deterrent, Detective, Corrective, Compensating, and Directive. Examples: firewall (preventive), warning sign (deterrent), system logs (detective), backup recovery (corrective), block instead of patch (compensating), file storage policy (directive).",
        "page": "1"
      },
      {
        "id": "fc-0006",
        "q": "Does a deterrent control directly prevent access?",
        "a": "No. A deterrent discourages an intrusion attempt and makes an attacker think twice, but doesn't directly prevent access. Examples: application splash screens, threat of demotion, front reception desk, posted warning signs.",
        "page": "1"
      },
      {
        "id": "fc-0007",
        "q": "Does a detective control always prevent access?",
        "a": "No. A detective control identifies and logs an intrusion attempt but may not prevent access. Examples: collecting and reviewing system logs, reviewing login reports, patrolling the property, motion detectors.",
        "page": "1"
      },
      {
        "id": "fc-0008",
        "q": "Restoring from backup after ransomware is what control type?",
        "a": "Corrective. Corrective controls are applied after an event is detected to reverse its impact and continue operating with minimal downtime. Other examples: policies for reporting issues, contacting law enforcement, a fire extinguisher.",
        "page": "1"
      },
      {
        "id": "fc-0009",
        "q": "A firewall rule that blocks a vulnerable app because it can't be patched yet is what control type?",
        "a": "Compensating. A compensating control uses other means when existing controls aren't sufficient, and may be temporary. Other examples: separation of duties, simultaneous guard duties, a generator after a power outage.",
        "page": "1"
      },
      {
        "id": "fc-0010",
        "q": "Is a directive control considered strong or weak?",
        "a": "Relatively weak. A directive control directs a subject toward security compliance ('do this, please') - e.g., store sensitive files in a protected folder, compliance policies, user training, an 'Authorized Personnel Only' sign.",
        "page": "1"
      },
      {
        "id": "fc-0011",
        "q": "A generator used after a power outage is what control type?",
        "a": "Compensating, in the physical category. It controls the problem using other means when the primary control (utility power) isn't available.",
        "page": "1"
      },
      {
        "id": "fc-0012",
        "q": "A door lock is what control type?",
        "a": "Preventive, in the physical category. Preventive controls block access to a resource - 'you shall not pass.' Other preventive examples: firewall rules, guard shack ID checks.",
        "page": "1"
      }
    ]
  },
  "1.2 - The CIA Triad": {
    "domain": "1.0 - General Security Concepts",
    "page": "2",
    "cards": [
      {
        "id": "fc-0013",
        "q": "What does CIA stand for in the CIA Triad?",
        "a": "Confidentiality, Integrity, Availability - the fundamentals of security. It's sometimes referenced as the AIC Triad."
      },
      {
        "id": "fc-0014",
        "q": "Which part of the CIA triad does encryption primarily support?",
        "a": "Confidentiality. Encryption encodes messages so only certain people can read them, preventing unauthorized information disclosure."
      },
      {
        "id": "fc-0015",
        "q": "Which part of the CIA triad does hashing primarily support?",
        "a": "Integrity. Hashing maps data of any length to a fixed-length value; if the data changes, the hash changes, so modification is detected."
      },
      {
        "id": "fc-0016",
        "q": "Which part of the CIA triad does redundancy and fault tolerance support?",
        "a": "Availability. Redundancy builds services that will always be available, and fault tolerance keeps a system running even when a failure occurs."
      },
      {
        "id": "fc-0017",
        "q": "What does integrity mean?",
        "a": "Messages can't be modified without detection - data is stored and transferred as intended. Supported by hashing, digital signatures, certificates, and non-repudiation."
      },
      {
        "id": "fc-0018",
        "q": "Name three ways to provide confidentiality.",
        "a": "Encryption (only certain people can read it), access controls (selectively restrict access to a resource), and two-factor authentication (additional confirmation before information is disclosed)."
      },
      {
        "id": "fc-0019",
        "q": "Name four ways to provide integrity.",
        "a": "Hashing, digital signatures (mathematically verify integrity), certificates (combined with a signature to verify an individual), and non-repudiation (proof of integrity, asserted to be genuine)."
      },
      {
        "id": "fc-0020",
        "q": "Does patching support availability?",
        "a": "Yes. Patching supports availability by improving stability and closing security holes. Redundancy and fault tolerance also support availability."
      }
    ]
  },
  "1.2 - Non-repudiation": {
    "domain": "1.0 - General Security Concepts",
    "page": "3",
    "cards": [
      {
        "id": "fc-0021",
        "q": "What is non-repudiation?",
        "a": "You can't deny what you've said - there's no taking it back. Like signing a contract: your signature proves you really did sign it. In cryptography it provides proof of integrity and proof of origin."
      },
      {
        "id": "fc-0022",
        "q": "Does a hash by itself associate data with an individual?",
        "a": "No. A hash (message digest / fingerprint) only tells you if the data has changed. It doesn't associate the data with a person - that requires a digital signature."
      },
      {
        "id": "fc-0023",
        "q": "What three things does proof of origin (a digital signature) provide?",
        "a": "Integrity (the message wasn't changed), authentication (proves the source), and non-repudiation (the signature isn't fake)."
      },
      {
        "id": "fc-0024",
        "q": "Which key is used to create a digital signature?",
        "a": "The sender's private key. Nobody else has that key, so nobody else can create that signature."
      },
      {
        "id": "fc-0025",
        "q": "Which key is used to verify a digital signature?",
        "a": "The sender's public key. Any change to the message will invalidate the signature."
      },
      {
        "id": "fc-0026",
        "q": "Does a message need to be encrypted to be digitally signed?",
        "a": "No. A signed message doesn't need to be encrypted - signing provides integrity, authentication, and non-repudiation, not confidentiality."
      },
      {
        "id": "fc-0027",
        "q": "What does the sender actually encrypt to create a digital signature?",
        "a": "A hash of the plaintext. Alice hashes the message, encrypts that hash with her private key to make the digital signature, and sends it along with the plaintext."
      },
      {
        "id": "fc-0028",
        "q": "How does the recipient verify a digital signature?",
        "a": "Bob decrypts the signature with Alice's public key to get the original hash, hashes the plaintext himself, and compares the two. If they match, the message is intact and came from Alice."
      }
    ]
  },
  "1.2 - Authentication, Authorization, and Accounting": {
    "domain": "1.0 - General Security Concepts",
    "page": "4",
    "cards": [
      {
        "id": "fc-0029",
        "q": "What are the parts of the AAA framework (plus the step before it)?",
        "a": "Identification (who you claim to be), Authentication (prove it), Authorization (what access you get), and Accounting (track resources used)."
      },
      {
        "id": "fc-0030",
        "q": "Is a username identification or authentication?",
        "a": "Identification - this is who you claim to be. It's usually your username. Proving it is the authentication step."
      },
      {
        "id": "fc-0031",
        "q": "Is a password identification or authentication?",
        "a": "Authentication - proving you are who you say you are, using a password and other authentication factors."
      },
      {
        "id": "fc-0032",
        "q": "What does authorization determine?",
        "a": "What access you have, based on your identification and authentication. Authorization models (roles, organizations, attributes) make this manageable."
      },
      {
        "id": "fc-0033",
        "q": "What does accounting track?",
        "a": "Resources used - login time, data sent and received, and logout time."
      },
      {
        "id": "fc-0034",
        "q": "How do you authenticate a device that can't type a password?",
        "a": "Put a digitally signed certificate on the device. The organization's CA signs it, and the CA's signature validates it - useful for VPN access and management software."
      },
      {
        "id": "fc-0035",
        "q": "Why use an authorization model instead of mapping users directly to resources?",
        "a": "Mapping each user directly to resources doesn't scale and makes it hard to understand why access exists. A model (roles, organizations, attributes) adds abstraction, reduces complexity, and supports any number of users or resources."
      }
    ]
  },
  "1.2 - Gap Analysis": {
    "domain": "1.0 - General Security Concepts",
    "page": "5",
    "cards": [
      {
        "id": "fc-0036",
        "q": "What is a gap analysis?",
        "a": "A comparison of where you are with where you want to be - the 'gap' between the two. It evaluates people, processes, and systems against a baseline."
      },
      {
        "id": "fc-0037",
        "q": "Is a gap analysis usually quick?",
        "a": "No. It can take weeks or months - an extensive study with numerous participants, data gathering, and technical research."
      },
      {
        "id": "fc-0038",
        "q": "Name two formal frameworks you might use as a gap analysis baseline.",
        "a": "NIST SP 800-171 Rev 2 (protecting Controlled Unclassified Information in nonfederal systems) and ISO/IEC 27001 (information security management systems)."
      },
      {
        "id": "fc-0039",
        "q": "What does ISO/IEC 27001 cover?",
        "a": "Information security management systems. It's one of the formal standards an organization can use as the end goal for a gap analysis."
      },
      {
        "id": "fc-0040",
        "q": "What is the final output of a gap analysis?",
        "a": "A gap analysis report - a formal description of the current state and recommendations for meeting the baseline. The path usually includes time, money, and lots of change control."
      }
    ]
  },
  "1.2 - Zero Trust": {
    "domain": "1.0 - General Security Concepts",
    "page": "5-6",
    "cards": [
      {
        "id": "fc-0041",
        "q": "What is the core idea of zero trust?",
        "a": "Nothing is inherently trusted - everything must be verified. Zero trust is holistic: every device, process, and person, using MFA, encryption, permissions, additional firewalls, monitoring, and analytics.",
        "page": "5"
      },
      {
        "id": "fc-0042",
        "q": "What are the two planes of operation in zero trust?",
        "a": "The data plane (processes frames, packets, and network data) and the control plane (manages the data plane with policies and rules). This applies to physical, virtual, and cloud components.",
        "page": "5"
      },
      {
        "id": "fc-0043",
        "q": "Which plane processes frames, packets, forwarding, and NAT?",
        "a": "The data plane - processing, forwarding, trunking, encrypting, and NAT.",
        "page": "5"
      },
      {
        "id": "fc-0044",
        "q": "Which plane manages routing tables, session tables, and policies?",
        "a": "The control plane. It manages the data plane, defines policies and rules, and determines how packets are forwarded using routing, session, and NAT tables.",
        "page": "5"
      },
      {
        "id": "fc-0045",
        "q": "What is the Policy Enforcement Point (PEP)?",
        "a": "The gatekeeper. It allows, monitors, and terminates connections between subjects (users, apps, non-human entities) and resources, and can be multiple components working together.",
        "page": "5"
      },
      {
        "id": "fc-0046",
        "q": "Is the Policy Enforcement Point in the data plane or the control plane?",
        "a": "The data plane. In the zero trust diagram, the subject's untrusted traffic passes through the PEP to the trusted enterprise resource, while the PDP sits in the control plane.",
        "page": "5"
      },
      {
        "id": "fc-0047",
        "q": "What two components make up the Policy Decision Point (PDP)?",
        "a": "The Policy Engine and the Policy Administrator. Together they form the Policy Decision Point - the process for making an authentication decision.",
        "page": "6"
      },
      {
        "id": "fc-0048",
        "q": "Which PDP component evaluates access decisions and grants, denies, or revokes?",
        "a": "The Policy Engine. It evaluates each access decision based on policy and other information sources, and grants, denies, or revokes.",
        "page": "6"
      },
      {
        "id": "fc-0049",
        "q": "Which PDP component communicates with the PEP and generates access tokens?",
        "a": "The Policy Administrator. It communicates with the PEP, generates access tokens or credentials, and tells the PEP to allow or disallow access.",
        "page": "6"
      },
      {
        "id": "fc-0050",
        "q": "What is adaptive identity?",
        "a": "Considering the source and the requested resources, using risk indicators like relationship to the organization, physical location, type of connection, and IP address. It can make authentication stronger if needed.",
        "page": "5"
      },
      {
        "id": "fc-0051",
        "q": "What is threat scope reduction?",
        "a": "Decreasing the number of possible entry points. It works alongside policy-driven access control, which combines adaptive identity with a predefined set of rules.",
        "page": "6"
      }
    ]
  },
  "1.2 - Physical Security": {
    "domain": "1.0 - General Security Concepts",
    "page": "7",
    "cards": [
      {
        "id": "fc-0052",
        "q": "What do bollards do?",
        "a": "They prevent vehicle access while allowing people through, channeling people through a specific access point. They also identify safety concerns and can be used to an extreme (concrete barriers, moats)."
      },
      {
        "id": "fc-0053",
        "q": "What is an access control vestibule?",
        "a": "A set of doors where one door's state controls the others - e.g., opening one locks the others, or one can't be unlocked while another is open. It manages control through an area, one at a time or in controlled groups."
      },
      {
        "id": "fc-0054",
        "q": "What is two-person integrity/control?",
        "a": "No single person has access to a physical asset. It minimizes exposure to an attack."
      },
      {
        "id": "fc-0055",
        "q": "Name four types of sensors used for physical security.",
        "a": "Infrared (detects infrared radiation, common in motion detectors), pressure (change in force), microwave (movement across large areas), and ultrasonic (reflected sound waves)."
      },
      {
        "id": "fc-0056",
        "q": "Which sensor detects movement across large areas?",
        "a": "Microwave. Infrared is common in motion detectors, pressure detects force on floors and windows, and ultrasonic detects motion and collisions with sound waves."
      },
      {
        "id": "fc-0057",
        "q": "Which sensor detects a change in force on floors or windows?",
        "a": "Pressure - used for floor and window sensors."
      },
      {
        "id": "fc-0058",
        "q": "What does CCTV stand for?",
        "a": "Closed Circuit Television. It can replace physical guards; features like motion recognition and object detection (license plates, faces) are important, and cameras are networked and recorded over time."
      },
      {
        "id": "fc-0059",
        "q": "Does more lighting improve security?",
        "a": "Yes. Attackers avoid the light, and non-IR cameras see better. Design matters: light levels, angles for facial recognition, and avoiding shadows and glare."
      }
    ]
  },
  "1.2 - Deception and Disruption": {
    "domain": "1.0 - General Security Concepts",
    "page": "7",
    "cards": [
      {
        "id": "fc-0060",
        "q": "What is a honeypot?",
        "a": "A fake system that attracts attackers and traps them for observation. The 'attacker' is probably a machine. Most honeypot options are open source, and it's a constant battle to discern the real from the fake."
      },
      {
        "id": "fc-0061",
        "q": "What is a honeynet?",
        "a": "A larger deception network with one or more honeypots - servers, workstations, routers, switches, firewalls. It provides more than one source of information."
      },
      {
        "id": "fc-0062",
        "q": "What is a honeyfile?",
        "a": "A fake file with bait information (e.g., passwords.txt) placed on file shares. An alert is sent if it's accessed - a virtual bear trap."
      },
      {
        "id": "fc-0063",
        "q": "What is a honeytoken?",
        "a": "Traceable fake data added to the honeynet so if it's stolen, you know where it came from. Examples: API credentials, fake email addresses, database records, browser cookies, web page pixels."
      },
      {
        "id": "fc-0064",
        "q": "Do honeytoken API credentials provide real access?",
        "a": "No. They don't actually provide access - notifications are sent when they're used."
      }
    ]
  },
  "1.3 - Change Management": {
    "domain": "1.0 - General Security Concepts",
    "page": "8",
    "cards": [
      {
        "id": "fc-0065",
        "q": "Who gives final approval for a change in a formal process?",
        "a": "The change control board. The typical process: request forms, purpose, scope, schedule, affected systems, risk analysis, CCB approval, then end-user acceptance after the change."
      },
      {
        "id": "fc-0066",
        "q": "Does the owner of a change usually perform the change?",
        "a": "No. The owner (e.g., Shipping and Receiving for label printers) manages the process and receives updates; someone else, like IT, usually performs the change."
      },
      {
        "id": "fc-0067",
        "q": "What is a stakeholder in change management?",
        "a": "Anyone impacted by the change who will want input. It may not be obvious - a shipping label software upgrade can affect shipping, accounting, delivery timeframes, and revenue recognition."
      },
      {
        "id": "fc-0068",
        "q": "What is an impact analysis?",
        "a": "Determining a risk value (high, medium, low). Risks include the fix not working, breaking something else, OS failures, or data corruption - and also the risk of NOT making the change."
      },
      {
        "id": "fc-0069",
        "q": "Where should a change be tested before production?",
        "a": "In a sandbox testing environment - no connection to the real world or production. Try the upgrade or patch there and confirm the backout plan, though a sandbox can't consider every possibility."
      },
      {
        "id": "fc-0070",
        "q": "What is a backout plan?",
        "a": "A way to revert your changes and move everything back to the original. Some changes are difficult to revert, so always have good backups."
      },
      {
        "id": "fc-0071",
        "q": "What is a maintenance window?",
        "a": "When the change happens. Workday changes affect production, so overnights are often better; the time of year matters too - retail networks are frozen during the holidays."
      },
      {
        "id": "fc-0072",
        "q": "Is a standard operating procedure a static document?",
        "a": "No. It's a living document - the change process must be well documented (e.g., on the intranet) and updated as the process changes."
      }
    ]
  },
  "1.3 - Technical Change Management": {
    "domain": "1.0 - General Security Concepts",
    "page": "9",
    "cards": [
      {
        "id": "fc-0073",
        "q": "Change management focuses on 'what'. What does the technical team focus on?",
        "a": "'How' to change it. Change management decides 'what' needs to change; the technical team executes the plan. There's no such thing as a simple upgrade."
      },
      {
        "id": "fc-0074",
        "q": "With an allow list, what can run?",
        "a": "Only approved applications - nothing runs unless it's on the list. Very restrictive."
      },
      {
        "id": "fc-0075",
        "q": "With a deny list, what can run?",
        "a": "Everything except items on the 'bad list.' Anti-virus and anti-malware work this way."
      },
      {
        "id": "fc-0076",
        "q": "Does a change approval give permission to make any change?",
        "a": "No. The approval is very specific to the defined scope. If the scope needs to expand during the window, the change management process determines the next steps."
      },
      {
        "id": "fc-0077",
        "q": "What is a dependency?",
        "a": "To complete A, you must complete B - a service needs another service, or an app needs a specific library version. Dependencies can span systems: upgrade the firewall code first, then the management software."
      },
      {
        "id": "fc-0078",
        "q": "Why use version control?",
        "a": "To track changes to files or configuration over time and easily revert to a previous setting - router configs, Windows patches, registry entries. Some systems need extra software for this."
      },
      {
        "id": "fc-0079",
        "q": "What is a legacy application?",
        "a": "An older application often no longer supported by the developer - you become the support team. Document it, create specific procedures for its quirks, and become the expert."
      }
    ]
  },
  "1.4 - Public Key Infrastructure": {
    "domain": "1.0 - General Security Concepts",
    "page": "10",
    "cards": [
      {
        "id": "fc-0080",
        "q": "What does PKI stand for?",
        "a": "Public Key Infrastructure - the policies, procedures, hardware, software, and people to create, distribute, manage, store, and revoke digital certificates. It binds public keys to people or devices through a certificate authority."
      },
      {
        "id": "fc-0081",
        "q": "How many keys does symmetric encryption use?",
        "a": "One single, shared key - a secret key algorithm. Encrypt and decrypt with the same key; if it gets out, you'll need another key."
      },
      {
        "id": "fc-0082",
        "q": "Is symmetric encryption faster or slower than asymmetric?",
        "a": "Faster - less overhead than asymmetric encryption. It's often combined with asymmetric encryption."
      },
      {
        "id": "fc-0083",
        "q": "Does symmetric encryption scale well?",
        "a": "No. The shared key can be challenging to distribute to everyone who needs it."
      },
      {
        "id": "fc-0084",
        "q": "Which key decrypts data encrypted with someone's public key?",
        "a": "Only the matching private key. Example: Bob encrypts with Alice's public key, and Alice decrypts with her private key."
      },
      {
        "id": "fc-0085",
        "q": "Can you derive the private key from the public key?",
        "a": "No. The key pair is generated together using randomization, large prime numbers, and lots of math, but the private key can't be derived from the public key."
      },
      {
        "id": "fc-0086",
        "q": "What is key escrow?",
        "a": "A third party holds your decryption keys - possibly within your own organization. It can be legitimate (business or government access) but requires trust and carefully controlled conditions like court orders."
      },
      {
        "id": "fc-0087",
        "q": "What is another name for asymmetric encryption?",
        "a": "Public key cryptography - two or more mathematically related keys: a private key you keep private and a public key anyone can see."
      }
    ]
  },
  "1.4 - Encrypting Data": {
    "domain": "1.0 - General Security Concepts",
    "page": "11",
    "cards": [
      {
        "id": "fc-0088",
        "q": "Name two full-disk encryption tools.",
        "a": "BitLocker (Windows) and FileVault (macOS). Full-disk and partition/volume encryption protect data at rest on SSDs, hard drives, USB drives, and more."
      },
      {
        "id": "fc-0089",
        "q": "What is EFS?",
        "a": "Encrypting File System - Windows file-level encryption. Third-party utilities can also encrypt individual files."
      },
      {
        "id": "fc-0090",
        "q": "What is transparent database encryption?",
        "a": "Encrypting all database information with a symmetric key."
      },
      {
        "id": "fc-0091",
        "q": "What is record-level database encryption?",
        "a": "Encrypting individual columns, using separate symmetric keys for each column."
      },
      {
        "id": "fc-0092",
        "q": "Which VPN type is typically used for site-to-site?",
        "a": "IPsec. Site-to-site VPNs encrypt all data between locations, regardless of the application."
      },
      {
        "id": "fc-0093",
        "q": "Which VPN type is typically used for client-based remote access?",
        "a": "SSL/TLS. A client-based VPN encrypts all data from the device, regardless of the application."
      },
      {
        "id": "fc-0094",
        "q": "In cryptography, what is usually the only secret - the algorithm or the key?",
        "a": "The key. The algorithm is usually a known entity; the key determines the output (encrypted data, hash, signature), so keep it private."
      },
      {
        "id": "fc-0095",
        "q": "Are asymmetric keys usually larger or smaller than symmetric keys?",
        "a": "Larger. Symmetric keys of 128 bits or more are common; asymmetric keys of 3,072 bits or larger are common. Larger keys resist brute force."
      },
      {
        "id": "fc-0096",
        "q": "What is key stretching?",
        "a": "Making a weak key stronger by processing it repeatedly - hash the password, hash the hash, and continue. Brute force would require reversing each hash, so attackers spend much more time."
      }
    ]
  },
  "1.4 - Key Exchange": {
    "domain": "1.0 - General Security Concepts",
    "page": "11-12",
    "cards": [
      {
        "id": "fc-0097",
        "q": "What is out-of-band key exchange?",
        "a": "Sharing the key outside the network - telephone, courier, or in person. Don't send the symmetric key over the 'net.",
        "page": "11"
      },
      {
        "id": "fc-0098",
        "q": "What is in-band key exchange?",
        "a": "Sharing the key over the network, protected with additional encryption - commonly using asymmetric encryption to deliver a symmetric key.",
        "page": "11"
      },
      {
        "id": "fc-0099",
        "q": "What is a session key?",
        "a": "A random symmetric key the client encrypts with the server's public key. The server decrypts it and both use it to encrypt the session's data.",
        "page": "11"
      },
      {
        "id": "fc-0100",
        "q": "What is an ephemeral key?",
        "a": "A session key that is changed often. Session keys also need to be unpredictable.",
        "page": "11"
      },
      {
        "id": "fc-0101",
        "q": "How can two parties create the same symmetric key without sending it?",
        "a": "Each combines their own private key with the other's public key. Bob uses his private key + Alice's public key, Alice uses hers + Bob's public key, and both get the same symmetric key.",
        "page": "12"
      }
    ]
  },
  "1.4 - Encryption Technologies": {
    "domain": "1.0 - General Security Concepts",
    "page": "12",
    "cards": [
      {
        "id": "fc-0102",
        "q": "What does TPM stand for?",
        "a": "Trusted Platform Module - a specification for cryptographic functions built into a device, with a crypto processor, random number generator, and key generators."
      },
      {
        "id": "fc-0103",
        "q": "Is a TPM on the device or a separate appliance?",
        "a": "On the device. It has persistent memory with unique keys burned in during manufacturing, and it's password protected with no dictionary attacks."
      },
      {
        "id": "fc-0104",
        "q": "What does a TPM commonly store securely?",
        "a": "BitLocker keys, storage keys, and hardware configuration information, in its versatile memory."
      },
      {
        "id": "fc-0105",
        "q": "What does HSM stand for?",
        "a": "Hardware Security Module - high-end cryptographic hardware as a plug-in card or separate device, used in large environments."
      },
      {
        "id": "fc-0106",
        "q": "TPM or HSM: which is used in large environments to store thousands of keys?",
        "a": "HSM. HSMs serve clusters with redundant power, securely store thousands of keys, provide key backup, and include cryptographic accelerators."
      },
      {
        "id": "fc-0107",
        "q": "What is a cryptographic accelerator in an HSM?",
        "a": "Hardware that offloads cryptographic CPU overhead from other devices."
      },
      {
        "id": "fc-0108",
        "q": "What does a key management system do?",
        "a": "Manages all keys from one centralized console, separate from the data. It creates keys for services (SSL/TLS, SSH), associates keys with users, rotates them on intervals, and logs key use."
      },
      {
        "id": "fc-0109",
        "q": "What is a secure enclave?",
        "a": "A protected area for secrets, often a hardware processor isolated from the main processor. It has its own boot ROM, monitors the boot process, a true RNG, real-time memory encryption, root keys, and hardware AES."
      }
    ]
  },
  "1.4 - Obfuscation": {
    "domain": "1.0 - General Security Concepts",
    "page": "13",
    "cards": [
      {
        "id": "fc-0110",
        "q": "What is obfuscation?",
        "a": "Making something unclear and much harder to understand - but not impossible if you know how to read it. Examples: storing payment info without the card number, steganography."
      },
      {
        "id": "fc-0111",
        "q": "What is steganography?",
        "a": "Greek for 'concealed writing' - hiding a message in plain sight (security through obscurity). It can be network-based (TCP packets), in images, audio, video, or invisible watermarks."
      },
      {
        "id": "fc-0112",
        "q": "What is the covertext?",
        "a": "The container document or file that holds the hidden steganographic message."
      },
      {
        "id": "fc-0113",
        "q": "What is tokenization?",
        "a": "Replacing sensitive data with a non-sensitive placeholder (e.g., an SSN replaced with a different number). Common in credit card processing - a captured token can't be reused later."
      },
      {
        "id": "fc-0114",
        "q": "Is tokenization a form of encryption or hashing?",
        "a": "No. The original data and the token aren't mathematically related, so there's no encryption overhead."
      },
      {
        "id": "fc-0115",
        "q": "What is data masking?",
        "a": "Hiding some of the original data to protect PII. It may only hide it from view (the data is intact in storage), controlled by permissions. Techniques: substituting, shuffling, encrypting, masking out."
      },
      {
        "id": "fc-0116",
        "q": "Are printer yellow dots an example of steganography?",
        "a": "Yes - invisible watermarks are a common steganography technique."
      }
    ]
  },
  "1.4 - Hashing and Digital Signatures": {
    "domain": "1.0 - General Security Concepts",
    "page": "14",
    "cards": [
      {
        "id": "fc-0117",
        "q": "Is hashing one-way or two-way?",
        "a": "One-way - it's impossible to recover the original message from the digest. That's why hashes are used to store passwords."
      },
      {
        "id": "fc-0118",
        "q": "Is a hash a fixed or variable length?",
        "a": "Fixed length. Hash functions take input of any size and create a fixed-size message digest or checksum."
      },
      {
        "id": "fc-0119",
        "q": "What is a hash collision?",
        "a": "Two different inputs producing the same hash. The hash should be unique, so collisions are a weakness."
      },
      {
        "id": "fc-0120",
        "q": "Which hash algorithm has a known collision problem?",
        "a": "MD5 - collisions were found in 1996. Don't use MD5 for anything important."
      },
      {
        "id": "fc-0121",
        "q": "What is a salt?",
        "a": "Random data added to a password when hashing. Every user gets their own salt, commonly stored with the password, so the same password creates a different hash."
      },
      {
        "id": "fc-0122",
        "q": "Do rainbow tables work against salted hashes?",
        "a": "No. The extra random salt value means precomputed rainbow tables won't match."
      },
      {
        "id": "fc-0123",
        "q": "Does salting completely stop brute force?",
        "a": "No. It slows down the brute force process but doesn't completely stop reverse engineering."
      },
      {
        "id": "fc-0124",
        "q": "Should you store passwords as plaintext or as a salted hash?",
        "a": "A salted hash. Compare hashes during authentication - nobody ever knows your actual password."
      }
    ]
  },
  "1.4 - Blockchain Technology": {
    "domain": "1.0 - General Security Concepts",
    "page": "15",
    "cards": [
      {
        "id": "fc-0125",
        "q": "What is a blockchain?",
        "a": "A distributed ledger that keeps track of transactions. Everyone on the network maintains the ledger, recording and replicating it to anyone and everyone."
      },
      {
        "id": "fc-0126",
        "q": "What links each block to the previous one?",
        "a": "A hash calculated from the previous blocks of transaction data, added to the new block of verified transactions."
      },
      {
        "id": "fc-0127",
        "q": "What happens if a block is altered?",
        "a": "Its hash and all following hashes are recalculated. The altered chain no longer matches the chains stored by the rest of the network, so it's rejected."
      },
      {
        "id": "fc-0128",
        "q": "Name some practical uses for blockchain.",
        "a": "Payment processing, digital identification, supply chain monitoring, and digital voting."
      }
    ]
  },
  "1.4 - Certificates": {
    "domain": "1.0 - General Security Concepts",
    "page": "16-17",
    "cards": [
      {
        "id": "fc-0129",
        "q": "What is the standard format for digital certificates?",
        "a": "X.509. Certificate details include serial number, version, signature algorithm, issuer, name of the cert holder, public key, and extensions.",
        "page": "16"
      },
      {
        "id": "fc-0130",
        "q": "What does a digital certificate bind together?",
        "a": "A public key with a digital signature and other details about the key holder. The signature adds trust - via Certificate Authorities in PKI, or other users in a Web of Trust.",
        "page": "16"
      },
      {
        "id": "fc-0131",
        "q": "What does CA stand for?",
        "a": "Certificate Authority - a trusted third party that digitally signs certificates. You trust the CA, therefore you trust the website. Third-party CAs are built into browsers.",
        "page": "16"
      },
      {
        "id": "fc-0132",
        "q": "What is a CSR?",
        "a": "A Certificate Signing Request. You create a key pair, then send the public key and identifying information to the CA to be signed.",
        "page": "16"
      },
      {
        "id": "fc-0133",
        "q": "When creating a CSR, which key do you send to the CA?",
        "a": "The public key. The private key stays with the applicant. The CA validates the request (e.g., confirms DNS emails and website ownership), signs the cert, and returns it.",
        "page": "16"
      },
      {
        "id": "fc-0134",
        "q": "What is a root of trust?",
        "a": "An inherently trusted component that other trust is built on - hardware, software, firmware, or a component such as an HSM, secure enclave, or Certificate Authority.",
        "page": "16"
      },
      {
        "id": "fc-0135",
        "q": "What is a wildcard certificate?",
        "a": "A certificate that applies to all server names in a domain, e.g., *.professormesser.com.",
        "page": "16"
      },
      {
        "id": "fc-0136",
        "q": "What X.509 extension lets one certificate support many domain names?",
        "a": "Subject Alternative Name (SAN). It lists additional identification information so one certificate can support many different domains.",
        "page": "16"
      },
      {
        "id": "fc-0137",
        "q": "What does CRL stand for?",
        "a": "Certificate Revocation List - maintained by the CA and can be a large file. After Heartbleed (2014), every affected certificate was replaced and the old ones moved to the CRL.",
        "page": "16"
      },
      {
        "id": "fc-0138",
        "q": "What does OCSP stand for?",
        "a": "Online Certificate Status Protocol. The browser checks revocation by sending a message to an OCSP responder, usually via HTTP.",
        "page": "17"
      },
      {
        "id": "fc-0139",
        "q": "Is OCSP more or less efficient than downloading a CRL?",
        "a": "More efficient than downloading a CRL. But not all browsers support it, and some support it but don't bother checking.",
        "page": "17"
      },
      {
        "id": "fc-0140",
        "q": "What is OCSP stapling?",
        "a": "The certificate holder verifies its own status: CA-signed status info is stored on the holder's server and 'stapled' into the SSL/TLS handshake, so the CA doesn't have to answer every client.",
        "page": "17"
      },
      {
        "id": "fc-0141",
        "q": "Do self-signed / internal CA certificates need a public CA?",
        "a": "No. Build your own CA, issue certificates signed by it, and install the CA certificate/trusted chain on all devices - they'll trust it exactly like a purchased certificate.",
        "page": "16"
      }
    ]
  },
  "2.1 - Threat Actors": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "18-19",
    "cards": [
      {
        "id": "fc-0142",
        "q": "Which threat actor has the highest sophistication and massive resources?",
        "a": "Nation state. An external entity with constant attacks and massive resources, motivated by data exfiltration, philosophy, revenge, disruption, or war - targeting military, utilities, and financial control.",
        "page": "18"
      },
      {
        "id": "fc-0143",
        "q": "What does APT stand for?",
        "a": "Advanced Persistent Threat - commonly a nation state with constant attacks and massive resources.",
        "page": "18"
      },
      {
        "id": "fc-0144",
        "q": "What was Stuxnet?",
        "a": "A worm the United States and Israel used to destroy about 1,000 nuclear centrifuges - an example of nation-state sophistication.",
        "page": "18"
      },
      {
        "id": "fc-0145",
        "q": "Which threat actor runs pre-made scripts without understanding them?",
        "a": "Unskilled attacker. Anyone can do this - usually external, not sophisticated, with limited or no formal funding, motivated by disruption, data exfiltration, or sometimes philosophy. Looks for low-hanging fruit.",
        "page": "18"
      },
      {
        "id": "fc-0146",
        "q": "Which threat actor is a hacker with a purpose (philosophical/political)?",
        "a": "Hacktivist. Motivated by philosophy, revenge, or disruption; often external; can be remarkably sophisticated (DoS, website defacing, private document release); funding may be limited.",
        "page": "18"
      },
      {
        "id": "fc-0147",
        "q": "Is an insider threat internal or external?",
        "a": "Internal. Insiders are motivated by revenge or financial gain, have extensive resources (the organization's own), medium sophistication, and institutional knowledge - they know what to hit.",
        "page": "18"
      },
      {
        "id": "fc-0148",
        "q": "What is the main motivation of organized crime?",
        "a": "Money. Organized crime is very sophisticated ('the best hacking money can buy'), has lots of capital, and divides roles: one hacks, one manages exploits, one sells data, one handles customer support.",
        "page": "18"
      },
      {
        "id": "fc-0149",
        "q": "What is shadow IT?",
        "a": "Going rogue - working around the internal IT organization and building your own infrastructure, often in the cloud. Limited resources (company budget) and medium sophistication, may lack IT training.",
        "page": "18"
      },
      {
        "id": "fc-0150",
        "q": "Is shadow IT internal or external?",
        "a": "Internal. Shadow IT is part of the organization, unencumbered by IT roadblocks.",
        "page": "18"
      },
      {
        "id": "fc-0151",
        "q": "Name three threat actor attributes.",
        "a": "Internal/external (inside the house or trying to get in), resources/funding (none to extensive), and level of sophistication/capability (runs scripts vs. writes their own malware).",
        "page": "18"
      },
      {
        "id": "fc-0152",
        "q": "Is organized crime usually internal or external?",
        "a": "Almost always external. They're professional criminals motivated by money.",
        "page": "18"
      }
    ]
  },
  "2.2 - Common Threat Vectors": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "19-20",
    "cards": [
      {
        "id": "fc-0153",
        "q": "What is a threat vector?",
        "a": "The method an attacker uses to gain access to or infect a target - also called an attack vector. Security pros spend their careers protecting existing vectors and finding new ones.",
        "page": "19"
      },
      {
        "id": "fc-0154",
        "q": "Why can SVG images be a threat?",
        "a": "SVG (Scalable Vector Graphic) images are described in XML, so they can carry HTML injection or JavaScript attack code. Browsers must provide input validation to avoid running it.",
        "page": "19"
      },
      {
        "id": "fc-0155",
        "q": "What is vishing?",
        "a": "Phishing over the phone (voice). Other voice call vectors include spam over IP, war dialing, and call tampering.",
        "page": "19"
      },
      {
        "id": "fc-0156",
        "q": "Why are USB devices a threat vector?",
        "a": "They get around the firewall: malicious software on flash drives can infect air-gapped networks, USB devices can act as keyboards ('hacker on a chip'), and terabytes of data can walk out the door with zero bandwidth used.",
        "page": "19"
      },
      {
        "id": "fc-0157",
        "q": "Is agentless software client-based?",
        "a": "No. Agentless means no installed executable - the client runs a new instance each time, so compromised software on the server affects all users. Client-based software has its own vulnerabilities and needs constant updates.",
        "page": "20"
      },
      {
        "id": "fc-0158",
        "q": "Why are unsupported systems a risk?",
        "a": "They aren't patched - there may not even be an option. Eventually even the manufacturer won't help with outdated OSes, and a single system could be an entry point. Keep inventory current.",
        "page": "20"
      },
      {
        "id": "fc-0159",
        "q": "Why do open service ports matter?",
        "a": "Most services connect over a TCP or UDP port, and every open port is an opportunity for an attacker (app vulnerability or misconfiguration). More services expand the attack surface.",
        "page": "20"
      },
      {
        "id": "fc-0160",
        "q": "What supply chain vector was used in the 2013 Target breach?",
        "a": "Gaining access to the network using a vendor. Supply chain vectors also include managed service providers (one location into many customers) and counterfeit equipment with backdoors.",
        "page": "20"
      }
    ]
  },
  "2.2 - Phishing": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "20",
    "cards": [
      {
        "id": "fc-0161",
        "q": "What is phishing?",
        "a": "Social engineering with a touch of spoofing, often delivered by email or text. Check the URL - usually something isn't quite right with spelling, fonts, or graphics."
      },
      {
        "id": "fc-0162",
        "q": "What is smishing?",
        "a": "SMS (text message) phishing. Spoofing is a problem here too; it forwards links or asks for personal information."
      },
      {
        "id": "fc-0163",
        "q": "What is typosquatting?",
        "a": "A type of URL hijacking using a misspelled domain, like professormessor.com instead of professormesser.com."
      },
      {
        "id": "fc-0164",
        "q": "What is pretexting?",
        "a": "Lying to get information - the attacker is a character in a situation they create, e.g., 'Hi, we're calling from Visa regarding an automated payment...'"
      },
      {
        "id": "fc-0165",
        "q": "What is business email compromise?",
        "a": "Taking advantage of trust in email sources with spoofed addresses (professor@professormessor.com) for financial fraud - e.g., sending updated bank info to modify wire transfers, or links and malware attachments."
      }
    ]
  },
  "2.2 - Impersonation": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "21",
    "cards": [
      {
        "id": "fc-0166",
        "q": "What is impersonation?",
        "a": "Attackers pretend to be someone they aren't - using reconnaissance details ('I'm with your help desk'), posing as someone higher in rank, throwing technical jargon around, or acting like a buddy."
      },
      {
        "id": "fc-0167",
        "q": "What is eliciting information?",
        "a": "Extracting information from a victim without them realizing it - 'hacking the human.' Often seen with vishing, using well-documented psychological techniques instead of just asking for the password."
      },
      {
        "id": "fc-0168",
        "q": "Name four types of identity fraud.",
        "a": "Credit card fraud, bank fraud, loan fraud (your info used for a loan or lease), and government benefits fraud (attacker obtains benefits on your behalf)."
      },
      {
        "id": "fc-0169",
        "q": "What's the best protection against impersonation?",
        "a": "Never volunteer information, don't disclose personal details, and always verify before revealing info - call back or verify through third parties. Verification should be encouraged."
      }
    ]
  },
  "2.2 - Watering Hole Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "21",
    "cards": [
      {
        "id": "fc-0170",
        "q": "What is a watering hole attack?",
        "a": "Infecting a third-party site the target group commonly uses (e.g., an industry site or local coffee shop), then infecting all visitors to reach the specific victims."
      },
      {
        "id": "fc-0171",
        "q": "When would an attacker use a watering hole attack?",
        "a": "When the target is really secure - users don't respond to phishing or open attachments. The attacker has 'the mountain come to you,' which requires research."
      },
      {
        "id": "fc-0172",
        "q": "What's the defense against watering hole attacks?",
        "a": "Defense in depth - firewalls and IPS to stop traffic, plus anti-virus/anti-malware signature updates. In the 2017 Polish Financial Supervision Authority attack, generic AV signatures caught the code."
      }
    ]
  },
  "2.2 - Other Social Engineering Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "22",
    "cards": [
      {
        "id": "fc-0173",
        "q": "What is an influence campaign?",
        "a": "Disseminating factually incorrect information to sway public opinion on political and social issues. Enabled through social media: create fake users and content, post, amplify, real users share, and mass media picks it up."
      },
      {
        "id": "fc-0174",
        "q": "What is brand impersonation?",
        "a": "Pretending to be a well-known brand (Coca-Cola, McDonald's, Apple). Attackers create tens of thousands of sites with pop-ups ('You won!'); malware infection is almost guaranteed."
      },
      {
        "id": "fc-0175",
        "q": "Who commonly runs disinformation campaigns?",
        "a": "Nation-state actors - to divide, distract, and persuade. Advertising is also an option to buy a voice for an opinion."
      }
    ]
  },
  "2.3 - Memory Injections": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "22",
    "cards": [
      {
        "id": "fc-0176",
        "q": "What is memory injection?",
        "a": "Adding code into the memory of an existing process to hide malware inside it and get access to that process's data, rights, and permissions."
      },
      {
        "id": "fc-0177",
        "q": "What is DLL injection?",
        "a": "Attackers inject a path to a malicious DLL into a target process, so the DLL loads and runs as part of that process. One of the most popular memory injection methods - relatively easy to implement."
      },
      {
        "id": "fc-0178",
        "q": "What does DLL stand for?",
        "a": "Dynamic-Link Library - a Windows library containing code and data that many applications can use."
      },
      {
        "id": "fc-0179",
        "q": "Can memory injection lead to privilege escalation?",
        "a": "Yes. The injected code gets the same rights and permissions as the process, which can be used to perform a privilege escalation."
      }
    ]
  },
  "2.3 - Buffer Overflows": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "23",
    "cards": [
      {
        "id": "fc-0180",
        "q": "What is a buffer overflow?",
        "a": "Overwriting a buffer of memory so it spills into other memory areas - e.g., overflowing variable A changes the value of variable B."
      },
      {
        "id": "fc-0181",
        "q": "What should developers do to prevent buffer overflows?",
        "a": "Perform bounds checking. Attackers spend a lot of time looking for openings."
      },
      {
        "id": "fc-0182",
        "q": "Is a buffer overflow a simple exploit?",
        "a": "No. It takes time to avoid crashing things and to make the overflow do what the attacker wants."
      },
      {
        "id": "fc-0183",
        "q": "What makes a buffer overflow really useful to an attacker?",
        "a": "Being repeatable - a repeatable buffer overflow means the system can be compromised."
      }
    ]
  },
  "2.3 - Race Conditions": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "23",
    "cards": [
      {
        "id": "fc-0184",
        "q": "What is a race condition?",
        "a": "A programming problem where things happen at the same time without planning, causing bad results - e.g., two users transferring money at once and the balances ending up wrong."
      },
      {
        "id": "fc-0185",
        "q": "What does TOCTOU stand for?",
        "a": "Time-of-check to time-of-use."
      },
      {
        "id": "fc-0186",
        "q": "What is a TOCTOU attack?",
        "a": "Something changes between when the system checks a value and when it uses the result of that check."
      },
      {
        "id": "fc-0187",
        "q": "Name a real-world race condition example.",
        "a": "The Mars rover Spirit (2004) got stuck in a reboot loop from a file system problem, and at Pwn2Own 2023 a TOCTOU attack on a Tesla Model 3's infotainment via Bluetooth gained root."
      }
    ]
  },
  "2.3 - Malicious Updates": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "24",
    "cards": [
      {
        "id": "fc-0188",
        "q": "What should you always have before installing an update?",
        "a": "A known-good backup. Also install updates only from trusted sources - not every update is equally secure."
      },
      {
        "id": "fc-0189",
        "q": "Should you install an update from a random pop-up?",
        "a": "No. A random pop-up may not be legitimate - visit the developer's site directly. Many OSes only allow signed apps, so don't disable your security controls."
      },
      {
        "id": "fc-0190",
        "q": "What was the SolarWinds Orion attack?",
        "a": "A supply chain attack reported in December 2020: attackers got into SolarWinds' development system and added malicious code to Orion updates, gaining access to hundreds of government agencies and companies."
      }
    ]
  },
  "2.3 - Operating System Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "24",
    "cards": [
      {
        "id": "fc-0191",
        "q": "Why is the operating system a big target?",
        "a": "Everyone has one, and it's remarkably complex - millions of lines of code mean more opportunities for security issues. The vulnerabilities are already there; we just haven't found them yet."
      },
      {
        "id": "fc-0192",
        "q": "When is Microsoft's Patch Tuesday?",
        "a": "The 2nd Tuesday of each month. For example, May 9, 2023 had nearly 50 security patches, including 12 remote code execution vulnerabilities."
      },
      {
        "id": "fc-0193",
        "q": "Should patches be tested before deployment?",
        "a": "Yes - a patch might break something else. Updates may also require a reboot (save your data), and you should have a fallback plan (a backup)."
      }
    ]
  },
  "2.3 - SQL Injection": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "25",
    "cards": [
      {
        "id": "fc-0194",
        "q": "What does SQLi stand for?",
        "a": "SQL injection. SQL (Structured Query Language) is the most common relational database management system language."
      },
      {
        "id": "fc-0195",
        "q": "What is SQL injection?",
        "a": "Putting your own SQL requests into an existing application - often from a web browser form or field. The application shouldn't allow this."
      },
      {
        "id": "fc-0196",
        "q": "What does adding ' OR '1'='1 to a query do?",
        "a": "It's injected SQL that changes the query - it could let an attacker view all database information. SQLi can also delete data, add users, or cause a denial of service."
      },
      {
        "id": "fc-0197",
        "q": "What is the root cause of code injection?",
        "a": "Bad programming - the application doesn't properly handle input and output."
      },
      {
        "id": "fc-0198",
        "q": "Name four data types that can be injected.",
        "a": "HTML, SQL, XML, and LDAP - there are many different injectable data types."
      }
    ]
  },
  "2.3 - Cross-site Scripting": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "25-26",
    "cards": [
      {
        "id": "fc-0199",
        "q": "What does XSS stand for?",
        "a": "Cross-site scripting (not CSS, which is Cascading Style Sheets). It was originally called 'cross-site' because information from one site could be shared with another.",
        "page": "25"
      },
      {
        "id": "fc-0200",
        "q": "What language does XSS commonly use?",
        "a": "JavaScript.",
        "page": "25"
      },
      {
        "id": "fc-0201",
        "q": "XSS takes advantage of whose trust?",
        "a": "The trust a user has for a site. It's one of the most common web app vulnerabilities.",
        "page": "25"
      },
      {
        "id": "fc-0202",
        "q": "What is a reflected (non-persistent) XSS attack?",
        "a": "The site allows scripts in user input (often a search box). The attacker emails a link with a script; it runs in the victim's browser as if from the server and sends credentials, session IDs, or cookies to the attacker.",
        "page": "25"
      },
      {
        "id": "fc-0203",
        "q": "What is a stored (persistent) XSS attack?",
        "a": "The attacker posts a malicious payload (e.g., on a social network). It's persistent - everyone who views the page gets it, so it can spread quickly.",
        "page": "25"
      },
      {
        "id": "fc-0204",
        "q": "What's the developer's main defense against XSS?",
        "a": "Validate input - don't allow users to add their own scripts to an input field. Users should also avoid untrusted links and keep browsers updated.",
        "page": "25"
      }
    ]
  },
  "2.3 - Hardware Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "26",
    "cards": [
      {
        "id": "fc-0205",
        "q": "What is firmware?",
        "a": "The software inside the hardware - the operating system of the device. Only the vendor can fix it, if they know about the problem and care to fix it (e.g., Trane thermostat fixes took up to two years)."
      },
      {
        "id": "fc-0206",
        "q": "What is the difference between EOL and EOSL?",
        "a": "EOL (end of life): the manufacturer stops selling but may still support it. EOSL (end of service life): support is no longer available - no ongoing security patches, though premium support may exist."
      },
      {
        "id": "fc-0207",
        "q": "How do you protect legacy platforms that can't be updated?",
        "a": "Add security protections like additional firewall rules and IPS signatures for older OSes. The risk of running end-of-life software needs to be compared to the return."
      }
    ]
  },
  "2.3 - Virtualization Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "27",
    "cards": [
      {
        "id": "fc-0208",
        "q": "What is VM escape?",
        "a": "Breaking out of a virtual machine to interact with the host operating system or hardware. Example: Pwn2Own 2017 chained an Edge bug, a Windows 10 kernel bug, and a VMware hardware simulation bug."
      },
      {
        "id": "fc-0209",
        "q": "Why is VM escape so serious?",
        "a": "Once you escape, you can control the host and the other guest VMs - full control of the virtual world."
      },
      {
        "id": "fc-0210",
        "q": "What is a resource reuse vulnerability?",
        "a": "The hypervisor reuses resources (RAM, storage, CPU) between VMs, so data can inadvertently be shared between them. Updated memory management and security patches mitigate the risk."
      },
      {
        "id": "fc-0211",
        "q": "What manages the relationship between physical and virtual resources?",
        "a": "The hypervisor - it allocates available RAM, storage, and CPU among the VMs."
      }
    ]
  },
  "2.3 - Cloud-specific Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "27",
    "cards": [
      {
        "id": "fc-0212",
        "q": "Why is directory traversal a cloud-specific vulnerability?",
        "a": "Faulty cloud configurations put data at risk by letting attackers read files outside the intended directories. Other cloud service attacks include DoS, authentication bypass, and remote code execution."
      },
      {
        "id": "fc-0213",
        "q": "What is an out-of-bounds write?",
        "a": "Writing to unauthorized memory areas, which can cause data corruption, crashing, or code execution."
      },
      {
        "id": "fc-0214",
        "q": "What CVSS score is considered high or critical?",
        "a": "7.0 and above. Per the notes, 63% of code in production had unpatched high or critical vulnerabilities."
      },
      {
        "id": "fc-0215",
        "q": "Name two widely exploited web application vulnerabilities mentioned in the notes.",
        "a": "Log4j and Spring Cloud Function - web application attacks that are easy to exploit with extensive rewards."
      }
    ]
  },
  "2.3 - Supply Chain Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "28",
    "cards": [
      {
        "id": "fc-0216",
        "q": "Why is the supply chain a risk?",
        "a": "It has many moving parts (raw materials, suppliers, manufacturers, distributors, customers). Attackers can infect any step without suspicion because people trust their suppliers, and one exploit can infect the entire chain."
      },
      {
        "id": "fc-0217",
        "q": "How should you reduce hardware supplier risk?",
        "a": "Use a small supplier base for tighter control, enforce strict policies and procedures, and make security part of the overall design. There's a limit to trust."
      },
      {
        "id": "fc-0218",
        "q": "Is open source software immune to supply chain attacks?",
        "a": "No - the source code itself can be compromised."
      },
      {
        "id": "fc-0219",
        "q": "What should you verify when installing software?",
        "a": "The digital signature during initial installation. Also consider how secure updates and patches are, since some are automatic."
      },
      {
        "id": "fc-0220",
        "q": "What happened with counterfeit Cisco equipment (2022)?",
        "a": "In July 2022, DHS arrested a reseller CEO who sold over $1 billion of fake Cisco products made in China through 30+ companies since 2013 - until they started breaking and catching fire."
      }
    ]
  },
  "2.3 - Misconfiguration Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "28-29",
    "cards": [
      {
        "id": "fc-0221",
        "q": "What caused the 2017 Verizon data exposure?",
        "a": "A third party left an Amazon S3 data repository open, exposing 14 million records. Open permissions are increasingly common with cloud storage.",
        "page": "28"
      },
      {
        "id": "fc-0222",
        "q": "Should users log in directly as root?",
        "a": "No. Disable direct login to the root account and use su or sudo. Accounts with root or administrator access should be protected, and there shouldn't be many of them.",
        "page": "28"
      },
      {
        "id": "fc-0223",
        "q": "Is Telnet secure?",
        "a": "No - Telnet sends all traffic in the clear. Use SSH. You can verify with a packet capture.",
        "page": "29"
      },
      {
        "id": "fc-0224",
        "q": "Is FTP encrypted?",
        "a": "No. FTP, Telnet, SMTP, and IMAP send traffic in the clear - use encrypted versions like SFTP, SSH, and IMAPS.",
        "page": "29"
      },
      {
        "id": "fc-0225",
        "q": "What did the Mirai botnet exploit?",
        "a": "Default configurations on IoT devices (60+ defaults) - cameras, routers, doorbells, garage door openers. Mirai was released as open-source software.",
        "page": "29"
      }
    ]
  },
  "2.3 - Mobile Device Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "29",
    "cards": [
      {
        "id": "fc-0226",
        "q": "What is it called to gain full OS access on Android?",
        "a": "Rooting. It installs custom firmware that replaces the OS, giving uncontrolled access that circumvents security features."
      },
      {
        "id": "fc-0227",
        "q": "What is it called to gain full OS access on iOS?",
        "a": "Jailbreaking. Like rooting, it circumvents security and makes the MDM relatively useless."
      },
      {
        "id": "fc-0228",
        "q": "What is sideloading?",
        "a": "Installing apps manually without using an app store. Malicious apps are a big concern - one Trojan horse can create a data breach."
      },
      {
        "id": "fc-0229",
        "q": "What happens to MDM control when a device is jailbroken?",
        "a": "The MDM becomes relatively useless because jailbreaking circumvents its security features."
      }
    ]
  },
  "2.3 - Zero-day Vulnerabilities": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "29",
    "cards": [
      {
        "id": "fc-0230",
        "q": "What is a zero-day attack?",
        "a": "An attack on a vulnerability the vendor doesn't know about - there's no patch or mitigation. It's a race between exploiting the vulnerability and creating a patch."
      },
      {
        "id": "fc-0231",
        "q": "What does CVE stand for?",
        "a": "Common Vulnerabilities and Exposures (cve.mitre.org)."
      },
      {
        "id": "fc-0232",
        "q": "Why are zero-days hard to defend against?",
        "a": "It's difficult to defend against the unknown - attackers keep newly found holes to themselves for personal gain, and the vendor has no fix."
      }
    ]
  },
  "2.4 - An Overview of Malware": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "30",
    "cards": [
      {
        "id": "fc-0233",
        "q": "What does ransomware do?",
        "a": "Encrypts your data files (pictures, documents, music, movies) and demands payment through an untraceable system for the decryption key - an unfortunate use of public-key cryptography."
      },
      {
        "id": "fc-0234",
        "q": "Does ransomware usually leave the OS working?",
        "a": "Yes. The OS remains available - 'they want you running, but not working.'"
      },
      {
        "id": "fc-0235",
        "q": "What is the best protection against ransomware?",
        "a": "Always have a backup - an offline backup, ideally. Also keep the OS, applications, and anti-virus/anti-malware signatures up to date."
      },
      {
        "id": "fc-0236",
        "q": "What is a drive-by download?",
        "a": "Malware installed just by visiting a web page. Your computer must run a program to get malware - email links, pop-ups, drive-by downloads, or worms."
      }
    ]
  },
  "2.4 - Viruses and Worms": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "30-31",
    "cards": [
      {
        "id": "fc-0237",
        "q": "Does a virus need user action to spread?",
        "a": "Yes - it needs you to execute a program. It then reproduces through file systems or the network. Some viruses are invisible, some are annoying; keep anti-virus signatures updated.",
        "page": "30"
      },
      {
        "id": "fc-0238",
        "q": "Does a worm need user action to spread?",
        "a": "No. A worm self-replicates and self-propagates using the network as its transmission medium, so it can take over many systems very quickly.",
        "page": "30"
      },
      {
        "id": "fc-0239",
        "q": "Name four virus types.",
        "a": "Program viruses (part of an application), boot sector viruses, script viruses (OS and browser-based), and macro viruses (common in Microsoft Office).",
        "page": "30"
      },
      {
        "id": "fc-0240",
        "q": "Where are macro viruses common?",
        "a": "Microsoft Office documents.",
        "page": "30"
      },
      {
        "id": "fc-0241",
        "q": "What is a fileless virus?",
        "a": "A stealth attack that operates in memory and is never installed as a file, avoiding anti-virus detection. Typical flow: user clicks a link, a vulnerability launches PowerShell, scripts run in memory, and an auto-start is added to the Registry.",
        "page": "30"
      },
      {
        "id": "fc-0242",
        "q": "What can mitigate worm infestations at the network level?",
        "a": "Firewalls and IDS/IPS - but they don't help much once the worm gets inside.",
        "page": "30"
      }
    ]
  },
  "2.4 - Spyware and Bloatware": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "31",
    "cards": [
      {
        "id": "fc-0243",
        "q": "What is spyware?",
        "a": "Malware that spies on you for advertising, identity theft, or affiliate fraud. It tricks you into installing it (peer to peer, fake security software), monitors browsing, and can include keyloggers."
      },
      {
        "id": "fc-0244",
        "q": "What is bloatware?",
        "a": "Apps preinstalled by the manufacturer that you didn't expect or need. They use storage space, may slow the system, and could open it to exploits."
      },
      {
        "id": "fc-0245",
        "q": "What's the first option for removing bloatware?",
        "a": "The built-in uninstaller. Some apps have their own uninstaller; third-party uninstallers and cleaners are probably not the first option - always have a backup."
      }
    ]
  },
  "2.4 - Other Malware Types": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "32",
    "cards": [
      {
        "id": "fc-0246",
        "q": "What is a keylogger?",
        "a": "Malware that saves all your input (website URLs, passwords, emails) and sends it to the attackers. Other data logging includes clipboard, screen, instant messaging, and search queries."
      },
      {
        "id": "fc-0247",
        "q": "Does encryption protect against a keylogger?",
        "a": "No. A keylogger circumvents encryption because your keystrokes are captured in the clear."
      },
      {
        "id": "fc-0248",
        "q": "What is a logic bomb?",
        "a": "Malicious code that waits for a predefined event, often left by someone with a grudge. A time bomb triggers on a time or date; a logic bomb on a user event. Difficult to identify and to recover from."
      },
      {
        "id": "fc-0249",
        "q": "Are logic bombs easy to find with signatures?",
        "a": "No - each is unique, so there are no predefined signatures. Real examples: South Korea (2013) wiped storage and boot records; Ukraine's power substation (2016) logic bomb disabled circuits."
      },
      {
        "id": "fc-0250",
        "q": "What is a rootkit?",
        "a": "Malware (originally a Unix technique) that modifies core system files as part of the kernel, making it invisible to the OS (e.g., not in Task Manager) and to traditional anti-virus."
      },
      {
        "id": "fc-0251",
        "q": "What helps protect against rootkits at boot?",
        "a": "Secure boot with UEFI (security in the BIOS). Also look for the unusual with anti-malware scans and use a remover specific to the rootkit."
      },
      {
        "id": "fc-0252",
        "q": "How can you help prevent logic bombs?",
        "a": "Formal change control processes, electronic monitoring that alerts on changes (host-based intrusion detection, Tripwire), and constant auditing, since an admin can circumvent existing systems."
      }
    ]
  },
  "2.4 - Physical Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "32",
    "cards": [
      {
        "id": "fc-0253",
        "q": "If someone has physical access to a server, how much control do they have?",
        "a": "Full control - an OS can't stop an in-person attack. Door locks keep out the honest people; there's always a way in."
      },
      {
        "id": "fc-0254",
        "q": "What is RFID cloning?",
        "a": "Copying an RFID access badge or key fob - duplicators cost under $50 on Amazon and copying takes seconds."
      },
      {
        "id": "fc-0255",
        "q": "What's the defense against RFID cloning?",
        "a": "MFA - use another authentication factor along with the card."
      },
      {
        "id": "fc-0256",
        "q": "Name three environmental attack targets.",
        "a": "Power (monitoring), HVAC and humidity controls (large data centers must be cooled), and fire suppression."
      }
    ]
  },
  "2.4 - Denial of Service": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "33",
    "cards": [
      {
        "id": "fc-0257",
        "q": "What is a DoS attack?",
        "a": "Forcing a service to fail by overloading it or exploiting a design failure or vulnerability. It can be for competitive advantage or as a smokescreen for another exploit - or as simple as turning off the power."
      },
      {
        "id": "fc-0258",
        "q": "What is the difference between DoS and DDoS?",
        "a": "DDoS (distributed) launches an army of computers - usually a botnet - to use all the bandwidth or resources. The Zeus botnet infected over 3.6 million PCs."
      },
      {
        "id": "fc-0259",
        "q": "What is DDoS amplification?",
        "a": "Turning a small attack into a big one by reflecting it off Internet services with little authentication, like NTP, DNS, and ICMP."
      },
      {
        "id": "fc-0260",
        "q": "Why is DDoS called an asymmetric threat?",
        "a": "It's an asymmetric threat - the attacker may have fewer resources than the victim."
      },
      {
        "id": "fc-0261",
        "q": "Give an example of an unintentional DoS.",
        "a": "A layer 2 loop without STP, downloading multi-gigabyte files over a slow DSL line, or a water line break."
      }
    ]
  },
  "2.4 - DNS Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "33",
    "cards": [
      {
        "id": "fc-0262",
        "q": "Name three ways to perform DNS poisoning.",
        "a": "Modify the DNS server (crafty hacking), modify the client's hosts file, or send a fake response to a valid DNS request (an on-path attack with real-time redirection)."
      },
      {
        "id": "fc-0263",
        "q": "Does the hosts file take precedence over DNS?",
        "a": "Yes - the host file takes precedence over DNS queries, so modifying it redirects the client."
      },
      {
        "id": "fc-0264",
        "q": "What is domain hijacking?",
        "a": "Getting access to the domain registration to control where traffic flows - no need to touch the servers. In 2016, attackers changed 36 Brazilian bank domains and 'became the bank' for 6 hours."
      },
      {
        "id": "fc-0265",
        "q": "What is URL hijacking?",
        "a": "Making money from people's typing mistakes: selling the misspelled domain to the owner, redirecting to a competitor, phishing sites, or drive-by downloads."
      },
      {
        "id": "fc-0266",
        "q": "Is professormesser.org vs .com an example of typosquatting?",
        "a": "Yes - typosquatting with a different top-level domain. Other types: outright misspelling, a typing error, or a different phrase."
      }
    ]
  },
  "2.4 - Wireless Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "34",
    "cards": [
      {
        "id": "fc-0267",
        "q": "What is a wireless deauthentication attack?",
        "a": "A significant wireless DoS that disconnects users using unprotected 802.11 management frames - the original standards sent them in the clear with no authentication or validation."
      },
      {
        "id": "fc-0268",
        "q": "Which IEEE standard protects wireless management frames?",
        "a": "802.11w (July 2014). It encrypts important management frames like disassociate, deauthenticate, and channel switch announcements. It's required for 802.11ac compliance."
      },
      {
        "id": "fc-0269",
        "q": "Does 802.11w encrypt beacon frames?",
        "a": "No. Beacons, probes, authentication, and association frames aren't encrypted."
      },
      {
        "id": "fc-0270",
        "q": "What is RF jamming?",
        "a": "A DoS that transmits interfering signals to decrease the signal-to-noise ratio, so the receiver can't hear the good signal. Types include constant random bits, legitimate frames, random timing, and reactive jamming."
      },
      {
        "id": "fc-0271",
        "q": "Is a microwave oven disrupting Wi-Fi 'jamming'?",
        "a": "No - that's interference. Jamming is intentional: someone wants your network to not work."
      },
      {
        "id": "fc-0272",
        "q": "What is 'fox hunting'?",
        "a": "Tracking down a jamming source with the right equipment - a directional antenna and attenuator. Jammers need to be close to be effective."
      }
    ]
  },
  "2.4 - On-path Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "34",
    "cards": [
      {
        "id": "fc-0273",
        "q": "What was an on-path attack formerly called?",
        "a": "Man-in-the-middle. The attacker redirects your traffic, then passes it on to the destination - you never know it was redirected."
      },
      {
        "id": "fc-0274",
        "q": "What is ARP poisoning?",
        "a": "An on-path attack on the local IP subnet - ARP has no security, so fake ARP replies redirect traffic through the attacker."
      },
      {
        "id": "fc-0275",
        "q": "What is an on-path browser attack?",
        "a": "Malware/Trojan on the victim's own computer does the proxy work (formerly man-in-the-browser). It's easy to proxy encrypted traffic, everything looks normal, and it waits for you to log in to your bank."
      }
    ]
  },
  "2.4 - Replay Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "35-36",
    "cards": [
      {
        "id": "fc-0276",
        "q": "Is a replay attack an on-path attack?",
        "a": "No - the actual replay doesn't require the original workstation. The attacker first gets raw network data (network tap, ARP poisoning, malware) and replays it to appear as someone else.",
        "page": "35"
      },
      {
        "id": "fc-0277",
        "q": "What is pass the hash?",
        "a": "The attacker captures a username and password hash during authentication and sends their own authentication request using the captured credentials.",
        "page": "35"
      },
      {
        "id": "fc-0278",
        "q": "What is session hijacking (sidejacking)?",
        "a": "Sidejacking: the victim authenticates, the server provides a session ID, and the attacker intercepts it and uses it to access the server as the victim. Session IDs are often stored in cookies.",
        "page": "35"
      },
      {
        "id": "fc-0279",
        "q": "What's the best defense against session hijacking?",
        "a": "Encrypt end-to-end (HTTPS) - they can't capture your session ID if they can't see it. At least encrypt end-to-somewhere (e.g., a personal VPN) to avoid capture on local wireless.",
        "page": "36"
      },
      {
        "id": "fc-0280",
        "q": "Are browser cookies executable?",
        "a": "No. Cookies store info for tracking, personalization, and session management - not generally a security risk unless someone gets access to them, though they can be a privacy risk.",
        "page": "35"
      }
    ]
  },
  "2.4 - Malicious Code": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "36",
    "cards": [
      {
        "id": "fc-0281",
        "q": "What vulnerability did WannaCry exploit?",
        "a": "Windows SMBv1 - the executable exploited it for arbitrary code execution."
      },
      {
        "id": "fc-0282",
        "q": "What attack hit British Airways' checkout pages?",
        "a": "Cross-site scripting - 22 lines of malicious JavaScript on checkout pages stole information from 380,000 victims."
      },
      {
        "id": "fc-0283",
        "q": "What attack breached the Estonian Central Health Database?",
        "a": "SQL injection - it breached healthcare information for an entire country."
      }
    ]
  },
  "2.4 - Application Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "36-37",
    "cards": [
      {
        "id": "fc-0284",
        "q": "What is privilege escalation?",
        "a": "Gaining higher-level access to a system by exploiting a bug or design flaw - commonly the highest-level access. These are high-priority patches. Example: CVE-2023-29336 (Win32k) gave SYSTEM privileges.",
        "page": "37"
      },
      {
        "id": "fc-0285",
        "q": "What is horizontal privilege escalation?",
        "a": "User A can access User B's resources (same level, different user).",
        "page": "37"
      },
      {
        "id": "fc-0286",
        "q": "What does DEP stand for and do?",
        "a": "Data Execution Prevention - only data in executable areas can run. It's a privilege escalation mitigation, along with patching quickly and updated anti-malware.",
        "page": "37"
      },
      {
        "id": "fc-0287",
        "q": "What does ASLR stand for and do?",
        "a": "Address Space Layout Randomization - it prevents a buffer overrun at a known memory address.",
        "page": "37"
      },
      {
        "id": "fc-0288",
        "q": "What does CSRF/XSRF stand for?",
        "a": "Cross-site request forgery - also called a one-click attack or session riding, and pronounced 'sea surf.'",
        "page": "37"
      },
      {
        "id": "fc-0289",
        "q": "CSRF takes advantage of whose trust?",
        "a": "The trust a web application has for the user's browser. Requests (like posting a status or transferring funds) are made without the user's consent or knowledge.",
        "page": "37"
      },
      {
        "id": "fc-0290",
        "q": "How do you prevent CSRF?",
        "a": "Add anti-forgery techniques to the application - usually a cryptographic token to prevent a forgery.",
        "page": "37"
      },
      {
        "id": "fc-0291",
        "q": "What is directory traversal?",
        "a": "Reading files from a web server outside the website's file directory (path traversal) - e.g., browsing the Windows folder. Caused by web server software or web application code vulnerabilities.",
        "page": "37"
      }
    ]
  },
  "2.4 - Cryptographic Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "38",
    "cards": [
      {
        "id": "fc-0292",
        "q": "What is a birthday attack?",
        "a": "Finding a hash collision by brute force - generating multiple versions of plaintext until the hashes match. Like 23 students having about a 50% chance of sharing a birthday."
      },
      {
        "id": "fc-0293",
        "q": "How do you protect against birthday attacks?",
        "a": "Use a large hash output size."
      },
      {
        "id": "fc-0294",
        "q": "What is a downgrade attack?",
        "a": "Forcing systems to use weaker encryption instead of perfectly good encryption."
      },
      {
        "id": "fc-0295",
        "q": "What was POODLE?",
        "a": "A 2014 on-path downgrade attack (Padding Oracle On Downgraded Legacy Encryption) forcing clients to fall back to SSL 3.0. Because of POODLE, modern browsers won't fall back to SSL 3.0."
      },
      {
        "id": "fc-0296",
        "q": "What is SSL stripping?",
        "a": "An on-path attacker rewrites URLs so the victim talks HTTP to the attacker while the attacker talks HTTPS to the server - capturing credentials like usernames and passwords."
      }
    ]
  },
  "2.4 - Password Attacks": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "39",
    "cards": [
      {
        "id": "fc-0297",
        "q": "What is password spraying?",
        "a": "Trying a few of the most common passwords against an account, then moving to the next account - no lockouts, no alarms, no alerts."
      },
      {
        "id": "fc-0298",
        "q": "What is a brute force attack?",
        "a": "Trying every possible password combination until the hash is matched. A strong hashing algorithm slows things down."
      },
      {
        "id": "fc-0299",
        "q": "Online vs offline brute force: which is slowed by account lockouts?",
        "a": "Online: keep trying the login - very slow and most accounts lock out. Offline: obtain the list of users and hashes, then calculate and compare hashes - needs large computing resources but no lockouts."
      },
      {
        "id": "fc-0300",
        "q": "Should passwords ever be stored in plaintext?",
        "a": "No. Anyone with access to a plaintext password file has every credential. If your app stores plaintext passwords, get a better application."
      }
    ]
  },
  "2.4 - Indicators of Compromise": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "39-40",
    "cards": [
      {
        "id": "fc-0301",
        "q": "What does IOC stand for?",
        "a": "Indicator of Compromise - an event that indicates an intrusion with high confidence ('he's calling from inside the house').",
        "page": "39"
      },
      {
        "id": "fc-0302",
        "q": "What is impossible travel?",
        "a": "Logins from places too far apart for the time between them - e.g., Omaha, then Melbourne three minutes later. It's easy to catch with log analysis and automation.",
        "page": "40"
      },
      {
        "id": "fc-0303",
        "q": "Why would an attacker block security update sites?",
        "a": "To stay as long as possible ('play keep-away'). Blocked content includes auto-update connections, links to security patches, third-party anti-malware sites, and removal tools.",
        "page": "39"
      },
      {
        "id": "fc-0304",
        "q": "Why are missing logs suspicious?",
        "a": "Logs are evidence, so attackers try to cover their tracks by removing them (authentication, file access, firewall, proxy, server logs). Logs should be secured and monitored.",
        "page": "40"
      },
      {
        "id": "fc-0305",
        "q": "What is out-of-cycle logging?",
        "a": "Log activity at an unexpected time - e.g., OS patching outside the normal patch day (the attacker keeping other attackers out) or unusual firewall log activity.",
        "page": "40"
      },
      {
        "id": "fc-0306",
        "q": "Name some common IOCs.",
        "a": "Unusual network activity, changes to file hash values, irregular international traffic, changes to DNS data, uncommon login patterns, and spikes of read requests to certain files.",
        "page": "39"
      },
      {
        "id": "fc-0307",
        "q": "Is concurrent session usage from multiple locations an IOC?",
        "a": "Yes. Multiple interactive logins from multiple locations by one user is suspicious - though it can be hard to track with multiple devices and automated processes.",
        "page": "39"
      }
    ]
  },
  "2.5 - Segmentation and Access Control": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "40",
    "cards": [
      {
        "id": "fc-0308",
        "q": "Name three reasons to segment a network.",
        "a": "Performance (high-bandwidth apps), security (users shouldn't talk directly to database servers), and compliance (mandated segmentation like PCI, which also makes change control easier)."
      },
      {
        "id": "fc-0309",
        "q": "What does an ACL do?",
        "a": "Allows or disallows traffic or access based on groupings like source IP, destination IP, port number, time of day, or application. ACLs also restrict access to network devices and list file permissions."
      },
      {
        "id": "fc-0310",
        "q": "Name four ways an application allow list can identify apps.",
        "a": "Application hash (unique identifier), certificate (signed apps from certain publishers), path (only run apps in these folders), and network zone (apps can only run from this zone)."
      },
      {
        "id": "fc-0311",
        "q": "Can you lock yourself out with an ACL?",
        "a": "Yes - be careful when configuring ACLs on network devices."
      }
    ]
  },
  "2.5 - Mitigation Techniques": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "41",
    "cards": [
      {
        "id": "fc-0312",
        "q": "What is an out-of-band update?",
        "a": "An emergency update outside the normal schedule for zero-day and important security discoveries. Normal patching includes monthly updates and third-party (app and driver) updates."
      },
      {
        "id": "fc-0313",
        "q": "What is least privilege?",
        "a": "Setting rights and permissions to the bare minimum needed. All user accounts and applications should be limited, and users shouldn't run with admin privileges - it limits the scope of malicious behavior."
      },
      {
        "id": "fc-0314",
        "q": "What happens to a device that fails configuration enforcement / posture assessment?",
        "a": "It's quarantined - often on a private VLAN with limited access - then rechecked after corrections. The posture check covers OS patch version, EDR version and status, firewall status, and certificate status."
      },
      {
        "id": "fc-0315",
        "q": "Should decommissioning be a formal policy?",
        "a": "Yes. Don't throw data in the trash - someone will find it. It mostly applies to storage devices (hard drives, SSDs, USB drives), which can be recycled for another system or destroyed."
      },
      {
        "id": "fc-0316",
        "q": "In monitoring, what is the difference between sensors and collectors?",
        "a": "Sensors gather data (IPS, firewall logs, authentication logs, web server, database, and email logs). Collectors aggregate it (proprietary consoles, SIEM, syslog), and many SIEMs have a correlation engine."
      }
    ]
  },
  "2.5 - Hardening Techniques": {
    "domain": "2.0 - Threats, Vulnerabilities, and Mitigations",
    "page": "41-42",
    "cards": [
      {
        "id": "fc-0317",
        "q": "What does EDR stand for?",
        "a": "Endpoint Detection and Response - a lightweight endpoint agent that detects threats, investigates them (root cause analysis), and responds (isolate, quarantine, roll back) automatically via API.",
        "page": "42"
      },
      {
        "id": "fc-0318",
        "q": "Does EDR rely only on signatures?",
        "a": "No - it also uses behavioral analysis, machine learning, and process monitoring to scale to the growing number of threats.",
        "page": "42"
      },
      {
        "id": "fc-0319",
        "q": "What does HIPS stand for?",
        "a": "Host-based Intrusion Prevention System. It recognizes and blocks known attacks using signatures, heuristics, and behavior - e.g., buffer overflows, registry updates, writing files to the Windows folder. Often built into endpoint protection.",
        "page": "42"
      },
      {
        "id": "fc-0320",
        "q": "What tool can verify open ports?",
        "a": "Nmap or a similar port scanner. Close every port except required ones, control access with a firewall (ideally an NGFW), and keep monitoring.",
        "page": "42"
      },
      {
        "id": "fc-0321",
        "q": "Why remove unnecessary software?",
        "a": "All software has bugs, some are security vulnerabilities, and every app has a different patching process. Removing unused software reduces risk - an easy fix.",
        "page": "42"
      },
      {
        "id": "fc-0322",
        "q": "What does a host-based firewall control?",
        "a": "Incoming and outgoing application traffic on each endpoint, controlled by application process. It can identify and block unknown processes to stop malware, and is managed centrally.",
        "page": "42"
      }
    ]
  },
  "3.1 - Cloud Infrastructures": {
    "domain": "3.0 - Security Architecture",
    "page": "42-43",
    "cards": [
      {
        "id": "fc-0323",
        "q": "What does a cloud responsibility matrix show?",
        "a": "Who is responsible for which security tasks - the cloud provider or the customer - across IaaS, PaaS, SaaS, etc. Most providers publish one so everyone knows up front; it varies by provider and contract.",
        "page": "42"
      },
      {
        "id": "fc-0324",
        "q": "In IaaS, who manages the operating system?",
        "a": "The customer. In IaaS the provider manages the physical hosts, network, and datacenter; the customer manages the OS, applications, network controls, and everything above.",
        "page": "43"
      },
      {
        "id": "fc-0325",
        "q": "In SaaS, who manages the application?",
        "a": "The provider. In SaaS the provider manages applications, network controls, OSes, and physical infrastructure; the customer still manages data, devices, and accounts.",
        "page": "43"
      },
      {
        "id": "fc-0326",
        "q": "Is information and data always the customer's responsibility?",
        "a": "Yes - in SaaS, PaaS, IaaS, and on-prem, information and data, devices, and accounts and identities are customer managed.",
        "page": "43"
      },
      {
        "id": "fc-0327",
        "q": "What is a hybrid cloud?",
        "a": "More than one public or private cloud. It adds complexity: network protection mismatches (authentication, firewall, server settings), different security monitoring, and data leakage across the public Internet.",
        "page": "42"
      },
      {
        "id": "fc-0328",
        "q": "What is Infrastructure as Code (IaC)?",
        "a": "Describing servers, network, and applications as code. You can version it like application code and build other instances the same way every time - a perfect version every time.",
        "page": "43"
      },
      {
        "id": "fc-0329",
        "q": "What is serverless architecture?",
        "a": "Function as a Service (FaaS): apps are split into autonomous functions running in stateless compute containers, possibly event-triggered and ephemeral. The OS is removed from the equation and managed by a third party.",
        "page": "43"
      },
      {
        "id": "fc-0330",
        "q": "What is a monolithic application?",
        "a": "One big application that does everything - UI, business logic, data input and output. It has a large codebase and change control challenges.",
        "page": "43"
      },
      {
        "id": "fc-0331",
        "q": "What is the 'glue' between microservices?",
        "a": "APIs (Application Programming Interfaces). Microservices are scalable (scale just what you need), resilient (outages are contained), and have containment built in for security and compliance.",
        "page": "43"
      }
    ]
  },
  "3.1 - Network Infrastructure Concepts": {
    "domain": "3.0 - Security Architecture",
    "page": "44",
    "cards": [
      {
        "id": "fc-0332",
        "q": "What is an air gap?",
        "a": "Physical isolation - devices aren't connected (e.g., an air gap between Switch A and Switch B). They must be connected directly or through another switch/router to communicate."
      },
      {
        "id": "fc-0333",
        "q": "Can VLANs communicate with each other without a router?",
        "a": "No. VLANs are separated logically instead of physically, and can't communicate without a Layer 3 device / router."
      },
      {
        "id": "fc-0334",
        "q": "What does SDN stand for?",
        "a": "Software Defined Networking - splitting a network device's functions into separate logical units (data, control, management planes). It's perfectly built for the cloud."
      },
      {
        "id": "fc-0335",
        "q": "What are the three SDN planes?",
        "a": "Infrastructure layer / data plane (forwarding, trunking, encrypting, NAT), control layer / control plane (routing, session, NAT tables, dynamic routing updates), and application layer / management plane (configure and manage)."
      },
      {
        "id": "fc-0336",
        "q": "Which SDN plane handles SSH, browser, and API configuration?",
        "a": "The management plane (application layer) - configuring and managing the device with SSH, a browser, or an API."
      }
    ]
  },
  "3.1 - Other Infrastructure Concepts": {
    "domain": "3.0 - Security Architecture",
    "page": "44-45",
    "cards": [
      {
        "id": "fc-0337",
        "q": "Does each VM have its own operating system?",
        "a": "Yes - each application instance gets its own guest OS on top of a hypervisor. That adds overhead and complexity, making virtualization relatively expensive.",
        "page": "44"
      },
      {
        "id": "fc-0338",
        "q": "Do containers have their own OS kernel?",
        "a": "No. A container holds the code and dependencies to run an app as an isolated sandboxed process, but uses the host kernel - lightweight, portable, with secure separation between apps.",
        "page": "44"
      },
      {
        "id": "fc-0339",
        "q": "Centralized vs decentralized security management: which has a single point of failure?",
        "a": "Centralized. It gives correlated alerts, consolidated log analysis, and comprehensive status and patching - but it's a single point of failure with potential performance issues.",
        "page": "44"
      },
      {
        "id": "fc-0340",
        "q": "What does SCADA stand for?",
        "a": "Supervisory Control and Data Acquisition - large-scale, multi-site industrial control systems where a PC manages equipment for power generation, refining, manufacturing, and logistics.",
        "page": "45"
      },
      {
        "id": "fc-0341",
        "q": "What does ICS stand for?",
        "a": "Industrial Control Systems - SCADA is a large-scale, multi-site ICS.",
        "page": "45"
      },
      {
        "id": "fc-0342",
        "q": "How should SCADA/ICS be protected?",
        "a": "Extensive segmentation - no access from the outside. These distributed control systems provide real-time information and system control.",
        "page": "45"
      },
      {
        "id": "fc-0343",
        "q": "What does RTOS stand for?",
        "a": "Real-Time Operating System - a deterministic processing schedule with no time to wait for other processes. Used in industrial equipment, automobiles, and military environments, and extremely sensitive to security issues.",
        "page": "45"
      },
      {
        "id": "fc-0344",
        "q": "What is an embedded system?",
        "a": "Hardware and software designed for one specific function or as part of a larger system, optimized for size and/or cost - e.g., traffic light controllers, digital watches, medical imaging systems.",
        "page": "45"
      },
      {
        "id": "fc-0345",
        "q": "What is a common IoT weakness?",
        "a": "Weak defaults - IoT manufacturers are not security professionals. IoT includes sensors, smart devices, wearables, and facility automation.",
        "page": "44"
      },
      {
        "id": "fc-0346",
        "q": "Is redundancy the same as high availability?",
        "a": "No. Redundant equipment may need to be powered on manually; high availability is always on, always available - possibly many components working together (active/active). Higher availability almost always costs more.",
        "page": "45"
      }
    ]
  },
  "3.1 - Infrastructure Considerations": {
    "domain": "3.0 - Security Architecture",
    "page": "45-46",
    "cards": [
      {
        "id": "fc-0347",
        "q": "What does MTTR stand for?",
        "a": "Mean Time to Repair - commonly used to reference resilience.",
        "page": "45"
      },
      {
        "id": "fc-0348",
        "q": "What is resilience?",
        "a": "Whether you can maintain availability and recover - and how quickly - when something happens. It depends on the root cause, replacement hardware, patch availability, and redundant systems.",
        "page": "45"
      },
      {
        "id": "fc-0349",
        "q": "Is cybersecurity insurance risk transference?",
        "a": "Yes - risk transference. It can cover attacks and downtime (popular with ransomware), recover internal losses, and limit the cost of legal proceedings from customers.",
        "page": "46"
      },
      {
        "id": "fc-0350",
        "q": "What is elasticity?",
        "a": "How quickly and easily capacity can increase or decrease (scalability) - possibly many times a day. Security monitoring needs to scale too.",
        "page": "46"
      },
      {
        "id": "fc-0351",
        "q": "How do you protect a device you can't patch, like a time clock?",
        "a": "Add security controls around it - e.g., a firewall for your time clock. Embedded systems like HVAC controls and time clocks often aren't designed for end-user updates.",
        "page": "46"
      },
      {
        "id": "fc-0352",
        "q": "What provides short-term vs long-term backup power?",
        "a": "A UPS (Uninterruptible Power Supply) for short-term and generators for long-term backup power. Primary power may come from one or more providers.",
        "page": "46"
      }
    ]
  },
  "3.2 - Secure Infrastructures": {
    "domain": "3.0 - Security Architecture",
    "page": "47",
    "cards": [
      {
        "id": "fc-0353",
        "q": "Why use security zones instead of IP address ranges?",
        "a": "Zone-based security is more flexible and secure than IP address ranges. Each network area joins a zone (trusted/untrusted, inside/Internet/screened) and policies become simple, like 'Untrusted to Screened.'"
      },
      {
        "id": "fc-0354",
        "q": "What is the attack surface?",
        "a": "All the ways into your 'house' - application code, open ports, the authentication process, and human error. Everything can be a vulnerability."
      },
      {
        "id": "fc-0355",
        "q": "Name three ways to minimize the attack surface.",
        "a": "Audit the code, block ports on the firewall, and monitor network traffic in real time."
      },
      {
        "id": "fc-0356",
        "q": "Where do honeypots usually sit in a zone design?",
        "a": "In the screened zone. In the notes diagram, a firewall sends anomalous traffic to the honeypots while normal traffic goes to servers."
      }
    ]
  },
  "3.2 - Intrusion Prevention": {
    "domain": "3.0 - Security Architecture",
    "page": "48",
    "cards": [
      {
        "id": "fc-0357",
        "q": "What is fail-open?",
        "a": "When a system fails, data continues to flow."
      },
      {
        "id": "fc-0358",
        "q": "What is fail-closed?",
        "a": "When a system fails, data does not flow."
      },
      {
        "id": "fc-0359",
        "q": "Is IPS typically active or passive?",
        "a": "Active - connected inline so traffic passes through it and can be allowed or denied in real time."
      },
      {
        "id": "fc-0360",
        "q": "Is IDS typically active or passive?",
        "a": "Passive - a copy of the traffic is sent to it through a tap or port monitor, so it can't block in real time."
      },
      {
        "id": "fc-0361",
        "q": "Can passive monitoring block traffic in real time?",
        "a": "No - it only examines a copy of the network traffic."
      },
      {
        "id": "fc-0362",
        "q": "What's the difference between an IDS and an IPS?",
        "a": "An IDS (Intrusion Detection System) sends an alarm or alert; an IPS (Intrusion Prevention System) stops the attack before it gets into the network. Both watch for exploits like buffer overflows and XSS."
      }
    ]
  },
  "3.2 - Network Appliances": {
    "domain": "3.0 - Security Architecture",
    "page": "48-50",
    "cards": [
      {
        "id": "fc-0363",
        "q": "What is a jump server?",
        "a": "A highly secured, hardened, and monitored device that provides access into a secure network zone. Admins SSH/tunnel/VPN to it, then jump from there - so compromising it is a significant breach.",
        "page": "48"
      },
      {
        "id": "fc-0364",
        "q": "What is a forward proxy?",
        "a": "An 'internal proxy' that protects and controls user access to the Internet. The user sends requests to the proxy, which makes them on the user's behalf.",
        "page": "49"
      },
      {
        "id": "fc-0365",
        "q": "What is a reverse proxy?",
        "a": "A proxy for inbound traffic from the Internet to your internal service, sitting in front of the web server.",
        "page": "49"
      },
      {
        "id": "fc-0366",
        "q": "What is an open proxy?",
        "a": "A third-party, uncontrolled proxy - a significant security concern, often used to circumvent existing security controls.",
        "page": "49"
      },
      {
        "id": "fc-0367",
        "q": "Explicit vs transparent proxy?",
        "a": "Explicit: applications need to know how to use (be configured for) the proxy. Transparent: invisible to the user. Proxies help with caching, access control, URL filtering, and content scanning.",
        "page": "48"
      },
      {
        "id": "fc-0368",
        "q": "Is NAT a type of proxy?",
        "a": "Yes - NAT is one of the simplest 'proxies,' a network-level proxy. Most proxies are application proxies that understand how the application works (HTTP, HTTPS, FTP).",
        "page": "49"
      },
      {
        "id": "fc-0369",
        "q": "Active/active vs active/passive load balancing?",
        "a": "Active/active: all servers share the load (with TCP/SSL offload, caching, QoS, content switching). Active/passive: some servers are on standby and take over if an active server fails.",
        "page": "50"
      },
      {
        "id": "fc-0370",
        "q": "What is SSL offload on a load balancer?",
        "a": "The load balancer handles encryption/decryption so the servers don't have to. Load balancing distributes load across servers, is invisible to users, and provides fault tolerance.",
        "page": "50"
      }
    ]
  },
  "3.2 - Port Security": {
    "domain": "3.0 - Security Architecture",
    "page": "50",
    "cards": [
      {
        "id": "fc-0371",
        "q": "What is 802.1X?",
        "a": "Port-based Network Access Control (NAC) - you don't get network access until you authenticate. Used with an authentication database like RADIUS, LDAP, TACACS+, or Kerberos, on wired and wireless."
      },
      {
        "id": "fc-0372",
        "q": "What does EAP stand for?",
        "a": "Extensible Authentication Protocol."
      },
      {
        "id": "fc-0373",
        "q": "Is EAP a protocol or a framework?",
        "a": "An authentication framework with many RFC-based ways to authenticate; manufacturers can build their own EAP methods. EAP integrates with 802.1X."
      },
      {
        "id": "fc-0374",
        "q": "In 802.1X, what is the supplicant?",
        "a": "The client requesting access."
      },
      {
        "id": "fc-0375",
        "q": "In 802.1X, what is the authenticator?",
        "a": "The device that provides access, such as a switch or wireless access point."
      },
      {
        "id": "fc-0376",
        "q": "In 802.1X, what is the authentication server?",
        "a": "The server that validates the client credentials (e.g., RADIUS)."
      }
    ]
  },
  "3.2 - Firewall Types": {
    "domain": "3.0 - Security Architecture",
    "page": "50-51",
    "cards": [
      {
        "id": "fc-0377",
        "q": "Traditional firewalls filter at which OSI layer?",
        "a": "Layer 4 - filtering by port number. Most network firewalls are also layer 3 devices at the network edge with NAT, VPN, and dynamic routing authentication.",
        "page": "50"
      },
      {
        "id": "fc-0378",
        "q": "NGFWs filter at which OSI layer?",
        "a": "Layer 7 (the OSI application layer) - every packet's data is analyzed and categorized before a security decision is made.",
        "page": "51"
      },
      {
        "id": "fc-0379",
        "q": "What does UTM stand for?",
        "a": "Unified Threat Management - an all-in-one security appliance combining URL filter/content inspection, malware inspection, spam filter, router/switch, firewall, IDS/IPS, bandwidth shaper, and VPN endpoint.",
        "page": "51"
      },
      {
        "id": "fc-0380",
        "q": "Name other names for an NGFW.",
        "a": "Application layer gateway, stateful multilayer inspection, and deep packet inspection. NGFWs control traffic by application, apply app-specific IPS signatures, and filter URLs by category.",
        "page": "51"
      },
      {
        "id": "fc-0381",
        "q": "What does a WAF protect?",
        "a": "Web applications - a WAF applies rules to HTTP/HTTPS conversations and allows or denies based on expected input, blocking attacks like SQL injection.",
        "page": "51"
      },
      {
        "id": "fc-0382",
        "q": "Which compliance standard focuses heavily on WAFs?",
        "a": "PCI DSS (Payment Card Industry Data Security Standard) - WAFs are a major focus.",
        "page": "51"
      }
    ]
  },
  "3.2 - Secure Communication": {
    "domain": "3.0 - Security Architecture",
    "page": "51-52",
    "cards": [
      {
        "id": "fc-0383",
        "q": "What does a VPN concentrator do?",
        "a": "Encrypts and decrypts VPN traffic. It's often integrated into a firewall and can be specialized hardware or software.",
        "page": "51"
      },
      {
        "id": "fc-0384",
        "q": "Which port does an SSL/TLS VPN use?",
        "a": "TCP 443 - so there are (almost) no firewall issues.",
        "page": "51"
      },
      {
        "id": "fc-0385",
        "q": "Does an SSL/TLS VPN require digital certificates or shared passwords like IPsec?",
        "a": "No. It authenticates users without requiring digital certificates or shared passwords like IPsec, and can run from a browser or a light VPN client.",
        "page": "51"
      },
      {
        "id": "fc-0386",
        "q": "Is a site-to-site IPsec VPN usually on-demand or always-on?",
        "a": "Always-on (or almost always). Firewalls often act as the VPN concentrators on each side. SSL/TLS VPNs, by contrast, are usually on-demand remote access.",
        "page": "51"
      },
      {
        "id": "fc-0387",
        "q": "What does SD-WAN stand for?",
        "a": "Software Defined Networking in a Wide Area Network - a WAN built for the cloud, letting cloud apps communicate directly to the cloud without hopping through a central data center.",
        "page": "51"
      },
      {
        "id": "fc-0388",
        "q": "Does SD-WAN adequately address security?",
        "a": "No. SD-WAN manages connectivity to the cloud but doesn't adequately address security concerns. SASE is the complete network and security solution.",
        "page": "52"
      },
      {
        "id": "fc-0389",
        "q": "What does SASE stand for?",
        "a": "Secure Access Service Edge - a 'next generation' VPN with security technologies in the cloud near cloud services, and SASE clients on all devices for streamlined, automatic connections.",
        "page": "51"
      }
    ]
  },
  "3.3 - Data Types and Classifications": {
    "domain": "3.0 - Security Architecture",
    "page": "53",
    "cards": [
      {
        "id": "fc-0390",
        "q": "What does PII stand for?",
        "a": "Personally Identifiable Information - data that can identify an individual, like name, date of birth, mother's maiden name, and biometric information."
      },
      {
        "id": "fc-0391",
        "q": "What does PHI stand for?",
        "a": "Protected Health Information - health information associated with an individual, like health status, health care records, and payments for health care."
      },
      {
        "id": "fc-0392",
        "q": "What is regulated data?",
        "a": "Data managed by a third party through government laws and statutes."
      },
      {
        "id": "fc-0393",
        "q": "What is a trade secret?",
        "a": "An organization's secret formulas, often unique to the organization. Intellectual property, by contrast, may be publicly visible with copyright and trademark restrictions."
      },
      {
        "id": "fc-0394",
        "q": "Is a barcode human-readable data?",
        "a": "No - it's non-human readable, like encoded data and images. Human-readable data is clear and obvious."
      },
      {
        "id": "fc-0395",
        "q": "Are CSV, XML, and JSON human-readable?",
        "a": "They're a hybrid - both human-readable and machine-oriented."
      },
      {
        "id": "fc-0396",
        "q": "Which data classification means the data should always be available?",
        "a": "Critical - data should always be available."
      },
      {
        "id": "fc-0397",
        "q": "Which data classification has no viewing restrictions?",
        "a": "Public / Unclassified. Others: sensitive (IP, PII, PHI), confidential (must be approved to view), private/classified/restricted (may require an NDA), and critical."
      }
    ]
  },
  "3.3 - States of Data": {
    "domain": "3.0 - Security Architecture",
    "page": "53-54",
    "cards": [
      {
        "id": "fc-0398",
        "q": "What are the three states of data?",
        "a": "Data at rest (on storage), data in transit/in motion (over the network), and data in use (in memory, CPU registers, cache).",
        "page": "53"
      },
      {
        "id": "fc-0399",
        "q": "Data on a hard drive is in which state?",
        "a": "At rest. Protect it with encryption (whole disk, database, file/folder) and permissions (ACLs so only authorized users can access).",
        "page": "53"
      },
      {
        "id": "fc-0400",
        "q": "Data in RAM or CPU cache is in which state?",
        "a": "In use - actively processing in system RAM, CPU registers, and cache.",
        "page": "53"
      },
      {
        "id": "fc-0401",
        "q": "Is data in use usually encrypted?",
        "a": "No - it's almost always decrypted, otherwise you couldn't do anything with it. That makes picking data out of RAM very attractive to attackers.",
        "page": "53"
      },
      {
        "id": "fc-0402",
        "q": "How do you protect data in transit?",
        "a": "Transport encryption like TLS and IPsec, plus network-based protection like firewalls and IPS. Data in transit gets little protection as it crosses many devices.",
        "page": "53"
      },
      {
        "id": "fc-0403",
        "q": "In the 2013 Target breach, which data state was attacked?",
        "a": "Data in use - 110 million credit cards were picked out of point-of-sale RAM, even though in-transit and at-rest encryption were in place.",
        "page": "53"
      },
      {
        "id": "fc-0404",
        "q": "What is data sovereignty?",
        "a": "Data that resides in a country is subject to that country's laws (legal monitoring, court orders). Laws may prohibit where data is stored or moving it out of the country.",
        "page": "54"
      },
      {
        "id": "fc-0405",
        "q": "Under GDPR, where must EU citizens' data be stored?",
        "a": "In the EU - GDPR requires data collected on EU citizens to be stored in the EU.",
        "page": "54"
      }
    ]
  },
  "3.3 - Protecting Data": {
    "domain": "3.0 - Security Architecture",
    "page": "54-55",
    "cards": [
      {
        "id": "fc-0406",
        "q": "What is geofencing?",
        "a": "Automatically allowing or restricting access when the user is in a particular location - e.g., don't let this app run unless you're near the office.",
        "page": "54"
      },
      {
        "id": "fc-0407",
        "q": "Which is most accurate for geolocation: GPS, 802.11, or IP address?",
        "a": "GPS (mobile devices) is very accurate; 802.11 wireless is less accurate; IP address is not very accurate. Network location by IP subnet can be difficult with mobile devices.",
        "page": "54"
      },
      {
        "id": "fc-0408",
        "q": "Is encryption one-way or two-way?",
        "a": "Two-way - plaintext becomes ciphertext and back again, if you have the proper key.",
        "page": "54"
      },
      {
        "id": "fc-0409",
        "q": "What is 'confusion' in encryption?",
        "a": "The encrypted data is drastically different from the plaintext.",
        "page": "54"
      },
      {
        "id": "fc-0410",
        "q": "Does obfuscated code work differently from the original?",
        "a": "No - both versions perform exactly the same way. The developer keeps the readable code and gives you the 'chicken scratch,' making it harder to find security holes, but not impossible.",
        "page": "54"
      },
      {
        "id": "fc-0411",
        "q": "Why segment data?",
        "a": "One large database means one breach puts all the data at risk. Store data in different locations and give the most sensitive data the strongest security.",
        "page": "55"
      }
    ]
  },
  "3.4 - Resiliency": {
    "domain": "3.0 - Security Architecture",
    "page": "55-56",
    "cards": [
      {
        "id": "fc-0412",
        "q": "Clustering vs load balancing: which usually requires the same OS on every server?",
        "a": "Clustering. A cluster combines servers to appear as one large server and usually uses the same OS; load-balanced servers can be different OSes.",
        "page": "55"
      },
      {
        "id": "fc-0413",
        "q": "In load balancing, are servers aware of each other?",
        "a": "Often not. The load balancer distributes the load and adds servers for capacity or removes servers that aren't responding.",
        "page": "55"
      },
      {
        "id": "fc-0414",
        "q": "What is a hot site?",
        "a": "An exact replica - stocked with hardware, apps and software constantly updated through automated replication. You buy two of everything; flip a switch and everything moves.",
        "page": "55"
      },
      {
        "id": "fc-0415",
        "q": "What is a cold site?",
        "a": "No hardware (an empty building), no data (bring it with you), and no people (bus in your team).",
        "page": "55"
      },
      {
        "id": "fc-0416",
        "q": "What is a warm site?",
        "a": "Somewhere between cold and hot - just enough to get going. A big room with rack space; hardware may be ready and waiting, but you bring the software and data.",
        "page": "56"
      },
      {
        "id": "fc-0417",
        "q": "What is geographic dispersion?",
        "a": "Locating recovery sites physically away from the primary location, since disruptions like hurricanes, tornadoes, and floods can affect a large area. It's a logistical challenge for equipment and staff.",
        "page": "56"
      },
      {
        "id": "fc-0418",
        "q": "What is platform diversity?",
        "a": "Using different OSes, applications, and clients to spread risk, since many vulnerabilities are specific to one OS (Windows bugs don't commonly affect Linux or macOS).",
        "page": "56"
      },
      {
        "id": "fc-0419",
        "q": "What does COOP stand for?",
        "a": "Continuity of Operations Planning - documented, tested alternatives when technology fails, like manual transactions, paper receipts, and phone calls for transaction approvals.",
        "page": "56"
      }
    ]
  },
  "3.4 - Capacity Planning": {
    "domain": "3.0 - Security Architecture",
    "page": "56",
    "cards": [
      {
        "id": "fc-0420",
        "q": "What is capacity planning?",
        "a": "Matching supply to the demand. Too much demand causes slowdowns and outages; too much supply means paying too much."
      },
      {
        "id": "fc-0421",
        "q": "What are the three areas of capacity planning?",
        "a": "People (call centers, support staff), technology (pick something that can scale - web, database, cloud services), and infrastructure (CPU, network, storage - physical or cloud-based)."
      },
      {
        "id": "fc-0422",
        "q": "What happens with too much supply?",
        "a": "You're paying too much. With too many employees, redeploy them to other parts of the organization or downsize."
      }
    ]
  },
  "3.4 - Recovery Testing": {
    "domain": "3.0 - Security Architecture",
    "page": "57",
    "cards": [
      {
        "id": "fc-0423",
        "q": "What is a tabletop exercise?",
        "a": "Key players get together and talk through a simulated disaster. A full-scale drill is costly and time consuming, and many logistics can be worked out through analysis."
      },
      {
        "id": "fc-0424",
        "q": "Should recovery tests touch production?",
        "a": "No - use well-defined rules of engagement, a very specific scenario with limited time, and evaluate the response afterward (document and discuss)."
      },
      {
        "id": "fc-0425",
        "q": "What is fail over?",
        "a": "Switching to a redundant, operational unit when one fails. Failure is 'when,' not 'if,' so build redundant routers, firewalls, and switches - many fail over automatically."
      },
      {
        "id": "fc-0426",
        "q": "What is a simulation test?",
        "a": "Testing with a simulated event like a phishing attack, password request, or data breach - e.g., sending a fake phishing email to see if the filter catches it and who clicks."
      },
      {
        "id": "fc-0427",
        "q": "How does parallel processing help recovery?",
        "a": "It splits work across multiple CPUs or computers. For recovery, a faulty system can be quickly identified and removed while the remaining processors keep operating."
      }
    ]
  },
  "3.4 - Backups": {
    "domain": "3.0 - Security Architecture",
    "page": "57-58",
    "cards": [
      {
        "id": "fc-0428",
        "q": "Onsite or offsite backup: which is available after a site disaster?",
        "a": "Offsite - data is available after a disaster and can be restored from anywhere. Onsite needs no Internet link, is immediately available, and is generally cheaper. Organizations often use both.",
        "page": "57"
      },
      {
        "id": "fc-0429",
        "q": "Should backups be encrypted?",
        "a": "Yes. Backup media holds a history of data in one place (some offsite), which is easy for an attacker. Encryption makes it unreadable without the recovery key - especially useful for cloud backups.",
        "page": "57"
      },
      {
        "id": "fc-0430",
        "q": "What is a snapshot?",
        "a": "An instant backup of an entire system's configuration and data, popular with VMs and cloud. Later snapshots contain only changes, and you can revert to any snapshot for very fast recovery.",
        "page": "58"
      },
      {
        "id": "fc-0431",
        "q": "Is performing a backup enough?",
        "a": "No - you have to be able to restore. Do disaster recovery testing, confirm the restored app and data work, and perform periodic audits (weekly, monthly, quarterly).",
        "page": "58"
      },
      {
        "id": "fc-0432",
        "q": "What is replication?",
        "a": "An ongoing, almost real-time backup that keeps data synchronized in multiple locations - there's always a copy, it can be local to all users, and it's recoverable.",
        "page": "58"
      },
      {
        "id": "fc-0433",
        "q": "What is journaling?",
        "a": "Writing a journal entry before writing data to storage, then clearing it after the write completes. If power fails mid-write, the journal helps avoid corrupted data.",
        "page": "58"
      }
    ]
  },
  "3.4 - Power Resiliency": {
    "domain": "3.0 - Security Architecture",
    "page": "58",
    "cards": [
      {
        "id": "fc-0434",
        "q": "What does UPS stand for?",
        "a": "Uninterruptible Power Supply - short-term backup power for blackouts, brownouts, and surges. Features include auto shutdown, battery capacity, outlets, and phone line suppression."
      },
      {
        "id": "fc-0435",
        "q": "Name the three UPS types.",
        "a": "Offline/Standby UPS, Line-interactive UPS, and On-line/Double-conversion UPS."
      },
      {
        "id": "fc-0436",
        "q": "Why use a UPS with a generator?",
        "a": "It may take a few minutes to get the generator up to speed - the battery UPS covers power while it starts."
      },
      {
        "id": "fc-0437",
        "q": "Which is for long-term power: UPS or generator?",
        "a": "A generator. It requires fuel storage and can power an entire building; some outlets may be marked as generator-powered."
      }
    ]
  },
  "4.1 - Secure Baselines": {
    "domain": "4.0 - Security Operations",
    "page": "59",
    "cards": [
      {
        "id": "fc-0438",
        "q": "What is a secure baseline?",
        "a": "A well-defined security configuration every application instance must follow - firewall settings, patch levels, OS file versions. It may require constant updates."
      },
      {
        "id": "fc-0439",
        "q": "What checks systems against the secure baseline?",
        "a": "Integrity measurements. They should be performed often against well-documented baselines, and any failure requires an immediate correction."
      },
      {
        "id": "fc-0440",
        "q": "Where are security baselines often available?",
        "a": "From the manufacturer - the application developer, OS manufacturer, or appliance manufacturer. Windows 10 alone has over 3,000 group policy settings, only some security-related."
      },
      {
        "id": "fc-0441",
        "q": "How are baselines usually deployed?",
        "a": "Through a centrally administered console - e.g., Active Directory group policy or MDM. Automation is the key to deploying to hundreds or thousands of devices, and baselines must be maintained and tested for conflicts."
      }
    ]
  },
  "4.1 - Hardening Targets": {
    "domain": "4.0 - Security Operations",
    "page": "59-60",
    "cards": [
      {
        "id": "fc-0442",
        "q": "Are systems secure with default configurations?",
        "a": "No. Use hardening guides specific to the software or platform - the manufacturer or Internet interest groups have the best details.",
        "page": "59"
      },
      {
        "id": "fc-0443",
        "q": "What tool manages and secures mobile devices?",
        "a": "MDM - Mobile Device Manager. Mobile hardening also includes manufacturer checklists, critical updates, and segmentation that separates company and user data.",
        "page": "59"
      },
      {
        "id": "fc-0444",
        "q": "How should IoT devices be segmented?",
        "a": "On their own VLAN. Also change weak default passwords (IoT makers aren't security professionals) and deploy updates quickly.",
        "page": "60"
      },
      {
        "id": "fc-0445",
        "q": "What does C2C backup mean for cloud infrastructure?",
        "a": "Cloud to Cloud backups. Cloud hardening also includes securing the management workstation (the keys to the kingdom), least privilege, and EDR on all devices accessing the cloud.",
        "page": "59"
      },
      {
        "id": "fc-0446",
        "q": "How should you harden an RTOS?",
        "a": "Isolate the system to prevent access from other areas, run with the minimum services, and use secure communication with a host-based firewall.",
        "page": "60"
      }
    ]
  },
  "4.1 - Securing Wireless and Mobile": {
    "domain": "4.0 - Security Operations",
    "page": "60-61",
    "cards": [
      {
        "id": "fc-0447",
        "q": "What is a wireless site survey?",
        "a": "Sampling the existing wireless spectrum to identify access points (you may not control all of them) and frequencies, so you can plan around interference. Plan ongoing surveys - things change.",
        "page": "60"
      },
      {
        "id": "fc-0448",
        "q": "What is a heat map?",
        "a": "A map of wireless signal strengths, produced during a site survey. Survey tools cover signal coverage and interference - built-in, third-party, or spectrum analyzers.",
        "page": "60"
      },
      {
        "id": "fc-0449",
        "q": "What does BYOD stand for?",
        "a": "Bring Your Own Device (or Technology) - the employee owns the device but it must meet company requirements. Difficult to secure: it's both a home and work device, and data may leave when it's sold.",
        "page": "60"
      },
      {
        "id": "fc-0450",
        "q": "What does COPE stand for?",
        "a": "Corporate Owned, Personally Enabled - the company buys the device and it's used for both corporate and personal use.",
        "page": "61"
      },
      {
        "id": "fc-0451",
        "q": "In COPE, who owns the device?",
        "a": "The company. The organization keeps full control, like a company laptop - information is protected by corporate policy and can be deleted at any time.",
        "page": "61"
      },
      {
        "id": "fc-0452",
        "q": "What does CYOD stand for?",
        "a": "Choose Your Own Device - similar to COPE, but the user chooses the device.",
        "page": "61"
      },
      {
        "id": "fc-0453",
        "q": "What type of network is Bluetooth?",
        "a": "A PAN (Personal Area Network) - high-speed communication over short distances for phones, tethering, headsets, health monitors, cars, smartwatches, and speakers.",
        "page": "61"
      }
    ]
  },
  "4.1 - Wireless Security Settings": {
    "domain": "4.0 - Security Operations",
    "page": "61-62",
    "cards": [
      {
        "id": "fc-0454",
        "q": "What is the WPA2 PSK problem?",
        "a": "Attackers can capture the four-way handshake (or derive the hash without it) and brute force the PSK offline - easier with GPUs and cloud cracking. Once they have the PSK, they have everyone's key; there's no forward secrecy.",
        "page": "61"
      },
      {
        "id": "fc-0455",
        "q": "What encryption mode does WPA3 use?",
        "a": "GCMP - Galois/Counter Mode Protocol, stronger than WPA2. It provides confidentiality with AES and a Message Integrity Check with GMAC.",
        "page": "61"
      },
      {
        "id": "fc-0456",
        "q": "What does SAE stand for?",
        "a": "Simultaneous Authentication of Equals - WPA3's Diffie-Hellman derived key exchange with authentication, an IEEE standard called the dragonfly handshake.",
        "page": "61"
      },
      {
        "id": "fc-0457",
        "q": "Does WPA3 use the four-way handshake for PSK?",
        "a": "No. WPA3 uses SAE with mutual authentication and creates a shared session key without sending it across the network - no four-way handshake, no hashes, no brute force attacks.",
        "page": "61"
      },
      {
        "id": "fc-0458",
        "q": "With WPA3 SAE, does everyone share the same session key?",
        "a": "No - everyone uses a different session key, even with the same PSK.",
        "page": "61"
      },
      {
        "id": "fc-0459",
        "q": "WPA3-Personal vs WPA3-Enterprise?",
        "a": "WPA3-Personal (PSK) uses one pre-shared 256-bit key for everyone. WPA3-Enterprise (802.1X) authenticates users individually with an authentication server like RADIUS. Open System requires no password.",
        "page": "62"
      },
      {
        "id": "fc-0460",
        "q": "What does RADIUS stand for?",
        "a": "Remote Authentication Dial-in User Service - a common AAA protocol (not just for dial-in) that centralizes authentication for routers, switches, firewalls, servers, VPN, and 802.1X.",
        "page": "62"
      },
      {
        "id": "fc-0461",
        "q": "What does MIC stand for in wireless?",
        "a": "Message Integrity Check - it verifies received wireless data is identical to the original sent data.",
        "page": "61"
      }
    ]
  },
  "4.1 - Application Security": {
    "domain": "4.0 - Security Operations",
    "page": "62-63",
    "cards": [
      {
        "id": "fc-0462",
        "q": "What is input validation?",
        "a": "Checking actual input against what's expected and correcting it (normalization) - e.g., a ZIP code should be a set length and format. Document all input methods; fuzzers will find what you missed.",
        "page": "62"
      },
      {
        "id": "fc-0463",
        "q": "What does the Secure attribute on a cookie do?",
        "a": "The browser will only send the cookie over HTTPS. Cookies store tracking, personalization, and session info.",
        "page": "62"
      },
      {
        "id": "fc-0464",
        "q": "Should sensitive info be stored in a cookie?",
        "a": "No - cookies aren't designed to be secure storage.",
        "page": "62"
      },
      {
        "id": "fc-0465",
        "q": "What does SAST stand for?",
        "a": "Static Application Security Testing - static code analyzers that find flaws like buffer overflows and database injections.",
        "page": "63"
      },
      {
        "id": "fc-0466",
        "q": "Can static analysis find every vulnerability?",
        "a": "No. Things like authentication security and insecure cryptography can't easily be found, and false positives mean every finding must be verified - don't rely on automation for everything.",
        "page": "63"
      },
      {
        "id": "fc-0467",
        "q": "Which key does a developer use to sign code?",
        "a": "Their private key. A trusted CA signs the developer's public key, and code signing proves the app wasn't modified and came from that developer. For internal apps, use your own CA.",
        "page": "63"
      },
      {
        "id": "fc-0468",
        "q": "What is sandboxing?",
        "a": "Running applications so they can't access unrelated resources. Used in development and production - VMs, mobile devices, browser iframes, and Windows UAC.",
        "page": "63"
      }
    ]
  },
  "4.2 - Asset Management": {
    "domain": "4.0 - Security Operations",
    "page": "63-64",
    "cards": [
      {
        "id": "fc-0469",
        "q": "Is hardware a capital or operating expenditure?",
        "a": "Capital expenditure. Assets are tracked in a central system with ownership (a person associated with the asset) and classification.",
        "page": "63"
      },
      {
        "id": "fc-0470",
        "q": "Is software usually a capital or operating expenditure?",
        "a": "Operating expenditure.",
        "page": "63"
      },
      {
        "id": "fc-0471",
        "q": "What is enumeration in asset tracking?",
        "a": "Listing all parts of an asset - CPU, memory, storage drive, keyboard, mouse. Asset tags (barcode, RFID, tracking number) also help track every asset.",
        "page": "63"
      },
      {
        "id": "fc-0472",
        "q": "What is degaussing?",
        "a": "Removing the magnetic field with electromagnetic destruction - it destroys the drive data and renders the drive unusable. Other physical destruction: shredder/pulverizer, drill/hammer, incineration.",
        "page": "64"
      },
      {
        "id": "fc-0473",
        "q": "What proves a third party destroyed your data?",
        "a": "A certificate of destruction - destruction is often done by a third party, and the certificate gives a paper trail of exactly what happened.",
        "page": "64"
      },
      {
        "id": "fc-0474",
        "q": "What is media sanitization?",
        "a": "Completely removing data so no usable information remains and forensics tools can't recover it - for disposal or reusing the storage media. It's a one-way trip.",
        "page": "63"
      }
    ]
  },
  "4.3 - Vulnerability Scanning": {
    "domain": "4.0 - Security Operations",
    "page": "64",
    "cards": [
      {
        "id": "fc-0475",
        "q": "Is a vulnerability scan more or less invasive than a penetration test?",
        "a": "Less invasive - usually minimally invasive. A scan port-scans to see what's open and identifies systems and security devices, while a pentest exploits vulnerabilities."
      },
      {
        "id": "fc-0476",
        "q": "Should you scan from the inside as well as the outside?",
        "a": "Yes - test from both the outside and inside; don't dismiss insider threats. Gather as much information as possible and separate wheat from chaff later."
      },
      {
        "id": "fc-0477",
        "q": "What is fuzzing?",
        "a": "Dynamic analysis - sending random input to an application (fault-injecting, robustness, syntax, negative testing) looking for crashes, server errors, or exceptions. It started as a 1988 University of Wisconsin class project."
      },
      {
        "id": "fc-0478",
        "q": "Is fuzzing static or dynamic analysis?",
        "a": "Dynamic. Static analysis (SAST) examines code; fuzzing runs the app with random input. Fuzzing is time and processor heavy - e.g., CERT's Basic Fuzzing Framework."
      },
      {
        "id": "fc-0479",
        "q": "What is package monitoring?",
        "a": "Confirming a software package is legitimate before deployment - trusted source, no added malware, no embedded vulnerabilities. It supports supply chain integrity, especially for open source."
      }
    ]
  },
  "4.3 - Threat Intelligence": {
    "domain": "4.0 - Security Operations",
    "page": "65",
    "cards": [
      {
        "id": "fc-0480",
        "q": "What does OSINT stand for?",
        "a": "Open-Source Intelligence - publicly available sources like the Internet (discussion groups, social media), government data (public hearings, reports), and commercial data (maps, financial reports)."
      },
      {
        "id": "fc-0481",
        "q": "What is proprietary threat intelligence?",
        "a": "Threat information someone else compiled that you buy - threat intelligence services with analytics, correlation, constant monitoring, and automated prevention workflows."
      },
      {
        "id": "fc-0482",
        "q": "What does CTA stand for?",
        "a": "Cyber Threat Alliance - an information-sharing organization. Members upload formatted threat intel; CTA scores and validates it across submissions; other members extract the validated data."
      },
      {
        "id": "fc-0483",
        "q": "Does the dark web require special software?",
        "a": "Yes - it's an overlay network that needs specific software and configuration. Monitor it for hacking groups, tools, credit card sales, accounts and passwords, and mentions of company or executive names."
      }
    ]
  },
  "4.3 - Penetration Testing": {
    "domain": "4.0 - Security Operations",
    "page": "65-66",
    "cards": [
      {
        "id": "fc-0484",
        "q": "What's the key difference between a vuln scan and a pentest?",
        "a": "A pentest actually tries to exploit the vulnerabilities - you'll only be sure you're vulnerable if you can bypass security. It's often a compliance mandate done by a third party.",
        "page": "65"
      },
      {
        "id": "fc-0485",
        "q": "What are rules of engagement?",
        "a": "A document defining purpose and scope: type of testing (physical, internal, external), schedule, IP ranges, emergency contacts, sensitive information handling, and in-scope/out-of-scope systems.",
        "page": "65"
      },
      {
        "id": "fc-0486",
        "q": "What is lateral movement?",
        "a": "Moving from system to system after initial exploitation - the inside of the network is relatively unprotected.",
        "page": "66"
      },
      {
        "id": "fc-0487",
        "q": "What is persistence?",
        "a": "Making sure there's a way back in - setting up a backdoor, building user accounts, or changing/verifying default passwords.",
        "page": "66"
      },
      {
        "id": "fc-0488",
        "q": "What is pivoting?",
        "a": "Using a compromised, vulnerable system as a proxy or relay to reach systems that normally wouldn't be accessible.",
        "page": "66"
      },
      {
        "id": "fc-0489",
        "q": "What is a bug bounty?",
        "a": "A reward for discovering vulnerabilities - you document the vulnerability to earn cash. Part of a responsible disclosure program.",
        "page": "66"
      },
      {
        "id": "fc-0490",
        "q": "What is responsible disclosure?",
        "a": "A controlled information release: the researcher reports the vulnerability, the manufacturer creates a fix (which takes time), and then it's announced publicly.",
        "page": "66"
      }
    ]
  },
  "4.3 - Analyzing Vulnerabilities": {
    "domain": "4.0 - Security Operations",
    "page": "66-67",
    "cards": [
      {
        "id": "fc-0491",
        "q": "What is a false positive?",
        "a": "A vulnerability is identified that doesn't really exist. That's different from a low-severity vulnerability, which is real but may not be your top priority.",
        "page": "66"
      },
      {
        "id": "fc-0492",
        "q": "What is a false negative?",
        "a": "A vulnerability exists but wasn't detected. Update to the latest signatures and work with the scanner manufacturer - if you don't know about it, you can't see it.",
        "page": "66"
      },
      {
        "id": "fc-0493",
        "q": "What does CVSS stand for?",
        "a": "Common Vulnerability Scoring System - a quantitative vulnerability score. Scoring differs between versions (CVSS 2.0 vs 3.x).",
        "page": "66"
      },
      {
        "id": "fc-0494",
        "q": "What is the CVSS score range?",
        "a": "0 to 10. The scoring standards change over time.",
        "page": "66"
      },
      {
        "id": "fc-0495",
        "q": "What does NVD stand for?",
        "a": "National Vulnerability Database (nvd.nist.gov) - synchronized with the CVE list, with enhanced search.",
        "page": "66"
      },
      {
        "id": "fc-0496",
        "q": "What is exposure factor?",
        "a": "The loss of value or business activity if a vulnerability is exploited, usually a percentage - e.g., a small DDoS limiting access might be 50%, a buffer overflow disabling a service 100%.",
        "page": "66"
      },
      {
        "id": "fc-0497",
        "q": "What is risk tolerance in patching?",
        "a": "The amount of risk acceptable. Patching immediately skips testing, but testing leaves you vulnerable meanwhile - there's a middle ground that may depend on severity.",
        "page": "67"
      }
    ]
  },
  "4.3 - Vulnerability Remediation": {
    "domain": "4.0 - Security Operations",
    "page": "67-68",
    "cards": [
      {
        "id": "fc-0498",
        "q": "What is the most common mitigation technique?",
        "a": "Patching - scheduled (monthly/quarterly) and unscheduled (zero-day, urgent). It's an ongoing process and an easy way to prevent most exploits.",
        "page": "67"
      },
      {
        "id": "fc-0499",
        "q": "Does cybersecurity insurance cover intentional acts?",
        "a": "No - it doesn't cover intentional acts or funds transfers. It can cover lost revenue, data recovery, money lost to phishing, and privacy lawsuits.",
        "page": "67"
      },
      {
        "id": "fc-0500",
        "q": "What can you do if a system can't be patched?",
        "a": "Segment it to limit an exploit's scope - separate VLANs, internal NGFWs, or even an air gap. Compensating controls (disable the service, revoke access, limit external access) also help.",
        "page": "67"
      },
      {
        "id": "fc-0501",
        "q": "What is an exception in vulnerability management?",
        "a": "A formally approved decision to keep a vulnerability that can't be removed - a balance between providing the service and protecting the systems. Not all vulnerabilities share the same severity.",
        "page": "68"
      },
      {
        "id": "fc-0502",
        "q": "Name three ways to validate remediation.",
        "a": "Rescanning (an extensive vulnerability scan), audit (check the patch was deployed), and verification (manually confirm security). Then keep reporting with automation.",
        "page": "68"
      }
    ]
  },
  "4.4 - Security Monitoring": {
    "domain": "4.0 - Security Operations",
    "page": "68-69",
    "cards": [
      {
        "id": "fc-0503",
        "q": "What does SIEM stand for?",
        "a": "Security Information and Event Management (also SEM). It consolidates logs from servers, firewalls, VPN concentrators, SANs, and cloud services for centralized reporting and correlation.",
        "page": "68"
      },
      {
        "id": "fc-0504",
        "q": "What is log aggregation?",
        "a": "Consolidating many different logs into a central database - correlating authentication, access, and data transfers across diverse systems.",
        "page": "68"
      },
      {
        "id": "fc-0505",
        "q": "Roughly how long does it take a company to identify and contain a breach?",
        "a": "About 9 months (IBM security report, 2022) - so archive data over an extended period. Laws or organizational rules may mandate it.",
        "page": "68"
      },
      {
        "id": "fc-0506",
        "q": "What is alert tuning?",
        "a": "Adjusting alerts to prevent false positives and false negatives - a balancing act that improves over time. Alerts notify by SMS, email, or the security console/SOC.",
        "page": "69"
      },
      {
        "id": "fc-0507",
        "q": "What is quarantine?",
        "a": "A foundational security response that isolates a potential issue to prevent it from spreading.",
        "page": "69"
      }
    ]
  },
  "4.4 - Security Tools": {
    "domain": "4.0 - Security Operations",
    "page": "69-70",
    "cards": [
      {
        "id": "fc-0508",
        "q": "What does SCAP stand for?",
        "a": "Security Content Automation Protocol - lets different tools identify and act on the same criteria: validate configuration, confirm patches, scan for breaches. Enables automation across tools.",
        "page": "69"
      },
      {
        "id": "fc-0509",
        "q": "Who manages SCAP?",
        "a": "NIST (National Institute of Standards and Technology).",
        "page": "69"
      },
      {
        "id": "fc-0510",
        "q": "Who publishes popular security benchmarks?",
        "a": "CIS - the Center for Internet Security. Benchmarks apply security best practices (the bare minimum) to OSes, cloud providers, mobile devices, and more.",
        "page": "69"
      },
      {
        "id": "fc-0511",
        "q": "Agent vs agentless: which gives more detail and real-time alerts?",
        "a": "Agent - always monitoring for real-time notifications, but must be maintained. Agentless runs on demand then disappears; no updates needed, but it won't alert if it's not running.",
        "page": "69"
      },
      {
        "id": "fc-0512",
        "q": "What does DLP stand for?",
        "a": "Data Loss Prevention - stops data leakage (SSNs, card numbers, medical records). Often needs multiple solutions: endpoint clients, cloud-based systems, email, cloud storage, and collaboration tools.",
        "page": "70"
      },
      {
        "id": "fc-0513",
        "q": "Which UDP port does SNMP polling use?",
        "a": "UDP 161. SNMP (Simple Network Management Protocol) polls devices at fixed intervals to request statistics and build historical graphs.",
        "page": "70"
      },
      {
        "id": "fc-0514",
        "q": "Which UDP port do SNMP traps use?",
        "a": "UDP 162. Traps are configured on the monitored device with thresholds (e.g., CRC errors increase by 5) so the station can react immediately without constant polling.",
        "page": "70"
      },
      {
        "id": "fc-0515",
        "q": "What does MIB stand for in SNMP?",
        "a": "Management Information Base - the SNMP database of data, which contains OIDs.",
        "page": "70"
      },
      {
        "id": "fc-0516",
        "q": "What does OID stand for in SNMP?",
        "a": "Object Identifier - the entries in the SNMP MIB.",
        "page": "70"
      },
      {
        "id": "fc-0517",
        "q": "What does NetFlow collect?",
        "a": "Traffic statistics from network flows. A probe watches communication and sends summary records to a collector, usually with a separate reporting app.",
        "page": "70"
      }
    ]
  },
  "4.5 - Firewalls": {
    "domain": "4.0 - Security Operations",
    "page": "70-71",
    "cards": [
      {
        "id": "fc-0518",
        "q": "What port does HTTPS use?",
        "a": "TCP 443. Traditional firewalls forward based on protocol (TCP/UDP) and port number; NGFWs add application awareness.",
        "page": "70"
      },
      {
        "id": "fc-0519",
        "q": "What port does HTTP use?",
        "a": "TCP 80.",
        "page": "70"
      },
      {
        "id": "fc-0520",
        "q": "What port does SSH use?",
        "a": "TCP 22.",
        "page": "70"
      },
      {
        "id": "fc-0521",
        "q": "What port does RDP use?",
        "a": "TCP 3389 (Microsoft Remote Desktop Protocol).",
        "page": "70"
      },
      {
        "id": "fc-0522",
        "q": "What port does a DNS query use?",
        "a": "UDP 53.",
        "page": "70"
      },
      {
        "id": "fc-0523",
        "q": "What port does NTP use?",
        "a": "UDP 123.",
        "page": "70"
      },
      {
        "id": "fc-0524",
        "q": "In what order are firewall rules usually evaluated?",
        "a": "Top to bottom - a logical path. Specific rules usually go at the top; rules can be very general or very specific.",
        "page": "71"
      },
      {
        "id": "fc-0525",
        "q": "What is implicit deny?",
        "a": "Most firewalls include a deny at the bottom of the rulebase, even if you didn't add one - traffic matching no rule is denied.",
        "page": "71"
      },
      {
        "id": "fc-0526",
        "q": "What is a screened subnet?",
        "a": "An additional layer of security between you and the Internet - public access to public resources, while private data stays inaccessible.",
        "page": "71"
      },
      {
        "id": "fc-0527",
        "q": "Signature-based vs anomaly-based IPS?",
        "a": "Signature-based looks for a perfect match to known attacks. Anomaly-based builds a baseline of 'normal' and flags unusual patterns. IPS rules can block, allow, or alert, and need tuning for false positives.",
        "page": "71"
      }
    ]
  },
  "4.5 - Web Filtering": {
    "domain": "4.0 - Security Operations",
    "page": "71-72",
    "cards": [
      {
        "id": "fc-0528",
        "q": "What is URL filtering based on?",
        "a": "Specific URLs (allow/block lists) or site categories like auction, hacking, malware, travel. Often integrated into an NGFW; control can be limited since URLs aren't the only way to surf.",
        "page": "71"
      },
      {
        "id": "fc-0529",
        "q": "What is agent-based web filtering?",
        "a": "Client software on the device makes filtering decisions, so users can be anywhere - always on, always filtering. Updates are distributed from the cloud and status shows on a central console.",
        "page": "71"
      },
      {
        "id": "fc-0530",
        "q": "What is reputation-based filtering?",
        "a": "Allowing or blocking URLs by perceived risk (trustworthy, low, medium, suspicious, high). Reputation can be automated (sites scanned) or manually assigned by managers.",
        "page": "72"
      },
      {
        "id": "fc-0531",
        "q": "How does DNS filtering block sites?",
        "a": "DNS is updated with real-time threat intelligence, and harmful sites aren't resolved - no IP address, no connection.",
        "page": "72"
      },
      {
        "id": "fc-0532",
        "q": "Does DNS filtering only work for web browsing?",
        "a": "No - it works for any DNS lookup, not just web filtering.",
        "page": "72"
      }
    ]
  },
  "4.5 - Operating System Security": {
    "domain": "4.0 - Security Operations",
    "page": "72",
    "cards": [
      {
        "id": "fc-0533",
        "q": "What is Active Directory?",
        "a": "A primarily Windows database of everything on the network (computers, users, file shares, printers, groups). It manages authentication and centralized access control; the help desk uses it to reset passwords and manage accounts."
      },
      {
        "id": "fc-0534",
        "q": "What is Group Policy?",
        "a": "Managing computers or users with local and domain policies from a central console (Group Policy Management Editor) - login scripts, network configurations (QoS), and security parameters, with hundreds of options."
      },
      {
        "id": "fc-0535",
        "q": "What does SELinux add to Linux?",
        "a": "Mandatory Access Control (MAC). Security-Enhanced Linux is open-source kernel security patches that limit application access (least privilege), so a breach has limited scope."
      },
      {
        "id": "fc-0536",
        "q": "What access control does Linux traditionally use?",
        "a": "Discretionary Access Control (DAC). SELinux adds MAC on top."
      }
    ]
  },
  "4.5 - Secure Protocols": {
    "domain": "4.0 - Security Operations",
    "page": "72-73",
    "cards": [
      {
        "id": "fc-0537",
        "q": "What is the secure replacement for Telnet?",
        "a": "SSH - for remote console access. Telnet sends everything in the clear.",
        "page": "72"
      },
      {
        "id": "fc-0538",
        "q": "What is the secure replacement for HTTP?",
        "a": "HTTPS. HTTP uses port 80; HTTPS uses port 443.",
        "page": "72"
      },
      {
        "id": "fc-0539",
        "q": "What is the secure replacement for IMAP?",
        "a": "IMAPS - for email client access.",
        "page": "72"
      },
      {
        "id": "fc-0540",
        "q": "What is the secure replacement for FTP?",
        "a": "SFTP - for file transfer.",
        "page": "72"
      },
      {
        "id": "fc-0541",
        "q": "Does using a secure port number guarantee security?",
        "a": "No - the port number doesn't guarantee security. Confirm the security features are enabled; packet captures may be necessary.",
        "page": "72"
      },
      {
        "id": "fc-0542",
        "q": "Does an open wireless access point encrypt traffic?",
        "a": "No - an open AP has no transport-level encryption, while WPA3 encrypts all user data. A VPN can also encrypt everything over the network transport.",
        "page": "73"
      }
    ]
  },
  "4.5 - Email Security": {
    "domain": "4.0 - Security Operations",
    "page": "73",
    "cards": [
      {
        "id": "fc-0543",
        "q": "What does SPF stand for?",
        "a": "Sender Policy Framework."
      },
      {
        "id": "fc-0544",
        "q": "What does SPF do?",
        "a": "The sender lists all servers authorized to send email for its domain in a DNS TXT record, and receiving servers check whether mail really came from an authorized host."
      },
      {
        "id": "fc-0545",
        "q": "What does DKIM stand for?",
        "a": "Domain Keys Identified Mail."
      },
      {
        "id": "fc-0546",
        "q": "What does DKIM do?",
        "a": "The mail server digitally signs all outgoing mail; receiving servers validate it using the public key in the DKIM TXT record. Not usually seen by the end user."
      },
      {
        "id": "fc-0547",
        "q": "What does DMARC stand for?",
        "a": "Domain-based Message Authentication, Reporting, and Conformance - an extension of SPF and DKIM."
      },
      {
        "id": "fc-0548",
        "q": "What does DMARC do?",
        "a": "The domain owner decides what receivers should do with mail that fails SPF and DKIM - accept all, send to spam, or reject - written in a DNS TXT record. Compliance reports go to the email admin."
      },
      {
        "id": "fc-0549",
        "q": "Where are SPF, DKIM, and DMARC records stored?",
        "a": "In DNS TXT records on the sender's DNS server - publicly available. Email protocols have few security checks, so spoofing is easy without them."
      },
      {
        "id": "fc-0550",
        "q": "What is a mail gateway?",
        "a": "The gatekeeper - it evaluates the source of inbound email and blocks it before it reaches the user. Can be on-site or cloud-based."
      }
    ]
  },
  "4.5 - Monitoring Data": {
    "domain": "4.0 - Security Operations",
    "page": "73-74",
    "cards": [
      {
        "id": "fc-0551",
        "q": "What does FIM stand for?",
        "a": "File Integrity Monitoring - monitoring important OS and application files that should never change, and identifying when changes occur. Many host-based IPS options include it.",
        "page": "73"
      },
      {
        "id": "fc-0552",
        "q": "Name a Windows and a Linux FIM tool.",
        "a": "Windows: SFC (System File Checker). Linux: Tripwire.",
        "page": "73"
      },
      {
        "id": "fc-0553",
        "q": "Endpoint DLP protects data in which state?",
        "a": "Data in use - DLP on your computer. Workstation DLP can also allow or deny tasks like USB storage (the DoD banned USB after the agent.btz worm).",
        "page": "73"
      },
      {
        "id": "fc-0554",
        "q": "Network DLP protects data in which state?",
        "a": "Data in motion - DLP on your network.",
        "page": "73"
      },
      {
        "id": "fc-0555",
        "q": "Server DLP protects data in which state?",
        "a": "Data at rest - DLP on your server.",
        "page": "73"
      },
      {
        "id": "fc-0556",
        "q": "What's the most critical DLP risk vector?",
        "a": "Email - inbound threats and outbound data loss. Check every email: block keywords and impostors inbound; catch fake wire transfers, W-2s, and employee info outbound. (Boeing 2016: SSNs in hidden spreadsheet columns.)",
        "page": "74"
      }
    ]
  },
  "4.5 - Endpoint Security": {
    "domain": "4.0 - Security Operations",
    "page": "74-75",
    "cards": [
      {
        "id": "fc-0557",
        "q": "What is a posture assessment?",
        "a": "A health check before connecting to the network: is it trusted, running updated anti-virus, has corporate apps, is the disk encrypted? You can't trust every device (BYOD, malware, unauthorized apps).",
        "page": "74"
      },
      {
        "id": "fc-0558",
        "q": "What is a persistent agent?",
        "a": "A posture assessment agent permanently installed on the system; periodic updates may be required.",
        "page": "74"
      },
      {
        "id": "fc-0559",
        "q": "What is a dissolvable agent?",
        "a": "No installation required - it runs during the posture assessment and terminates when no longer needed.",
        "page": "74"
      },
      {
        "id": "fc-0560",
        "q": "What is agentless NAC?",
        "a": "Posture checking integrated with Active Directory, made during login and logoff. It can't be scheduled.",
        "page": "74"
      },
      {
        "id": "fc-0561",
        "q": "What happens when a posture assessment fails?",
        "a": "It's too dangerous to allow access, so the device goes to a quarantine network (just enough access to fix the issue) and admins are notified. Once resolved, try again.",
        "page": "74"
      },
      {
        "id": "fc-0562",
        "q": "What does XDR stand for?",
        "a": "Extended Detection and Response - an evolution of EDR to reduce missed detections, false positives, and long investigations.",
        "page": "75"
      },
      {
        "id": "fc-0563",
        "q": "How is XDR different from EDR?",
        "a": "Attacks involve more than the endpoint, so XDR adds network-based detection and correlates endpoint, network, and cloud data to improve detection and simplify investigations.",
        "page": "75"
      },
      {
        "id": "fc-0564",
        "q": "What does user behavior analytics do?",
        "a": "It baselines normal activity of users, hosts, network traffic, and data repositories over time, then uses rules, pattern matching, and statistics to detect anything unusual in real time. Commonly part of XDR.",
        "page": "75"
      }
    ]
  },
  "4.6 - Identity and Access Management": {
    "domain": "4.0 - Security Operations",
    "page": "75-76",
    "cards": [
      {
        "id": "fc-0565",
        "q": "What does IAM stand for?",
        "a": "Identity and Access Management - giving the right permissions to the right people at the right time. It covers identity lifecycle, access control, authentication/authorization, and identity governance.",
        "page": "75"
      },
      {
        "id": "fc-0566",
        "q": "What is provisioning/de-provisioning?",
        "a": "Creating and removing user accounts for hiring, transfers, promotions, and separation - with name, attributes, and group permissions. Nobody gets Administrator access.",
        "page": "75"
      },
      {
        "id": "fc-0567",
        "q": "What is identity proofing?",
        "a": "Confirming who someone is: resolution (who the system thinks you are), validation (gathering info like passwords or security questions), and verification/attestation (passport, in-person meeting, or automated).",
        "page": "75"
      },
      {
        "id": "fc-0568",
        "q": "What does SSO stand for?",
        "a": "Single Sign-On - provide credentials once to access all assigned resources. Usually time-limited (e.g., 24 hours), and the authentication infrastructure must support it.",
        "page": "75"
      },
      {
        "id": "fc-0569",
        "q": "What does LDAP stand for?",
        "a": "Lightweight Directory Access Protocol - for reading and writing directories over an IP network. It's 'lightweight' compared to DAP, which ran on the OSI stack. Used by Active Directory and others.",
        "page": "76"
      },
      {
        "id": "fc-0570",
        "q": "What directory standard does LDAP query?",
        "a": "X.500 (written by the ITU). Its Directory Information Tree is hierarchical, with container objects (country, organization, OUs) and leaf objects (users, computers, printers, files).",
        "page": "76"
      },
      {
        "id": "fc-0571",
        "q": "What does SAML stand for?",
        "a": "Security Assertion Markup Language - an open standard for authentication and authorization, letting you authenticate through a third party.",
        "page": "76"
      },
      {
        "id": "fc-0572",
        "q": "What was SAML's biggest roadblock?",
        "a": "It wasn't originally designed for mobile apps.",
        "page": "76"
      },
      {
        "id": "fc-0573",
        "q": "Is OAuth authentication or authorization?",
        "a": "Authorization - it determines what resources a user can access between applications. OpenID Connect handles the single sign-on authentication. Used by Twitter, Google, Facebook, LinkedIn.",
        "page": "76"
      },
      {
        "id": "fc-0574",
        "q": "What is federation?",
        "a": "Providing network access to others (partners, suppliers, customers) by having third parties authenticate and authorize between organizations with a trust relationship - e.g., log in with your Facebook credentials.",
        "page": "76"
      }
    ]
  },
  "4.6 - Access Controls": {
    "domain": "4.0 - Security Operations",
    "page": "77",
    "cards": [
      {
        "id": "fc-0575",
        "q": "What does MAC stand for (access control)?",
        "a": "Mandatory Access Control - the OS limits operations on objects based on security clearance levels, with every object labeled (confidential, secret, top secret)."
      },
      {
        "id": "fc-0576",
        "q": "In MAC, can users change access settings?",
        "a": "No. Labeling uses predefined rules and the administrator decides who gets access to which security level."
      },
      {
        "id": "fc-0577",
        "q": "What does DAC stand for?",
        "a": "Discretionary Access Control - used in most OSes. The owner controls who has access and can modify it at any time (e.g., your spreadsheet)."
      },
      {
        "id": "fc-0578",
        "q": "Is DAC strong or weak security?",
        "a": "Weak security - very flexible access control, but very weak security."
      },
      {
        "id": "fc-0579",
        "q": "What does RBAC stand for?",
        "a": "Role-based access control - access based on your role (manager, director, team lead). Rights are gained implicitly instead of explicitly."
      },
      {
        "id": "fc-0580",
        "q": "In Windows, how is RBAC usually implemented?",
        "a": "With Groups - e.g., you're in Shipping and Receiving so you can use the shipping software; you're the manager so you can review shipping logs."
      },
      {
        "id": "fc-0581",
        "q": "Rule-based access control is based on what?",
        "a": "System-enforced rules associated with the object, set by administrators - conditions other than who you are, like 'lab network only 9 AM to 5 PM' or 'only Chrome can complete this form.'"
      },
      {
        "id": "fc-0582",
        "q": "What does ABAC stand for?",
        "a": "Attribute-based access control - a 'next generation,' context-aware model combining many parameters: resource info, IP address, time of day, desired action, relationship to the data."
      },
      {
        "id": "fc-0583",
        "q": "Which access control model uses labels like secret and top secret?",
        "a": "MAC - every object gets a label like confidential, secret, or top secret."
      }
    ]
  },
  "4.6 - Multifactor Authentication": {
    "domain": "4.0 - Security Operations",
    "page": "78",
    "cards": [
      {
        "id": "fc-0584",
        "q": "What are the four authentication factors in the notes?",
        "a": "Something you know (password, PIN, pattern), something you have (smart card, USB key, token, phone), something you are (biometrics), and somewhere you are (location)."
      },
      {
        "id": "fc-0585",
        "q": "Is a PIN something you know or have?",
        "a": "Something you know. A PIN is not typically contained anywhere on a smart card or ATM card."
      },
      {
        "id": "fc-0586",
        "q": "Is a smart card something you know or have?",
        "a": "Something you have. It integrates with devices and may require a PIN. Others: USB security keys, hardware/software tokens, and your phone (SMS code)."
      },
      {
        "id": "fc-0587",
        "q": "Is a fingerprint something you have or are?",
        "a": "Something you are - biometrics like fingerprints, iris scans, and voice prints. Difficult to change, used in specific situations, and not foolproof."
      },
      {
        "id": "fc-0588",
        "q": "Is GPS location an authentication factor?",
        "a": "Yes - somewhere you are. It can use IP address (works with IPv4, not so much IPv6) or mobile location services, but it's still not a perfect identifier."
      },
      {
        "id": "fc-0589",
        "q": "Is your actual fingerprint usually stored?",
        "a": "No - a mathematical representation of your biometric is usually stored instead."
      }
    ]
  },
  "4.6 - Password Security": {
    "domain": "4.0 - Security Operations",
    "page": "78-79",
    "cards": [
      {
        "id": "fc-0590",
        "q": "What is password entropy?",
        "a": "How resistant a password is to guessing or brute force. Increase it: no single words or obvious passwords, mix upper/lower case and special characters. Stronger passwords are commonly at least 8 characters; consider a phrase.",
        "page": "78"
      },
      {
        "id": "fc-0591",
        "q": "What is password age?",
        "a": "How long since a password was modified. Password expiration makes it stop working after a set time (30, 60, 90 days), with history to require unique passwords. Critical systems may change more often.",
        "page": "78"
      },
      {
        "id": "fc-0592",
        "q": "What is just-in-time permissions?",
        "a": "Granting admin access for a limited time instead of permanent rights (least privilege). Requests go to a central clearinghouse that grants or denies by policy, so a breached account never has elevated rights.",
        "page": "79"
      },
      {
        "id": "fc-0593",
        "q": "What is password vaulting?",
        "a": "Primary credentials are stored in a password vault that controls who gets access to them.",
        "page": "79"
      },
      {
        "id": "fc-0594",
        "q": "Are JIT credentials reused?",
        "a": "No. The just-in-time process creates a time-limited account with ephemeral credentials used for one session and then deleted. Primary passwords are never released.",
        "page": "79"
      },
      {
        "id": "fc-0595",
        "q": "What is passwordless authentication?",
        "a": "Authenticating without a password - e.g., facial recognition or a security key - which solves many password management issues. It may not be the primary method and can be combined with other factors.",
        "page": "78"
      }
    ]
  },
  "4.7 - Scripting and Automation": {
    "domain": "4.0 - Security Operations",
    "page": "79-80",
    "cards": [
      {
        "id": "fc-0596",
        "q": "What are guard rails in automation?",
        "a": "A set of automated validations that limit behaviors and responses, constantly checking for proper implementation to reduce errors.",
        "page": "79"
      },
      {
        "id": "fc-0597",
        "q": "Name some benefits of automation.",
        "a": "Saves time, enforces baselines, standard infrastructure configurations, secure scaling, employee retention (automate the boring stuff), faster reaction time, and a workforce multiplier that works 24/7.",
        "page": "79"
      },
      {
        "id": "fc-0598",
        "q": "What is technical debt?",
        "a": "Patching problems that push the issue down the road - it's going to be more expensive to fix later.",
        "page": "80"
      },
      {
        "id": "fc-0599",
        "q": "Name some scripting considerations / risks.",
        "a": "Complexity (many moving parts), cost (to create and implement), single point of failure (what if the script stops?), technical debt, and ongoing supportability (it may not work tomorrow).",
        "page": "80"
      }
    ]
  },
  "4.8 - Incident Response": {
    "domain": "4.0 - Security Operations",
    "page": "80-81",
    "cards": [
      {
        "id": "fc-0600",
        "q": "Which NIST publication covers incident handling?",
        "a": "NIST SP 800-61 Revision 2 - the Computer Security Incident Handling Guide.",
        "page": "80"
      },
      {
        "id": "fc-0601",
        "q": "What are the four NIST incident response phases?",
        "a": "Preparation; Detection and Analysis; Containment, Eradication, and Recovery; and Post-incident Activity.",
        "page": "80"
      },
      {
        "id": "fc-0602",
        "q": "What is the first phase of incident response?",
        "a": "Preparation - communication methods and contacts, incident handling hardware/software (forensic laptops, cameras), analysis resources (diagrams, baselines, file hashes), clean OS images, and policies so everyone knows what to do.",
        "page": "80"
      },
      {
        "id": "fc-0603",
        "q": "What is a precursor?",
        "a": "A heads-up that an incident might occur in the future - e.g., a vulnerability scanner in web server logs, an exploit announcement, or direct threats from a hacking group.",
        "page": "80"
      },
      {
        "id": "fc-0604",
        "q": "Why can isolation be problematic?",
        "a": "Malware can monitor connectivity, and when it's lost, everything could be deleted, encrypted, or damaged. Sandboxes let you safely run and analyze malware instead.",
        "page": "80"
      },
      {
        "id": "fc-0605",
        "q": "What is eradication?",
        "a": "Removing the bad: remove malware, disable breached user accounts, and fix vulnerabilities. Then recover - restore from backups, rebuild, replace compromised files, and tighten the perimeter.",
        "page": "81"
      },
      {
        "id": "fc-0606",
        "q": "When should a lessons learned meeting happen?",
        "a": "Soon - don't wait too long, since memories fade. Invite everyone affected and answer: what happened (timestamps), how the plans worked, what to do differently, and which indicators to watch next time.",
        "page": "81"
      }
    ]
  },
  "4.8 - Incident Planning": {
    "domain": "4.0 - Security Operations",
    "page": "81",
    "cards": [
      {
        "id": "fc-0607",
        "q": "What is root cause analysis?",
        "a": "Determining the ultimate cause of an incident by asking 'why,' and creating conclusions backed up by the facts."
      },
      {
        "id": "fc-0608",
        "q": "Can there be more than one root cause?",
        "a": "Yes - don't get tunnel vision; there can be more than a single root cause. Mistakes happen, and the response to the mistake is the difference."
      },
      {
        "id": "fc-0609",
        "q": "What is threat hunting?",
        "a": "Finding the attacker before they find you - a constant game of cat and mouse. Intelligence data is reactive, so use technology to speed up the reaction time."
      },
      {
        "id": "fc-0610",
        "q": "Tabletop exercise vs simulation?",
        "a": "A tabletop exercise has key players talk through a simulated disaster. A simulation runs a fake event (e.g., a phishing campaign) to test internal security and see which users click."
      }
    ]
  },
  "4.8 - Digital Forensics": {
    "domain": "4.0 - Security Operations",
    "page": "82",
    "cards": [
      {
        "id": "fc-0611",
        "q": "Which RFC covers evidence collection and archiving?",
        "a": "RFC 3227 - Guidelines for Evidence Collection and Archiving, a good set of best practices."
      },
      {
        "id": "fc-0612",
        "q": "What are the three steps of the standard digital forensic process?",
        "a": "Acquisition, analysis, and reporting. Forensics must be detail oriented - take extensive notes."
      },
      {
        "id": "fc-0613",
        "q": "What is a legal hold?",
        "a": "A legal technique, initiated by legal counsel, to preserve information for impending litigation. Custodians are notified, ESI goes to a separate repository, and the obligation to preserve is ongoing."
      },
      {
        "id": "fc-0614",
        "q": "What is chain of custody?",
        "a": "Controlling evidence and documenting everyone who contacts it to maintain integrity - label, catalog, seal, and store everything."
      },
      {
        "id": "fc-0615",
        "q": "How do you prove evidence hasn't been tampered with?",
        "a": "Use hashes and digital signatures - they show it hasn't been tampered with."
      },
      {
        "id": "fc-0616",
        "q": "Should you analyze original evidence or copies?",
        "a": "Work from copies, so you can analyze later without alterations. Live collection is also important, since data may be encrypted or hard to collect after powering down."
      },
      {
        "id": "fc-0617",
        "q": "What does ESI stand for?",
        "a": "Electronically Stored Information - kept in a separate repository during a legal hold, with unique workflow and retention requirements."
      },
      {
        "id": "fc-0618",
        "q": "Does e-discovery involve analysis?",
        "a": "Not generally. E-discovery collects, prepares, reviews, and produces electronic documents for the legal process, without considering intent. Forensics may then recover deleted data it finds."
      }
    ]
  },
  "4.9 - Log Data": {
    "domain": "4.0 - Security Operations",
    "page": "83-84",
    "cards": [
      {
        "id": "fc-0619",
        "q": "Where are Linux log files stored?",
        "a": "/var/log (Linux and macOS). Parse log details on the SIEM and filter out unneeded info.",
        "page": "83"
      },
      {
        "id": "fc-0620",
        "q": "Where are Windows application logs viewed?",
        "a": "Event Viewer (the Application Log).",
        "page": "83"
      },
      {
        "id": "fc-0621",
        "q": "What is metadata?",
        "a": "Data that describes other data - email headers and sending servers, mobile phone type and GPS location, web OS/browser/IP address, and file name, address, phone number, and title.",
        "page": "83"
      },
      {
        "id": "fc-0622",
        "q": "Are dashboards designed for long-term analysis?",
        "a": "No - dashboards show real-time status summaries on a single screen. They're customizable but not for long-term analysis; SIEMs also generate automated reports that someone must read.",
        "page": "84"
      },
      {
        "id": "fc-0623",
        "q": "What does a packet capture show?",
        "a": "Detailed traffic gathered from the network or the air - identify unknown traffic, verify packet filtering, and view a plain-language description of the application data.",
        "page": "84"
      },
      {
        "id": "fc-0624",
        "q": "What info is commonly in IPS/IDS logs?",
        "a": "Timestamp, type or class of attack, source and destination IP, and source and destination port - covering predefined vulnerabilities like known OS exploits.",
        "page": "83"
      }
    ]
  },
  "5.1 - Security Policies": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "84-85",
    "cards": [
      {
        "id": "fc-0625",
        "q": "Security policies answer what questions?",
        "a": "'What' and 'why.' Technical security controls answer the 'how.' Policies cover high-level strategies (data storage, security event procedures) and detailed goals (Wi-Fi usage, remote access requirements).",
        "page": "84"
      },
      {
        "id": "fc-0626",
        "q": "What does AUP stand for?",
        "a": "Acceptable Use Policy - what is acceptable use of company assets: Internet, telephones, computers, mobile devices. It may be documented in the Rules of Behavior.",
        "page": "84"
      },
      {
        "id": "fc-0627",
        "q": "Why do organizations use an AUP?",
        "a": "To define acceptable use and limit legal liability - if someone is dismissed, the AUP gives the well-documented reasons why.",
        "page": "84"
      },
      {
        "id": "fc-0628",
        "q": "Is a disaster recovery plan part of business continuity?",
        "a": "Yes - DR is part of business continuity planning. A comprehensive DR plan covers recovery location, data recovery method, application restoration, and IT team and employee availability.",
        "page": "84"
      },
      {
        "id": "fc-0629",
        "q": "What does SDLC stand for?",
        "a": "Software (or systems/application) development life cycle - getting from idea to app while meeting customer requirements, schedule, and budget.",
        "page": "85"
      },
      {
        "id": "fc-0630",
        "q": "Is there a single best SDLC?",
        "a": "No - there's no 'best way,' but it helps to have a framework, and there are many options.",
        "page": "85"
      }
    ]
  },
  "5.1 - Security Standards": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "85",
    "cards": [
      {
        "id": "fc-0631",
        "q": "What is a security standard?",
        "a": "A formal definition for using security technologies and processes. Complete documentation reduces risk and everyone understands the expectations. They may be written in-house or come from ISO or NIST."
      },
      {
        "id": "fc-0632",
        "q": "Name two organizations that publish standards.",
        "a": "ISO (International Organization for Standardization) and NIST (National Institute of Standards and Technology)."
      },
      {
        "id": "fc-0633",
        "q": "What should an encryption standard define?",
        "a": "Specific standards for encrypting and securing data, including password storage methods and data encryption minimums (algorithms) for data in use, in transit, and at rest - likely different for each state."
      }
    ]
  },
  "5.1 - Security Procedures": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "86",
    "cards": [
      {
        "id": "fc-0634",
        "q": "What is onboarding?",
        "a": "Bringing a new person (new hire or transfer) into the organization: sign IT agreements (handbook or AUP), create accounts with the proper groups and departments, and provide preconfigured hardware."
      },
      {
        "id": "fc-0635",
        "q": "During offboarding, are accounts usually deleted?",
        "a": "Usually deactivated, but not always deleted. Offboarding should be pre-planned, including what happens to the hardware and the data."
      },
      {
        "id": "fc-0636",
        "q": "What is a playbook?",
        "a": "Conditional steps for a broad process, like investigating a data breach or recovering from ransomware - a step-by-step checklist that can also drive automated activities."
      },
      {
        "id": "fc-0637",
        "q": "What does SOAR stand for?",
        "a": "Security Orchestration, Automation, and Response - platforms that integrate playbooks with third-party tools and data sources to make security teams more effective."
      },
      {
        "id": "fc-0638",
        "q": "Board vs committee?",
        "a": "A board is a panel of specialists, often gathering information for a committee. A committee of subject-matter experts considers the board's input, determines next steps, and presents results back to the board."
      },
      {
        "id": "fc-0639",
        "q": "Centralized vs decentralized governance?",
        "a": "Centralized governance is in one location with a group of decision makers. Decentralized governance spreads decision-making to other individuals or locations."
      }
    ]
  },
  "5.1 - Security Considerations": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "87",
    "cards": [
      {
        "id": "fc-0640",
        "q": "What does SOX stand for?",
        "a": "Sarbanes-Oxley Act - the Public Company Accounting Reform and Investor Protection Act of 2002."
      },
      {
        "id": "fc-0641",
        "q": "What does HIPAA stand for?",
        "a": "Health Insurance Portability and Accountability Act."
      },
      {
        "id": "fc-0642",
        "q": "What does HIPAA regulate?",
        "a": "Extensive healthcare standards for the storage, use, and transmission of health care information. The medical industry needs highly secure data storage, access logs, and encryption."
      },
      {
        "id": "fc-0643",
        "q": "Why does cloud computing complicate legal requirements?",
        "a": "Data can move between jurisdictions without human intervention, but the security team must still follow legal guidelines like breach notification laws."
      }
    ]
  },
  "5.1 - Data Roles and Responsibilities": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "87",
    "cards": [
      {
        "id": "fc-0644",
        "q": "Who is the data owner?",
        "a": "The person accountable for specific data, often a senior officer - e.g., the VP of Sales owns customer relationship data and the Treasurer owns financial information."
      },
      {
        "id": "fc-0645",
        "q": "What does the data controller do?",
        "a": "Manages the purposes and means by which personal data is processed."
      },
      {
        "id": "fc-0646",
        "q": "What does the data processor do?",
        "a": "Processes data on behalf of the data controller - often a third party or a different group."
      },
      {
        "id": "fc-0647",
        "q": "A payroll company processing employee pay is the controller or processor?",
        "a": "Processor. The payroll department is the controller (defines amounts and timeframes); the payroll company is the processor (processes payroll and stores employee info)."
      },
      {
        "id": "fc-0648",
        "q": "Who is responsible for data accuracy, privacy, and security day-to-day?",
        "a": "The data custodian/steward - responsible for data accuracy, privacy, and security, and works directly with the data."
      },
      {
        "id": "fc-0649",
        "q": "Who assigns sensitivity labels and manages access rights?",
        "a": "The data custodian/steward. They label data, ensure compliance with laws and standards, manage access rights, and implement security controls."
      }
    ]
  },
  "5.2 - Risk Management": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "88",
    "cards": [
      {
        "id": "fc-0650",
        "q": "What is an ad hoc risk assessment?",
        "a": "An assessment performed when the situation requires, without a formal process - e.g., the CEO returns from a conference asking about a new attack; a committee assesses it, then disbands."
      },
      {
        "id": "fc-0651",
        "q": "What is a recurring risk assessment?",
        "a": "One performed at standard intervals - e.g., internally every quarter, or mandated by regulations."
      },
      {
        "id": "fc-0652",
        "q": "How often does PCI DSS require a risk assessment?",
        "a": "Annually - a mandated recurring risk assessment."
      },
      {
        "id": "fc-0653",
        "q": "Name four risk assessment types.",
        "a": "One-time (part of a project like an acquisition), continuous (part of a process like change control), ad hoc (when the situation requires), and recurring (standard intervals)."
      }
    ]
  },
  "5.2 - Risk Analysis": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "88-89",
    "cards": [
      {
        "id": "fc-0654",
        "q": "What does SLE stand for?",
        "a": "Single Loss Expectancy - the monetary loss if a single event occurs.",
        "page": "88"
      },
      {
        "id": "fc-0655",
        "q": "What is the SLE formula?",
        "a": "SLE = Asset Value (AV) x Exposure Factor (EF). Example: laptop stolen = $1,000 x 1.0 = $1,000.",
        "page": "88"
      },
      {
        "id": "fc-0656",
        "q": "What does ALE stand for?",
        "a": "Annualized Loss Expectancy - the expected loss per year.",
        "page": "88"
      },
      {
        "id": "fc-0657",
        "q": "What is the ALE formula?",
        "a": "ALE = ARO x SLE. Example: 7 laptops stolen a year x $1,000 = $7,000.",
        "page": "88"
      },
      {
        "id": "fc-0658",
        "q": "What does ARO stand for?",
        "a": "Annualized Rate of Occurrence - how likely an event is in a year (e.g., a hurricane in Montana vs. Florida).",
        "page": "88"
      },
      {
        "id": "fc-0659",
        "q": "A $1,000 laptop is fully lost (EF 1.0) 7 times a year. What is the ALE?",
        "a": "$7,000. SLE = $1,000 x 1.0 = $1,000; ALE = 7 x $1,000 = $7,000.",
        "page": "88"
      },
      {
        "id": "fc-0660",
        "q": "If you lose a quarter of an asset's value, what is the EF?",
        "a": "0.25. Exposure factor is the percentage of value lost - losing the entire asset is 1.0. Asset value includes cost, sales impact, and potential fines.",
        "page": "88"
      },
      {
        "id": "fc-0661",
        "q": "Qualitative or quantitative: a traffic light grid?",
        "a": "Qualitative - it identifies significant risk factors by asking opinions and displays them visually, like a traffic light grid. Quantitative uses numbers like ARO, SLE, and ALE.",
        "page": "88"
      },
      {
        "id": "fc-0662",
        "q": "Risk likelihood vs probability?",
        "a": "Likelihood is qualitative (rare, possible, almost certain). Probability is quantitative and statistical, possibly based on historical performance. They're often used interchangeably in casual conversation.",
        "page": "88"
      },
      {
        "id": "fc-0663",
        "q": "What is the most important impact consideration?",
        "a": "Life. Other impacts: property, safety, finance, and reputation.",
        "page": "88"
      },
      {
        "id": "fc-0664",
        "q": "Risk appetite vs risk tolerance?",
        "a": "Appetite is the accepted risk before taking action - like a highway speed limit. Tolerance is the acceptable (usually larger) variance - like when drivers actually get ticketed, which can change with conditions.",
        "page": "89"
      },
      {
        "id": "fc-0665",
        "q": "What is a risk register?",
        "a": "A document identifying the risk of each project step, possible solutions, and results - with key risk indicators, risk owners for each indicator, and a risk threshold.",
        "page": "89"
      },
      {
        "id": "fc-0666",
        "q": "What are the three risk appetite postures?",
        "a": "Conservative, neutral, and expansionary - a qualitative description of readiness to take risk.",
        "page": "89"
      }
    ]
  },
  "5.2 - Risk Management Strategies": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "89",
    "cards": [
      {
        "id": "fc-0667",
        "q": "Buying cybersecurity insurance is which risk strategy?",
        "a": "Transfer - moving the risk to another party."
      },
      {
        "id": "fc-0668",
        "q": "Stopping a high-risk activity is which risk strategy?",
        "a": "Avoid - stopping participation in the activity effectively removes the risk."
      },
      {
        "id": "fc-0669",
        "q": "Investing in security systems to lower risk is which strategy?",
        "a": "Mitigate - decreasing the risk level."
      },
      {
        "id": "fc-0670",
        "q": "Deciding to take the risk is which strategy?",
        "a": "Accept - a business decision, and often the usual course."
      },
      {
        "id": "fc-0671",
        "q": "Accept with exemption vs exception?",
        "a": "Exemption: a security policy or regulation can't be followed (e.g., due to available controls, size, or assets) and may need approval. Exception: internal policy isn't applied - e.g., patches cause a critical app to crash, so the update timeframe is waived."
      },
      {
        "id": "fc-0672",
        "q": "Who is a risk report usually for?",
        "a": "Senior management. It's a formal document of identified risks with details, used for decisions on resources, budgeting, and security tasks - commonly including critical and emerging risks."
      }
    ]
  },
  "5.2 - Business Impact Analysis": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "89",
    "cards": [
      {
        "id": "fc-0673",
        "q": "What does RTO stand for?",
        "a": "Recovery Time Objective - how long to get back up to a particular service level. You're not up until the database and web server are operational."
      },
      {
        "id": "fc-0674",
        "q": "What does RPO stand for?",
        "a": "Recovery Point Objective - how much data loss is acceptable; how far back the restored data goes (e.g., only the last twelve months)."
      },
      {
        "id": "fc-0675",
        "q": "'We can lose at most 4 hours of data' is RTO or RPO?",
        "a": "RPO - it's about how much data loss is acceptable, not how long recovery takes."
      },
      {
        "id": "fc-0676",
        "q": "'The system must be back within 2 hours' is RTO or RPO?",
        "a": "RTO - it's about how quickly you get back to a service level."
      },
      {
        "id": "fc-0677",
        "q": "What does MTBF stand for?",
        "a": "Mean Time Between Failures - the time between outages, used as a prediction or calculated from history to statistically plan for outages."
      },
      {
        "id": "fc-0678",
        "q": "How is MTBF calculated?",
        "a": "Total uptime / number of breakdowns."
      },
      {
        "id": "fc-0679",
        "q": "Does MTTR include diagnosis time?",
        "a": "Yes. Mean time to repair is the average time to fix an issue, including diagnosis - important for the cost and time of unplanned outages."
      }
    ]
  },
  "5.3 - Third-party Risk Assessment": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "90-91",
    "cards": [
      {
        "id": "fc-0680",
        "q": "What is a right-to-audit clause?",
        "a": "A contract term giving you the legal option to perform a security audit of a business partner at any time - verify security before a breach occurs.",
        "page": "90"
      },
      {
        "id": "fc-0681",
        "q": "What is due diligence in vendor selection?",
        "a": "Checking out a company before doing business - investigating and verifying financial status, pending or past legal issues, background checks, and personnel interviews.",
        "page": "90"
      },
      {
        "id": "fc-0682",
        "q": "Give an example of a conflict of interest.",
        "a": "A third party employs the CFO's brother, offers gifts if a contract is signed, or also does business with your largest competitor - a personal interest could compromise judgment.",
        "page": "90"
      },
      {
        "id": "fc-0683",
        "q": "Does vendor monitoring end when the contract is signed?",
        "a": "No - it's ongoing. Regular reviews include financial health, IT security reviews, news, and social media; assign one person to manage the vendor relationship.",
        "page": "90"
      },
      {
        "id": "fc-0684",
        "q": "Why use vendor questionnaires?",
        "a": "To get security answers directly from the vendor (due diligence process, disaster recovery plans, secure storage of company data) and update the vendor risk analysis throughout the relationship.",
        "page": "91"
      }
    ]
  },
  "5.3 - Agreement Types": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "91",
    "cards": [
      {
        "id": "fc-0685",
        "q": "What does SLA stand for?",
        "a": "Service Level Agreement - minimum terms for services like uptime and response time, common between customers and providers (e.g., no more than four hours of unscheduled ISP downtime)."
      },
      {
        "id": "fc-0686",
        "q": "What does MOU stand for?",
        "a": "Memorandum of Understanding - both sides agree in general to its contents, usually common goals, possibly with confidentiality statements."
      },
      {
        "id": "fc-0687",
        "q": "Is an MOU a signed legally binding contract?",
        "a": "No - it's an informal letter of intent, not a signed contract."
      },
      {
        "id": "fc-0688",
        "q": "What does MOA stand for?",
        "a": "Memorandum of Agreement - the next step above an MOU. Both sides conditionally agree to the objectives; it can be a legal document but may not contain legally enforceable promises."
      },
      {
        "id": "fc-0689",
        "q": "What does MSA stand for?",
        "a": "Master Service Agreement - a legal contract and broad framework of terms where detailed negotiations happen; future projects are based on it."
      },
      {
        "id": "fc-0690",
        "q": "What does SOW stand for?",
        "a": "Statement of Work (or work order) - a specific list of items to complete, used with an MSA, detailing scope, location, deliverables, schedule, and acceptance criteria."
      },
      {
        "id": "fc-0691",
        "q": "What does NDA stand for?",
        "a": "Non-Disclosure Agreement - a formal confidentiality contract protecting trade secrets, business activities, and anything listed. Signatures are usually required."
      },
      {
        "id": "fc-0692",
        "q": "What is a unilateral NDA?",
        "a": "A one-way NDA. A bilateral (or multilateral) NDA is mutual."
      },
      {
        "id": "fc-0693",
        "q": "What does BPA stand for?",
        "a": "Business Partners Agreement - going into business together: owner stake, financial contract, who makes decisions, and contingencies like financial issues and disaster recovery."
      }
    ]
  },
  "5.4 - Compliance": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "92",
    "cards": [
      {
        "id": "fc-0694",
        "q": "What is compliance?",
        "a": "Meeting the standards of laws, policies, and regulations. Penalties include fines, loss of employment, and incarceration; scope can be domestic and international. Reporting can be internal (often a Central Compliance Officer) or external."
      },
      {
        "id": "fc-0695",
        "q": "What does GLBA stand for?",
        "a": "Gramm-Leach-Bliley Act of 1999 - governs disclosure of privacy information from financial institutions."
      },
      {
        "id": "fc-0696",
        "q": "Due care vs due diligence?",
        "a": "Both are a duty to act honestly and in good faith. Due care tends to refer to internal activities; due diligence is often associated with third-party activities."
      },
      {
        "id": "fc-0697",
        "q": "What is attestation?",
        "a": "Someone 'signs off' on formal compliance documentation and is ultimately responsible if it's incorrect."
      },
      {
        "id": "fc-0698",
        "q": "Name some consequences of non-compliance.",
        "a": "Fines and sanctions, reputational damage (e.g., Uber paid $148 million in fines in 2018), loss of license, and contractual impacts (a contract may be in breach)."
      }
    ]
  },
  "5.4 - Privacy": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "93",
    "cards": [
      {
        "id": "fc-0699",
        "q": "What does GDPR stand for?",
        "a": "General Data Protection Regulation - an EU regulation for data protection and privacy of individuals in the EU, covering name, address, photo, email, bank details, medical info, IP address, and more."
      },
      {
        "id": "fc-0700",
        "q": "What GDPR right lets people request data removal?",
        "a": "The right to be forgotten. GDPR gives data subjects control of their personal data, including controlling export and requesting removal from search engines."
      },
      {
        "id": "fc-0701",
        "q": "Who is the data subject?",
        "a": "Any identified or identifiable natural person the personal data relates to - everyone, including you. Privacy is ideally defined from the data subject's perspective."
      },
      {
        "id": "fc-0702",
        "q": "What is a data inventory?",
        "a": "A listing of all managed data - owner, update frequency, and format. It supports internal use (collaboration, IT security, data quality) and external sharing within laws and regulations."
      }
    ]
  },
  "5.5 - Audits and Assessments": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "93-94",
    "cards": [
      {
        "id": "fc-0703",
        "q": "Who oversees risk management activities and audits internally?",
        "a": "The audit committee - all audits start and stop with the committee. Internal audits also check compliance with regulatory and industry requirements.",
        "page": "93"
      },
      {
        "id": "fc-0704",
        "q": "What is a self-assessment?",
        "a": "The organization performs its own checks, and the self-assessments are consolidated into ongoing reports.",
        "page": "93"
      },
      {
        "id": "fc-0705",
        "q": "Who often must perform audits for regulatory requirements?",
        "a": "An independent third party (external audit). Audit type and frequency are often based on the regulation, with hands-on examinations and assessments of current activities.",
        "page": "94"
      }
    ]
  },
  "5.5 - Penetration Tests": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "94",
    "cards": [
      {
        "id": "fc-0706",
        "q": "Red team or blue team: who attacks?",
        "a": "Red team (offensive) - attacks the systems looking for vulnerabilities to exploit."
      },
      {
        "id": "fc-0707",
        "q": "Red team or blue team: who defends?",
        "a": "Blue team (defensive) - identifies attacks in real time and prevents unauthorized access. Integrated testing combines both in an ongoing identify, patch, and retest process."
      },
      {
        "id": "fc-0708",
        "q": "What is a known environment test?",
        "a": "Full disclosure - the tester knows the systems. A partially known environment is a mix, focusing on certain systems or applications."
      },
      {
        "id": "fc-0709",
        "q": "What is an unknown environment test?",
        "a": "A 'blind' test - the pentester knows nothing about the systems under attack."
      },
      {
        "id": "fc-0710",
        "q": "Is social media research passive or active reconnaissance?",
        "a": "Passive reconnaissance - learning from open sources (social media, corporate website, forums, Reddit). It's remarkably difficult to protect against or identify."
      },
      {
        "id": "fc-0711",
        "q": "Are port scans passive or active reconnaissance?",
        "a": "Active reconnaissance - 'trying the doors.' Ping scans, port scans, DNS queries, OS fingerprinting, and service/version scans are visible in network traffic and logs."
      },
      {
        "id": "fc-0712",
        "q": "Is dumpster diving passive or active reconnaissance?",
        "a": "Passive. Passive reconnaissance also includes social engineering and researching business organizations."
      }
    ]
  },
  "5.6 - Security Awareness": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "95",
    "cards": [
      {
        "id": "fc-0713",
        "q": "Why run internal phishing campaigns?",
        "a": "To find out how many employees would click a phishing link. It's automated with centralized reporting, and users get immediate feedback and training (some organizations schedule in-person training)."
      },
      {
        "id": "fc-0714",
        "q": "Name some signs of a phishing email.",
        "a": "Spelling and grammatical errors, domain name and email inconsistencies, unusual attachments, and requests for personal information. Never click links or run attachments - report suspicious messages."
      },
      {
        "id": "fc-0715",
        "q": "Modifying the hosts file is what type of anomalous behavior?",
        "a": "Risky behavior - like replacing a core OS file or uploading sensitive files."
      },
      {
        "id": "fc-0716",
        "q": "A logon from another country is what type of anomalous behavior?",
        "a": "Unexpected behavior - like a sudden increase in data transfers."
      },
      {
        "id": "fc-0717",
        "q": "Typing the wrong domain name is what type of anomalous behavior?",
        "a": "Unintentional behavior - like misplacing USB drives or misconfiguring security settings."
      }
    ]
  },
  "5.6 - User Training": {
    "domain": "5.0 - Security Program Management and Oversight",
    "page": "96",
    "cards": [
      {
        "id": "fc-0718",
        "q": "When should users receive security training?",
        "a": "Before they're given access, with specialized training for each role's unique security responsibilities. Keep detailed documentation and records."
      },
      {
        "id": "fc-0719",
        "q": "Does security training apply to third parties?",
        "a": "Yes - to contractors, partners, and suppliers."
      },
      {
        "id": "fc-0720",
        "q": "How do you guard against insider threats?",
        "a": "Insider threats are difficult to guard against: add multiple approvals for critical processes and monitor files and systems as much as possible, so unauthorized changes are very difficult."
      },
      {
        "id": "fc-0721",
        "q": "What is operational security?",
        "a": "Viewing security from the attacker's perspective - users need to identify sensitive data and keep it private."
      },
      {
        "id": "fc-0722",
        "q": "Who is the front line defense against social engineering?",
        "a": "The users. Social engineering training must be extensive and ongoing because the attackers are very good."
      }
    ]
  }
};
