export type MemberLink = {label:string; url:string};
export type Member = {name:string; role:string; period?:string; group:string; image:string; affiliation?:string; email?:string; history?:string; links?:MemberLink[]};

export const currentMembers: Member[] = [
  {name:'Kangsoo Kim', role:'Director · Associate Professor, ESE', group:'Director', image:'/assets/team/KangsooKIM.png', email:'kangsoo.kim[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/kangsoo-kim'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=oNaa4qkAAAAJ'}
  ]},
  {name:'Muskan Sarvesh', role:'Ph.D. Candidate · ESE', period:'2024.05–Present', history:'Previously: M.Sc. Student · ESE · 2022.07–2024.04', group:'Graduate Students', image:'/assets/team/MuskanSARVESH.png', email:'muskan.sarvesh1[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/muskansarvesh/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=ZUv02tgAAAAJ'}
  ]},
  {name:'Ahmad Fouad', role:'Ph.D. Candidate · ESE', period:'2024.09–Present', group:'Graduate Students', image:'/assets/team/AhmadFOUAD.png', email:'ahmad.fouad[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/ahmad-fouad-58410945'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=2WKD-6wAAAAJ'}
  ]},
  {name:'Taeyeon Kim', role:'Ph.D. Student · ESE', period:'2025.09–Present', history:'Previously: Visiting M.Sc. Student · Pusan National University · 2024.09–2024.12', group:'Graduate Students', image:'/assets/team/TaeyeonKIM.png', email:'taeyeon.kim1[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/taeyeon-kim-7a49b5277'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=TfcLuIMAAAAJ'}
  ]},
  {name:'Chuyang Zhang', role:'Ph.D. Student · ESE', period:'2025.09–Present', group:'Graduate Students', image:'/assets/team/ChuyangZHANG.png', email:'chuyang.zhang1[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/iwnlcyan/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=7Gc7x-IAAAAJ'}
  ]},
  {name:'Jessica Kim', role:'M.Sc. Student · BME', period:'2025.01–Present', history:'Previously: Research Intern · 2024.09–2024.12', group:'Graduate Students', image:'/assets/team/JessicaKIM.png', email:'jessica.kim2[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/jessica-jeewoo-kim'}
  ]},
  {name:'MyungJun (MJ) Lee', role:'M.Sc. Student · ESE', period:'2025.09–Present', group:'Graduate Students', image:'/assets/team/MyoungjunLEE.png', email:'mj.lee1[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/mlmj'}
  ]},
  {name:'Tafreed Ahmad', role:'M.Sc. Student · ESE', period:'2025.09–Present', group:'Graduate Students', image:'/assets/team/TafreedAHMAD.png', email:'tafreed.ahmad2[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/tafreed-ahmad01'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=P5AoWNcAAAAJ'}
  ]},
  {name:'Mehak Kaur', role:'B.Sc. Student · ESE', period:'2026.09–Present', history:'Previously: B.Sc. Student · ESE · 2024.05–2025.12', group:'Undergraduate Researchers', image:'/assets/team/MehakKAUR.png', email:'mehakdeep.kaur[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/mehakdeep-kaur-507825296'}
  ]},
  {name:'Svara Patel', role:'B.Sc. Student · ESE', period:'2026.09–Present', history:'Previously: B.Sc. Student · ESE · 2024.11–2025.04', group:'Undergraduate Researchers', image:'/assets/team/SvaraPATEL.png', email:'svara.patel[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/svara-patel'}
  ]},
  {name:"Roberto D'Amore", role:'Visiting Ph.D. Student', period:'2026.09–Present', group:'Visiting Researchers', affiliation:'Polytechnic University of Bari', image:'/assets/team/RobertoDAMORE.png', email:'roberto.damore[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/roberto-d-amore-8942382a0'}
  ]}
];

