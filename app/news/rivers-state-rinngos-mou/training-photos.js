const directory = '/assets/img/step-down-training-2026';

export const trainingPhotos = [
  {
    file: 'documents-at-the-training.jpg', width: 1080, height: 810,
    alt: 'A participant sits at a table with open documents while colleagues stand behind her',
    caption: 'At the document table',
  },
  {
    file: 'participants-at-the-podium.jpg', width: 1080, height: 810,
    alt: 'Participants stand around a wooden lectern in front of the workshop banner',
    caption: 'Participants at the lectern',
  },
  {
    file: 'address-from-the-podium.jpg', width: 810, height: 1080,
    alt: 'A workshop speaker stands behind a wooden lectern',
    caption: 'Remarks from the podium',
  },
  {
    file: 'small-group-discussion.jpg', width: 810, height: 1080,
    alt: 'Participants discuss printed materials at a table near the training banner',
    caption: 'Small-group discussion',
  },
  {
    file: 'workshop-table-discussion.jpg', width: 810, height: 1080,
    alt: 'Workshop participants sit along a table with notebooks and learning materials',
    caption: 'Working through the workshop materials',
  },
  {
    file: 'document-handover.jpg', width: 810, height: 1080,
    alt: 'Two participants hold a document during a presentation at the training',
    caption: 'Document handover',
  },
  {
    file: 'training-materials.jpg', width: 810, height: 1080,
    alt: 'A participant holds up a publication beside the training banner',
    caption: 'Training materials on display',
  },
  {
    file: 'group-portrait.jpg', width: 1080, height: 810,
    alt: 'Workshop participants stand together in front of the RINNGOS and Rivers State Government banner',
    caption: 'Workshop group portrait',
  },
].map(({ file, ...photo }) => ({ ...photo, src: `${directory}/${file}` }));
