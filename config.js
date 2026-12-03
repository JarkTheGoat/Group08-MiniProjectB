window.SITE_CONFIG = {
  "pageTitle": "Oshawa GO Railway Visualization | Group 08",
  "homeUrl": "https://roadwayvr.com",
  "hero": {
    "courseTag": "SMRTTECH 4SC3",
    "tagline": "Mini Project B · Smart Cities and Communities",
    "studentName": "Group 08",
    "program": "W Booth School of Engineering Practice and Technology",
    "university": "McMaster University, Canada",
    "email": "kottarar@mcmaster.ca"
  },
  "disclaimer": {
    "short": "Academic railway visualization for educational use.",
    "long": "The scene uses approximate asset dimensions and illustrative motion. It supports discussion of the station layout and provides no operational or safety validation."
  },
  "theme": {
    "heroBg": "#142D4E",
    "heroText": "#FFFFFF",
    "pageBg": "#F1F7F5",
    "accent": "#0D9488"
  },
  "dividers": {
    "dividerBg": "#DCEBE6",
    "dividerText": "#142D4E"
  },
  "footer": {
    "footerBg": "#102A43",
    "footerText": "#F0FDF4",
    "footerBorder": "#245B58",
    "homeLinkText": "RoadwayVR",
    "templateCredit": "Lab 5 academic showcase template by RoadwayVR.",
    "templateCreditLinkText": "RoadwayVR",
    "templateCreditUrl": "https://roadwayvr.com"
  },
  "intro": {
    "projectTitleLabel": "Mini Project B",
    "projectTitle": "Oshawa GO Railway Visualization",
    "heroVideo": "assets/video/video.mp4",
    "heroVideoPoster": "assets/img/image1.jpg",
    "heroVideoAlt": "Flat-view Unity preview of the passenger train and Oshawa GO corridor",
    "videoCaption": "Flat-view preview reframed from the final Unity recording. The interactive 360° version opens on YouTube."
  },
  "caseStudy": {
    "title": "Introduction",
    "backgroundTitle": "Background",
    "backgroundBullets": [
      "Oshawa GO Station is a passenger rail station in Oshawa, Ontario. The project uses the course-supplied terrain and railway alignment to model the station and the surrounding corridor in Unity."
    ],
    "problemTitle": "Problem Statement",
    "problemBullets": [
      "A static layout gives limited insight into how a moving train relates to the platform, station building and surrounding assets. The project needed a coordinated 3D scene, a train and coach that follow the track together, and a recording viewers can explore from different angles."
    ],
    "objectivesTitle": "Project Objectives",
    "objectivesBullets": [
      "Prepare and integrate 13 Blender assets into the Unity railway scene.",
      "Animate the locomotive and matching coach along the supplied track.",
      "Compare shadow settings in Unity and produce an interactive 360° video of the station and train pass-by."
    ]
  },
  "implementation": {
    "title": "Methodology",
    "modules": [
      {
        "title": "1. Blender asset preparation",
        "caption": "Report B comparison of the textured A01 locomotive before and after mesh reduction.",
        "image": "assets/img/image3.jpg",
        "bullets": [
          {
            "text": "Prepare assets A01–A13, retain their IDs and export FBX models for Unity."
          },
          {
            "text": "Reduce the A01 locomotive from 208,354 to 24,000 triangles and correct materials or placement on the station, tree and shrub."
          }
        ]
      },
      {
        "title": "2. Unity scene assembly",
        "caption": "Report B overview of the assembled station, platform and surrounding rail corridor.",
        "image": "assets/img/image4.jpg",
        "bullets": [
          {
            "text": "Place the train, coach, platform, station, buildings, vegetation and furniture in the supplied corridor."
          },
          {
            "text": "Use a 106-point centreline and a shared distance-based controller for the locomotive and coach, with 19.40 m spacing and an illustrative 20 m/s speed."
          }
        ]
      },
      {
        "title": "3. Camera and 360° recording",
        "caption": "Camera and Recorder settings summarized from Report B.",
        "image": "assets/img/image5.jpg",
        "bullets": [
          {
            "text": "Use MainCamera and Unity Recorder 5.1.7 in Movie mode with a 360 View source."
          },
          {
            "text": "Record a 34-second monoscopic clip at 4096 × 2048 and 30 fps with a 2048 cubemap and H.264 encoding."
          }
        ]
      }
    ]
  },
  "results": {
    "title": "Performance comparison",
    "subtitle": "Unity Play Mode Stats for a directional-light shadow trial in the same scene.",
    "charts": {
      "left": {
        "title": "Before · Soft Shadows",
        "src": "assets/img/image6.jpg",
        "alt": "Unity Play Mode statistics with Soft Shadows enabled"
      },
      "right": {
        "title": "After · No Shadows",
        "src": "assets/img/image7.jpg",
        "alt": "Unity Play Mode statistics with shadows disabled"
      }
    },
    "discussionTitle": "Trade-offs and final choice",
    "discussionBullets": [
      "The Play Mode captures show 2.1M triangles at 330.1 FPS and 3.0 ms with soft shadows, versus 1.8M at 326.7 FPS and 3.1 ms with shadows disabled. The screenshots show fewer triangles and similar frame times.",
      "A separately logged trial on an RTX 5080 found a 16.7% reduction in modal triangle count with shadows disabled. The effect is specific to this scene and camera.",
      "Soft shadows were retained for the final 360° view because viewers can turn from the measured view to other parts of the scene.",
      "A follow-up could test several camera orientations and repeat the measurements across different hardware."
    ]
  },
  "team": {
    "title": "Team and acknowledgements",
    "subtitle": "Group 08 · Oshawa GO Railway Visualization",
    "members": [
      {
        "name": "Rithik Kottaram",
        "role": "Group 08 project member"
      },
      {
        "name": "Alexandre Carpen",
        "role": "Group 08 project member"
      },
      {
        "name": "Marcus Cameron",
        "role": "Group 08 project member"
      },
      {
        "name": "Shehab Ahmed",
        "role": "Group 08 project member"
      }
    ],
    "acknowledgments": [
      "McMaster University · SMRTTECH 4SC3 Smart Cities and Communities",
      "Group 08 Report B and Stage B1/B2 project assets and captures",
      "Course-supplied RailwayVR terrain and rail geometry",
      "Blender, Unity 6000.6.10f1 and Unity Recorder 5.1.7",
      "Lab 5 website template by RoadwayVR"
    ],
    "repoLabel": "Project repository",
    "repoUrl": "https://github.com/JarkTheGoat/Group08-MiniProjectB"
  }
};