export const alumni: Member[] = [
  {name:'Hyeongil Nam', role:'Postdoctoral Researcher · ESE', period:'2024.06–2026.08', history:'Previously: Visiting Ph.D. Student · Hanyang University · 2022.09; 2023.09–2024.02', group:'Alumni', image:'/assets/team/HyeongilNAM.png', email:'hyeongil.nam[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/hyeongil-nam-145060196'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=BKduTk8AAAAJ'}
  ]},
  {name:'Zaid Ahmed', role:'B.Sc. Student · ESE', period:'2025.01–2026.06', group:'Alumni', image:'/assets/team/ZaidAHMED.png', email:'zaid.ahmed[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/zaid-ahmed-swe/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=1a0sl_QAAAAJ'}
  ]},
  {name:'Jazeb Zafar', role:'B.Sc. Student · ESE', period:'2025.02–2026.06', group:'Alumni', image:'/assets/team/JazebJAFAR.png', email:'jazeb.zafar[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/jazeb-zafar-55baa3288/'}
  ]},
  {name:'Aser Ghobara', role:'B.Sc. Student · ESE', period:'2025.09–2026.06', group:'Alumni', image:'/assets/team/AserGHOBARA.png', email:'aser.ghobara[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/aser-ghobara/'}
  ]},
  {name:'Magdy Hafez', role:'B.Sc. Student · ESE', period:'2026.02–2026.06', group:'Alumni', image:'/assets/team/MagdyHAFEZ.png', email:'magdy.hafez9123[at]gmail[dot]com', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/magdy-hafez-0b458523a/'}
  ]},
  {name:'Arjun Chatha', role:'B.Sc. Student · ESE', period:'2025.02–2026.04', group:'Alumni', image:'/assets/team/ArjunCHATHA.png', email:'arjun.chatha1[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/arjun-chatha-0a90452b4/'}
  ]},
  {name:'Mehdi Marzban', role:'M.Sc. Student · ESE', period:'2022.05–2024.08 · 2025.05–2026.01', group:'Alumni', image:'/assets/team/MehdiMARZBAN.png', email:'mehdi.marzban[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/mehdi-marzban-0714741a0/'}
  ]},
  {name:'Charbel Maroun', role:'B.Sc. Student · ESE', period:'2025.05–2025.08', group:'Alumni', image:'/assets/team/CharbelMAROUN.png', email:'charbel.maroun[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'http://www.linkedin.com/in/charbel-maroun-uofc'}
  ]},
  {name:'Junyeong Kum', role:'Visiting Ph.D. Student', period:'2025.05–2025.08', group:'Alumni', affiliation:'Pusan National University', image:'/assets/team/JunyeongKUM.png', email:'kum.junyeong[at]pusan[dot]ac[dot]kr · junyeong.kum[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/junyeong-kum-a05889358/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=YOJ2AaoAAAAJ'}
  ]},
  {name:'Ryan (Minseok) Kang', role:'M.Sc. Student · ESE', period:'2023.08–2025.07', group:'Alumni', image:'/assets/team/RyanKANG.png', email:'ryanminseok.kang[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/ryankang-developer/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=Y_UO7LEAAAAJ'}
  ]},
  {name:'Omar Khan', role:'B.Sc. Student / Research Associate', period:'2023.01–2025.09', group:'Alumni', image:'/assets/team/OmarKHAN.png', email:'omar.khan2[at]ucalgary[dot]ca', links:[
    {label:'Website',url:'https://okhan.me'},
    {label:'LinkedIn',url:'https://www.linkedin.com/in/okcs/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=aVs159UAAAAJ'}
  ]},
  {name:'Hyun-Ho Choi', role:'Visiting Professor', period:'2024.03–2025.02', group:'Alumni', affiliation:'Hankyong National University', image:'/assets/team/HyunghoCHOI.png', email:'hhchoi[at]hknu[dot]ac[dot]kr · hyunho.choi[at]ucalgary[dot]ca', links:[
    {label:'Website',url:'http://sons.hknu.ac.kr/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=OJjH6IkAAAAJ'}
  ]},
  {name:'Michael Francis', role:'M.Sc. Student · ESE', period:'2022.09–2025.01', group:'Alumni', image:'/assets/team/MichaelFRANCIS.png', email:'mjfranci[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/mfrancis-net/'},
  ]},
  {name:'Anh Nguyen', role:'B.Sc. Student · CS', period:'2022.05–2024.12', group:'Alumni', image:'/assets/team/AnhNGUYEN.png', email:'anh.nguyen5[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/anhntnguyen/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=IZ_W-SYAAAAJ'}
  ]},
  {name:'Changgu Kang', role:'Visiting Professor', period:'2023.03–2024.02', group:'Alumni', affiliation:'Gyeongsang National University', image:'/assets/team/ChangguKANG.png', email:'cgk[at]gnu[dot]ac[dot]kr · changgu.kang1[at]ucalgary[dot]ca', links:[
    {label:'Website',url:'https://sites.google.com/site/ckangresearch'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=xilRKl4AAAAJ'}
  ]},
  {name:'Kisub Lee', role:'Visiting M.Sc. Student', period:'2023.09–2024.02', group:'Alumni', affiliation:'Hanyang University', image:'/assets/team/KisubLEE.png', email:'leegi5114[at]hanyang[dot]ac[dot]kr · kisub.lee[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/kisub-lee-9273691b6/'},
  ]},
  {name:'Chae Heon Lim', role:'Visiting M.Sc. Student', period:'2023.08–2024.01', group:'Alumni', affiliation:'Gyeongsang National University', image:'/assets/team/ChaeheonLIM.png', email:'ch2142[at]gnu[dot]ac[dot]kr · chaeheon.lim[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'http://linkedin.com/in/chae-heon-lim-b01163253'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=0VAbszcAAAAJ'}
  ]},
  {name:'Seoyoung Kang', role:'Visiting Ph.D. Student', period:'2023.08–2024.01 · 2025.09–2025.11', group:'Alumni', affiliation:'KAIST', image:'/assets/team/SeoyoungKANG.png', email:'sy1009kang[at]kaist[dot]ac[dot]kr · seoyoung.kang1[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/seoyoungk/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=j33Q5tkAAAAJ'}
  ]},
  {name:'Yifan Li', role:'Ph.D. Student · ESE', period:'2022.09–2023.12', group:'Alumni', image:'/assets/team/YifanLI.png', email:'yifan.li1[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/yifan-li-ucl/'},
    {label:'Google Scholar',url:'https://scholar.google.com/citations?user=NhLt4FMAAAAJ'}
  ]},
  {name:'Kanchan Shrestha', role:'Summer B.Sc. Student', period:'2022.05–2022.08', group:'Alumni', affiliation:"Queen's University · NSERC USRA", image:'/assets/team/KanchanSHRESTHA.png', email:'19ks62[at]queensu[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/kanshres/'},
  ]},
  {name:'Jason Nguyen', role:'Summer B.Sc. Student · ESE', period:'2022.05–2022.08', group:'Alumni', image:'/assets/team/JasonNGUYEN.png', email:'jason.nguyen2[at]ucalgary[dot]ca', links:[
    {label:'LinkedIn',url:'https://www.linkedin.com/in/jjasonn-nguyen/'},
  ]}
];

