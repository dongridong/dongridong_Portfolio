// 사이트 전체에서 쓰는 개인 정보. 여기만 고치면 모든 페이지에 반영됩니다.
export const site = {
  name: 'Donghyeon Noh',
  role: 'Robotics Software Engineer · Rainbow Robotics',
  headline: 'Teleoperation systems that let people work through robots, naturally.',
  intro:
    'I build real-time control and XR software for human–robot interaction on the RB-Y1 mobile dual-arm platform — from HMD apps and hand retargeting to whole-body control and VLA deployment.',
  // 대표 영상 YouTube ID (whole-body 텔레옵 댄스 데모 등). 없으면 '' 로 두면 자리 표시가 보입니다.
  heroYoutube: '',
  email: '[EMAIL]',
  github: 'https://github.com/[USERNAME]',
  linkedin: 'https://www.linkedin.com/in/[USERNAME]',
};

export const experience = {
  company: 'Rainbow Robotics',
  title: 'Robotics Software Engineer',
  period: '[START] – Present',
  bullets: [
    'Developed RB-Y1 teleoperation, retargeting and control software for HRI applications.',
    'Ran live demos built on my own systems at ICRA, CoRL, IROS and Humanoids — whole-body teleop dance demo and RB10-based VLA demo.',
    'Delivered English technical support and training to overseas customers on model training setup and controller configuration.',
    'Built an after-sales intake system for RB-Y1 on Jira.',
  ],
};

export const research = [
  { venue: 'MDPI Mathematics', text: 'IMU-based SE(3) control of a UR5e manipulator — first author', url: '' },
  { venue: 'IEEE Access', text: 'A review of human–robot interaction research, 2010–2020 — first author', url: '' },
  { venue: 'Patent · filed', text: 'Detachable data-collection device combining a leader arm and UMI-style gripper', url: '' },
  { venue: 'Patent · filed', text: 'Evaluating data-collection scenarios through visual feedback', url: '' },
];

export const education = 'M.S., [UNIVERSITY] · 2021.08 – 2024.08 — wearable IMU and hand-guiding gesture recognition';
