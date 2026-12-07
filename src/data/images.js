/**
 * Photos used across the homepage.
 * These are free Unsplash photos used as stand-ins. To use PT Express's own photos,
 * drop them in /public/images and replace the URL here, e.g. truckHighway: '/images/truck.jpg'.
 * If a photo cannot load, <Photo> shows a branded gradient with an icon instead.
 */
const unsplash = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMAGES = {
  truckHighway: unsplash('1601584115197-04ecc0da31d7'),
  truckMountain: unsplash('1519003722824-194d4455a60c'),
  truckFleet: unsplash('1565793298595-6a879b1d9492', 900),
  parcels: unsplash('1580674285054-bed31e145f59'),
  forklift: unsplash('1616401784845-180882ba9ba8'),
  warehouseAisle: unsplash('1553413077-190dd305871c'),
  warehouseRacks: unsplash('1587293852726-70cdb56c2866', 900),
  trackingDevices: unsplash('1563986768609-322da13575f3'),
  onlineStore: unsplash('1586880244406-556ebe35f282', 1000),
  retailAisle: unsplash('1604719312566-8912e9227c6a', 1000),
  teamMeeting: unsplash('1542744173-8e7e53415bb0', 1000),
  containerShip: unsplash('1578575437130-527eed3abbec', 1000),
  portAerial: unsplash('1494412574643-ff11b0a5c1c3', 900),
  airFreight: unsplash('1436491865332-7a61a109cc05', 900),
};