export const researchThemes = [
  {title:'Intelligent Agents & Social XR', kicker:'Virtual Humans · Agents · Social Interaction', text:'We study embodied agents, avatars, and AI-mediated interaction, including how appearance, behavior, personality, and responsiveness shape trust and social experience.', image:'/assets/research/concepts/agents.webp'},
  {title:'Perception, Embodiment & Presence', kicker:'Perception · Cognition · Experience', text:'We investigate how people perceive and experience immersive environments, with a focus on embodiment, spatial perception, social presence, and human behavior.', image:'/assets/research/concepts/perception.webp'},
  {title:'Adaptive & Multimodal Interfaces', kicker:'Gaze · Voice · Gesture · Physiology', text:'We combine multimodal sensing, user modeling, and adaptive interaction to create interfaces that understand and respond to people, tasks, and context.', image:'/assets/research/concepts/adaptive.webp'},
  {title:'Immersive Interaction & Pervasive XR', kicker:'XR · Spatial Computing · Context', text:'We design context-aware AR, VR, and MR interactions that connect physical and virtual environments and make immersive computing more natural, situated, and useful.', image:'/assets/research/concepts/pervasive.webp'},
  {title:'Human-AI Collaboration & Decision Support', kicker:'Trust · Judgment · Learning', text:'We design AI-enabled systems that support human judgment, learning, and decision-making while preserving agency, meaningful control, and appropriate reliance.', image:'/assets/research/concepts/human_ai.webp'},
  {title:'XR Digital Twins & Intelligent Environments', kicker:'Digital Twins · Simulation · Industry', text:'We connect immersive interfaces, AI, analytics, and digital twins to help people understand, operate, train, and collaborate within complex physical systems.', image:'/assets/research/concepts/digital_twin.webp'}
];
export const applicationAreas = [
  {title:'Human Connection & Communication', text:'Avatars, virtual humans, social presence, remote communication, and relationships with intelligent agents.', image:'/assets/research/App02.jpeg'},
  {title:'Healthcare & Clinical Simulation', text:'Clinical decision support, resuscitation, immersive simulation, palliative care, maternal health, and health equity.', image:'/assets/research/App04.jpg'},
  {title:'Wellbeing & Mental Health', text:'Immersive experiences and intelligent agents that support stress recovery, reflection, connection, and psychological wellbeing.', image:'/assets/research/Research05.jpeg'},
  {title:'Education & Training', text:'Immersive learning, pedagogical agents, simulation-based education, public engagement, and skills development.', image:'/assets/research/App03.jpeg'},
  {title:'Industry & Critical Systems', text:'Digital twins, safety, monitoring, training, operations, and knowledge transfer in complex technical environments.', image:'/assets/research/App01.jpeg'}
];
export const projects = [
  {title:'CARE-XRAI', label:'Healthcare · XR + AI', text:'Cognitive and affective resilience enhancement through XR-AI agents for in-hospital resuscitation teams.', image:'/assets/research/App04.jpg', meta:'Government of Alberta · SPHIFR'},
  {title:'AI-Guided Resuscitation Training', label:'Clinical Training · Virtual Agents', text:'Exploring how text, object, and embodied AI guides can support resuscitation team-leader training in immersive VR.', image:'/assets/research/Research03.jpeg', meta:'KidSIM · Alberta Children’s Hospital'},
  {title:'Bridging the Distance', label:'Maternal Health · Culturally Situated VR', text:'Designing immersive support for Inuit women who relocate for maternal care, grounded in context, culture, and lived experience.', image:'/assets/research/App03.jpeg', meta:'CIHR · Inuit Perinatal Health'},
  {title:'SHAPE Digital Twin', label:'Industry · XR + AI', text:'An immersive digital twin for hydrogen pipeline analytics, monitoring, training, and tacit knowledge transfer.', image:'/assets/research/Research06.jpeg', meta:'Alberta Innovates · Hydrogen Centre of Excellence'},
  {title:'Social XR & Intelligent Agents', label:'Social Interaction · Human-AI', text:'Understanding how appearance, personality, responsiveness, dominance, and accuracy influence trust, reliance, and social interaction.', image:'/assets/research/Research02.jpeg', meta:'NSERC Discovery'},
  {title:'AI Virtual Agents for Palliative Care', label:'Nursing Education · VR', text:'Exploring culturally responsive palliative-care education using embodied AI virtual agents in immersive simulation.', image:'/assets/research/Research05.jpeg', meta:'UCalgary Transdisciplinary Scholarship'}
];

