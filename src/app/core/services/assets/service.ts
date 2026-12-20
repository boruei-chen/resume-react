const images = import.meta.glob('/src/assets/images/**/*', { eager: true, query: '?url', import: 'default' });
const videos = import.meta.glob('/src/assets/videos/**/*', { eager: true, query: '?url', import: 'default' });

const resolveImage = (path: string) => {
  return images[`/src/assets/images/${path}`];
};

const resolveVideo = (path: string) => {
  return videos[`/src/assets/videos/${path}`];
};

export default {
  resolveImage,
  resolveVideo,
};
