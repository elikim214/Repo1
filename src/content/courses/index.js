import { buildCourse } from '../../domain/course.js';

const modules = import.meta.glob('./*.js', { eager: true });

/** Campaign order: the order courses appear on the quest map. */
const ORDER = [
  'qga', 'qgd', 'qg-defense',
  'italian', 'italian-defense',
  'scotch', 'scotch-defense',
  'stafford', 'stafford-defense',
  'kings-gambit', 'kings-gambit-defense',
  'sicilian', 'sicilian-defense',
  'scandinavian', 'scandinavian-defense',
];

const raw = Object.entries(modules)
  .filter(([path]) => path !== './index.js')
  .map(([, m]) => m.default)
  .filter(Boolean);

const rank = (id) => {
  const i = ORDER.indexOf(id);
  return i === -1 ? ORDER.length : i;
};

export const RAW_COURSES = raw.sort((a, b) => rank(a.id) - rank(b.id));
export const COURSES = RAW_COURSES.map(buildCourse);
export const courseById = (id) => COURSES.find((c) => c.id === id);
export const lineById = (courseId, lineId) =>
  courseById(courseId)?.built.find((l) => l.id === lineId);