export type Pub = {year:number; category:'Journal'|'Conference'|'Workshop'|'Poster / EA'|'Book'|'Other'; subtype:string; title:string; authors:string; venue:string; doi?:string; status?:string; award?:string; image?:string};
export const publications: Pub[] = [
{year:2026,category:'Conference',subtype:'Conference Paper',title:'Authentication-Driven Personalization for Facial Emotion Recognition Under Head-Mounted Display Occlusion',authors:'Myungjun Lee, Chuyang Zhang, Hyeongil Nam, Gouri Ginde, and Kangsoo Kim',venue:'ACM Symposium on Virtual Reality Software and Technology (VRST)',status:'Accepted',image:'/assets/publications/Lee2026agr.png'},
{year:2026,category:'Conference',subtype:'Conference Paper',title:'Exploring Cultural Competency in Palliative Nursing Education Using AI-Powered Virtual Agents in VR: A Design-Oriented Pilot Study',authors:'Taeyeon Kim, Arjun Chatha, Caitlin Manz, Hyeongil Nam, Kara Sealock, and Kangsoo Kim',venue:'ACM Symposium on Virtual Reality Software and Technology (VRST)',status:'Accepted',image:'/assets/publications/Kim2026ecc.png'},
{year:2026,category:'Poster / EA',subtype:'Poster',title:'Investigating the Impact of Personalized Gaze Behaviors on Social Interaction with Virtual Humans in VR: A Study Design',authors:'Chuyang Zhang, Hyeongil Nam, and Kangsoo Kim',venue:'ACM Symposium on Spatial User Interaction (SUI)',status:'Accepted',image:'/assets/publications/Zhang2026pmi.png'},
{year:2026,category:'Poster / EA',subtype:'Poster',title:'The Impact of Customizing Pedagogical Agents on Learners’ Intrinsic Motivation and Satisfaction in Augmented Reality',authors:'Ahmad A. Fouad, Hyeongil Nam, and Kangsoo Kim',venue:'ACM Symposium on Spatial User Interaction (SUI)',status:'Accepted',image:'/assets/publications/Fouad2026tio.png'},
{year:2026,category:'Journal',subtype:'Journal Article',title:'User Profiling and Modeling in Extended Reality: A Scoping Review',authors:'Chuyang Zhang, Hyeongil Nam, and Kangsoo Kim',venue:'IEEE Transactions on Visualization and Computer Graphics (TVCG)',status:'Accepted',image:'/assets/publications/Zhang2026pmi.png'},
{year:2026,category:'Journal',subtype:'Journal Article',title:'Self-Resemblance and Activity-Aware Responses Shape Relational Openness and Reflection in XR Companion Interaction',authors:'Hyeongil Nam, Jeewoo Kim, and Kangsoo Kim',venue:'IEEE Transactions on Visualization and Computer Graphics (TVCG)',status:'Accepted',image:'/assets/publications/Nam2026aft.png'},
{year:2026,category:'Conference',subtype:'Conference Paper',title:'The Use of Pedagogical Agents in Virtual and Augmented Reality: A Scoping Review of Motivation through Self-Determination Theory',authors:'Ahmad A. Fouad, Hyeongil Nam, and Kangsoo Kim',venue:'IEEE International Symposium on Mixed and Augmented Reality (ISMAR)',status:'Accepted',image:'/assets/publications/Fouad2026tuo.png'},
{year:2026,category:'Workshop',subtype:'Workshop Paper',title:'AI Guide Representation as a Design Variable for Resuscitation Team-Leader Training in Virtual Reality: A Work-in-Progress',authors:'Myungjun Lee, Hyeongil Nam, Jennifer Davidson, Yiqun Lin, Adam Cheng, and Kangsoo Kim',venue:'ISMAR Adjunct · XRAI-SCA',status:'Accepted',image:'/assets/publications/Lee2026ltl.png'},
{year:2026,category:'Workshop',subtype:'Workshop Paper',title:'From 2D Analytics to an XR and AI-Enabled Digital Twin of Hydrogen Pipeline Systems: Progress in the SHAPE Project',authors:'Muskan Sarvesh, Nanjia Wang, Saadman Rahman, Brody Wells, Taeyeon Kim, Sina Rezvani, Aaditya Ramesh, Bob Brennan, Ron Hugo, Frank Maurer, and Kangsoo Kim',venue:'ISMAR Adjunct · XRAI-SCA',status:'Accepted',image:'/assets/publications/Sarvesh2026f2a.png'},
{year:2026,category:'Workshop',subtype:'Workshop Paper',title:'Bridging the Distance: A Culturally Situated VR Experience for Inuit Women Relocating for Maternal Care',authors:'Ahmad A. Fouad, Tafreed Ahmad, Hyeongil Nam, Mary Ann Forbes, Judy Clark, Gail Baikie, Patricia Johnston, and Kangsoo Kim',venue:'ISMAR Adjunct · XRAI-SCA',status:'Accepted',image:'/assets/publications/Fouad2026btd.png'},
{year:2026,category:'Workshop',subtype:'Workshop Paper',title:'Agent Personality as Social Augmentation: How AI Traits Shape Human Perception and Decision-Making in XR',authors:'Taeyeon Kim, Hyeongil Nam, and Kangsoo Kim',venue:'ACM CHI Workshop on Social Augmentation through XR Technologies',image:'/assets/publications/Kim2026apa.png'},
{year:2026,category:'Poster / EA',subtype:'Extended Abstract',title:'Exploring Experiential Differences Between Virtual and Physical Memory-Linked Objects in Extended Reality',authors:'Zaid Ahmed, Omar Khan, Hyeongil Nam, and Kangsoo Kim',venue:'ACM CHI Conference Extended Abstracts',doi:'https://doi.org/10.1145/3772363.3798977',image:'/assets/publications/Ahmed2026eed.png'},
{year:2026,category:'Conference',subtype:'Conference Paper',title:'The Dominance Effect: How Verbal and Nonverbal Cues of Virtual Agents Influence Decision-Making in VR',authors:'Taeyeon Kim, Hyeongil Nam, Sunghun Jung, Ahmad A. Fouad, Kangsoo Kim, and Myungho Lee',venue:'ACM CHI Conference on Human Factors in Computing Systems',doi:'https://doi.org/10.1145/3772318.3791539',image:'/assets/publications/Kim2026tde.jpg'},
{year:2026,category:'Journal',subtype:'Journal Article',title:'Influence of Avatar Appearance and Target Distance on Locomotion Method Selection in Virtual Reality',authors:'Omar Khan, Junyeong Kum, Hyeongil Nam, Myungho Lee, and Kangsoo Kim',venue:'IEEE Transactions on Visualization and Computer Graphics, 32(5), 4668–4677',doi:'https://doi.org/10.1109/TVCG.2026.3679092',image:'/assets/publications/Khan2026ioa.jpg'},
{year:2026,category:'Journal',subtype:'Journal Article',title:'Streamlined Facial Data Collection based on Utterance and Emotional Data for Avatar Reconstruction in Conversational Contexts',authors:'Seoyoung Kang, Seokhwan Yang, Hail Song, Boram Yoon, Jinwook Kim, Kangsoo Kim, and Woontack Woo',venue:'IEEE Transactions on Visualization and Computer Graphics, 32(5), 4032–4040',doi:'https://doi.org/10.1109/TVCG.2026.3679884',image:'/assets/publications/Kang2026sfd.jpg'},
{year:2025,category:'Conference',subtype:'Conference Paper',title:'What if Virtual Agents Had Scents? Users’ Judgments of Virtual Agent Personality and Appeals in Encounters',authors:'Dongyun Han, Si-Yeon Bak, So-Hui Kim, Kangsoo Kim, Sun-Jeong Kim, and Isaac Cho',venue:'IEEE International Symposium on Mixed and Augmented Reality (ISMAR)',doi:'https://doi.org/10.1109/ISMAR67309.2025.00028',image:'/assets/publications/Han2025wiv.png'},
{year:2025,category:'Workshop',subtype:'Workshop Paper',title:'An Immersive Digital Twin with Virtual Agent Interface for Pipeline Leak Simulation and Monitoring',authors:'Mehdi Marzban, Muskan Sarvesh, Charbel Maroun, Brody Wells, Nanjia Wang, Hyeongil Nam, Frank Maurer, and Kangsoo Kim',venue:'ISMAR Adjunct · XRAI-SCA',doi:'https://doi.org/10.1109/ISMAR-Adjunct68609.2025.00045',image:'/assets/publications/Marzban2025aid.png'},
{year:2025,category:'Workshop',subtype:'Workshop Paper',title:'Developing a Palliative Care Simulation for the Hindu Cultural Context Using Interactive Virtual Agents: A Work-in-Progress',authors:'Arjun Chatha, Hyeongil Nam, Kara Sealock, and Kangsoo Kim',venue:'ISMAR Adjunct · XRAI-SCA',doi:'https://doi.org/10.1109/ISMAR-Adjunct68609.2025.00039',image:'/assets/publications/Chatha2025dap.png'},
{year:2025,category:'Journal',subtype:'Journal Article',title:'The Use of Eye Gaze Data and Personality Traits: A Scoping Review of the Literature',authors:'Jan Skala and Kangsoo Kim',venue:'WIREs Cognitive Science, 16(3), e70008',doi:'https://doi.org/10.1002/wcs.70008',image:'/assets/publications/Skala2025tuo.png'},
{year:2024,category:'Conference',subtype:'Conference Paper',title:'Extended Reality and Digital Twin in the Oil and Gas Pipeline Industry: A Systematic Review on Applications, Trends, and Future Directions',authors:'Muskan Sarvesh, Minseok Kang, Hyeongil Nam, Simon S. Park, Ron Hugo, Frank Maurer, and Kangsoo Kim',venue:'IEEE ISMAR 2024, 710–719',doi:'https://doi.org/10.1109/ISMAR62088.2024.00086',image:'/assets/publications/Sarvesh2024era.png'},
{year:2024,category:'Poster / EA',subtype:'Poster',title:'Exploring the Effects of Field of View and Opacity of Peripheral Real Scene on Virtual Reality Sickness',authors:'Chae Heon Lim, Kangsoo Kim, Changgu Kang, and Seul Chan Lee',venue:'IEEE ISMAR Adjunct 2024',doi:'https://doi.org/10.1109/ISMAR-Adjunct64951.2024.00110',image:'/assets/publications/Lim2024ete.png'},
{year:2024,category:'Other',subtype:'Demo',title:'Virtual Dairy Farm: An Interactive Experience for Public Education',authors:'Anh Nguyen, Hyeongil Nam, Emma Windfeld, Michael Francis, Guillaume Lhermie, and Kangsoo Kim',venue:'IEEE ISMAR Adjunct 2024',doi:'https://doi.org/10.1109/ISMAR-Adjunct64951.2024.00184',image:'/assets/publications/Anh2024iti.png'},
{year:2023,category:'Conference',subtype:'Conference Paper',title:'Exploring the Effects of VR Activities on Stress Relief: A Comparison of Sitting-in-Silence, VR Meditation, and VR Smash Room',authors:'Dongyun Han, Donghoon Kim, Kangsoo Kim, and Isaac Cho',venue:'IEEE ISMAR 2023, 875–884',doi:'https://doi.org/10.1109/ISMAR59233.2023.00103',image:'/assets/publications/Han2023acs.png'},
{year:2023,category:'Journal',subtype:'Journal Article',title:'Physically Plausible Realistic Grip-lift Interaction Based on Hand Kinematics in VR',authors:'Hyeongil Nam, Chanhee Kim, Kangsoo Kim, and Jong-Il Park',venue:'Electronics, 12(13), 2794',doi:'https://doi.org/10.3390/electronics12132794',image:'/assets/publications/Nam2023ppr.png'},
{year:2023,category:'Book',subtype:'Book Chapter',title:'The Augmented Reality Internet of Things',authors:'Kangsoo Kim and collaborators',venue:'Springer Handbook of Augmented Reality',image:'/assets/publications/Kim2023tar.png'},
{year:2021,category:'Conference',subtype:'Conference Paper',title:'Revisiting Distance Perception with Scaled Embodied Cues in Social Virtual Reality',authors:'Zubin Choudhary, Matthew Gottsacker, Kangsoo Kim, Ryan Schubert, Jeanine Stefanucci, Gerd Bruder, and Gregory F. Welch',venue:'IEEE VR 2021, 788–797',doi:'https://doi.org/10.1109/VR50410.2021.00106',image:'/assets/publications/Choudhary2021rdp.png'},
{year:2021,category:'Poster / EA',subtype:'Extended Abstract',title:'Autonomous Vehicle Visual Embodiment for Pedestrian Interactions in Crossing Scenarios',authors:'Hiroshi Furuya, Kangsoo Kim, Gerd Bruder, Pamela J. Wisniewski, and Gregory F. Welch',venue:'ACM CHI Extended Abstracts 2021',doi:'https://doi.org/10.1145/3411763.3451626',image:'/assets/publications/Furuya2021avv.png'},
{year:2020,category:'Journal',subtype:'Journal Editorial',title:'Multimodal interfaces and communication cues for remote collaboration',authors:'Seungwon Kim, Mark Billinghurst, and Kangsoo Kim',venue:'Journal on Multimodal User Interfaces, 14(4), 313–319',doi:'https://doi.org/10.1007/s12193-020-00346-8',image:'/assets/publications/Kim2020mia.png'},
{year:2019,category:'Conference',subtype:'Conference Paper',title:'Effects of Shared Gaze Parameters on Visual Target Identification Task Performance in Augmented Reality',authors:'Nahal Norouzi, Austin Erickson, Kangsoo Kim, Ryan Schubert, Joseph J. Laviola, Gerd Bruder, and Gregory F. Welch',venue:'ACM SUI 2019',doi:'https://doi.org/10.1145/3357251.3357587',award:'Best Long Paper Award',image:'/assets/publications/Norouzi2019eos.png'},
{year:2018,category:'Journal',subtype:'Journal Article',title:'Revisiting Trends in Augmented Reality Research: A Review of the 2nd Decade of ISMAR (2008–2017)',authors:'Kangsoo Kim, Mark Billinghurst, Gerd Bruder, Henry B.L. Duh, and Gregory F. Welch',venue:'IEEE TVCG, 24(11), 2947–2962',doi:'https://doi.org/10.1109/TVCG.2018.2868591',image:'/assets/publications/Kim2018rti.png'},
{year:2016,category:'Conference',subtype:'Conference Paper',title:'The Wobbly Table: Increased Social Presence via Subtle Incidental Movement of a Real-Virtual Table',authors:'Myungho Lee, Kangsoo Kim, Salam Daher, Andrew Raij, Ryan Schubert, Jeremy N. Bailenson, and Gregory F. Welch',venue:'IEEE VR 2016, 11–17',doi:'https://doi.org/10.1109/VR.2016.7504683',image:'/assets/publications/Lee2016twt.png'},
{year:2015,category:'Workshop',subtype:'Workshop Paper',title:'Maintaining and Enhancing Human-Surrogate Presence in Augmented Reality',authors:'Kangsoo Kim and Gregory F. Welch',venue:'IEEE ISMAR Workshop on Human Perception and Psychology in AR',doi:'https://doi.org/10.1109/ISMARW.2015.13',image:'/assets/publications/Kim2015mae.png'}
];

