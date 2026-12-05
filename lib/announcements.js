export const stepDownTraining = {
  title: 'CSO Self-Regulation Step-Down Training',
  date: '2026-12-08T08:30:00+01:00',
  location: 'PHC Conference Room, Port Harcourt',
  href: '/news#cso-self-regulation-step-down-training',
  registrationUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdsKvquKT4PFPYh46BHB2q2KT_Yt9b1B97APJznrkXa1MxC4w/viewform?usp=publish-editor',
};

export function isStepDownTrainingUpcoming(now = new Date()) {
  return new Date(stepDownTraining.date) > now;
}