export const latestNews = [
{date:'2026-09-15',title:'Two conference papers accepted at ACM VRST 2026',tag:'Publications'},
{date:'2026-09-05',title:"Roberto D'Amore joined HXIL as a visiting graduate researcher from Polytechnic University of Bari",tag:'Team'},
{date:'2026-08-14',title:'Hyeongil Nam started a new chapter as a professor at Hanyang University ERICA',tag:'Team'},
{date:'2026-08-13',title:'Six JBNU visiting undergraduate students completed a two-week XR Agent Development and Evaluation program',tag:'Lab'},
{date:'2026-08-10',title:'Two poster papers accepted at ACM SUI 2026',tag:'Publications'},
{date:'2026-07-24',title:'Seven workshop papers accepted for presentation at the ISMAR 2026 Workshops',tag:'Publications'},
{date:'2026-07-24',title:'Two IEEE TVCG articles and one ISMAR conference paper accepted for presentation at ISMAR 2026',tag:'Publications'},
{date:'2026-07-14',title:'Ahmad passed his Ph.D. candidacy exam',tag:'Team'},
{date:'2026-06-24',title:'Kangsoo received the AKCSE Best Service Award',tag:'Award'},
{date:'2026-05-22',title:'A journal article was published in JAMA Network Open with Alberta Children’s Hospital and Geneva University Hospitals',tag:'Publications'},
{date:'2026-05-12',title:'Kangsoo received the Early-Career Research Excellence Award from the Schulich School of Engineering',tag:'Award'},
{date:'2026-03-23',title:'Kangsoo received the IEEE VGTC Significant New Researcher Award at IEEE VR 2026',tag:'Award'},
{date:'2025-10-12',title:'Omar, Hyeongil, and Kangsoo received an Honorable Mention Award at IEEE ISMAR 2025',tag:'Award'},
{date:'2025-09-27',title:'Kangsoo delivered a keynote talk at APMAR 2025',tag:'Talk'},
{date:'2025-06-09',title:'Omar and Anh graduated with B.Sc. degrees in Computer Science',tag:'Team'}
];

export const funding = [
{period:'2026–2028',title:'Cognitive and Affective Resilience Enhancement through XR-AI Agents for In-Hospital Resuscitation Teams',agency:'Government of Alberta · Supporting Psychological Health in First Responders (SPHIFR)',description:'Developing XR-AI approaches for cognitive and affective resilience following high-stress in-hospital resuscitation events.'},
{period:'2025–2026',title:'AI-Powered AR Decision Support for Resuscitation Teams',agency:'UCalgary · Transdisciplinary Connector Grants — Consolidating Stream',description:'Advancing AI-powered augmented reality decision support for resuscitation teams through interdisciplinary collaboration.'},
{period:'2025–2030',title:'Keeping the Children Home: Policy Change to Improve Sexual and Reproductive Healthcare for Kivallirmiut in Nunavut',agency:'Canadian Institutes of Health Research (CIHR) · Project Grant',description:'Supporting research on policy change and sexual and reproductive healthcare for Kivallirmiut in Nunavut.'},
{period:'2025–2030',title:'Keeping the Children Home: How CPS and SRHR Impact the Physical and Mental Health of Inuit Youth in Nunavut',agency:'Canadian Institutes of Health Research (CIHR) · Team Grant: Healthy Youth — Indigenous',description:'Investigating relationships among child protective services, sexual and reproductive health and rights, and Inuit youth health in Nunavut.'},
{period:'2024–2029',title:'Designing and Evaluating Novel eXtended Reality User Interfaces for Effective Multi-User Social Interactions',agency:'Canada Foundation for Innovation (CFI) · John R. Evans Leaders Fund',description:'Supporting infrastructure for designing and evaluating advanced multi-user XR interfaces and social interaction.'},
{period:'2024–2026',title:'Safe Hydrogen Agile Pipeline Engineering (SHAPE): Digital Transformation and Leak Detection Through Artificial Intelligence and Digital Twin',agency:'Alberta Innovates · Hydrogen Centre of Excellence',description:'Developing AI- and digital-twin-enabled approaches for hydrogen pipeline monitoring, visualization, and leak detection.'},
{period:'2024–2026',title:'EMOGENT: Developing Emotionally Communicative Mixed Reality Agent for Empathic Social Interaction',agency:'NSERC Alliance · Alberta Innovates Advance Program — Stream 2',description:'Developing emotionally communicative mixed reality agents for empathic social interaction.'},
{period:'2024–2027',title:'AR-Screen: Evaluation of a Decision Support System for Cardiac Arrest',agency:'Alberta Innovates · LevMax Health Grant',description:'Evaluating augmented reality decision support for cardiac arrest in a multicentre randomized controlled trial.'},
{period:'2023–2027',title:'Inuit Perinatal Health Hub: Building Inuit-Specific Resources and Support for Inuit Women in the Kivalliq Region, Nunavut',agency:'Canadian Institutes of Health Research (CIHR) · National Women’s Health Research Initiative',description:'Supporting the development of Inuit-specific resources and support for women in the Kivalliq region of Nunavut.'},
{period:'2022–2027',title:'Enhancing Human Abilities and Social Interaction in Context-Aware Pervasive XR',agency:'Natural Sciences and Engineering Research Council of Canada (NSERC) · Discovery Grant',description:'Developing context-aware pervasive XR and studying multimodal embodied experiences that augment human abilities and social interaction.'}
];

export const pastFunding = [
{period:'2025–2026',title:'Artificial Intelligence (AI)–Powered Augmented Reality (AR) Decision Support System to Assist In-Hospital Resuscitation Teams',agency:'UCalgary · Schulich Momentum Grant',description:'Supported development of AI-powered augmented reality decision support for in-hospital resuscitation teams.'},
{period:'2025–2026',title:'Optimal Digital Technologies to Improve Youth Mental Health',agency:'UCalgary · VPR Catalyst Grant',description:'Supported interdisciplinary research on digital technologies for youth mental health.'},
{period:'2023–2026',title:'Building an Immersive Multimodal Virtual Training Framework for Undergraduate Nursing Education',agency:'UCalgary · Transdisciplinary Connector Grants — Initiating & Consolidating Streams',description:'Supported the development and continuation of immersive, multimodal virtual training for undergraduate nursing education.'},
{period:'2021–2025',title:'University of Calgary Start-up Funding',agency:'University of Calgary',description:'Supported the establishment and early development of HXIL’s research program and infrastructure.'},
{period:'2023–2025',title:'AR-Screen: Development of a Decision Support System for Cardiac Arrest',agency:'Alberta Children’s Hospital Research Institute · Department of Pediatrics · Alberta Children’s Hospital Foundation',description:'Supported development of augmented reality decision support for cardiac arrest resuscitation.'},
{period:'2023–2025',title:'Development and Multicentric Evaluation of an Augmented Reality and Screen-Based Decision Support System for Cardiopulmonary Arrest',agency:'Geneva University Hospitals (HUG) Foundation',description:'Supported international development and multicentre evaluation of augmented reality and screen-based resuscitation decision support.'},
{period:'2023–2025',title:'Enhancing Human Abilities and Social Interaction in Context-Aware Pervasive XR — Supplement',agency:'NSERC Alliance · Alberta Innovates Advance Program — Stream 1',description:'Provided supplementary support for the lab’s context-aware pervasive XR research program.'},
{period:'2022–2024',title:'UCalgary–KAIST Workshop on the Future of eXtended Reality',agency:'UCalgary International · International Research Partnership Workshop Grant',description:'Supported an international XR research partnership and workshop between UCalgary and KAIST.'},
{period:'2022',title:'A Survey of Physically Plausible Virtual Interactions in XR',agency:'Electronics and Telecommunications Research Institute (ETRI)',description:'Supported research on use cases and benefits of physically plausible interactions in extended reality.'},
{period:'2022',title:'Developing Realistic On-Farm Experience in VR',agency:'Schulich School of Engineering Summer Studentships · The Simpson Centre',description:'Supported development of an immersive virtual farm experience for public education.'}
];

export const fundingAgencyLogos = [
{name:'Government of Alberta', image:'/assets/funding/government-of-alberta.webp'},
{name:'Natural Sciences and Engineering Research Council of Canada (NSERC)', image:'/assets/funding/nserc.webp'},
{name:'Canadian Institutes of Health Research (CIHR)', image:'/assets/funding/cihr.webp'},
{name:'Canada Foundation for Innovation (CFI)', image:'/assets/funding/cfi.webp'},
{name:'Alberta Innovates', image:'/assets/funding/alberta-innovates.webp'},
{name:'University of Calgary', image:'/assets/funding/university-of-calgary.webp'},
{name:"Alberta Children’s Hospital Research Institute (ACHRI)", image:'/assets/funding/achri.webp'},
{name:"Alberta Children’s Hospital Foundation", image:'/assets/funding/ach-foundation.webp'},
{name:'Electronics and Telecommunications Research Institute (ETRI)', image:'/assets/funding/etri.webp'},
{name:'The Simpson Centre', image:'/assets/funding/simpson-centre.webp'},
];

export const collaboratorLogos = [
{name:'UVR Lab — KAIST', image:'/assets/collaborators/kaist-uvr-lab.webp', url:'https://uvrlab.org/'},
{name:'Mixed Reality Lab — Hanyang University', image:'/assets/collaborators/mr-lab.webp', url:'https://mr.hanyang.ac.kr/'},
{name:'Human-Centered Technology Lab — Hanyang University ERICA', image:'/assets/collaborators/hct-lab.webp', url:'https://sites.google.com/view/seulchanlee/'},
{name:'Empathic Computing Lab — University of South Australia', image:'/assets/collaborators/ecl.webp', url:'https://empathiccomputing.org/'},
{name:"KidSIM — Alberta Children’s Hospital", image:'/assets/collaborators/kidsim.webp', url:'https://www.kidsim.ca/'},
{name:'VizUS Lab — Utah State University', image:'/assets/collaborators/utah-state-university.svg', url:'https://isaac-cho.github.io/'},
{name:'Keeping the Children Home — University of Calgary', image:'/assets/collaborators/keeping-children-home.webp', url:'https://www.keepingthechildrenhome.ca/'},
{name:'Pipeline Engineering Centre — University of Calgary', image:'/assets/collaborators/pipeline-engineering-centre.webp', url:'https://schulich.ucalgary.ca/pec'},
{name:'XR Lab — Pusan National University', image:'/assets/collaborators/pnu-xr-lab.webp', url:'https://sites.google.com/view/xrhci/home'},
{name:'University Hospitals of Geneva (HUG)', image:'/assets/collaborators/hug.webp', url:'https://www.hug.ch/en'},
{name:'AIoT Lab — Hankyong National University', image:'/assets/collaborators/aiot-lab.webp', url:'http://sons.hknu.ac.kr/'},
{name:'Virtual Human Interaction Lab — Stanford University', image:'/assets/collaborators/vhil.webp', url:'https://vhil.stanford.edu/'},
{name:'SREAL — University of Central Florida', image:'/assets/collaborators/sreal.webp', url:'https://sreal.ucf.edu/'},
{name:'HCI Lab — University of Delaware', image:'/assets/collaborators/udel-hci-lab.webp', url:'https://sites.udel.edu/hci-lab/'},
{name:'I-CON Lab — Gyeongsang National University', image:'/assets/collaborators/icon-lab.webp', url:'https://sites.google.com/site/ckangresearch'},
{name:'JEDI Lab — National University of Singapore', image:'/assets/collaborators/nus-jedi-lab.webp', url:'https://joyfuldesignlab.com/'},
];
